'use client';

import { useEcoStore } from '@/store/useEcoStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import AICoach from './AICoach';
import ScoreEngineUI from './ScoreEngineUI';
import HabitTracker from './HabitTracker';
import CarbonJourney from './CarbonJourney';
import BreakdownChart from './BreakdownChart';
import CarbonSimulator from './CarbonSimulator';
import EcoGoals from './EcoGoals';
import SustainabilityHeatmap from './SustainabilityHeatmap';
import ReductionRoadmap from './ReductionRoadmap';
import { Award, Users, TrendingDown, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';
import { WidgetErrorBoundary } from '@/components/ui/error-boundary';

/**
 * Main Dashboard Page for CarbonIQ AI.
 * Redesigned for high quality and problem statement alignment.
 */
export default function DashboardPage() {
  const { user } = useEcoStore();

  if (!user.onboarded) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 pt-24">
        <Card className="p-12 text-center max-w-lg shadow-2xl">
          <CardHeader>
            <CardTitle className="text-3xl font-black">Identity Unverified</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-8">
              Complete your initial environmental architecture analysis to unlock the CarbonIQ dashboard.
            </p>
            <a href="/calculator">
              <Button size="lg" className="w-full">
                Begin Analysis
              </Button>
            </a>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 pt-24 max-w-7xl mx-auto space-y-12">
      {/* Intelligence Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <div className="flex items-center space-x-2 text-primary font-bold uppercase tracking-widest text-xs mb-2">
            <LayoutDashboard className="w-4 h-4" />
            <span>Sustainability Command Center</span>
          </div>
          <h1 className="text-4xl font-black mb-2">Impact Intelligence</h1>
          <p className="text-muted-foreground">Welcome back, Architect. Your sustainability data stream is stable.</p>
        </motion.div>
        
        <div className="flex items-center space-x-4">
          <Card className="px-6 py-3 flex items-center space-x-3 border-primary/20">
            <Award className="text-gold w-6 h-6" />
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-black">Carbon Level {user.level}</p>
              <p className="font-bold">{user.xp.toLocaleString()} XP</p>
            </div>
          </Card>
        </div>
      </header>

      {/* Primary KPI Layer */}
      <WidgetErrorBoundary>
        <ScoreEngineUI />
      </WidgetErrorBoundary>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Analysis & Roadmaps */}
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <WidgetErrorBoundary>
              <SustainabilityHeatmap />
            </WidgetErrorBoundary>
            
            <Card className="flex flex-col justify-center">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3 text-xl">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <TrendingDown className="text-primary w-6 h-6" />
                  </div>
                  <span>Reduction Target</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-black text-primary mb-1">2.4 tons</div>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Annual Goal</p>
                
                <div className="mt-8 p-4 rounded-2xl bg-primary/5 border border-primary/10 text-primary text-sm flex items-start space-x-3">
                  <Users className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <p className="font-medium">You are performing <b>better</b> than 68% of regional architects.</p>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <WidgetErrorBoundary>
            <ReductionRoadmap />
          </WidgetErrorBoundary>

          <WidgetErrorBoundary>
            <CarbonJourney userData={user} />
          </WidgetErrorBoundary>
          
          <WidgetErrorBoundary>
            <EcoGoals />
          </WidgetErrorBoundary>
        </div>

        {/* Right Column: AI & Engagement */}
        <div className="space-y-8">
          <WidgetErrorBoundary>
            <AICoach userData={user} />
          </WidgetErrorBoundary>
          
          <WidgetErrorBoundary>
            <HabitTracker />
          </WidgetErrorBoundary>

          <WidgetErrorBoundary>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Regional Context</CardTitle>
              </CardHeader>
              <CardContent>
                <BreakdownChart data={user.breakdown} />
              </CardContent>
            </Card>
          </WidgetErrorBoundary>
        </div>
      </div>

      {/* Simulator Section */}
      <section className="pt-12 border-t border-border">
        <div className="mb-8">
          <h2 className="text-2xl font-black mb-2">Architectural Simulation</h2>
          <p className="text-muted-foreground text-sm">Model hypothetical lifestyle shifts to forecast long-term impact.</p>
        </div>
        <WidgetErrorBoundary>
          <CarbonSimulator initialScore={user.score} />
        </WidgetErrorBoundary>
      </section>
    </div>
  );
}
