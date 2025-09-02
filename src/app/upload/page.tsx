'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import FileUpload from '@/components/FileUpload';
import LoadingState from '@/components/LoadingState';
import { UploadState } from '@/types';
import { saveTranscriptToHistory } from '@/lib/storage';
import { toast } from 'sonner';

export default function UploadPage() {
  const router = useRouter();
  const [preferSummary, setPreferSummary] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    isUploading: false,
    uploadProgress: 0,
    transcriptId: null,
    isProcessing: false,
    result: null,
    error: null,
  });

  const handleFileSelect = (file: File) => {
    setUploadState(prev => ({
      ...prev,
      file,
      error: null,
    }));
  };

  const handleRemoveFile = () => {
    setUploadState(prev => ({
      ...prev,
      file: null,
      error: null,
    }));
  };

  const handleUploadAndProcess = async () => {
    if (!uploadState.file) return;

    try {
      setUploadState(prev => ({
        ...prev,
        isUploading: true,
        uploadProgress: 20,
        error: null,
      }));

      const formData = new FormData();
      formData.append('file', uploadState.file);
      formData.append('preferSummary', preferSummary.toString());

      const xhr = new XMLHttpRequest();
      
      const uploadPromise = new Promise<any>((resolve, reject) => {
        xhr.upload.addEventListener('progress', (event) => {
          if (event.lengthComputable) {
            const percentComplete = Math.round((event.loaded / event.total) * 40);
            setUploadState(prev => ({
              ...prev,
              uploadProgress: 20 + percentComplete,
            }));
          }
        });

        xhr.addEventListener('load', () => {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(new Error(`Upload failed: ${xhr.status}`));
          }
        });

        xhr.addEventListener('error', () => {
          reject(new Error('Upload failed'));
        });

        xhr.open('POST', '/api/upload');
        xhr.send(formData);
      });

      const uploadResult = await uploadPromise;

      if (!uploadResult.success) {
        throw new Error(uploadResult.error || 'Upload failed');
      }

      setUploadState(prev => ({
        ...prev,
        uploadProgress: 50,
        transcriptId: uploadResult.transcriptId || null,
        isProcessing: true,
        isUploading: false,
      }));

      const pollForCompletion = async (): Promise<void> => {
        const statusResponse = await fetch(`/api/transcript/${uploadResult.transcriptId}`);
        const statusResult = await statusResponse.json();

        if (!statusResponse.ok || !statusResult.success) {
          throw new Error(statusResult.error || 'Failed to check status');
        }

        const transcript = statusResult.transcript;

        if (transcript.status === 'processing' || transcript.status === 'queued') {
          setUploadState(prev => ({
            ...prev,
            uploadProgress: Math.min(prev.uploadProgress + 10, 90),
          }));
          
          setTimeout(pollForCompletion, 3000);
          return;
        }

        if (transcript.status === 'error') {
          throw new Error(transcript.error || 'Transcription failed');
        }

        let finalTranscript = transcript;
        
        saveTranscriptToHistory(finalTranscript, uploadState.file!.name);

        setUploadState(prev => ({
          ...prev,
          uploadProgress: 100,
          result: finalTranscript,
          isProcessing: false,
        }));

        toast.success('Podcast processed successfully!');

        setTimeout(() => {
          router.push(`/results/${finalTranscript.id}`);
        }, 1500);
      };

      await pollForCompletion();

    } catch (error) {
      console.error('Processing error:', error);
      setUploadState(prev => ({
        ...prev,
        isUploading: false,
        isProcessing: false,
        uploadProgress: 0,
        error: error instanceof Error ? error.message : 'An error occurred',
      }));
      toast.error('Failed to process podcast');
    }
  };

  const getLoadingStage = () => {
    if (uploadState.isUploading) return 'uploading';
    if (uploadState.isProcessing) return 'processing';
    return 'analyzing';
  };

  const isProcessing = uploadState.isUploading || uploadState.isProcessing;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8">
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
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Upload Your Podcast</h1>
            </div>
            <div className="text-right">
              <p className="text-xs sm:text-sm text-gray-400">Powered by</p>
              <p className="text-sm sm:text-base font-semibold text-white">John Mamanao</p>
            </div>
          </div>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {uploadState.result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6 sm:p-8">
                  <CheckCircle className="h-12 w-12 sm:h-16 sm:w-16 text-green-400 mx-auto mb-4" />
                  <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Processing Complete!</h2>
                  <p className="text-gray-300 mb-6 text-sm sm:text-base">
                    Your podcast has been successfully transcribed and analyzed.
                  </p>
                  <Button 
                    onClick={() => router.push(`/results/${uploadState.result!.id}`)}
                    size="lg"
                    className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none"
                  >
                    View Results
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {isProcessing && !uploadState.result && (
            <LoadingState 
              stage={getLoadingStage()} 
              progress={uploadState.uploadProgress}
            />
          )}

          {!isProcessing && !uploadState.result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white text-lg sm:text-xl">Select Your Audio File</CardTitle>
                </CardHeader>
                <CardContent>
                  <FileUpload
                    onFileSelect={handleFileSelect}
                    isUploading={uploadState.isUploading}
                    uploadProgress={uploadState.uploadProgress}
                    selectedFile={uploadState.file}
                    onRemoveFile={handleRemoveFile}
                    preferSummary={preferSummary}
                    onPreferenceChange={setPreferSummary}
                  />

                  {uploadState.error && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-lg backdrop-blur-sm"
                    >
                      <p className="text-red-300 text-sm">
                        {uploadState.error}
                      </p>
                    </motion.div>
                  )}

                  {uploadState.file && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-6"
                    >
                      <Button
                        onClick={handleUploadAndProcess}
                        size="lg"
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none"
                        disabled={isProcessing}
                      >
                        Process Podcast
                      </Button>
                    </motion.div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-3">What happens next?</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>• Your audio file will be securely uploaded to AssemblyAI</p>
                    <p>• AI will transcribe the speech with high accuracy</p>
                    <p>• Automatic summarization will extract key insights</p>
                    <p>• Chapters will be generated with timestamps</p>
                    <p>• Speaker labels will be identified throughout</p>
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <p className="text-xs text-blue-600 dark:text-blue-400">
                      <strong>Processing time:</strong> Typically 2-5 minutes depending on file size<br/>
                      <strong>File size limit:</strong> Up to 500MB supported
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
