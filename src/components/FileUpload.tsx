'use client';

import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { Upload, File, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { validateAudioFile, formatFileSize } from '@/lib/utils-custom';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isUploading: boolean;
  uploadProgress: number;
  selectedFile: File | null;
  onRemoveFile: () => void;
  preferSummary: boolean;
  onPreferenceChange: (preferSummary: boolean) => void;
}

export default function FileUpload({
  onFileSelect,
  isUploading,
  uploadProgress,
  selectedFile,
  onRemoveFile,
  preferSummary,
  onPreferenceChange,
}: FileUploadProps) {
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      const validation = validateAudioFile(file);
      if (!validation.valid) {
        setError(validation.error!);
        return;
      }

      setError(null);
      onFileSelect(file);
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav'],
      'video/*': ['.mp4'],
    },
    multiple: false,
    disabled: isUploading,
  });

  if (selectedFile) {
    return (
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <File className="h-8 w-8 text-blue-500" />
            <div>
              <p className="font-medium">{selectedFile.name}</p>
              <p className="text-sm text-muted-foreground">
                {formatFileSize(selectedFile.size)}
              </p>
            </div>
          </div>
          {!isUploading && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onRemoveFile}
              className="text-red-500 hover:text-red-700"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        {isUploading && (
          <div className="mt-4">
            <div className="flex justify-between text-sm mb-2">
              <span>Processing...</span>
              <span>{uploadProgress}%</span>
            </div>
            <Progress value={uploadProgress} className="w-full" />
          </div>
        )}
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      {/* Cost-saving preference toggle */}
      <Card className="p-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-blue-900 dark:text-blue-100">💰 Cost Optimization</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300">Choose your priority to minimize costs (single feature only)</p>
          </div>
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="feature-preference"
                checked={!preferSummary}
                onChange={() => onPreferenceChange(false)}
                className="text-blue-600"
              />
              <span className="text-sm font-medium">📖 Chapters</span>
              <span className="text-xs text-green-600 dark:text-green-400">~$0.35/hr</span>
            </label>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="radio"
                name="feature-preference"
                checked={preferSummary}
                onChange={() => onPreferenceChange(true)}
                className="text-blue-600"
              />
              <span className="text-sm font-medium">📝 Summary</span>
              <span className="text-xs text-green-600 dark:text-green-400">~$0.30/hr</span>
            </label>
          </div>
        </div>
        <div className="mt-2 text-xs text-blue-600 dark:text-blue-400">
          💡 Summary mode is cheapest • Previously: ~$0.66/hr (dual transcripts) • Now: 50-70% savings!
        </div>
      </Card>

      <Card
        {...getRootProps()}
        className={`p-8 border-2 border-dashed cursor-pointer transition-colors ${
          isDragActive
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
            : 'border-gray-300 hover:border-gray-400 dark:border-gray-600'
        }`}
      >
        <input {...getInputProps()} />
        <div className="text-center">
          <motion.div
            animate={{ scale: isDragActive ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mb-4"
          >
            <Upload className="h-12 w-12 text-gray-400 mx-auto" />
          </motion.div>
          
          <h3 className="text-lg font-semibold mb-2">
            {isDragActive ? 'Drop your podcast here!' : 'Upload your podcast'}
          </h3>
          
          <p className="text-muted-foreground mb-4">
            Drag and drop your audio file here, or click to browse
          </p>
          
          <Button variant="outline" className="mb-4">
            Choose File
          </Button>
          
          <p className="text-xs text-muted-foreground">
            Supports MP3, WAV, and MP4 files (max 500MB)
          </p>
        </div>
      </Card>
      
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3 bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-lg"
        >
          <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
        </motion.div>
      )}
    </motion.div>
  );
}
