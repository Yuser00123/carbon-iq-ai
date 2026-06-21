import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { calculateStreak } from '@/lib/streaks';
import { checkNewBadges } from '@/lib/badges';

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  type: 'reduction' | 'habit';
  unit: string;
}

export interface Habit {
  id: string;
  title: string;
  frequency: 'daily' | 'weekly';
  lastCompleted: string | null;
  completionCount: number;
}

export interface UserData {
  onboarded: boolean;
  score: number;
  breakdown: {
    transport: number;
    energy: number;
    diet: number;
    shopping: number;
  };
  history: { date: string; score: number }[];
  goals: Goal[];
  habits: Habit[];
  completedActions: string[];
  badges: string[];
  xp: number;
  level: number;
  streak: number;
  lastUpdate: string;
}

interface EcoState {
  user: UserData;
  setUserData: (data: Partial<UserData>) => void;
  addXP: (amount: number) => void;
  completeAction: (actionId: string, xpReward: number) => void;
  completeHabit: (habitId: string, xpReward: number) => void;
  addGoal: (goal: Goal) => void;
  updateGoalProgress: (goalId: string, amount: number) => void;
  checkAchievements: () => void;
  resetData: () => void;
}

const initialUserData: UserData = {
  onboarded: false,
  score: 0,
  breakdown: {
    transport: 0,
    energy: 0,
    diet: 0,
    shopping: 0,
  },
  history: [],
  goals: [],
  habits: [
    { id: 'public-transport-daily', title: 'Used Public Transport', frequency: 'daily', lastCompleted: null, completionCount: 0 },
    { id: 'meatless-day', title: 'Meatless Day', frequency: 'daily', lastCompleted: null, completionCount: 0 },
    { id: 'recycled-weekly', title: 'Recycled Everything', frequency: 'weekly', lastCompleted: null, completionCount: 0 },
  ],
  completedActions: [],
  badges: [],
  xp: 0,
  level: 1,
  streak: 0,
  lastUpdate: new Date().toISOString(),
};

export const useEcoStore = create<EcoState>()(
  persist(
    (set, get) => ({
      user: initialUserData,
      setUserData: (data) =>
        set((state) => ({
          user: { ...state.user, ...data, lastUpdate: new Date().toISOString() },
        })),
      addXP: (amount) =>
        set((state) => {
          const newXP = state.user.xp + amount;
          const newLevel = Math.floor(newXP / 1000) + 1;
          return {
            user: { ...state.user, xp: newXP, level: newLevel },
          };
        }),
      completeAction: (actionId, xpReward) => {
        set((state) => {
          if (state.user.completedActions.includes(actionId)) return state;
          const newXP = state.user.xp + xpReward;
          const newLevel = Math.floor(newXP / 1000) + 1;
          const newStreak = calculateStreak(state.user.lastUpdate, state.user.streak);
          return {
            user: {
              ...state.user,
              completedActions: [...state.user.completedActions, actionId],
              xp: newXP,
              level: newLevel,
              streak: newStreak,
            },
          };
        });
        get().checkAchievements();
      },
      completeHabit: (habitId, xpReward) => {
        set((state) => {
          const habit = state.user.habits.find(h => h.id === habitId);
          if (!habit) return state;

          const now = new Date();
          const lastComp = habit.lastCompleted ? new Date(habit.lastCompleted) : null;
          
          // Basic daily check
          if (lastComp && habit.frequency === 'daily' && lastComp.toDateString() === now.toDateString()) {
            return state;
          }
          
          const newHabits = state.user.habits.map(h => 
            h.id === habitId ? { ...h, lastCompleted: now.toISOString(), completionCount: h.completionCount + 1 } : h
          );

          const newXP = state.user.xp + xpReward;
          const newLevel = Math.floor(newXP / 1000) + 1;
          
          return {
            user: { ...state.user, habits: newHabits, xp: newXP, level: newLevel }
          };
        });
        get().checkAchievements();
      },
      addGoal: (goal) => 
        set((state) => ({
          user: { ...state.user, goals: [...state.user.goals, goal] }
        })),
      updateGoalProgress: (goalId, amount) =>
        set((state) => ({
          user: {
            ...state.user,
            goals: state.user.goals.map(g => 
              g.id === goalId ? { ...g, current: Math.min(g.target, g.current + amount) } : g
            )
          }
        })),
      checkAchievements: () => {
        const { user } = get();
        const newBadges = checkNewBadges(user, user.badges);
        if (newBadges.length > 0) {
          set((state) => ({
            user: { ...state.user, badges: [...state.user.badges, ...newBadges] }
          }));
        }
      },
      resetData: () => set({ user: initialUserData }),
    }),
    {
      name: 'carboniq-eco-storage',
    }
  )
);
