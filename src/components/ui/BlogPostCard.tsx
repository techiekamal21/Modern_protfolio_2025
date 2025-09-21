'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Clock } from 'lucide-react';
import { BlogPost } from '@/types';
import Card from './Card';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface BlogPostCardProps {
  post: BlogPost;
  className?: string;
}

export default function BlogPostCard({ post, className }: BlogPostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn('group', className)}
    >
      <Card variant="elevated" padding="none" className="overflow-hidden">
        {/* Featured Image */}
        {post.featuredImage && (
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={post.featuredImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        )}

        <div className="p-6">
          {/* Meta Information */}
          <div className="mb-3 flex items-center space-x-4 text-sm text-secondary-500 dark:text-secondary-400">
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <time dateTime={post.publishedAt.toISOString()}>
                {formatDate(post.publishedAt)}
              </time>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{post.readingTime} min read</span>
            </div>
          </div>

          {/* Title */}
          <h3 className="mb-3 text-xl font-semibold text-secondary-900 dark:text-white">
            <Link
              href={`/blog/${post.slug}`}
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {post.title}
            </Link>
          </h3>

          {/* Excerpt */}
          <p className="mb-4 text-secondary-600 dark:text-secondary-400 line-clamp-3">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="mb-4 flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 hover:bg-secondary-200 dark:bg-secondary-800 dark:text-secondary-300 dark:hover:bg-secondary-700 transition-colors"
              >
                {tag}
              </Link>
            ))}
            {post.tags.length > 3 && (
              <span className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300">
                +{post.tags.length - 3} more
              </span>
            )}
          </div>

          {/* Read More Link */}
          <Link
            href={`/blog/${post.slug}`}
            className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
          >
            Read More →
          </Link>
        </div>
      </Card>
    </motion.div>
  );
}