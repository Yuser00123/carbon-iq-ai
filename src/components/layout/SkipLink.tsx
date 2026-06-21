'use client';

import * as React from 'react';

/**
 * Skip Navigation link for keyboard accessibility.
 */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-6 focus:py-3 focus:bg-primary focus:text-white focus:rounded-xl focus:font-bold focus:shadow-2xl focus:outline-none focus:ring-2 focus:ring-white transition-all"
    >
      Skip to main content
    </a>
  );
}
