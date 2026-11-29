'use client';

import React, { forwardRef, useState } from 'react';
import { useToast } from '../hooks/useToast';
import Link from 'next/link';
import { SiteConfig } from '@/lib/server/config';
import { MORE_LINKS, START_LINK } from '@/config/navigation';

interface FooterProps {
  config: SiteConfig;
}

const Footer = forwardRef<HTMLElement, FooterProps>(({ config }, ref) => {
  const { show } = useToast();
  const currentYear = new Date().getFullYear();
  const [isRssCopied, setIsRssCopied] = useState(false);

  const handleCopyFeed = async () => {
    const feedUrl = `${config.site.url}/api/feed`;
    try {
      await navigator.clipboard.writeText(feedUrl);
      setIsRssCopied(true);
      show('RSS link copied', 'success');
      setTimeout(() => setIsRssCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      show('Failed to copy RSS link', 'error');
    }
  };

  return (
    <footer ref={ref} className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
      <div className="w-full px-4 py-12">
        <div className="flex flex-col items-center space-y-6">
          <nav aria-label="More pages" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {[START_LINK, ...MORE_LINKS].map((link) => link.external ? (
              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
                {link.title}
              </a>
            ) : (
              <Link key={link.href} href={link.href}
                className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors">
                {link.title}
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-center space-x-6 pt-4">
            {/* Twitter/X */}
            <a
              href={config.author.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              aria-label="Twitter"
            >
              <span className="sr-only">Twitter</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>

            {/* GitHub */}
            <a
              href={config.author.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
              aria-label="GitHub"
            >
              <span className="sr-only">GitHub</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.27 2 2 6.27 2 12c0 4.58 2.98 8.47 7.1 9.84.52.1.71-.22.71-.49v-1.71c-2.89.63-3.51-1.39-3.51-1.39-.47-1.19-1.15-1.51-1.15-1.51-.94-.64.07-.63.07-.63 1.04.07 1.59 1.07 1.59 1.07.92 1.58 2.42 1.12 3.01.86.09-.67.36-1.12.65-1.38-2.3-.26-4.72-1.15-4.72-5.12 0-1.13.4-2.06 1.07-2.78-.11-.26-.46-1.32.1-2.75 0 0 .87-.28 2.85 1.06.83-.23 1.71-.34 2.59-.35.88 0 1.76.12 2.59.35 1.98-1.34 2.85-1.06 2.85-1.06.56 1.43.21 2.49.1 2.75.67.72 1.07 1.65 1.07 2.78 0 3.98-2.42 4.86-4.73 5.11.37.32.71.96.71 1.94v2.88c0 .27.19.59.71.49C19.02 20.47 22 16.58 22 12c0-5.73-4.27-10-10-10z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href={config.author.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              aria-label="LinkedIn"
            >
              <span className="sr-only">LinkedIn</span>
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            {/* RSS Feed */}
            <button
              onClick={handleCopyFeed}
              className="text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 transition-all duration-300"
              aria-label="Copy RSS Feed URL"
            >
              <span className="sr-only">Copy RSS Feed URL</span>
              <svg 
                className={`h-5 w-5 transform transition-transform duration-300 ${isRssCopied ? 'scale-125' : ''}`} 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M6.18 15.64a2.18 2.18 0 0 1 2.18 2.18C8.36 19 7.38 20 6.18 20C5 20 4 19 4 17.82a2.18 2.18 0 0 1 2.18-2.18M4 4.44A15.56 15.56 0 0 1 19.56 20h-2.83A12.73 12.73 0 0 0 4 7.27zm0 5.66a9.9 9.9 0 0 1 9.9 9.9h-2.83A7.07 7.07 0 0 0 4 12.93z"/>
              </svg>
            </button>
          </div>

          <div className="text-sm text-gray-600 dark:text-gray-400 text-center space-y-1">
            <div>© {currentYear} {config.site.title} • {config.site.copyright}</div>
            <div className="text-xs text-gray-400 dark:text-gray-500">
              Made with{' '}
              <a href="https://supernal.ai" target="_blank" rel="noopener noreferrer"
                className="text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 font-medium transition-colors">
                Supernal Intelligence
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer; 