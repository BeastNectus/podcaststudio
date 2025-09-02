'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText, Users, AlertTriangle, Scale } from 'lucide-react';
import Link from 'next/link';

export default function TermsOfService() {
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
            <h1 className="text-xl font-bold text-white">Terms of Service</h1>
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
              <div className="bg-green-500/20 p-4 rounded-full">
                <FileText className="h-12 w-12 text-green-400" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Please read these terms carefully before using PodcastStudio. By using our service, you agree to these terms.
            </p>
            <p className="text-sm text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="bg-gray-800/40 rounded-xl p-8 border border-gray-700/40 space-y-8">
            
            {/* Agreement */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Scale className="h-6 w-6 text-blue-400" />
                <h2 className="text-2xl font-semibold text-white">Agreement to Terms</h2>
              </div>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  By accessing and using PodcastStudio, you accept and agree to be bound by the terms and provision 
                  of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>
            </section>

            {/* Service Description */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Service Description</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  PodcastStudio is a web-based application that provides audio transcription, summarization, 
                  and chapter generation services using artificial intelligence technology. The service is provided 
                  free of charge with daily usage limitations.
                </p>
                <h3 className="text-lg font-medium text-white">Key Features:</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Audio file transcription (MP3, WAV, MP4 formats)</li>
                  <li>AI-powered content summarization</li>
                  <li>Automatic chapter detection and generation</li>
                  <li>Export capabilities for transcripts and summaries</li>
                </ul>
              </div>
            </section>

            {/* Usage Limits */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-6 w-6 text-yellow-400" />
                <h2 className="text-2xl font-semibold text-white">Usage Limits and Restrictions</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">Daily Limits</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>Maximum of 3 audio file processing sessions per day per user</li>
                  <li>File size limit of 100MB per upload</li>
                  <li>Supported formats: MP3, WAV, MP4 only</li>
                  <li>Usage limits reset daily at midnight UTC</li>
                </ul>

                <h3 className="text-lg font-medium text-white mt-6">Prohibited Uses</h3>
                <p>You agree not to use the service for:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Processing content that violates copyright laws</li>
                  <li>Uploading harmful, offensive, or illegal content</li>
                  <li>Attempting to circumvent usage limits or security measures</li>
                  <li>Commercial resale or redistribution of the service</li>
                  <li>Automated or bulk processing using bots or scripts</li>
                </ul>
              </div>
            </section>

            {/* User Responsibilities */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Users className="h-6 w-6 text-purple-400" />
                <h2 className="text-2xl font-semibold text-white">User Responsibilities</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>As a user of PodcastStudio, you are responsible for:</p>
                <ul className="list-disc list-inside space-y-2">
                  <li>Ensuring you have the right to process any audio content you upload</li>
                  <li>Complying with all applicable laws and regulations</li>
                  <li>Maintaining the security of your access to the service</li>
                  <li>Using the service in accordance with these terms</li>
                  <li>Respecting the intellectual property rights of others</li>
                </ul>
              </div>
            </section>

            {/* Content Ownership */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Content Ownership and Rights</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">Your Content</h3>
                <p>
                  You retain full ownership of any audio files, transcripts, summaries, or other content you upload 
                  or generate using our service. We do not claim any ownership rights to your content.
                </p>

                <h3 className="text-lg font-medium text-white mt-4">Our Service</h3>
                <p>
                  The PodcastStudio application, including its design, code, and functionality, is owned by 
                  John Mamanao and is protected by copyright and other intellectual property laws.
                </p>
              </div>
            </section>

            {/* Disclaimers */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Service Disclaimers</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">Accuracy</h3>
                <p>
                  While we strive for accuracy, AI-generated transcripts, summaries, and chapters may contain errors. 
                  Results should be reviewed and verified for accuracy before use in professional or critical applications.
                </p>

                <h3 className="text-lg font-medium text-white mt-4">Availability</h3>
                <p>
                  We make no guarantee regarding service availability, uptime, or performance. The service may be 
                  temporarily unavailable due to maintenance, updates, or technical issues.
                </p>

                <h3 className="text-lg font-medium text-white mt-4">Third-Party Services</h3>
                <p>
                  Our service relies on AssemblyAI for transcription capabilities. Service quality and availability 
                  may be affected by third-party service performance.
                </p>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Limitation of Liability</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  To the fullest extent permitted by law, PodcastStudio and its creator shall not be liable 
                  for any indirect, incidental, special, consequential, or punitive damages, including without 
                  limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from 
                  your use of the service.
                </p>
              </div>
            </section>

            {/* Termination */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Termination</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  We reserve the right to terminate or suspend access to our service immediately, without prior 
                  notice or liability, for any reason whatsoever, including violation of these terms.
                </p>
              </div>
            </section>

            {/* Changes to Terms */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Changes to Terms</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  We reserve the right to modify or replace these terms at any time. If a revision is material, 
                  we will provide at least 30 days notice prior to any new terms taking effect.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Contact Information</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  If you have any questions about these Terms of Service, please contact us:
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

          </div>
        </motion.div>
      </div>
    </div>
  );
}
