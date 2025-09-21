export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: Date;
  updatedAt: Date;
  tags: string[];
  featuredImage?: string;
  readingTime: number;
  published: boolean;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  content: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featuredImage: string;
  images: string[];
  featured: boolean;
}

export interface Research {
  slug: string;
  title: string;
  abstract: string;
  authors: string[];
  publishedAt: Date;
  journal?: string;
  doi?: string;
  pdfUrl?: string;
  tags: string[];
  citations: number;
}

export interface ContentFrontmatter {
  title: string;
  excerpt?: string;
  description?: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  featuredImage?: string;
  published?: boolean;
  // Project specific
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  images?: string[];
  featured?: boolean;
  // Research specific
  abstract?: string;
  authors?: string[];
  journal?: string;
  doi?: string;
  pdfUrl?: string;
  citations?: number;
}

export interface GitHubCommit {
  message: string;
  content: string;
  path: string;
  sha?: string;
}

export interface ContentManager {
  createPost(post: BlogPost): Promise<void>;
  updatePost(slug: string, post: BlogPost): Promise<void>;
  deletePost(slug: string): Promise<void>;
  uploadImage(file: File): Promise<string>;
}