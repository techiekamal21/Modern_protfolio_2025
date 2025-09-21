'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import Button from './Button';
import { Container } from '@/components/layout';

interface HeroProps {
  title: string;
  subtitle: string;
  description: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta?: {
    text: string;
    href: string;
  };
}

export default function Hero({
  title,
  subtitle,
  description,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-secondary-950 dark:via-secondary-900 dark:to-secondary-950">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-secondary-100/50 dark:bg-grid-secondary-800/50" />
      
      <Container className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-4xl text-center">
          {/* Animated Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-secondary-900 dark:text-white sm:text-6xl lg:text-7xl">
              {title}
            </h1>
          </motion.div>

          {/* Animated Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="mt-6 text-xl font-medium text-primary-600 dark:text-primary-400 sm:text-2xl">
              {subtitle}
            </p>
          </motion.div>

          {/* Animated Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="mt-6 text-lg leading-8 text-secondary-600 dark:text-secondary-400 sm:text-xl">
              {description}
            </p>
          </motion.div>

          {/* Animated CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
          >
            <Button asChild size="lg" className="group">
              <Link href={primaryCta.href}>
                {primaryCta.text}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            {secondaryCta && (
              <Button asChild variant="outline" size="lg" className="group">
                <Link href={secondaryCta.href}>
                  <Download className="mr-2 h-4 w-4" />
                  {secondaryCta.text}
                </Link>
              </Button>
            )}
          </motion.div>

          {/* Animated Stats or Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-900 dark:text-white">
                50+
              </div>
              <div className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Projects Completed
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-900 dark:text-white">
                5+
              </div>
              <div className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Years Experience
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-900 dark:text-white">
                10+
              </div>
              <div className="mt-1 text-sm text-secondary-600 dark:text-secondary-400">
                Research Papers
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Decorative Elements */}
      <div className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 blur-3xl xl:-top-6" aria-hidden="true">
        <div
          className="aspect-[1155/678] w-[72.1875rem] bg-gradient-to-tr from-primary-400 to-accent-400 opacity-20"
          style={{
            clipPath:
              'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
          }}
        />
      </div>
    </section>
  );
}