import { NextRequest, NextResponse } from 'next/server';
import { AssemblyAIService } from '@/lib/assemblyai';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'AssemblyAI API key not configured' },
        { status: 500 }
      );
    }

    const { id: transcriptId } = await params;
    if (!transcriptId) {
      return NextResponse.json(
        { error: 'Transcript ID is required' },
        { status: 400 }
      );
    }

    const assemblyAI = new AssemblyAIService(apiKey);
    const transcript = await assemblyAI.getTranscript(transcriptId);

    return NextResponse.json({
      success: true,
      transcript
    });

  } catch (error) {
    console.error('Transcript API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch transcript status' },
      { status: 500 }
    );
  }
}
