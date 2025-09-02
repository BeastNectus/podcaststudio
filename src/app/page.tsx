'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Upload, 
  FileAudio, 
  Play, 
  Clock, 
  Sparkles, 
  AlertCircle, 
  Copy,
  Zap
} from 'lucide-react';
import { toast } from 'sonner';

interface ProcessingResult {
  id: string;
  status: string;
  summary?: string;
  chapters?: Array<{
    headline: string;
    summary: string;
    start: number;
  }>;
  transcript?: string;
  error?: string;
}

interface UsageStats {
  used: number;
  total: number;
  resetDate: string;
}

export default function PodcastStudio() {
  const [mounted, setMounted] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStage, setProcessingStage] = useState<'uploading' | 'transcribing' | 'analyzing' | 'complete'>('uploading');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessingResult | null>(null);
  const [processingMode, setProcessingMode] = useState<'summary' | 'chapters'>('summary');
  const [activeTab, setActiveTab] = useState('summary');
  const [usageStats, setUsageStats] = useState<UsageStats>({ used: 0, total: 3, resetDate: '' });
  const [isDragOver, setIsDragOver] = useState(false);

  useEffect(() => {
    setMounted(true);
    checkUsageStats();
  }, []);

  const checkUsageStats = async () => {
    try {
      const response = await fetch('/api/process');
      if (response.ok) {
        const data = await response.json();
        if (data.success && data.usage) {
          setUsageStats({ 
            used: data.usage.used, 
            total: data.usage.total, 
            resetDate: new Date().toDateString() 
          });
        }
      }
    } catch (error) {
      console.error('Failed to check usage stats:', error);
      setUsageStats({ used: 3, total: 3, resetDate: new Date().toDateString() });
    }
  };

  const canProcess = (): boolean => {
    return usageStats.used < usageStats.total;
  };

  const handleFileSelect = (file: File) => {
    if (!canProcess()) {
      toast.error(`Daily limit reached (${usageStats.total} uses). Try again tomorrow!`);
      return;
    }
    
    const maxSize = 100 * 1024 * 1024; // 100MB
    if (file.size > maxSize) {
      toast.error('File size must be less than 100MB');
      return;
    }
    
    const allowedTypes = ['audio/mpeg', 'audio/wav', 'audio/mp4', 'video/mp4'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please upload MP3, WAV, or MP4 files only');
      return;
    }
    
    setSelectedFile(file);
    setResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const processFile = async () => {
    if (!selectedFile || !canProcess()) return;

    setIsProcessing(true);
    setProgress(0);
    setProcessingStage('uploading');
    
    try {
      const formData = new FormData();
      formData.append('audio', selectedFile);
      formData.append('mode', processingMode);
      
      setProcessingStage('uploading');
      for (let i = 0; i <= 100; i += 20) {
        setProgress(i);
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      
      setProcessingStage('transcribing');
      setProgress(0);
      
      const response = await fetch('/api/process', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (!data.success) {
        if (response.status === 429) {
          toast.error('Daily limit reached! Server prevents further processing.');
          await checkUsageStats();
          return;
        }
        throw new Error(data.error || 'Processing failed');
      }
      
      setProcessingStage('analyzing');
      for (let i = 0; i <= 100; i += 10) {
        setProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      setResult(data.result);
      setProcessingStage('complete');
      toast.success('Processing complete!');
      
      await checkUsageStats();
      
    } catch (error: any) {
      console.error('Processing error:', error);
      toast.error(error.message || 'Processing failed. Please try again.');
      setResult({
        id: Date.now().toString(),
        status: 'error',
        error: error.message || 'Processing failed. Please try again.'
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col">
      <header className="border-b border-gray-700/30 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              className="flex items-center space-x-2 sm:space-x-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 sm:p-2 rounded-xl">
                <svg className="h-4 w-4 sm:h-6 sm:w-6 text-white" viewBox="0 0 32 32" fill="currentColor">
                  <rect x="13" y="6" width="6" height="12" rx="3" fill="currentColor"/>
                  <rect x="15" y="18" width="2" height="6" fill="currentColor"/>
                  <ellipse cx="16" cy="24" rx="4" ry="1.5" fill="currentColor"/>
                  <path d="M 20 10 Q 23 12 20 14" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
                  <path d="M 22 9 Q 26 12 22 15" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
                </svg>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  PodcastStudio
                </h1>
                <p className="text-xs sm:text-sm text-gray-400 hidden sm:block">Powered by AssemblyAI</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-2 sm:space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="text-right">
                <div className="text-xs sm:text-sm text-gray-400">Daily Usage</div>
                <div className="text-sm sm:text-base font-semibold">
                  <span className="hidden sm:inline">{usageStats.used}/{usageStats.total} uses today</span>
                  <span className="sm:hidden">{usageStats.used}/{usageStats.total}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-4 sm:py-6 lg:py-8 flex-1 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 h-full">
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="h-full"
            >
              <Card className="bg-gray-800/40 border-gray-700/40 backdrop-blur-md h-full flex flex-col">
                <CardHeader className="pb-3 sm:pb-4 flex-shrink-0">
                  <CardTitle className="text-white text-lg sm:text-xl lg:text-2xl flex items-center">
                    <Sparkles className="h-6 w-6 mr-3 text-yellow-400" />
                    Your Results
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col min-h-0">
                  {!selectedFile && !result && (
                    <div className="flex-1 flex items-center justify-center p-4">
                      <div className="text-center space-y-6 max-w-lg">
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                          <svg className="h-10 w-10 sm:h-12 sm:w-12 text-white" viewBox="0 0 32 32" fill="currentColor">
                            <rect x="13" y="6" width="6" height="12" rx="3" fill="currentColor"/>
                            <rect x="15" y="18" width="2" height="6" fill="currentColor"/>
                            <ellipse cx="16" cy="24" rx="4" ry="1.5" fill="currentColor"/>
                            <path d="M 20 10 Q 23 12 20 14" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
                            <path d="M 22 9 Q 26 12 22 15" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold text-white mb-4">
                            Upload Your Podcast
                          </h3>
                          <p className="text-base sm:text-lg text-gray-300 mb-6 leading-relaxed">
                            Turn hours of audio into minutes of insights with AI
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                            <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                              <div className="text-blue-400 font-semibold mb-2">📝 Smart Summary</div>
                              <div className="text-gray-400">Get key points and insights automatically</div>
                            </div>
                            <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
                              <div className="text-purple-400 font-semibold mb-2">📚 Auto Chapters</div>
                              <div className="text-gray-400">Organized sections with timestamps</div>
                            </div>
                            <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
                              <div className="text-green-400 font-semibold mb-2">📄 Full Text</div>
                              <div className="text-gray-400">Complete searchable transcript</div>
                            </div>
                          </div>
                        </div>
                        {!canProcess() && (
                          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
                            <p className="text-red-300 font-medium">Daily limit reached (3 uses)</p>
                            <p className="text-red-400 text-sm mt-1">Come back tomorrow for more processing!</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {selectedFile && !result && !isProcessing && (
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center space-y-6 max-w-md">
                        <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto">
                          <svg className="h-10 w-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                            <polyline points="14,2 14,8 20,8"/>
                            <circle cx="10" cy="15" r="2"/>
                            <path d="m8.5 17.5 1.5-1.5 1.5 1.5"/>
                          </svg>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white mb-3">File Ready!</h3>
                          <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                            <p className="text-green-400 font-medium text-sm mb-1">✓ {selectedFile.name}</p>
                            <p className="text-gray-400 text-sm">{formatFileSize(selectedFile.size)} • Ready to process</p>
                          </div>
                          <p className="text-gray-300 text-sm mb-6">
                            Your audio file is ready! Click below to start extracting insights.
                          </p>
                        </div>
                        <Button 
                          onClick={processFile}
                          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all duration-300 text-white font-semibold py-3 px-8"
                          size="lg"
                        >
                          <Play className="h-5 w-5 mr-2" />
                          Extract Insights
                        </Button>
                      </div>
                    </div>
                  )}

                  {isProcessing && (
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-center space-y-6 max-w-md w-full">
                        <div className="w-20 h-20 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center mx-auto relative">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          >
                            <svg className="h-10 w-10 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="3"/>
                              <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24"/>
                            </svg>
                          </motion.div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white mb-3">
                            {processingStage === 'uploading' && '🚀 Uploading your file...'}
                            {processingStage === 'transcribing' && '🎧 Converting speech to text...'}
                            {processingStage === 'analyzing' && '🧠 Extracting insights...'}
                          </h3>
                          <div className="w-full bg-gray-700 rounded-full h-4 mb-4 overflow-hidden">
                            <motion.div 
                              className="bg-gradient-to-r from-blue-500 to-purple-600 h-4 rounded-full relative"
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full"></div>
                            </motion.div>
                          </div>
                          <div className="space-y-2">
                            <p className="text-gray-300 text-sm font-medium">
                              {processingStage === 'uploading' && 'Securely uploading your audio file...'}
                              {processingStage === 'transcribing' && 'Our AI is listening and writing down every word...'}
                              {processingStage === 'analyzing' && 'Creating summary and organizing into chapters...'}
                            </p>
                            <p className="text-gray-400 text-xs">
                              This usually takes 2-5 minutes • Please don't close this page
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {result && (
                    <div className="flex-1 min-h-0">
                      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
                        <TabsList className="grid grid-cols-3 bg-gray-700/50 mb-3 sm:mb-4 flex-shrink-0">
                          <TabsTrigger value="summary" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm">
                            <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Summary</span>
                            <span className="sm:hidden">Sum</span>
                          </TabsTrigger>
                          <TabsTrigger value="chapters" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm">
                            <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Chapters</span>
                            <span className="sm:hidden">Ch</span>
                          </TabsTrigger>
                          <TabsTrigger value="transcript" className="data-[state=active]:bg-blue-600 text-xs sm:text-sm">
                            <FileAudio className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                            <span className="hidden sm:inline">Transcript</span>
                            <span className="sm:hidden">Text</span>
                          </TabsTrigger>
                        </TabsList>
                        
                        <TabsContent value="summary" className="mt-0 flex-1 min-h-0">
                          {result.summary ? (
                            <div className="space-y-4 sm:space-y-6 h-full flex flex-col">
                              <div className="flex justify-between items-center flex-shrink-0">
                                <motion.h3 
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="text-base sm:text-lg lg:text-xl font-bold text-white flex items-center"
                                >
                                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-lg mr-3">
                                    <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                  </div>
                                  AI-Powered Summary
                                </motion.h3>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => copyToClipboard(result.summary!)}
                                  className="bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-blue-500 transition-all duration-200 text-xs sm:text-sm"
                                >
                                  <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                  <span className="hidden sm:inline">Copy Summary</span>
                                  <span className="sm:hidden">Copy</span>
                                </Button>
                              </div>
                              
                              <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/50 to-gray-900/90 rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-700/50 backdrop-blur-sm flex-1 overflow-hidden"
                              >
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"></div>
                                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-yellow-500/10 to-orange-500/10 rounded-full blur-2xl"></div>
                                
                                <div className="relative overflow-y-auto h-full custom-scrollbar">
                                  <div className="prose prose-invert max-w-none">
                                    <div className="text-gray-200 leading-relaxed space-y-4 sm:space-y-6">
                                      {result.summary.split(/\n\s*\n/).filter(paragraph => paragraph.trim()).map((paragraph, index) => (
                                        <motion.div
                                          key={index}
                                          initial={{ opacity: 0, y: 10 }}
                                          animate={{ opacity: 1, y: 0 }}
                                          transition={{ delay: 0.3 + index * 0.1 }}
                                          className="group"
                                        >
                                          <div className="relative pl-6 sm:pl-8">
                                            {/* Bullet point */}
                                            <div className="absolute left-0 top-2 w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"></div>
                                            <div className="absolute left-0.5 top-2.5 w-1 h-1 bg-white rounded-full"></div>
                                            
                                            <p className="text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 text-gray-200 font-medium group-hover:text-white transition-colors duration-200">
                                              {paragraph.trim().split('\n').map((line, lineIndex) => (
                                                <span key={lineIndex} className="block mb-2 last:mb-0">
                                                  {line.trim()}
                                                </span>
                                              ))}
                                            </p>
                                          </div>
                                        </motion.div>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                
                                {/* Gradient fade at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-900/90 to-transparent pointer-events-none"></div>
                              </motion.div>
                            </div>
                          ) : (
                            <div className="text-center py-8 sm:py-12">
                              <AlertCircle className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-4" />
                              <p className="text-gray-400 text-sm sm:text-base">No summary available. Try processing with Summary mode.</p>
                            </div>
                          )}
                        </TabsContent>
                        
                        <TabsContent value="chapters" className="mt-0 flex-1 min-h-0">
                          {result.chapters ? (
                            <div className="space-y-4 sm:space-y-6 h-full flex flex-col">
                              <div className="flex justify-between items-center flex-shrink-0">
                                <motion.h3 
                                  initial={{ opacity: 0, x: -20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="text-base sm:text-lg lg:text-xl font-bold text-white flex items-center"
                                >
                                  <div className="bg-gradient-to-r from-blue-400 to-cyan-500 p-2 rounded-lg mr-3">
                                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                  </div>
                                  Smart Chapters
                                </motion.h3>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => copyToClipboard(result.chapters!.map(c => `${formatTime(c.start)} - ${c.headline}: ${c.summary}`).join('\n'))}
                                  className="bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-blue-500 transition-all duration-200 text-xs sm:text-sm"
                                >
                                  <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                  <span className="hidden sm:inline">Copy All</span>
                                  <span className="sm:hidden">Copy</span>
                                </Button>
                              </div>
                              
                              <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="space-y-3 sm:space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2"
                              >
                                {result.chapters.map((chapter, index) => (
                                  <motion.div 
                                    key={index} 
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    className="group relative bg-gradient-to-r from-gray-900/90 via-gray-800/50 to-gray-900/90 rounded-2xl p-4 sm:p-6 border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 backdrop-blur-sm overflow-hidden"
                                  >
                                    {/* Decorative gradient */}
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-full blur-xl group-hover:from-blue-500/20 transition-all duration-300"></div>
                                    
                                    <div className="relative">
                                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                                        <div className="flex items-start space-x-3 flex-1 pr-3">
                                          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-1.5 rounded-lg flex-shrink-0 mt-0.5">
                                            <div className="w-2 h-2 bg-white rounded-full"></div>
                                          </div>
                                          <h4 className="font-bold text-white text-sm sm:text-base lg:text-lg leading-tight group-hover:text-blue-100 transition-colors duration-200">
                                            {chapter.headline}
                                          </h4>
                                        </div>
                                        <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 px-3 py-1.5 rounded-xl flex-shrink-0">
                                          <span className="text-xs sm:text-sm font-medium text-blue-300">{formatTime(chapter.start)}</span>
                                        </div>
                                      </div>
                                      
                                      <div className="pl-8 sm:pl-10">
                                        <div className="text-gray-300 text-sm sm:text-base leading-relaxed">
                                          {chapter.summary.split(/\n\s*\n/).filter(paragraph => paragraph.trim()).map((paragraph, pIndex) => (
                                            <p key={pIndex} className="mb-3 last:mb-0 group-hover:text-gray-200 transition-colors duration-200">
                                              {paragraph.trim().split('\n').map((line, lineIndex) => (
                                                <span key={lineIndex} className="block mb-1 last:mb-0">
                                                  {line.trim()}
                                                </span>
                                              ))}
                                            </p>
                                          ))}
                                        </div>
                                      </div>
                                    </div>
                                  </motion.div>
                                ))}
                              </motion.div>
                            </div>
                          ) : (
                            <div className="text-center py-8 sm:py-12">
                              <AlertCircle className="h-10 w-10 sm:h-12 sm:w-12 text-yellow-400 mx-auto mb-4" />
                              <p className="text-gray-400 text-sm sm:text-base">No chapters available. Try processing with Chapters mode.</p>
                            </div>
                          )}
                        </TabsContent>
                        
                        <TabsContent value="transcript" className="mt-0 flex-1 min-h-0">
                          <div className="space-y-4 sm:space-y-6 h-full flex flex-col">
                            <div className="flex justify-between items-center flex-shrink-0">
                              <motion.h3 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="text-base sm:text-lg lg:text-xl font-bold text-white flex items-center"
                              >
                                <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-2 rounded-lg mr-3">
                                  <FileAudio className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                </div>
                                Full Transcript
                              </motion.h3>
                              {result.transcript && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => copyToClipboard(result.transcript!)}
                                  className="bg-gray-800/50 border-gray-600 hover:bg-gray-700/50 hover:border-green-500 transition-all duration-200 text-xs sm:text-sm"
                                >
                                  <Copy className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                                  <span className="hidden sm:inline">Copy Transcript</span>
                                  <span className="sm:hidden">Copy</span>
                                </Button>
                              )}
                            </div>
                            
                            <motion.div 
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="relative bg-gradient-to-br from-gray-900/90 via-gray-800/50 to-gray-900/90 rounded-2xl p-4 sm:p-6 lg:p-8 border border-gray-700/50 backdrop-blur-sm flex-1 overflow-hidden"
                            >
                              {/* Decorative elements */}
                              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-full blur-3xl"></div>
                              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-teal-500/10 to-green-500/10 rounded-full blur-2xl"></div>
                              
                              <div className="relative overflow-y-auto h-full custom-scrollbar">
                                <div className="text-gray-200 leading-relaxed text-sm sm:text-base lg:text-lg whitespace-pre-wrap font-mono">
                                  <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="relative"
                                  >
                                    {/* Quote marks */}
                                    <div className="absolute -left-2 -top-2 text-4xl text-green-400/30">"</div>
                                    <div className="pl-6">
                                      {result.transcript || 'No transcript available.'}
                                    </div>
                                    <div className="absolute -right-2 -bottom-2 text-4xl text-green-400/30">"</div>
                                  </motion.div>
                                </div>
                              </div>
                              
                              {/* Gradient fade at bottom */}
                              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-900/90 to-transparent pointer-events-none"></div>
                            </motion.div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <div className="space-y-4 sm:space-y-6 flex flex-col h-full overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-shrink-0"
            >
              <Card className="bg-gray-800/40 border-gray-700/40 backdrop-blur-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-base sm:text-lg flex items-center">
                    <Upload className="h-5 w-5 mr-2 text-blue-400" />
                    Step 1: Choose Your Audio
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div 
                    className={`border-2 border-dashed rounded-xl p-6 text-center transition-all duration-300 cursor-pointer ${
                      isDragOver 
                        ? 'border-blue-400 bg-blue-500/10 transform scale-105' 
                        : canProcess() 
                          ? 'border-gray-600 hover:border-gray-500 hover:bg-gray-700/20' 
                          : 'border-gray-700 opacity-50 cursor-not-allowed'
                    }`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onClick={() => {
                      if (canProcess()) {
                        const input = document.createElement('input');
                        input.type = 'file';
                        input.accept = '.mp3,.wav,.mp4';
                        input.onchange = (e) => {
                          const files = (e.target as HTMLInputElement).files;
                          if (files && files[0]) {
                            handleFileSelect(files[0]);
                          }
                        };
                        input.click();
                      }
                    }}
                  >
                    <motion.div
                      animate={isDragOver ? { scale: 1.1 } : { scale: 1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Upload className="h-8 w-8 mx-auto mb-3 text-gray-400" />
                      <div className="text-sm">
                        {canProcess() ? (
                          <>
                            <p className="text-white mb-2 font-medium">
                              {isDragOver ? 'Drop your file here!' : 'Drag & drop or click to browse'}
                            </p>
                            <p className="text-gray-400">Supports MP3, WAV, MP4 files</p>
                            <p className="text-xs text-gray-500 mt-2">Max size: 100MB</p>
                          </>
                        ) : (
                          <div>
                            <p className="text-gray-400 font-medium mb-1">Daily limit reached</p>
                            <p className="text-xs text-gray-500">You've used all 3 free uses today</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </div>
                  
                  {selectedFile && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-sm text-green-300 font-medium">File selected</span>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedFile(null)}
                          className="text-gray-400 hover:text-white h-6 w-6 p-0"
                        >
                          ×
                        </Button>
                      </div>
                      <p className="text-xs text-green-400 mt-1 truncate">{selectedFile.name}</p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gray-800/40 border-gray-700/40 backdrop-blur-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-base sm:text-lg">Processing Mode</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={processingMode === 'summary' ? 'default' : 'outline'}
                      className={`${
                        processingMode === 'summary'
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'border-gray-600 hover:bg-gray-700/50'
                      } text-xs sm:text-sm`}
                      onClick={() => setProcessingMode('summary')}
                    >
                      <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      Summary
                    </Button>
                    <Button
                      variant={processingMode === 'chapters' ? 'default' : 'outline'}
                      className={`${
                        processingMode === 'chapters'
                          ? 'bg-blue-600 hover:bg-blue-700'
                          : 'border-gray-600 hover:bg-gray-700/50'
                      } text-xs sm:text-sm`}
                      onClick={() => setProcessingMode('chapters')}
                    >
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      Chapters
                    </Button>
                  </div>
                  <div className="text-xs text-gray-400">
                    {processingMode === 'summary' 
                      ? 'Generate AI-powered summary with key insights'
                      : 'Auto-detect chapters with timestamps and summaries'
                    }
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-shrink-0"
            >
              <Card className="bg-gray-800/40 border-gray-700/40 backdrop-blur-md">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-base sm:text-lg flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                    Daily Credits
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 text-sm">Files processed today</span>
                      <span className="text-white font-bold text-lg">
                        {usageStats.used}/{usageStats.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                      <motion.div 
                        className={`h-3 rounded-full transition-all duration-500 ${
                          usageStats.used >= usageStats.total 
                            ? 'bg-gradient-to-r from-red-500 to-red-600' 
                            : 'bg-gradient-to-r from-green-500 to-blue-600'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${(usageStats.used / usageStats.total) * 100}%` }}
                      />
                    </div>
                    <div className={`text-xs font-medium ${
                      usageStats.used >= usageStats.total ? 'text-red-400' : 'text-green-400'
                    }`}>
                      {usageStats.used >= usageStats.total 
                        ? '🔄 Resets tomorrow at midnight!' 
                        : `🎉 ${usageStats.total - usageStats.used} more free uses today!`
                      }
                    </div>
                    {usageStats.used >= usageStats.total && (
                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 text-center">
                        <p className="text-blue-300 text-xs font-medium">Want unlimited processing?</p>
                        <p className="text-blue-400 text-xs mt-1">Upgrade to Pro for $9.99/month</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      <footer className="border-t border-gray-700/30 bg-gray-900/50 backdrop-blur-md text-white py-3 sm:py-4 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:justify-between sm:items-center">
            <div className="flex flex-col space-y-1 sm:space-y-0 sm:flex-row sm:items-center sm:space-x-4 text-xs sm:text-sm">
              <div className="flex items-center space-x-2">
                <span>© {new Date().getFullYear()} PodcastStudio. All rights reserved.</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-300">
                <span>Created by</span>
                <span className="font-semibold">John Mamanao</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">Software Developer</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm">
              <a 
                href="/privacy" 
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a 
                href="/terms" 
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </a>
              <a 
                href="/cookies" 
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
