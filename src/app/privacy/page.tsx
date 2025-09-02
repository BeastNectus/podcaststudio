'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Eye, Lock, Database } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Header */}
      <header className="border-b border-gray-700/30 bg-gray-900/50 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link 
              href="/" 
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to PodcastStudio</span>
            </Link>
            <div className="h-4 w-px bg-gray-600"></div>
            <h1 className="text-xl font-bold text-white">Privacy Policy</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Hero Section */}
          <div className="text-center space-y-4 py-8">
            <div className="flex justify-center">
              <div className="bg-blue-500/20 p-4 rounded-full">
                <Shield className="h-12 w-12 text-blue-400" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              We take your privacy seriously. This policy explains how we collect, use, and protect your personal information.
            </p>
            <p className="text-sm text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="bg-gray-800/40 rounded-xl p-8 border border-gray-700/40 space-y-8">
            
            {/* Information We Collect */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Database className="h-6 w-6 text-blue-400" />
                <h2 className="text-2xl font-semibold text-white">Information We Collect</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">Audio Files and Transcripts</h3>
                <p>
                  When you upload audio files to our service, we temporarily process them using AssemblyAI's transcription service. 
                  We do not permanently store your audio files on our servers. Transcripts, summaries, and chapter data are processed 
                  and returned to you, but are not saved to our database.
                </p>
                
                <h3 className="text-lg font-medium text-white mt-6">Usage Data</h3>
                <p>
                  We collect basic usage statistics including your IP address and browser information to enforce daily usage limits 
                  and prevent abuse. This data is stored temporarily in server memory and is not persisted to permanent storage.
                </p>

                <h3 className="text-lg font-medium text-white mt-6">Local Storage</h3>
                <p>
                  Our application uses your browser's local storage to save your processing history for your convenience. 
                  This data remains on your device and is never transmitted to our servers.
                </p>
              </div>
            </section>

            {/* How We Use Information */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Eye className="h-6 w-6 text-green-400" />
                <h2 className="text-2xl font-semibold text-white">How We Use Your Information</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <ul className="list-disc list-inside space-y-2">
                  <li>To process your audio files and provide transcription and analysis services</li>
                  <li>To enforce daily usage limits and maintain service quality</li>
                  <li>To improve our service performance and reliability</li>
                  <li>To prevent abuse and unauthorized access</li>
                </ul>
                <p className="text-sm text-gray-400 mt-4">
                  We do not use your data for marketing purposes, sell your information to third parties, 
                  or use your content to train AI models.
                </p>
              </div>
            </section>

            {/* Data Protection */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Lock className="h-6 w-6 text-purple-400" />
                <h2 className="text-2xl font-semibold text-white">Data Protection</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">Security Measures</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>All data transmission is encrypted using HTTPS</li>
                  <li>Audio files are processed in real-time and not stored permanently</li>
                  <li>Server-side rate limiting prevents unauthorized usage</li>
                  <li>Regular security audits and updates</li>
                </ul>

                <h3 className="text-lg font-medium text-white mt-6">Third-Party Services</h3>
                <p>
                  We use AssemblyAI for audio transcription services. Your audio files are sent to AssemblyAI for processing 
                  and are subject to their privacy policy. AssemblyAI does not store your data after processing is complete.
                </p>
              </div>
            </section>

            {/* Your Rights */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Your Rights</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Clear your local storage data at any time through your browser settings</li>
                  <li>Request information about data processing activities</li>
                  <li>Report any privacy concerns or data protection issues</li>
                  <li>Discontinue use of the service at any time</li>
                </ul>
              </div>
            </section>

            {/* Contact Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Contact Us</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  If you have any questions about this Privacy Policy or our data practices, 
                  please contact us through GitHub:
                </p>
                <p className="mt-2">
                  <a 
                    href="https://github.com/BeastNectus" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    github.com/BeastNectus
                  </a>
                </p>
              </div>
            </section>

            {/* Updates */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Policy Updates</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time. Any changes will be posted on this page 
                  with an updated revision date. We encourage you to review this policy periodically.
                </p>
              </div>
            </section>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
