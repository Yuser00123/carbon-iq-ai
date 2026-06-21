'use client';

import { useEcoStore } from '@/store/useEcoStore';
import { getScoreDetails } from '@/lib/scoreEngine';
import { motion } from 'framer-motion';
import { BrainCircuit, Leaf, TrendingUp, AlertTriangle } from 'lucide-react';

export default function ScoreEngineUI() {
  const { user } = useEcoStore();
  const details = getScoreDetails(user);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 border-l-4 border-l-primary"
      >
        <div className="flex items-center justify-between mb-4">
          <BrainCircuit className="w-6 h-6 text-primary" />
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Environmental IQ</span>
        </div>
        <div className="text-4xl font-black mb-2">{details.environmentalIQ}</div>
        <div className="w-full bg-muted rounded-full h-2">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${details.environmentalIQ}%` }}
            className="bg-primary h-full rounded-full"
          />
        </div>
      </motion.div>

      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 border-l-4 border-l-moss"
      >
        <div className="flex items-center justify-between mb-4">
          <Leaf className="w-6 h-6 text-moss" />
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Carbon Score</span>
        </div>
        <div className="text-4xl font-black mb-2">{details.carbonScore}</div>
        <div className="text-sm font-bold text-moss">Grade: {details.sustainabilityGrade}</div>
      </motion.div>

      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 border-l-4 border-l-gold"
      >
        <div className="flex items-center justify-between mb-4">
          <TrendingUp className="w-6 h-6 text-gold" />
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Progress Trend</span>
        </div>
        <div className="text-2xl font-black mb-2 capitalize">{details.progressTrend}</div>
        <p className="text-xs text-muted-foreground">Based on your recent history</p>
      </motion.div>

      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="glass-card p-6 border-l-4 border-l-destructive"
      >
        <div className="flex items-center justify-between mb-4">
          <AlertTriangle className="w-6 h-6 text-destructive" />
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Improvement Potential</span>
        </div>
        <div className="text-4xl font-black mb-2">{details.improvementPotential}%</div>
        <div className="text-xs text-muted-foreground">Room for impact reduction</div>
      </motion.div>
    </div>
  );
}
