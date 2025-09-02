'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Cookie, Settings, Info, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function CookiePolicy() {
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
            <h1 className="text-xl font-bold text-white">Cookie Policy</h1>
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
              <div className="bg-orange-500/20 p-4 rounded-full">
                <Cookie className="h-12 w-12 text-orange-400" />
              </div>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
              Cookie Policy
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Learn about how we use cookies and local storage to enhance your experience with PodcastStudio.
            </p>
            <p className="text-sm text-gray-400">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>

          {/* Content */}
          <div className="bg-gray-800/40 rounded-xl p-8 border border-gray-700/40 space-y-8">
            
            {/* What Are Cookies */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Info className="h-6 w-6 text-blue-400" />
                <h2 className="text-2xl font-semibold text-white">What Are Cookies and Local Storage?</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  Cookies are small text files that websites store on your device to remember information about your visit. 
                  Local Storage is a web browser feature that allows websites to store data locally within your browser.
                </p>
                <p>
                  PodcastStudio primarily uses Local Storage rather than traditional cookies to enhance your experience 
                  and provide core functionality.
                </p>
              </div>
            </section>

            {/* How We Use Local Storage */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Settings className="h-6 w-6 text-green-400" />
                <h2 className="text-2xl font-semibold text-white">How We Use Local Storage</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-6">
                
                <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700/50">
                  <h3 className="text-lg font-medium text-white mb-3 flex items-center">
                    <span className="w-3 h-3 bg-green-500 rounded-full mr-3"></span>
                    Essential Local Storage
                  </h3>
                  <p className="text-gray-300 mb-3">
                    <strong>Processing History:</strong> We store your previous transcription results locally on your device 
                    so you can easily access them without re-processing files.
                  </p>
                  <div className="text-sm text-gray-400">
                    <p><strong>Data Stored:</strong> File names, transcripts, summaries, chapters, timestamps</p>
                    <p><strong>Purpose:</strong> User convenience and offline access to results</p>
                    <p><strong>Retention:</strong> Until manually cleared by user or browser cleanup</p>
                  </div>
                </div>

                <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700/50">
                  <h3 className="text-lg font-medium text-white mb-3 flex items-center">
                    <span className="w-3 h-3 bg-blue-500 rounded-full mr-3"></span>
                    Functional Local Storage
                  </h3>
                  <p className="text-gray-300 mb-3">
                    <strong>User Preferences:</strong> We remember your preferred processing mode (Summary or Chapters) 
                    and interface settings.
                  </p>
                  <div className="text-sm text-gray-400">
                    <p><strong>Data Stored:</strong> Processing mode preference, UI settings</p>
                    <p><strong>Purpose:</strong> Personalized user experience</p>
                    <p><strong>Retention:</strong> Until manually cleared by user</p>
                  </div>
                </div>

              </div>
            </section>

            {/* Server-Side Rate Limiting */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Server-Side Rate Limiting</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  To enforce daily usage limits, we use server-side tracking based on your IP address and browser information. 
                  This data is temporarily stored in server memory and is not persistent across server restarts.
                </p>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-yellow-200 text-sm">
                    <strong>Note:</strong> This rate limiting cannot be bypassed by clearing local storage or cookies, 
                    as it operates independently on our servers for security purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* Third-Party Services */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Third-Party Services</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <h3 className="text-lg font-medium text-white">AssemblyAI</h3>
                <p>
                  We use AssemblyAI for audio transcription services. When you upload an audio file, it is sent to 
                  AssemblyAI's servers for processing. AssemblyAI may use their own cookies and tracking mechanisms 
                  as described in their privacy policy.
                </p>

                <h3 className="text-lg font-medium text-white mt-6">External Links</h3>
                <p>
                  Our website contains links to external sites (such as GitHub). These sites have their own cookie 
                  policies that we do not control.
                </p>
              </div>
            </section>

            {/* Managing Your Data */}
            <section className="space-y-4">
              <div className="flex items-center space-x-3">
                <Trash2 className="h-6 w-6 text-red-400" />
                <h2 className="text-2xl font-semibold text-white">Managing Your Local Data</h2>
              </div>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  You have full control over the data stored locally on your device. Here's how to manage it:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700/50">
                    <h3 className="text-lg font-medium text-white mb-3">Clear All Local Data</h3>
                    <div className="text-sm text-gray-300 space-y-2">
                      <p><strong>Chrome:</strong> Settings → Privacy → Clear browsing data → Local storage</p>
                      <p><strong>Firefox:</strong> Settings → Privacy → Clear Data → Offline Website Data</p>
                      <p><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</p>
                    </div>
                  </div>

                  <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-700/50">
                    <h3 className="text-lg font-medium text-white mb-3">Disable Local Storage</h3>
                    <div className="text-sm text-gray-300 space-y-2">
                      <p>Most browsers allow you to disable local storage entirely in their privacy settings.</p>
                      <p className="text-yellow-300">
                        <strong>Note:</strong> Disabling local storage will prevent the history feature from working.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Browser Settings */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Browser Cookie Settings</h2>
              <div className="text-gray-300 leading-relaxed space-y-4">
                <p>
                  While PodcastStudio doesn't use traditional cookies for tracking, you can still manage cookie 
                  settings in your browser to control any cookies that might be set by third-party services:
                </p>
                <ul className="list-disc list-inside space-y-2">
                  <li><strong>Accept all cookies:</strong> No restrictions on cookie usage</li>
                  <li><strong>Block third-party cookies:</strong> Only allows cookies from the current website</li>
                  <li><strong>Block all cookies:</strong> Prevents all cookies (may break some functionality)</li>
                  <li><strong>Custom settings:</strong> Allow you to create specific rules for different websites</li>
                </ul>
              </div>
            </section>

            {/* Updates to Policy */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Updates to This Policy</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  We may update this Cookie Policy from time to time to reflect changes in our practices or for 
                  other operational, legal, or regulatory reasons. We will post the updated policy on this page 
                  with a new "Last updated" date.
                </p>
              </div>
            </section>

            {/* Contact Information */}
            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">Questions About This Policy</h2>
              <div className="text-gray-300 leading-relaxed">
                <p>
                  If you have any questions about our use of cookies or local storage, please contact us:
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
