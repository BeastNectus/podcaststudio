'use server';

import { AssemblyAIService } from '@/lib/assemblyai';
import { TranscriptResponse } from '@/types';

export async function uploadAndTranscribe(formData: FormData) {
  try {
    const file = formData.get('file') as File;
    
    if (!file) {
      throw new Error('No file provided');
    }

    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey) {
      throw new Error('AssemblyAI API key not configured');
    }

    const assemblyAI = new AssemblyAIService(apiKey);

    // Upload file to AssemblyAI
    const audioUrl = await assemblyAI.uploadFile(file);

    // Create transcript job
    const transcriptId = await assemblyAI.createTranscript(audioUrl);

    return { success: true, transcriptId };
  } catch (error) {
    console.error('Upload and transcribe error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'An error occurred' 
    };
  }
}

export async function getTranscriptStatus(transcriptId: string) {
  try {
    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey) {
      throw new Error('AssemblyAI API key not configured');
    }

    const assemblyAI = new AssemblyAIService(apiKey);
    const transcript = await assemblyAI.getTranscript(transcriptId);

    return { success: true, transcript };
  } catch (error) {
    console.error('Get transcript status error:', error);
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'An error occurred',
      transcript: null
    };
  }
}

export async function pollTranscriptUntilComplete(transcriptId: string): Promise<TranscriptResponse> {
  const apiKey = process.env.ASSEMBLYAI_API_KEY;
  if (!apiKey) {
    throw new Error('AssemblyAI API key not configured');
  }

  const assemblyAI = new AssemblyAIService(apiKey);
  return await assemblyAI.pollTranscript(transcriptId);
}
