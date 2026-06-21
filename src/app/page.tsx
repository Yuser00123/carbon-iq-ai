'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { BrainCircuit, Zap, Activity, Target, ArrowRight, ShieldCheck, Accessibility, Sparkles } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 text-center overflow-hidden pt-24">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="z-10 max-w-5xl"
      >
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass mb-8 border border-primary/20 shadow-lg shadow-primary/5">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Advanced Sustainability Intelligence</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter leading-tight">
          Master Your <br />
          <span className="text-gradient">CarbonIQ</span>
        </h1>

        <p className="text-lg md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
          The next-generation AI platform to <span className="text-foreground font-bold underline decoration-primary/30">Understand</span>, <span className="text-foreground font-bold underline decoration-primary/30">Track</span>, and <span className="text-foreground font-bold underline decoration-primary/30">Reduce</span> your environmental impact with precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-24">
          <Link href="/calculator">
            <button className="px-10 py-5 rounded-2xl bg-primary text-white font-bold text-lg hover:scale-105 transition-all flex items-center shadow-xl shadow-primary/20">
              Start Your Analysis <ArrowRight className="ml-2 w-6 h-6" />
            </button>
          </Link>
          <Link href="/dashboard">
            <button className="px-10 py-5 rounded-2xl glass font-bold text-lg hover:bg-muted transition-all">
              View Dashboard
            </button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <FeatureCard 
            icon={<BrainCircuit className="w-6 h-6 text-primary" />}
            title="Understand"
            desc="AI-driven deep dives into your emissions architecture."
          />
          <FeatureCard 
            icon={<Activity className="w-6 h-6 text-primary" />}
            title="Track"
            desc="Real-time sustainability journey monitoring and insights."
          />
          <FeatureCard 
            icon={<Target className="w-6 h-6 text-primary" />}
            title="Reduce"
            desc="Phased 30/90/365 day AI impact reduction roadmaps."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-primary" />}
            title="Secure"
            desc="Enterprise-grade security and accessible design for all."
          />
        </div>
      </motion.div>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      className="p-8 glass-card text-left group hover:glass-card-hover"
    >
      <div className="mb-6 p-4 w-fit rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed font-medium">{desc}</p>
    </motion.div>
  );
}
