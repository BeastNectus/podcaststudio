import { NextRequest, NextResponse } from 'next/server';
import { AssemblyAIService } from '@/lib/assemblyai';

// Configure the API route to handle large files
export const runtime = 'nodejs';
export const maxDuration = 300; // 5 minutes timeout for long uploads

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.ASSEMBLYAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'AssemblyAI API key not configured' },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      );
    }

    // Validate file size (500MB limit)
    const maxSize = 500 * 1024 * 1024; // 500MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File size exceeds 500MB limit' },
        { status: 413 }
      );
    }

    // Validate file type
    const validTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/mp4', 'video/mp4'];
    if (!validTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|mp4)$/i)) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload MP3, WAV, or MP4 files.' },
        { status: 400 }
      );
    }

    const assemblyAI = new AssemblyAIService(apiKey);

    console.log('Starting file upload to AssemblyAI...');
    
    // Upload file to AssemblyAI
    const audioUrl = await assemblyAI.uploadFile(file);
    
    console.log('File uploaded successfully. Audio URL:', audioUrl);

    // Get user preference from form data (default to chapters for better value)
    const preferSummary = formData.get('preferSummary') === 'true';

    // Create single cost-optimized transcript 
    console.log('Creating cost-optimized transcript...');
    const transcriptId = await assemblyAI.createEnhancedTranscript(audioUrl, preferSummary);
    
    console.log('💰 Cost-optimized transcript created with ID:', transcriptId);

    return NextResponse.json({
      success: true,
      transcriptId,
      message: 'File uploaded with cost-optimized processing'
    });

  } catch (error) {
    console.error('Upload API error:', error);
    
    // Handle specific error types
    if (error instanceof Error) {
      if (error.message.includes('413') || error.message.includes('too large')) {
        return NextResponse.json(
          { error: 'File too large. Please upload a file smaller than 500MB.' },
          { status: 413 }
        );
      }
      
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          { error: 'Upload timeout. Please try with a smaller file.' },
          { status: 408 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Upload failed. Please try again.' },
      { status: 500 }
    );
  }
}
