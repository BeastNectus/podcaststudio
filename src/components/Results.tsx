'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Copy, 
  Download, 
  Share2, 
  Clock, 
  FileText, 
  MessageCircle,
  CheckCircle,
  Twitter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { TranscriptResponse } from '@/types';
import { formatTimestamp, copyToClipboard, downloadAsText, generateTweetThread } from '@/lib/utils-custom';
import { toast } from 'sonner';

interface ResultsProps {
  result: TranscriptResponse;
  filename: string;
}

export default function Results({ result, filename }: ResultsProps) {
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const handleCopy = async (text: string, key: string) => {
    try {
      await copyToClipboard(text);
      setCopiedStates(prev => ({ ...prev, [key]: true }));
      toast.success('Copied to clipboard!');
      setTimeout(() => {
        setCopiedStates(prev => ({ ...prev, [key]: false }));
      }, 2000);
    } catch {
      toast.error('Failed to copy to clipboard');
    }
  };

  const handleDownload = (content: string, type: string) => {
    const timestamp = new Date().toISOString().split('T')[0];
    const baseFilename = filename.replace(/\.[^/.]+$/, '');
    downloadAsText(content, `${baseFilename}-${type}-${timestamp}.txt`);
    toast.success(`${type} downloaded successfully!`);
  };

  const handleShare = async () => {
    const url = window.location.href;
    try {
      await copyToClipboard(url);
      toast.success('Share link copied to clipboard!');
    } catch {
      toast.error('Failed to copy share link');
    }
  };

  const generateTweets = () => {
    if (!result.summary || !result.chapters) return;
    
    const tweets = generateTweetThread(result.summary, result.chapters);
    const tweetText = tweets.join('\n\n');
    
    handleCopy(tweetText, 'tweets');
  };

  const formatSummaryAsBullets = (summary: string) => {
    if (!summary) return '';
    
    // If summary already has bullet points, return as is
    if (summary.includes('•') || summary.includes('-')) {
      return summary;
    }
    
    // Split into sentences and format as bullets
    const sentences = summary.split('. ').filter(s => s.trim());
    return sentences.map(sentence => `• ${sentence.trim()}${sentence.endsWith('.') ? '' : '.'}`).join('\n');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-2xl mb-2">🎙️ Analysis Complete</CardTitle>
              <p className="text-muted-foreground">{filename}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Results Tabs */}
      <Tabs defaultValue="summary" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="summary" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Summary
          </TabsTrigger>
          <TabsTrigger value="chapters" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Chapters
          </TabsTrigger>
          <TabsTrigger value="transcript" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            Transcript
          </TabsTrigger>
        </TabsList>

        {/* Summary Tab */}
        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Key Takeaways</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(result.summary || '', 'summary')}
                  >
                    {copiedStates.summary ? (
                      <CheckCircle className="h-4 w-4 mr-2" />
                    ) : (
                      <Copy className="h-4 w-4 mr-2" />
                    )}
                    {copiedStates.summary ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownload(result.summary || '', 'summary')}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={generateTweets}
                  >
                    <Twitter className="h-4 w-4 mr-2" />
                    Tweet Thread
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="prose dark:prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm leading-relaxed">
                  {formatSummaryAsBullets(result.summary || 'No summary available')}
                </pre>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Chapters Tab */}
        <TabsContent value="chapters" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">
              {result.chapters?.length || 0} Chapters
            </h3>
            {result.chapters && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const chaptersText = result.chapters
                    ?.map(
                      (chapter, index) =>
                        `Chapter ${index + 1}: ${chapter.headline}\n` +
                        `Time: ${formatTimestamp(chapter.start)} - ${formatTimestamp(chapter.end)}\n` +
                        `Summary: ${chapter.summary}\n\n`
                    )
                    .join('');
                  handleDownload(chaptersText || '', 'chapters');
                }}
              >
                <Download className="h-4 w-4 mr-2" />
                Download Chapters
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {result.chapters?.map((chapter, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="secondary">
                        Chapter {index + 1}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {formatTimestamp(chapter.start)} - {formatTimestamp(chapter.end)}
                      </span>
                    </div>
                    <h4 className="font-semibold mb-2">{chapter.headline}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{chapter.gist}</p>
                    {chapter.summary && (
                      <p className="text-sm">{chapter.summary}</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )) || (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-muted-foreground">No chapters available</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Transcript Tab */}
        <TabsContent value="transcript" className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Full Transcript</h3>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(result.text || '', 'transcript')}
              >
                {copiedStates.transcript ? (
                  <CheckCircle className="h-4 w-4 mr-2" />
                ) : (
                  <Copy className="h-4 w-4 mr-2" />
                )}
                {copiedStates.transcript ? 'Copied!' : 'Copy'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(result.text || '', 'transcript')}
              >
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <Card>
            <CardContent className="p-4">
              {result.utterances && result.utterances.length > 0 ? (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {result.utterances.map((utterance, index) => (
                    <div key={index} className="border-l-2 border-blue-200 pl-4">
                      <div className="flex justify-between items-center mb-1">
                        <Badge variant="outline" className="text-xs">
                          {utterance.speaker || `Speaker ${index + 1}`}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatTimestamp(utterance.start)}
                        </span>
                      </div>
                      <p className="text-sm">{utterance.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="max-h-96 overflow-y-auto">
                  <Textarea
                    value={result.text || 'No transcript available'}
                    readOnly
                    className="min-h-96 border-none resize-none focus:ring-0"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
