# 🚀 Advanced Portfolio

[![CI](https://github.com/yourusername/advanced-portfolio/workflows/CI/badge.svg)](https://github.com/yourusername/advanced-portfolio/actions)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/advanced-portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, performant personal portfolio built with Next.js 14+, TypeScript, and Tailwind CSS. Features a comprehensive content management system, responsive design with smooth animations, and SEO optimization.

## ✨ Features

- 🚀 **Modern Tech Stack**: Next.js 14+, TypeScript, Tailwind CSS
- 📝 **Content Management**: MDX-based blog and project content
- 🎨 **Responsive Design**: Mobile-first approach with smooth animations
- 🔍 **SEO Optimized**: Meta tags, OpenGraph, structured data, sitemap
- ♿ **Accessible**: WCAG AA compliant with keyboard navigation
- 🌙 **Dark Mode**: System preference detection with manual toggle
- ⚡ **Performance**: SSG/ISR, image optimization, Core Web Vitals optimized
- 🧪 **Well Tested**: Unit tests, integration tests, and CI/CD pipeline

## 🏗️ Project Structure

```
├── .github/workflows/       # GitHub Actions CI/CD
├── content/                 # MDX content files
│   ├── blog/               # Blog posts
│   ├── projects/           # Project case studies
│   └── research/           # Research papers
├── src/
│   ├── app/                # Next.js app directory (routes)
│   ├── components/         # React components
│   │   ├── layout/         # Layout components
│   │   └── ui/             # Reusable UI components
│   ├── lib/                # Utility functions
│   └── types/              # TypeScript definitions
├── tests/                  # Test files
├── public/                 # Static assets
└── docs/                   # Documentation
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.18.0 or later
- **npm** or **yarn** package manager
- **Git** for version control

### 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/yourusername/advanced-portfolio.git
cd advanced-portfolio

# Install dependencies
npm install
```

### 2. Environment Setup

```bash
# Copy environment template
cp .env.local.example .env.local

# Edit with your configuration
nano .env.local
```

### 3. Start Development

```bash
# Start development server
npm run dev

# Open http://localhost:3000
```

## 📝 Content Management

### Creating Content

Content is stored as MDX files with frontmatter:

```markdown
---
title: "Your Amazing Post"
excerpt: "Brief description for SEO and cards"
publishedAt: "2024-01-15"
tags: ["nextjs", "typescript", "web-development"]
featuredImage: "/images/blog/post-hero.jpg"
published: true
---

# Your Amazing Post

Your content here with full MDX support!
```

### Content Types

- **Blog Posts**: `content/blog/slug.mdx`
- **Projects**: `content/projects/slug.mdx`
- **Research**: `content/research/slug.mdx`

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server

# Code Quality
npm run lint            # Run ESLint
npm run lint:fix        # Fix ESLint issues
npm run format          # Format with Prettier
npm run type-check      # TypeScript type checking

# Testing
npm run test            # Run tests
npm run test:watch      # Run tests in watch mode
npm run test:coverage   # Run tests with coverage
```

## 🚀 Deployment Guide

### Deploy to Vercel (Recommended)

#### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/advanced-portfolio)

#### Option 2: Manual Setup

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/advanced-portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Configure project settings:
     - **Framework Preset**: Next.js
     - **Build Command**: `npm run build`
     - **Output Directory**: `.next`
     - **Install Command**: `npm install`

3. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_SITE_NAME=Your Portfolio Name
   NEXTAUTH_URL=https://your-domain.vercel.app
   NEXTAUTH_SECRET=your-super-secret-key
   ```

4. **Deploy**
   - Click "Deploy"
   - Your site will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build Settings**
   - **Build Command**: `npm run build`
   - **Publish Directory**: `.next`
   - **Node Version**: 18

2. **Environment Variables**
   Set the same variables as Vercel in Netlify dashboard

### Deploy to Other Platforms

The project works on any platform supporting Node.js 18+:
- **AWS Amplify**
- **Railway**
- **Render**
- **DigitalOcean App Platform**

## ⚙️ Configuration

### Environment Variables

Create `.env.local` with these variables:

```bash
# Required
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Your Portfolio"

# Optional - Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Optional - Contact Form
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### Customization

#### Design Tokens
Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: {
        // Your brand colors
      }
    }
  }
}
```

#### Site Configuration
Edit `src/lib/constants.ts`:
```typescript
export const SITE_CONFIG = {
  name: 'Your Name',
  description: 'Your description',
  // ... other settings
}
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

### Test Structure
- **Unit Tests**: Component and utility testing
- **Integration Tests**: API and content processing
- **E2E Tests**: Critical user journeys (optional)

## 📊 Performance

The portfolio is optimized for excellent performance:

- **Lighthouse Score**: 95+ across all metrics
- **Core Web Vitals**: Optimized LCP, FID, CLS
- **Bundle Size**: Optimized with code splitting
- **Images**: Next/Image with WebP/AVIF support
- **Caching**: ISR and CDN strategies

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- 📖 [Documentation](docs/)
- 🐛 [Report Issues](https://github.com/yourusername/advanced-portfolio/issues)
- 💬 [Discussions](https://github.com/yourusername/advanced-portfolio/discussions)
- 📧 [Email Support](mailto:your-email@example.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Vercel](https://vercel.com/) - Deployment platform

## 👨‍💻 Created By

**Designed & Developed by [techiekamal21](https://github.com/techiekamal21)**  
**© 2024 Connect Kreations - All Rights Reserved**

---

**⭐ Star this repository if you found it helpful!**
