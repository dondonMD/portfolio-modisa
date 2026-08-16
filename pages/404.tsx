import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Custom404() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Match the theme handling used on the home page
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <>
      <Head>
        <title>404 - Page Not Found | Modisa Donald Mukwena</title>
        <meta name="description" content="The page you're looking for doesn't exist. Head back to Modisa Donald Mukwena's portfolio." />
        <meta name="robots" content="noindex" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-dark-900 dark:via-dark-800 dark:to-slate-900 transition-colors duration-500 overflow-hidden">
        {/* Navigation */}
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        {/* Decorative Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl"></div>
        </div>

        <main className="relative min-h-screen flex items-center justify-center px-4 pt-24 pb-16">
          <div className="container-custom">
            <div className="text-center animate-fade-in-up max-w-2xl mx-auto">
              {/* 404 Graphic */}
              <div className="relative inline-block mb-8">
                <div className="absolute -inset-6 bg-gradient-to-r from-primary-500 to-secondary-500 opacity-20 blur-2xl rounded-full"></div>
                <h1 className="relative text-8xl md:text-9xl font-display font-bold gradient-text leading-none select-none">
                  404
                </h1>
              </div>

              {/* Message */}
              <p className="text-lg md:text-xl text-dark-600 dark:text-dark-300 font-medium mb-3">
                Lost in the stack? This page doesn&apos;t exist.
              </p>
              <p className="text-dark-500 dark:text-dark-400 mb-10 max-w-md mx-auto">
                The URL you followed points to nothing here. Let&apos;s get you back to somewhere that works.
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/" className="btn-primary">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10" />
                  </svg>
                  Back to Home
                </Link>
                <Link href="/#contact" className="btn-secondary">
                  Let&apos;s Talk
                </Link>
              </div>

              {/* Terminal-style hint */}
              <div className="mt-12 inline-block">
                <div className="bg-dark-900/95 dark:bg-dark-800/90 backdrop-blur-sm rounded-xl shadow-2xl text-left overflow-hidden border border-dark-700/50">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-dark-700/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                    <span className="ml-2 text-xs text-dark-400 font-mono">~/portfolio</span>
                  </div>
                  <div className="px-4 py-3 font-mono text-sm text-dark-300">
                    <p><span className="text-secondary-400">$</span> <span className="text-primary-400">curl</span> /this/page</p>
                    <p className="text-red-400">404 Not Found</p>
                    <p><span className="text-secondary-400">$</span> <span className="text-primary-400">cd</span> /</p>
                    <p className="text-dark-400">→ redirected home</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
