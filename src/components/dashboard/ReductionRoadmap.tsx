'use client';

import { generateReductionRoadmap } from '@/lib/roadmap';
import { useEcoStore } from '@/store/useEcoStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Target, Calendar } from 'lucide-react';

/**
 * Phased reduction plan UI.
 */
export default function ReductionRoadmap() {
  const { user } = useEcoStore();
  const roadmap = generateReductionRoadmap(user);

  const steps = [
    { key: 'days30', label: '30 Days', data: roadmap.days30 },
    { key: 'days90', label: '90 Days', data: roadmap.days90 },
    { key: 'days365', label: '1 Year', data: roadmap.days365 },
  ];

  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Target className="w-6 h-6 text-primary" />
          <span>Strategic Reduction Roadmap</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {steps.map((step) => (
          <div key={step.key} className="relative pl-8 border-l border-dashed border-border last:border-0 pb-6">
            <div className="absolute -left-3 top-0 p-1.5 bg-primary rounded-full ring-4 ring-background">
              <Calendar className="w-3 h-3 text-white" />
            </div>
            
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-black text-lg">{step.label}: {step.data.title}</h4>
              <Badge variant="secondary">-{step.data.estimatedReduction.toFixed(2)} tons</Badge>
            </div>
            
            <ul className="space-y-2">
              {step.data.actions.map((action) => (
                <li key={action.id} className="text-sm text-muted-foreground flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span>{action.title}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
