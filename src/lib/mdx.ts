/**
 * Advanced Portfolio - MDX Content Management
 * 
 * @author techiekamal21
 * @company Connect Kreations
 * @copyright 2024 Connect Kreations. All rights reserved.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import readingTime from 'reading-time';
import { BlogPost, Project, Research, ContentFrontmatter } from '@/types';
import { 
  validateBlogPostFrontmatter, 
  validateProjectFrontmatter, 
  validateResearchFrontmatter 
} from './validations';

const contentDirectory = path.join(process.cwd(), 'content');

export function getContentFiles(type: 'blog' | 'projects' | 'research'): string[] {
  const fullPath = path.join(contentDirectory, type);
  
  if (!fs.existsSync(fullPath)) {
    return [];
  }
  
  return fs.readdirSync(fullPath).filter(file => file.endsWith('.mdx'));
}

export function getContentBySlug(
  type: 'blog' | 'projects' | 'research',
  slug: string
): { frontmatter: ContentFrontmatter; content: string } | null {
  try {
    const fullPath = path.join(contentDirectory, type, `${slug}.mdx`);
    
    if (!fs.existsSync(fullPath)) {
      return null;
    }
    
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    // Validate frontmatter based on content type
    let validatedFrontmatter: ContentFrontmatter;
    switch (type) {
      case 'blog':
        validatedFrontmatter = validateBlogPostFrontmatter(data);
        break;
      case 'projects':
        validatedFrontmatter = validateProjectFrontmatter(data);
        break;
      case 'research':
        validatedFrontmatter = validateResearchFrontmatter(data);
        break;
      default:
        validatedFrontmatter = data as ContentFrontmatter;
    }
    
    return {
      frontmatter: validatedFrontmatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading ${type}/${slug}:`, error);
    return null;
  }
}

export function getAllBlogPosts(includeUnpublished = false): BlogPost[] {
  const files = getContentFiles('blog');
  
  const posts = files
    .map(file => {
      const slug = file.replace(/\.mdx$/, '');
      const result = getContentBySlug('blog', slug);
      
      if (!result) return null;
      
      const { frontmatter, content } = result;
      const readingTimeResult = readingTime(content);
      
      return {
        slug,
        title: frontmatter.title,
        excerpt: frontmatter.excerpt || '',
        content,
        publishedAt: new Date(frontmatter.publishedAt),
        updatedAt: frontmatter.updatedAt ? new Date(frontmatter.updatedAt) : new Date(frontmatter.publishedAt),
        tags: frontmatter.tags || [],
        featuredImage: frontmatter.featuredImage,
        readingTime: Math.ceil(readingTimeResult.minutes),
        published: frontmatter.published ?? true,
      } as BlogPost;
    })
    .filter((post): post is BlogPost => post !== null)
    .filter(post => includeUnpublished || post.published)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  
  return posts;
}

export function getAllProjects(): Project[] {
  const files = getContentFiles('projects');
  
  const projects = files
    .map(file => {
      const slug = file.replace(/\.mdx$/, '');
      const result = getContentBySlug('projects', slug);
      
      if (!result) return null;
      
      const { frontmatter, content } = result;
      
      return {
        slug,
        title: frontmatter.title,
        description: frontmatter.description || frontmatter.excerpt || '',
        content,
        technologies: frontmatter.technologies || [],
        liveUrl: frontmatter.liveUrl,
        githubUrl: frontmatter.githubUrl,
        featuredImage: frontmatter.featuredImage || '',
        images: frontmatter.images || [],
        featured: frontmatter.featured ?? false,
      } as Project;
    })
    .filter((project): project is Project => project !== null)
    .sort((a, b) => {
      // Sort by featured first, then by title
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return a.title.localeCompare(b.title);
    });
  
  return projects;
}

export function getAllResearch(): Research[] {
  const files = getContentFiles('research');
  
  const research = files
    .map(file => {
      const slug = file.replace(/\.mdx$/, '');
      const result = getContentBySlug('research', slug);
      
      if (!result) return null;
      
      const { frontmatter } = result;
      
      return {
        slug,
        title: frontmatter.title,
        abstract: frontmatter.abstract || frontmatter.description || '',
        authors: frontmatter.authors || [],
        publishedAt: new Date(frontmatter.publishedAt),
        journal: frontmatter.journal,
        doi: frontmatter.doi,
        pdfUrl: frontmatter.pdfUrl,
        tags: frontmatter.tags || [],
        citations: frontmatter.citations || 0,
      } as Research;
    })
    .filter((item): item is Research => item !== null)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
  
  return research;
}

// Utility functions for content management
export function getBlogPostBySlug(slug: string): BlogPost | null {
  const result = getContentBySlug('blog', slug);
  if (!result) return null;
  
  const { frontmatter, content } = result;
  const readingTimeResult = readingTime(content);
  
  return {
    slug,
    title: frontmatter.title,
    excerpt: frontmatter.excerpt || '',
    content,
    publishedAt: new Date(frontmatter.publishedAt),
    updatedAt: frontmatter.updatedAt ? new Date(frontmatter.updatedAt) : new Date(frontmatter.publishedAt),
    tags: frontmatter.tags || [],
    featuredImage: frontmatter.featuredImage,
    readingTime: Math.ceil(readingTimeResult.minutes),
    published: frontmatter.published ?? true,
  };
}

export function getProjectBySlug(slug: string): Project | null {
  const result = getContentBySlug('projects', slug);
  if (!result) return null;
  
  const { frontmatter, content } = result;
  
  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description || frontmatter.excerpt || '',
    content,
    technologies: frontmatter.technologies || [],
    liveUrl: frontmatter.liveUrl,
    githubUrl: frontmatter.githubUrl,
    featuredImage: frontmatter.featuredImage || '',
    images: frontmatter.images || [],
    featured: frontmatter.featured ?? false,
  };
}

export function getResearchBySlug(slug: string): Research | null {
  const result = getContentBySlug('research', slug);
  if (!result) return null;
  
  const { frontmatter } = result;
  
  return {
    slug,
    title: frontmatter.title,
    abstract: frontmatter.abstract || frontmatter.description || '',
    authors: frontmatter.authors || [],
    publishedAt: new Date(frontmatter.publishedAt),
    journal: frontmatter.journal,
    doi: frontmatter.doi,
    pdfUrl: frontmatter.pdfUrl,
    tags: frontmatter.tags || [],
    citations: frontmatter.citations || 0,
  };
}

// Get all unique tags across content types
export function getAllTags(): string[] {
  const blogTags = getAllBlogPosts().flatMap(post => post.tags);
  const projectTags = getAllProjects().flatMap(project => project.technologies);
  const researchTags = getAllResearch().flatMap(research => research.tags);
  
  const allTags = [...blogTags, ...projectTags, ...researchTags];
  return Array.from(new Set(allTags)).sort();
}

// Search functionality
export function searchContent(query: string): {
  blog: BlogPost[];
  projects: Project[];
  research: Research[];
} {
  const searchTerm = query.toLowerCase();
  
  const blog = getAllBlogPosts().filter(post =>
    post.title.toLowerCase().includes(searchTerm) ||
    post.excerpt.toLowerCase().includes(searchTerm) ||
    post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
  
  const projects = getAllProjects().filter(project =>
    project.title.toLowerCase().includes(searchTerm) ||
    project.description.toLowerCase().includes(searchTerm) ||
    project.technologies.some(tech => tech.toLowerCase().includes(searchTerm))
  );
  
  const research = getAllResearch().filter(item =>
    item.title.toLowerCase().includes(searchTerm) ||
    item.abstract.toLowerCase().includes(searchTerm) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
  
  return { blog, projects, research };
}