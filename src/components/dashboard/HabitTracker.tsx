'use client';

import { useEcoStore } from '@/store/useEcoStore';
import { CheckCircle2, Circle, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function HabitTracker() {
  const { user, completeHabit } = useEcoStore();

  const handleComplete = (id: string, title: string) => {
    completeHabit(id, 50);
    toast.success(`Habit Verified: ${title}`, {
      description: "+50 XP added to your CarbonIQ profile.",
      icon: <Trophy className="w-4 h-4 text-gold" />
    });
  };

  const isCompletedToday = (lastCompleted: string | null) => {
    if (!lastCompleted) return false;
    return new Date(lastCompleted).toDateString() === new Date().toDateString();
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
        <CheckCircle2 className="w-5 h-5 text-primary" />
        <span>Daily Eco Habits</span>
      </h3>
      
      <div className="space-y-4">
        {user.habits.map((habit) => {
          const completed = isCompletedToday(habit.lastCompleted);
          
          return (
            <div 
              key={habit.id}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                completed ? 'bg-primary/10 border-primary/20' : 'bg-muted/30 border-border hover:border-primary/30'
              }`}
            >
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => !completed && handleComplete(habit.id, habit.title)}
                  className={`transition-colors ${completed ? 'text-primary cursor-default' : 'text-muted-foreground hover:text-primary'}`}
                  aria-label={completed ? `${habit.title} completed` : `Mark ${habit.title} as completed`}
                  disabled={completed}
                >
                  {completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div>
                  <h4 className={`font-bold text-sm ${completed ? 'text-foreground/60 line-through' : 'text-foreground'}`}>
                    {habit.title}
                  </h4>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                    {habit.frequency} • {habit.completionCount} Total
                  </p>
                </div>
              </div>
              
              {completed && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="text-xs font-bold text-primary bg-primary/20 px-2 py-1 rounded-md"
                >
                  VERIFIED
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
