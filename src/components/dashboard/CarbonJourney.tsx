'use client';

import { motion } from 'framer-motion';
import { Flag, Star, Trophy, Target, Zap, CheckCircle2 } from 'lucide-react';
import { UserData } from '@/store/useEcoStore';

export default function CarbonJourney({ userData }: { userData: UserData }) {
  const milestones = [
    { id: 'start', label: 'Started Journey', date: userData.history[0]?.date || 'Today', icon: Flag, completed: true },
    { id: 'onboard', label: 'Profile Analyzed', date: userData.lastUpdate, icon: Target, completed: userData.onboarded },
    { id: 'streak-5', label: '5 Day Streak', date: 'TBD', icon: Zap, completed: userData.streak >= 5 },
    { id: 'level-5', label: 'Level 5 Architect', date: 'TBD', icon: Star, completed: userData.level >= 5 },
    { id: 'reduction-10', label: '10% CO2 Reduction', date: 'TBD', icon: CheckCircle2, completed: false }, // Logic for this would be added
    { id: 'master', label: 'Sustainability Master', date: 'TBD', icon: Trophy, completed: userData.level >= 10 },
  ];

  return (
    <div className="glass-card p-8">
      <h3 className="text-2xl font-bold mb-8 flex items-center space-x-2">
        <Activity className="w-6 h-6 text-primary" />
        <span>Personal Carbon Journey</span>
      </h3>
      
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />
        
        <div className="space-y-12 relative">
          {milestones.map((milestone, index) => (
            <motion.div 
              key={milestone.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-6 group"
            >
              <div className={`relative z-10 p-3 rounded-xl transition-all duration-500 ${
                milestone.completed ? 'bg-primary text-white scale-110 shadow-lg shadow-primary/20' : 'bg-muted text-muted-foreground'
              }`}>
                <milestone.icon className="w-6 h-6" />
              </div>
              
              <div className="flex-1 border-b border-border/50 pb-4 group-last:border-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-bold transition-colors ${milestone.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {milestone.label}
                  </h4>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">
                    {milestone.completed ? milestone.date.split('T')[0] : 'In Progress'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {milestone.completed ? 'Milestone achieved and verified.' : 'Keep taking actions to reach this target.'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Activity } from 'lucide-react';
