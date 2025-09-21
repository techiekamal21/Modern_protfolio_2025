/**
 * Advanced Portfolio - Site Configuration
 * 
 * @author techiekamal21
 * @company Connect Kreations
 * @copyright 2024 Connect Kreations. All rights reserved.
 */

export const SITE_CONFIG = {
  name: 'Advanced Portfolio',
  description: 'A modern portfolio showcasing projects, research, and thoughts on technology and innovation.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  author: {
    name: 'techiekamal21',
    email: 'contact@connectkreations.com',
    twitter: '@techiekamal21',
    github: 'techiekamal21',
    linkedin: 'techiekamal21',
  },
  social: {
    github: 'https://github.com/techiekamal21',
    linkedin: 'https://linkedin.com/in/techiekamal21',
    twitter: 'https://twitter.com/techiekamal21',
    email: 'mailto:contact@connectkreations.com',
  },
  company: {
    name: 'Connect Kreations',
    website: 'https://connectkreations.com',
  },
} as const;

export const CONTENT_TYPES = {
  BLOG: 'blog',
  PROJECTS: 'projects',
  RESEARCH: 'research',
} as const;

export const ITEMS_PER_PAGE = 10;

export const NAVIGATION_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Projects', href: '/projects' },
  { name: 'Research', href: '/research' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
] as const;