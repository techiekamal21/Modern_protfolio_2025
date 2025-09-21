'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NavigationItem {
  name: string;
  href: string;
  description?: string;
}

interface NavigationProps {
  items: NavigationItem[];
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  showActiveIndicator?: boolean;
}

export default function Navigation({
  items,
  className = '',
  orientation = 'horizontal',
  showActiveIndicator = true,
}: NavigationProps) {
  const pathname = usePathname();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const containerClasses = cn(
    'relative',
    orientation === 'horizontal' ? 'flex items-center space-x-1' : 'flex flex-col space-y-1',
    className
  );

  return (
    <nav className={containerClasses}>
      {items.map((item) => {
        const active = isActive(item.href);
        
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'relative rounded-md px-3 py-2 text-sm font-medium transition-all duration-200',
              'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              active
                ? 'text-primary-700 dark:text-primary-400'
                : 'text-secondary-700 hover:text-secondary-900 dark:text-secondary-300 dark:hover:text-white',
              orientation === 'vertical' && 'w-full text-left'
            )}
            onMouseEnter={() => setHoveredItem(item.href)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            {/* Active indicator */}
            {showActiveIndicator && active && (
              <motion.div
                layoutId="activeIndicator"
                className={cn(
                  'absolute bg-primary-100 dark:bg-primary-900/20',
                  orientation === 'horizontal'
                    ? 'inset-0 rounded-md'
                    : 'left-0 top-0 h-full w-1 rounded-r-md bg-primary-600 dark:bg-primary-400'
                )}
                initial={false}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30,
                }}
              />
            )}

            {/* Hover indicator */}
            {hoveredItem === item.href && !active && (
              <motion.div
                className={cn(
                  'absolute inset-0 rounded-md bg-secondary-100 dark:bg-secondary-800',
                  orientation === 'vertical' && 'left-0 top-0 h-full w-full'
                )}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              />
            )}

            <span className="relative z-10">
              {item.name}
            </span>

            {/* Description for vertical navigation */}
            {orientation === 'vertical' && item.description && (
              <span className="relative z-10 block text-xs text-secondary-500 dark:text-secondary-400">
                {item.description}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}