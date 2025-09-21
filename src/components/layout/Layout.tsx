/**
 * Advanced Portfolio - Layout Component
 * 
 * @author techiekamal21
 * @company Connect Kreations
 * @copyright 2024 Connect Kreations. All rights reserved.
 */

import { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export default function Layout({ children, className = '' }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className={`flex-1 ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}