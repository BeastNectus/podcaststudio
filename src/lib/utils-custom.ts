import { Chapter } from '@/types';

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  }
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function formatTimestamp(milliseconds: number): string {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function generateTweetThread(summary: string, chapters: Chapter[]): string[] {
  const tweets = [];
  
  // First tweet - intro
  tweets.push(`🎙️ Just summarized an amazing podcast! Here are the key insights: (1/${chapters.length + 2})`);
  
  // Summary tweet
  tweets.push(`📝 TL;DR: ${summary.slice(0, 240)} (2/${chapters.length + 2})`);
  
  // Chapter tweets
  chapters.forEach((chapter, index) => {
    const tweetText = `${index + 1}. ${chapter.headline}: ${chapter.gist}`.slice(0, 240);
    tweets.push(`${tweetText} (${index + 3}/${chapters.length + 2})`);
  });
  
  return tweets;
}

export function downloadAsText(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}

export function validateAudioFile(file: File): { valid: boolean; error?: string } {
  const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/mp4', 'video/mp4'];
  const maxSize = 500 * 1024 * 1024; // 500MB

  if (!validTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|mp4)$/i)) {
    return { valid: false, error: 'Please upload an MP3, WAV, or MP4 file.' };
  }

  if (file.size > maxSize) {
    return { 
      valid: false, 
      error: `File size (${(file.size / (1024 * 1024)).toFixed(1)}MB) exceeds the 500MB limit. Please try a smaller file.` 
    };
  }

  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
