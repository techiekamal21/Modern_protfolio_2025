'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, ExternalLink, FileText, Users } from 'lucide-react';
import { Research } from '@/types';
import Card from './Card';
import { formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface ResearchCardProps {
  research: Research;
  className?: string;
}

export default function ResearchCard({ research, className }: ResearchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn('group', className)}
    >
      <Card variant="elevated" padding="md">
        {/* Title */}
        <h3 className="mb-3 text-xl font-semibold text-secondary-900 dark:text-white">
          <Link
            href={`/research/${research.slug}`}
            className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            {research.title}
          </Link>
        </h3>

        {/* Authors */}
        <div className="mb-3 flex items-center space-x-1 text-sm text-secondary-600 dark:text-secondary-400">
          <Users className="h-4 w-4" />
          <span>{research.authors.join(', ')}</span>
        </div>

        {/* Meta Information */}
        <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-secondary-500 dark:text-secondary-400">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <time dateTime={research.publishedAt.toISOString()}>
              {formatDate(research.publishedAt)}
            </time>
          </div>
          
          {research.journal && (
            <span className="font-medium">{research.journal}</span>
          )}
          
          {research.citations > 0 && (
            <span className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300">
              {research.citations} citations
            </span>
          )}
        </div>

        {/* Abstract */}
        <p className="mb-4 text-secondary-600 dark:text-secondary-400 line-clamp-4">
          {research.abstract}
        </p>

        {/* Tags */}
        {research.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {research.tags.slice(0, 4).map((tag) => (
              <Link
                key={tag}
                href={`/research/tag/${tag}`}
                className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 hover:bg-secondary-200 dark:bg-secondary-800 dark:text-secondary-300 dark:hover:bg-secondary-700 transition-colors"
              >
                {tag}
              </Link>
            ))}
            {research.tags.length > 4 && (
              <span className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300">
                +{research.tags.length - 4} more
              </span>
            )}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center justify-between">
          <Link
            href={`/research/${research.slug}`}
            className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
          >
            View Details →
          </Link>
          
          <div className="flex items-center space-x-2">
            {research.pdfUrl && (
              <a
                href={research.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-secondary-200 transition-colors"
                aria-label="Download PDF"
              >
                <FileText className="h-4 w-4" />
              </a>
            )}
            {research.doi && (
              <a
                href={`https://doi.org/${research.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md p-2 text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-secondary-200 transition-colors"
                aria-label="View DOI"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}