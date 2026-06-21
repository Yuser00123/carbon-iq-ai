'use client';

import { useEcoStore } from '@/store/useEcoStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'framer-motion';

/**
 * Visual Heatmap component showing emission intensity.
 */
export default function SustainabilityHeatmap() {
  const { user } = useEcoStore();
  const categories = Object.entries(user.breakdown);

  // Determine intensity color based on ton value
  const getIntensityColor = (value: number) => {
    if (value > 4) return 'bg-destructive/80';
    if (value > 2) return 'bg-gold/80';
    if (value > 1) return 'bg-moss/80';
    return 'bg-primary/80';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Emission Intensity Heatmap</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(([cat, val], index) => (
            <motion.div
              key={cat}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col space-y-2"
            >
              <div 
                className={`h-24 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-inner ${getIntensityColor(val)}`}
                aria-label={`Intensity for ${cat}: ${val} tons`}
              >
                {val.toFixed(1)}
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-center text-muted-foreground">
                {cat}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-between text-[10px] font-black tracking-tighter uppercase text-muted-foreground border-t border-border pt-4">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-sm" />
            <span>Low Impact</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-destructive rounded-sm" />
            <span>High Intensity</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
