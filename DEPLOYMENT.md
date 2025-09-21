# 🚀 Deployment Guide

This guide provides detailed instructions for deploying your Advanced Portfolio to various platforms.

## 📋 Pre-Deployment Checklist

Before deploying, ensure you have:

- [ ] Node.js 18.18.0+ installed locally
- [ ] All tests passing (`npm test`)
- [ ] TypeScript compilation successful (`npm run type-check`)
- [ ] Build working locally (`npm run build`)
- [ ] Environment variables configured
- [ ] Content added (replace sample content)
- [ ] GitHub repository created and pushed

## 🔧 Environment Variables Setup

### Required Variables
```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
NEXT_PUBLIC_SITE_NAME="Your Portfolio Name"
```

### Optional Variables
```bash
# Analytics
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=your-domain.com
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX

# Contact Form (if implementing)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password

# Admin Features (future)
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-super-secret-key
GITHUB_CLIENT_ID=your-github-oauth-id
GITHUB_CLIENT_SECRET=your-github-oauth-secret
```

## 🚀 Vercel Deployment (Recommended)

### Method 1: One-Click Deploy

1. Click the deploy button:
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/advanced-portfolio)

2. Follow the setup wizard
3. Configure environment variables
4. Deploy!

### Method 2: GitHub Integration

1. **Prepare Repository**
   ```bash
   # Initialize git (if not already done)
   git init
   git add .
   git commit -m "Initial commit: Advanced Portfolio"
   
   # Create GitHub repository and push
   git branch -M main
   git remote add origin https://github.com/yourusername/advanced-portfolio.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository

3. **Configure Project**
   - **Framework Preset**: Next.js (auto-detected)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
   - **Node.js Version**: 18.x

4. **Environment Variables**
   Add in Vercel dashboard under "Settings" → "Environment Variables":
   ```
   NEXT_PUBLIC_SITE_URL = https://your-project.vercel.app
   NEXT_PUBLIC_SITE_NAME = Your Portfolio Name
   ```

5. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Visit your live site!

### Method 3: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login and Deploy**
   ```bash
   vercel login
   vercel --prod
   ```

3. **Configure Environment**
   ```bash
   vercel env add NEXT_PUBLIC_SITE_URL
   vercel env add NEXT_PUBLIC_SITE_NAME
   ```

## 🌐 Netlify Deployment

1. **Build Settings**
   - **Build Command**: `npm run build`
   - **Publish Directory**: `.next`
   - **Node Version**: 18

2. **Deploy Methods**

   **Option A: Git Integration**
   - Connect GitHub repository
   - Configure build settings
   - Deploy automatically on push

   **Option B: Manual Deploy**
   ```bash
   npm run build
   # Upload .next folder to Netlify
   ```

   **Option C: Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=.next
   ```

3. **Environment Variables**
   Add in Netlify dashboard under "Site settings" → "Environment variables"

## ☁️ AWS Amplify Deployment

1. **Connect Repository**
   - Open AWS Amplify Console
   - Choose "Host web app"
   - Connect GitHub repository

2. **Build Settings**
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

3. **Environment Variables**
   Add in Amplify console under "Environment variables"

## 🚂 Railway Deployment

1. **Connect Repository**
   - Visit [railway.app](https://railway.app)
   - Create new project from GitHub

2. **Configuration**
   - **Build Command**: `npm run build`
   - **Start Command**: `npm start`
   - **Node Version**: 18

3. **Environment Variables**
   Add in Railway dashboard

## 🐳 Docker Deployment

1. **Create Dockerfile**
   ```dockerfile
   FROM node:18-alpine AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci --only=production

   FROM node:18-alpine AS builder
   WORKDIR /app
   COPY . .
   COPY --from=deps /app/node_modules ./node_modules
   RUN npm run build

   FROM node:18-alpine AS runner
   WORKDIR /app
   ENV NODE_ENV production
   
   COPY --from=builder /app/public ./public
   COPY --from=builder /app/.next ./.next
   COPY --from=builder /app/node_modules ./node_modules
   COPY --from=builder /app/package.json ./package.json

   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build and Run**
   ```bash
   docker build -t advanced-portfolio .
   docker run -p 3000:3000 advanced-portfolio
   ```

## 🔧 Custom Server Deployment

For VPS or dedicated servers:

1. **Server Requirements**
   - Node.js 18.18.0+
   - PM2 (process manager)
   - Nginx (reverse proxy)

2. **Deploy Steps**
   ```bash
   # Clone repository
   git clone https://github.com/yourusername/advanced-portfolio.git
   cd advanced-portfolio
   
   # Install dependencies
   npm install
   
   # Build application
   npm run build
   
   # Install PM2
   npm install -g pm2
   
   # Start application
   pm2 start npm --name "portfolio" -- start
   pm2 save
   pm2 startup
   ```

3. **Nginx Configuration**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## 📊 Post-Deployment Checklist

After deployment, verify:

- [ ] Site loads correctly
- [ ] All pages accessible
- [ ] Images loading properly
- [ ] Dark/light mode working
- [ ] Mobile responsiveness
- [ ] SEO meta tags present
- [ ] Performance scores (Lighthouse)
- [ ] Analytics tracking (if configured)
- [ ] Contact form working (if implemented)

## 🔍 Troubleshooting

### Common Issues

**Build Failures**
```bash
# Check Node.js version
node --version  # Should be 18.18.0+

# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for TypeScript errors
npm run type-check
```

**Environment Variables**
- Ensure all required variables are set
- Check variable names (case-sensitive)
- Restart deployment after adding variables

**Performance Issues**
- Enable compression in hosting platform
- Configure CDN if available
- Optimize images in `/public` folder

### Getting Help

- 📖 Check [Next.js deployment docs](https://nextjs.org/docs/deployment)
- 🐛 [Open an issue](https://github.com/yourusername/advanced-portfolio/issues)
- 💬 [Join discussions](https://github.com/yourusername/advanced-portfolio/discussions)

## 🎉 Success!

Your Advanced Portfolio is now live! Don't forget to:

1. Update social media links
2. Add your real content
3. Set up analytics
4. Share your new portfolio
5. Star the repository if you found it helpful! ⭐

---

**Need help?** Open an issue or reach out via the contact form on your new portfolio!