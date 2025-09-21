import { MDXComponents } from 'mdx/types';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from './utils';

// Custom components for MDX
const components: MDXComponents = {
  // Headings
  h1: ({ className, ...props }) => (
    <h1
      className={cn(
        'mt-8 mb-4 text-4xl font-bold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),
  h2: ({ className, ...props }) => (
    <h2
      className={cn(
        'mt-8 mb-4 text-3xl font-semibold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),
  h3: ({ className, ...props }) => (
    <h3
      className={cn(
        'mt-6 mb-3 text-2xl font-semibold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),
  h4: ({ className, ...props }) => (
    <h4
      className={cn(
        'mt-6 mb-3 text-xl font-semibold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),
  h5: ({ className, ...props }) => (
    <h5
      className={cn(
        'mt-4 mb-2 text-lg font-semibold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),
  h6: ({ className, ...props }) => (
    <h6
      className={cn(
        'mt-4 mb-2 text-base font-semibold tracking-tight text-secondary-900 dark:text-white',
        className
      )}
      {...props}
    />
  ),

  // Paragraphs and text
  p: ({ className, ...props }) => (
    <p
      className={cn(
        'mb-4 leading-7 text-secondary-700 dark:text-secondary-300',
        className
      )}
      {...props}
    />
  ),

  // Links
  a: ({ className, href, ...props }) => {
    if (href?.startsWith('/')) {
      return (
        <Link
          href={href}
          className={cn(
            'font-medium text-primary-600 underline underline-offset-4 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300',
            className
          )}
          {...props}
        />
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'font-medium text-primary-600 underline underline-offset-4 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300',
          className
        )}
        {...props}
      />
    );
  },

  // Lists
  ul: ({ className, ...props }) => (
    <ul
      className={cn(
        'mb-4 ml-6 list-disc space-y-2 text-secondary-700 dark:text-secondary-300',
        className
      )}
      {...props}
    />
  ),
  ol: ({ className, ...props }) => (
    <ol
      className={cn(
        'mb-4 ml-6 list-decimal space-y-2 text-secondary-700 dark:text-secondary-300',
        className
      )}
      {...props}
    />
  ),
  li: ({ className, ...props }) => (
    <li className={cn('leading-7', className)} {...props} />
  ),

  // Code
  code: ({ className, ...props }) => (
    <code
      className={cn(
        'relative rounded bg-secondary-100 px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold text-secondary-900 dark:bg-secondary-800 dark:text-secondary-100',
        className
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        'mb-4 mt-6 overflow-x-auto rounded-lg bg-secondary-900 p-4 text-sm text-secondary-100 dark:bg-secondary-950',
        className
      )}
      {...props}
    />
  ),

  // Blockquotes
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        'mb-4 border-l-4 border-primary-500 pl-6 italic text-secondary-700 dark:text-secondary-300',
        className
      )}
      {...props}
    />
  ),

  // Tables
  table: ({ className, ...props }) => (
    <div className="mb-4 w-full overflow-auto">
      <table
        className={cn(
          'w-full caption-bottom text-sm border-collapse border border-secondary-200 dark:border-secondary-800',
          className
        )}
        {...props}
      />
    </div>
  ),
  thead: ({ className, ...props }) => (
    <thead
      className={cn(
        'bg-secondary-50 dark:bg-secondary-900',
        className
      )}
      {...props}
    />
  ),
  tbody: ({ className, ...props }) => (
    <tbody className={cn('', className)} {...props} />
  ),
  tr: ({ className, ...props }) => (
    <tr
      className={cn(
        'border-b border-secondary-200 dark:border-secondary-800',
        className
      )}
      {...props}
    />
  ),
  th: ({ className, ...props }) => (
    <th
      className={cn(
        'border border-secondary-200 px-4 py-2 text-left font-bold dark:border-secondary-800',
        className
      )}
      {...props}
    />
  ),
  td: ({ className, ...props }) => (
    <td
      className={cn(
        'border border-secondary-200 px-4 py-2 dark:border-secondary-800',
        className
      )}
      {...props}
    />
  ),

  // Images
  img: ({ className, alt, ...props }) => (
    <Image
      className={cn('rounded-lg', className)}
      alt={alt || ''}
      {...props}
    />
  ),

  // Horizontal rule
  hr: ({ className, ...props }) => (
    <hr
      className={cn(
        'my-8 border-secondary-200 dark:border-secondary-800',
        className
      )}
      {...props}
    />
  ),
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
  };
}

export default components;