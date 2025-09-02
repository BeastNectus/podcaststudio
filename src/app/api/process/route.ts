import { NextRequest, NextResponse } from 'next/server';
import { AssemblyAIService } from '@/lib/assemblyai';

const rateLimitStore = new Map<string, { count: number; resetTime: number }>();

setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitStore.entries()) {
    if (now > value.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 60000);

function getRateLimitKey(request: NextRequest): string {
  const forwardedFor = request.headers.get('x-forwarded-for');
  const realIp = request.headers.get('x-real-ip');
  const ip = forwardedFor?.split(',')[0] || realIp || 'unknown';
  const userAgent = request.headers.get('user-agent') || 'unknown';
  
  const combined = `${ip}-${userAgent}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    const char = combined.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const dailyResetTime = new Date().setHours(24, 0, 0, 0);
  
  if (!rateLimitStore.has(key)) {
    rateLimitStore.set(key, { count: 1, resetTime: dailyResetTime });
    return true;
  }
  
  const entry = rateLimitStore.get(key)!;
  
  if (now > entry.resetTime) {
    rateLimitStore.set(key, { count: 1, resetTime: dailyResetTime });
    return true;
  }
  
  if (entry.count >= 3) {
    return false;
  }
  
  entry.count++;
  return true;
}

function getRateLimitInfo(key: string): { used: number; total: number; resetTime: number } {
  const now = Date.now();
  const dailyResetTime = new Date().setHours(24, 0, 0, 0);
  
  if (!rateLimitStore.has(key)) {
    return { used: 0, total: 3, resetTime: dailyResetTime };
  }
  
  const entry = rateLimitStore.get(key)!;
  
  if (now > entry.resetTime) {
    rateLimitStore.delete(key);
    return { used: 0, total: 3, resetTime: dailyResetTime };
  }
  
  return { used: entry.count, total: 3, resetTime: entry.resetTime };
}

export async function GET(request: NextRequest) {
  try {
    const rateLimitKey = getRateLimitKey(request);
    const usageInfo = getRateLimitInfo(rateLimitKey);
    
    return NextResponse.json({
      success: true,
      usage: usageInfo
    });
  } catch (error: any) {
    console.error('Usage check error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to check usage' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const rateLimitKey = getRateLimitKey(request);
    if (!checkRateLimit(rateLimitKey)) {
      return NextResponse.json(
        { success: false, error: 'Daily limit of 3 uses exceeded. Please try again tomorrow.' },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('audio') as File;
    const mode = formData.get('mode') as 'summary' | 'chapters';
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No audio file provided' },
        { status: 400 }
      );
    }

    if (!mode || !['summary', 'chapters'].includes(mode)) {
      return NextResponse.json(
        { success: false, error: 'Invalid processing mode' },
        { status: 400 }
      );
    }

    const maxSize = 100 * 1024 * 1024;
    if (file.size > maxSize) {
      return NextResponse.json(
        { success: false, error: 'File size must be less than 100MB' },
        { status: 400 }
      );
    }

    const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'video/mp4'];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { success: false, error: 'Please upload MP3, WAV, or MP4 files only' },
        { status: 400 }
      );
    }

    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'AssemblyAI API key not configured' },
        { status: 500 }
      );
    }

    const assemblyAI = new AssemblyAIService(apiKey);
    
    const audioUrl = await assemblyAI.uploadFile(file);
    
    const transcriptId = await assemblyAI.createEnhancedTranscript(audioUrl, mode === 'summary');
    
    const result = await assemblyAI.pollTranscript(transcriptId);

    return NextResponse.json({
      success: true,
      result: {
        id: result.id,
        status: result.status,
        summary: result.summary,
        chapters: result.chapters,
        transcript: result.text,
        error: result.error
      }
    });

  } catch (error: any) {
    console.error('Processing error:', error);
    
    if (error.message?.includes('Daily limit') || error.message?.includes('rate limit')) {
      return NextResponse.json(
        { success: false, error: 'Daily usage limit reached. Please try again tomorrow.' },
        { status: 429 }
      );
    }
    
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to process audio file' },
      { status: 500 }
    );
  }
}
