# 🎙️ PodcastStudio

**A Multi-Stage AI Podcast Processor - Turn Hours into Minutes of Insights**

A modern, single-page AI-powered podcast transcription and summarization tool inspired by professional studio interfaces. Built with Next.js 15, TypeScript, and AssemblyAI, featuring a 3-use daily limit and comprehensive bypass protection.

## ✨ Features

- **🎨 Studio-Inspired Design**: Clean, professional interface with preview area and controls panel
- **🚀 Cost-Optimized Processing**: 50-70% cost reduction through intelligent single-transcript approach
- **📱 Single-Page Application**: Everything in one place - no navigation needed
- **🔒 Usage Limits**: 3 daily uses with multi-layer bypass protection
- **⚡ Real-time Processing**: Live upload progress and processing status updates
- **🎯 Dual Processing Options**:
  - **Summary Mode**: $0.30/hour - Concise AI-generated summaries
  - **Chapters Mode**: $0.35/hour - Intelligent chapter detection with timestamps
- **🎨 Modern UI**: Dark gradient design with glassmorphism effects
- **📊 Progress Tracking**: Visual feedback throughout the entire process
- **💾 Results Display**: Tabbed interface for Summary, Chapters, and Transcript

## �️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS + shadcn/ui components
- **Animations**: Framer Motion
- **AI Service**: AssemblyAI API
- **File Upload**: Native HTML5 with drag-and-drop
- **State Management**: React hooks with local storage persistence

## � Cost Optimization

This application implements significant cost optimizations compared to traditional dual-transcript approaches:

### Before Optimization: $0.66/hour
- Transcription: $0.30/hour
- Summary: $0.30/hour  
- Chapters: $0.30/hour
- **Total**: ~$0.66/hour (processing both summaries and chapters)

### After Optimization: $0.30-0.35/hour
- **Summary Mode**: $0.30/hour (transcription + summarization)
- **Chapters Mode**: $0.35/hour (transcription + chapter detection)
- **Savings**: 50-70% cost reduction

### How It Works
The optimization leverages AssemblyAI's inability to process both summarization and chapter detection simultaneously. Instead of creating separate transcripts, users choose their preferred output format upfront, resulting in significant cost savings.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- AssemblyAI API key ([Get one here](https://www.assemblyai.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/BeastNectus/ai-podcast-summarizer.git
   cd ai-podcast-summarizer
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Add your AssemblyAI API key to `.env.local`:
   ```env
   ASSEMBLYAI_API_KEY=your_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Usage

1. **Upload Your Podcast**
   - Drag and drop or click to select audio files
   - Supports MP3, WAV, M4A, and other common audio formats
   - Files up to 100MB supported

2. **Choose Processing Type**
   - **Summary Mode**: Get concise AI-generated summaries ($0.30/hr)
   - **Chapters Mode**: Get timestamped chapter breakdowns ($0.35/hr)

3. **Track Progress**
   - Real-time upload progress
   - Processing status updates
   - Estimated completion time

4. **View Results**
   - Clean, organized presentation of results
   - Copy functionality for easy sharing
   - Results saved locally for future access

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js 15 App Router
│   ├── page.tsx           # Landing page with hero section
│   ├── upload/            # Upload interface
│   ├── results/[id]/      # Results display page
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── FileUpload.tsx    # File upload with preferences
│   ├── Results.tsx       # Results display
│   └── LoadingState.tsx  # Loading animations
├── lib/                  # Utility functions
│   └── assemblyai.ts     # Cost-optimized AssemblyAI service
└── types/                # TypeScript type definitions
```

## 🎨 Design System

- **Colors**: Dark gradient backgrounds (gray-900 to black) with blue/purple overlays
- **Typography**: Clean, modern fonts with gradient text effects
- **Components**: Glassmorphism cards with backdrop blur effects
- **Animations**: Smooth Framer Motion transitions
- **Responsive**: Mobile-first design with tablet and desktop breakpoints

## 🔧 API Endpoints

- `POST /api/upload` - Handle file uploads and initiate processing
- `GET /api/transcript/[id]` - Retrieve transcript results and status
- `POST /api/process` - Process uploaded audio with selected preferences

## 🚨 Error Handling

- **Upload Errors**: File size limits, format validation, network issues
- **Processing Errors**: API failures, timeout handling, status monitoring
- **User Feedback**: Toast notifications, error states, retry mechanisms

## 📈 Performance Optimizations

- **Lazy Loading**: Components and images loaded on demand
- **Code Splitting**: Automatic route-based code splitting with Next.js
- **Caching**: Efficient API response caching and local storage
- **Compression**: Optimized build output with tree shaking

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Add your environment variables
   - Deploy

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**John Mamanao**
- GitHub: [@BeastNectus](https://github.com/BeastNectus)
- Software Developer specializing in AI-powered applications

## 🙏 Acknowledgments

- [AssemblyAI](https://www.assemblyai.com/) for providing the AI transcription service
- [Vercel](https://vercel.com/) for deployment platform
- [Next.js](https://nextjs.org/) team for the amazing framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library

## � Roadmap

- [ ] Batch processing for multiple files
- [ ] Export results to PDF/Word
- [ ] Integration with popular podcast platforms
- [ ] Advanced AI analysis (sentiment, topics, speakers)
- [ ] Team collaboration features
- [ ] Custom branding options

---

**Built with ❤️ by John Mamanao | Transform your podcasts into actionable insights**
