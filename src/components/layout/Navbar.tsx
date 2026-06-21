'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Leaf, LayoutDashboard, Zap, ListChecks, Activity, BrainCircuit } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { motion } from 'framer-motion';

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: 'Impact', icon: LayoutDashboard },
    { href: '/actions', label: 'Action', icon: ListChecks },
    { href: '/journey', label: 'Journey', icon: Activity },
    { href: '/calculator', label: 'Analyze', icon: Zap },
  ];

  const isLanding = pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group" aria-label="CarbonIQ AI Home">
          <div className="p-2 bg-primary rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/20">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            Carbon<span className="text-primary">IQ</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        {!isLanding && (
          <div className="hidden md:flex items-center space-x-1 glass px-2 py-1.5 rounded-2xl border border-border shadow-sm">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 flex items-center space-x-2 ${
                  pathname === item.href 
                    ? 'bg-primary text-white shadow-md' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Link href="/dashboard" className="hidden sm:block">
            <button className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-emerald transition-all shadow-lg shadow-primary/10">
              Get Started
            </button>
          </Link>
        </div>
      </nav>

      {/* Mobile Navigation Bar */}
      {!isLanding && (
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-6 right-6 md:hidden glass px-4 py-3 rounded-2xl border border-border shadow-xl z-50"
        >
          <div className="flex items-center justify-around">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex flex-col items-center space-y-1 transition-all ${
                  pathname === item.href ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
