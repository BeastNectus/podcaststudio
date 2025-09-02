'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Loader2, FileAudio, Brain, Sparkles } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface LoadingStateProps {
  stage: 'uploading' | 'processing' | 'analyzing';
  progress: number;
}

export default function LoadingState({ stage, progress }: LoadingStateProps) {
  const stages = {
    uploading: {
      icon: FileAudio,
      title: 'Uploading your podcast...',
      description: 'Securely transferring your audio file',
    },
    processing: {
      icon: Brain,
      title: 'Transcribing audio...',
      description: 'AI is converting speech to text',
    },
    analyzing: {
      icon: Sparkles,
      title: 'Generating insights...',
      description: 'Creating summary and chapters',
    },
  };

  const currentStage = stages[stage];
  const Icon = currentStage.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-center items-center min-h-[400px]"
    >
      <Card className="w-full max-w-md">
        <CardContent className="p-8 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="mx-auto mb-6"
          >
            <div className="relative">
              <Icon className="h-16 w-16 text-blue-500 mx-auto" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0"
              >
                <Loader2 className="h-16 w-16 text-blue-300 animate-spin mx-auto" />
              </motion.div>
            </div>
          </motion.div>

          <h3 className="text-xl font-semibold mb-2">{currentStage.title}</h3>
          <p className="text-muted-foreground mb-6">{currentStage.description}</p>

          <div className="space-y-3">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">{progress}% complete</p>
          </div>

          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-6"
          >
            <p className="text-xs text-muted-foreground">
              This may take a few minutes depending on the file size...
            </p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
