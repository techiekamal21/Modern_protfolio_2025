'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
import { Project } from '@/types';
import Card from './Card';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export default function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn('group', className)}
    >
      <Card variant="elevated" padding="none" className="overflow-hidden">
        {/* Featured Image */}
        {project.featuredImage && (
          <div className="relative aspect-video overflow-hidden">
            <Image
              src={project.featuredImage}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {project.featured && (
              <div className="absolute left-4 top-4">
                <span className="rounded-full bg-primary-600 px-3 py-1 text-xs font-medium text-white">
                  Featured
                </span>
              </div>
            )}
          </div>
        )}

        <div className="p-6">
          {/* Title */}
          <h3 className="mb-2 text-xl font-semibold text-secondary-900 dark:text-white">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          {/* Description */}
          <p className="mb-4 text-secondary-600 dark:text-secondary-400 line-clamp-3">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mb-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="rounded-md bg-secondary-100 px-2 py-1 text-xs font-medium text-secondary-700 dark:bg-secondary-800 dark:text-secondary-300">
                +{project.technologies.length - 4} more
              </span>
            )}
          </div>

          {/* Links */}
          <div className="flex items-center justify-between">
            <Link
              href={`/projects/${project.slug}`}
              className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300 transition-colors"
            >
              View Details →
            </Link>
            
            <div className="flex items-center space-x-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md p-2 text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-secondary-200 transition-colors"
                  aria-label="View source code"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md p-2 text-secondary-500 hover:bg-secondary-100 hover:text-secondary-700 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-secondary-200 transition-colors"
                  aria-label="View live demo"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}