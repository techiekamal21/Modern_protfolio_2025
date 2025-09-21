# Contributing to Advanced Portfolio

Thank you for your interest in contributing to this project! Here are some guidelines to help you get started.

## Development Setup

1. **Prerequisites**
   - Node.js 18.18.0 or higher
   - npm or yarn package manager
   - Git

2. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/advanced-portfolio.git
   cd advanced-portfolio
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your configuration
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
├── src/
│   ├── app/                 # Next.js app directory
│   ├── components/          # React components
│   │   ├── layout/         # Layout components
│   │   └── ui/             # UI components
│   ├── lib/                # Utility functions
│   └── types/              # TypeScript definitions
├── content/                # MDX content files
│   ├── blog/              # Blog posts
│   ├── projects/          # Project case studies
│   └── research/          # Research papers
├── public/                # Static assets
└── tests/                 # Test files
```

## Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow the existing code style (ESLint + Prettier)
- Write meaningful commit messages
- Add tests for new functionality

### Component Guidelines
- Use functional components with hooks
- Implement proper TypeScript interfaces
- Follow accessibility best practices
- Add proper error boundaries

### Content Guidelines
- Use MDX for all content files
- Include proper frontmatter metadata
- Optimize images before adding them
- Follow SEO best practices

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests
- `npm run type-check` - Check TypeScript types

## Submitting Changes

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests if applicable
5. Ensure all tests pass (`npm test`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

## Pull Request Guidelines

- Provide a clear description of the changes
- Include screenshots for UI changes
- Ensure all CI checks pass
- Update documentation if needed
- Link any related issues

## Reporting Issues

When reporting issues, please include:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Browser/OS information
- Screenshots if applicable

## Questions?

Feel free to open an issue for any questions or reach out via the contact form on the website.

Thank you for contributing! 🎉