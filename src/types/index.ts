export interface TranscriptResponse {
  id: string;
  status: 'queued' | 'processing' | 'completed' | 'error';
  text: string;
  audio_url: string;
  summary?: string;
  chapters?: Chapter[];
  utterances?: Utterance[];
  error?: string;
  auto_chapters?: boolean;
  summarization?: boolean;
  speaker_labels?: boolean;
  punctuate?: boolean;
  format_text?: boolean;
}

export interface Chapter {
  gist: string;
  headline: string;
  start: number;
  end: number;
  summary: string;
}

export interface Utterance {
  confidence: number;
  end: number;
  speaker: string;
  start: number;
  text: string;
  words: Word[];
}

export interface Word {
  confidence: number;
  end: number;
  speaker?: string;
  start: number;
  text: string;
}

export interface UploadState {
  file: File | null;
  isUploading: boolean;
  uploadProgress: number;
  transcriptId: string | null;
  isProcessing: boolean;
  result: TranscriptResponse | null;
  error: string | null;
}

export interface SavedTranscript {
  id: string;
  filename: string;
  uploadDate: string;
  summary?: string;
  duration?: number;
}
