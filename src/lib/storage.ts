import { SavedTranscript, TranscriptResponse } from '@/types';

const STORAGE_KEY = 'podcast_summaries';

export function saveTranscriptToHistory(transcript: TranscriptResponse, filename: string): void {
  const savedData: SavedTranscript = {
    id: transcript.id,
    filename,
    uploadDate: new Date().toISOString(),
    summary: transcript.summary,
  };

  const existing = getSavedTranscripts();
  const updated = [savedData, ...existing.filter(item => item.id !== transcript.id)];
  
  // Keep only the last 10 items
  const limited = updated.slice(0, 10);
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(limited));
}

export function getSavedTranscripts(): SavedTranscript[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function clearSavedTranscripts(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function removeSavedTranscript(id: string): void {
  const existing = getSavedTranscripts();
  const filtered = existing.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}
