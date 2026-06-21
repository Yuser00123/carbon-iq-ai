import { UserData } from "@/store/useEcoStore";

export interface ScoreDetails {
  carbonScore: number; // 0-100 (Higher is better, meaning lower emissions)
  environmentalIQ: number; // 0-100 (Based on habits, level, and XP)
  sustainabilityGrade: 'A+' | 'A' | 'B' | 'C' | 'D' | 'F';
  improvementPotential: number; // Percentage
  progressTrend: 'improving' | 'stable' | 'declining';
}

export const calculateCarbonScore = (annualCO2: number): number => {
  // Average global footprint is ~4.5 tons. 
  // Let's say 10 tons is "low score" (0) and < 1 ton is "perfect" (100).
  const score = Math.max(0, Math.min(100, 100 - (annualCO2 * 10)));
  return Math.round(score);
};

export const getSustainabilityGrade = (score: number): ScoreDetails['sustainabilityGrade'] => {
  if (score >= 90) return 'A+';
  if (score >= 80) return 'A';
  if (score >= 65) return 'B';
  if (score >= 50) return 'C';
  if (score >= 35) return 'D';
  return 'F';
};

export const calculateEnvironmentalIQ = (user: UserData): number => {
  const levelBonus = (user.level - 1) * 2;
  const streakBonus = Math.min(20, user.streak * 0.5);
  const actionBonus = Math.min(30, user.completedActions.length * 1);
  
  const iq = 50 + levelBonus + streakBonus + actionBonus;
  return Math.round(Math.min(100, iq));
};

export const analyzeProgress = (history: { date: string; score: number }[]): ScoreDetails['progressTrend'] => {
  if (history.length < 2) return 'stable';
  
  const recent = history.slice(-3);
  const first = recent[0].score;
  const last = recent[recent.length - 1].score;
  
  const diff = first - last; // Positive means reduction
  if (diff > 0.1) return 'improving';
  if (diff < -0.1) return 'declining';
  return 'stable';
};

export const getScoreDetails = (user: UserData): ScoreDetails => {
  const carbonScore = calculateCarbonScore(user.score);
  const environmentalIQ = calculateEnvironmentalIQ(user);
  const sustainabilityGrade = getSustainabilityGrade(carbonScore);
  const progressTrend = analyzeProgress(user.history);
  
  // Improvement Potential is essentially 100 - carbonScore
  const improvementPotential = 100 - carbonScore;

  return {
    carbonScore,
    environmentalIQ,
    sustainabilityGrade,
    improvementPotential,
    progressTrend,
  };
};
