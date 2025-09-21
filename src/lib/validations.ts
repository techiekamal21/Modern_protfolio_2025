import { ContentFrontmatter } from '@/types';

export function validateBlogPostFrontmatter(data: any): ContentFrontmatter {
  const errors: string[] = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string');
  }

  if (!data.publishedAt || typeof data.publishedAt !== 'string') {
    errors.push('Published date is required and must be a string');
  }

  if (data.tags && !Array.isArray(data.tags)) {
    errors.push('Tags must be an array');
  }

  if (data.published !== undefined && typeof data.published !== 'boolean') {
    errors.push('Published must be a boolean');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid blog post frontmatter: ${errors.join(', ')}`);
  }

  return {
    title: data.title,
    excerpt: data.excerpt || '',
    publishedAt: data.publishedAt,
    updatedAt: data.updatedAt,
    tags: data.tags || [],
    featuredImage: data.featuredImage,
    published: data.published ?? true,
  };
}

export function validateProjectFrontmatter(data: any): ContentFrontmatter {
  const errors: string[] = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string');
  }

  if (!data.description && !data.excerpt) {
    errors.push('Description or excerpt is required');
  }

  if (data.technologies && !Array.isArray(data.technologies)) {
    errors.push('Technologies must be an array');
  }

  if (data.featured !== undefined && typeof data.featured !== 'boolean') {
    errors.push('Featured must be a boolean');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid project frontmatter: ${errors.join(', ')}`);
  }

  return {
    title: data.title,
    description: data.description || data.excerpt || '',
    publishedAt: data.publishedAt || new Date().toISOString(),
    tags: data.tags || [],
    technologies: data.technologies || [],
    liveUrl: data.liveUrl,
    githubUrl: data.githubUrl,
    featuredImage: data.featuredImage,
    images: data.images || [],
    featured: data.featured ?? false,
  };
}

export function validateResearchFrontmatter(data: any): ContentFrontmatter {
  const errors: string[] = [];

  if (!data.title || typeof data.title !== 'string') {
    errors.push('Title is required and must be a string');
  }

  if (!data.abstract && !data.description) {
    errors.push('Abstract or description is required');
  }

  if (!data.publishedAt || typeof data.publishedAt !== 'string') {
    errors.push('Published date is required and must be a string');
  }

  if (data.authors && !Array.isArray(data.authors)) {
    errors.push('Authors must be an array');
  }

  if (data.citations !== undefined && typeof data.citations !== 'number') {
    errors.push('Citations must be a number');
  }

  if (errors.length > 0) {
    throw new Error(`Invalid research frontmatter: ${errors.join(', ')}`);
  }

  return {
    title: data.title,
    abstract: data.abstract || data.description || '',
    publishedAt: data.publishedAt,
    authors: data.authors || [],
    journal: data.journal,
    doi: data.doi,
    pdfUrl: data.pdfUrl,
    tags: data.tags || [],
    citations: data.citations || 0,
  };
}