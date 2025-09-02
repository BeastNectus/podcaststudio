import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PodcastStudio - AI Podcast Summarizer",
  description: "Turn Hours of Podcasts into Minutes of Insights with AI-powered transcription, summarization, and chapter generation.",
  keywords: ["podcast", "AI", "transcription", "summarization", "audio analysis", "AssemblyAI"],
  authors: [{ name: "John Mamanao" }],
  creator: "John Mamanao",
  publisher: "PodcastStudio",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.svg", sizes: "180x180", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
  themeColor: "#3B82F6",
  openGraph: {
    title: "PodcastStudio - AI Podcast Summarizer",
    description: "Turn Hours of Podcasts into Minutes of Insights",
    type: "website",
    locale: "en_US",
    siteName: "PodcastStudio",
  },
  twitter: {
    card: "summary_large_image",
    title: "PodcastStudio - AI Podcast Summarizer",
    description: "Turn Hours of Podcasts into Minutes of Insights",
    creator: "@johnmamanao",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.svg" />
        <meta name="theme-color" content="#3B82F6" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
