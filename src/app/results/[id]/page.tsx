'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Results from '@/components/Results';
import LoadingState from '@/components/LoadingState';
import { TranscriptResponse } from '@/types';
import { toast } from 'sonner';

export default function ResultsPage() {
  const params = useParams();
  const transcriptId = params.id as string;
  
  const [transcript, setTranscript] = useState<TranscriptResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filename, setFilename] = useState<string>('Unknown file');

  const loadTranscript = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/transcript/${transcriptId}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to load transcript');
      }

      const transcript = result.transcript;

      if (transcript.status === 'processing' || transcript.status === 'queued') {
        // Still processing, show loading state
        setTimeout(loadTranscript, 3000); // Poll every 3 seconds
        return;
      }

      if (transcript.status === 'error') {
        throw new Error(transcript.error || 'Transcription failed');
      }

      setTranscript(transcript);
      
      // Try to get filename from local storage or use a default
      const savedTranscripts = JSON.parse(localStorage.getItem('podcast_summaries') || '[]');
      const savedItem = savedTranscripts.find((item: { id: string; filename: string }) => item.id === transcriptId);
      if (savedItem) {
        setFilename(savedItem.filename);
      }

    } catch (error) {
      console.error('Load transcript error:', error);
      setError(error instanceof Error ? error.message : 'An error occurred');
      toast.error('Failed to load transcript');
    } finally {
      setLoading(false);
    }
  }, [transcriptId]);

  useEffect(() => {
    if (transcriptId) {
      loadTranscript();
    }
  }, [transcriptId, loadTranscript]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <LoadingState stage="processing" progress={75} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 sm:p-8 text-center">
                  <div className="text-red-400 text-4xl sm:text-6xl mb-4">⚠️</div>
                  <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Error Loading Results</h2>
                  <p className="text-gray-300 mb-6 text-sm sm:text-base">{error}</p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={loadTranscript} className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Try Again
                    </Button>
                    <Link href="/upload">
                      <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                        Upload New File
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  if (!transcript) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
        
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="flex items-center mb-8">
            <Link href="/">
              <Button variant="ghost" size="sm" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 sm:p-8 text-center">
                <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Transcript Not Found</h2>
                <p className="text-gray-300 mb-6 text-sm sm:text-base">
                  The requested transcript could not be found.
                </p>
                <Link href="/upload">
                  <Button className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">Upload New File</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header - Mobile responsive */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="w-fit bg-white/10 hover:bg-white/20 text-white border-white/20">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Results</h1>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/upload">
                <Button variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20">
                  Upload Another
                </Button>
              </Link>
              {/* Brand signature - mobile responsive */}
              <div className="text-right">
                <p className="text-xs text-gray-400">Powered by</p>
                <p className="text-sm font-semibold text-white">John Mamanao</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <div className="max-w-6xl mx-auto">
          <Results result={transcript} filename={filename} />
        </div>
      </div>
    </div>
  );
}
