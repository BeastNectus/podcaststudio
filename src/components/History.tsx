'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Trash2, FileAudio } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SavedTranscript } from '@/types';
import { getSavedTranscripts, removeSavedTranscript, clearSavedTranscripts } from '@/lib/storage';
import { toast } from 'sonner';

interface HistoryProps {
  onSelectTranscript?: (id: string) => void;
}

export default function History({ onSelectTranscript }: HistoryProps) {
  const [transcripts, setTranscripts] = useState<SavedTranscript[]>([]);

  useEffect(() => {
    setTranscripts(getSavedTranscripts());
  }, []);

  const handleRemove = (id: string) => {
    removeSavedTranscript(id);
    setTranscripts(getSavedTranscripts());
    toast.success('Transcript removed from history');
  };

  const handleClearAll = () => {
    clearSavedTranscripts();
    setTranscripts([]);
    toast.success('History cleared');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (transcripts.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <FileAudio className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No History Yet</h3>
          <p className="text-muted-foreground">
            Your processed podcasts will appear here for easy access.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Recent Transcripts
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClearAll}
            className="text-red-500 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {transcripts.map((transcript, index) => (
            <motion.div
              key={transcript.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium mb-1 truncate pr-4">
                        {transcript.filename}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {formatDate(transcript.uploadDate)}
                      </p>
                      {transcript.summary && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {transcript.summary.slice(0, 100)}...
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      {onSelectTranscript && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onSelectTranscript(transcript.id)}
                        >
                          View
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleRemove(transcript.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
