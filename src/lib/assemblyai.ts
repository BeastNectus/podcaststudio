import axios from 'axios';
import { TranscriptResponse } from '@/types';

const ASSEMBLYAI_BASE_URL = 'https://api.assemblyai.com/v2';

export class AssemblyAIService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey.startsWith('Bearer ') ? apiKey : apiKey;
  }

  private getHeaders() {
    return {
      authorization: this.apiKey,
      'content-type': 'application/json',
    };
  }

  async uploadFile(file: File): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${ASSEMBLYAI_BASE_URL}/upload`, formData, {
      headers: {
        authorization: this.apiKey,
      },
      timeout: 120000,
    });

    const audioUrl = response.data.upload_url;
    
    if (!audioUrl || !audioUrl.startsWith('https://')) {
      throw new Error('Invalid audio URL received from AssemblyAI');
    }

    return audioUrl;
  }

  async createTranscript(audioUrl: string): Promise<string> {
    const requestData = {
      audio_url: audioUrl,
      speech_model: null,
      punctuate: true,
      format_text: true,
    };

    try {
      const response = await axios.post(
        `${ASSEMBLYAI_BASE_URL}/transcript`,
        requestData,
        { 
          headers: this.getHeaders(),
          timeout: 30000
        }
      );

      return response.data.id;
    } catch (error) {
      console.error('AssemblyAI API Error:', error);
      if (axios.isAxiosError(error) && error.response) {
        if (error.response.status === 400) {
          const errorMsg = error.response.data?.error || 'Invalid request parameters';
          throw new Error(`AssemblyAI API Error (400): ${errorMsg}`);
        } else if (error.response.status === 401) {
          throw new Error('Invalid API key. Please check your AssemblyAI API key.');
        } else if (error.response.status === 402) {
          throw new Error('Insufficient credits. Please check your AssemblyAI account.');
        }
      }
      throw error;
    }
  }

  async createEnhancedTranscript(audioUrl: string, preferSummary: boolean = false): Promise<string> {
    const featureSets = preferSummary ? [
      {
        audio_url: audioUrl,
        speech_model: null,
        summarization: true,
        summary_model: 'informative' as const,
        summary_type: 'bullets' as const,
        punctuate: true,
        format_text: true,
      },
      {
        audio_url: audioUrl,
        speech_model: null,
        auto_chapters: true,
        punctuate: true,
        format_text: true,
      },
      {
        audio_url: audioUrl,
        speech_model: null,
        speaker_labels: true,
        punctuate: true,
        format_text: true,
      }
    ] : [
      {
        audio_url: audioUrl,
        speech_model: null,
        auto_chapters: true,
        punctuate: true,
        format_text: true,
      },
      {
        audio_url: audioUrl,
        speech_model: null,
        summarization: true,
        summary_model: 'informative' as const,
        summary_type: 'bullets' as const,
        punctuate: true,
        format_text: true,
      },
      {
        audio_url: audioUrl,
        speech_model: null,
        speaker_labels: true,
        punctuate: true,
        format_text: true,
      }
    ];

    for (let i = 0; i < featureSets.length; i++) {
      try {
        const response = await axios.post(
          `${ASSEMBLYAI_BASE_URL}/transcript`,
          featureSets[i],
          { 
            headers: this.getHeaders(),
            timeout: 30000
          }
        );

        return response.data.id;
        
      } catch (error) {
        if (i === featureSets.length - 1) {
          return await this.createTranscript(audioUrl);
        }
      }
    }

    return await this.createTranscript(audioUrl);
  }

  async getTranscript(transcriptId: string): Promise<TranscriptResponse> {
    const response = await axios.get(
      `${ASSEMBLYAI_BASE_URL}/transcript/${transcriptId}`,
      { headers: this.getHeaders() }
    );

    return response.data;
  }

  async pollTranscript(transcriptId: string): Promise<TranscriptResponse> {
    const maxAttempts = 60;
    let attempts = 0;

    while (attempts < maxAttempts) {
      const transcript = await this.getTranscript(transcriptId);
      
      if (transcript.status === 'completed' || transcript.status === 'error') {
        return transcript;
      }

      await new Promise(resolve => setTimeout(resolve, 5000));
      attempts++;
    }

    throw new Error('Transcript processing timed out');
  }

  formatTimestamp(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }
}
