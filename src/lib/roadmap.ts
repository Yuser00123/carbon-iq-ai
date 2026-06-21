import { UserData } from "@/store/useEcoStore";
import { ECO_ACTIONS, EcoAction } from "@/lib/actions";

export interface RoadmapStep {
  title: string;
  actions: EcoAction[];
  estimatedReduction: number;
}

export interface Roadmap {
  days30: RoadmapStep;
  days90: RoadmapStep;
  days365: RoadmapStep;
}

export const generateReductionRoadmap = (user: UserData): Roadmap => {
  const { breakdown } = user;
  
  // Sort actions by impact and relevance to user's highest emission categories
  const sortedActions = [...ECO_ACTIONS].sort((a, b) => {
    const aRelevance = breakdown[a.category as keyof typeof breakdown] || 0;
    const bRelevance = breakdown[b.category as keyof typeof breakdown] || 0;
    return bRelevance - aRelevance;
  });

  const lowDifficulty = sortedActions.filter(a => a.impact === 'Low');
  const mediumDifficulty = sortedActions.filter(a => a.impact === 'Medium');
  const highDifficulty = sortedActions.filter(a => a.impact === 'High');

  return {
    days30: {
      title: "Quick Wins",
      actions: lowDifficulty.slice(0, 3),
      estimatedReduction: lowDifficulty.slice(0, 3).reduce((acc, curr) => acc + curr.co2Saving, 0),
    },
    days90: {
      title: "Habit Formation",
      actions: mediumDifficulty.slice(0, 3),
      estimatedReduction: mediumDifficulty.slice(0, 3).reduce((acc, curr) => acc + curr.co2Saving, 0),
    },
    days365: {
      title: "Lifestyle Transformation",
      actions: highDifficulty.slice(0, 3),
      estimatedReduction: highDifficulty.slice(0, 3).reduce((acc, curr) => acc + curr.co2Saving, 0),
    }
  };
};
