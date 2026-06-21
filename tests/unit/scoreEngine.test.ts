import { calculateCarbonScore, getSustainabilityGrade, calculateEnvironmentalIQ, analyzeProgress } from '@/lib/scoreEngine';
import { UserData } from '@/store/useEcoStore';

describe('Sustainability Score Engine', () => {
  describe('calculateCarbonScore', () => {
    it('should return 100 for zero emissions', () => {
      expect(calculateCarbonScore(0)).toBe(100);
    });

    it('should return 0 for 10+ tons of emissions', () => {
      expect(calculateCarbonScore(10)).toBe(0);
      expect(calculateCarbonScore(15)).toBe(0);
    });

    it('should calculate mid-range scores correctly', () => {
      expect(calculateCarbonScore(5)).toBe(50);
      expect(calculateCarbonScore(2)).toBe(80);
    });
  });

  describe('getSustainabilityGrade', () => {
    it('should return A+ for scores 90+', () => {
      expect(getSustainabilityGrade(95)).toBe('A+');
    });
    it('should return F for scores < 35', () => {
      expect(getSustainabilityGrade(30)).toBe('F');
    });
  });

  describe('calculateEnvironmentalIQ', () => {
    const mockUser: Partial<UserData> = {
      level: 1,
      streak: 0,
      completedActions: [],
    };

    it('should start with a base IQ of 50', () => {
      expect(calculateEnvironmentalIQ(mockUser as UserData)).toBe(50);
    });

    it('should increase IQ based on level, streak, and actions', () => {
      const activeUser: Partial<UserData> = {
        level: 5, // +8
        streak: 10, // +5
        completedActions: ['a1', 'a2', 'a3', 'a4', 'a5'], // +5
      };
      // 50 + 8 + 5 + 5 = 68
      expect(calculateEnvironmentalIQ(activeUser as UserData)).toBe(68);
    });

    it('should cap IQ at 100', () => {
      const masterUser: Partial<UserData> = {
        level: 50,
        streak: 100,
        completedActions: Array(100).fill('a'),
      };
      expect(calculateEnvironmentalIQ(masterUser as UserData)).toBe(100);
    });
  });

  describe('analyzeProgress', () => {
    it('should return stable for empty or short history', () => {
      expect(analyzeProgress([])).toBe('stable');
      expect(analyzeProgress([{ date: '2023-01-01', score: 5 }])).toBe('stable');
    });

    it('should detect improvement when score decreases', () => {
      const history = [
        { date: '2023-01-01', score: 5 },
        { date: '2023-01-02', score: 4.5 },
      ];
      expect(analyzeProgress(history)).toBe('improving');
    });

    it('should detect declining trend when score increases', () => {
      const history = [
        { date: '2023-01-01', score: 5 },
        { date: '2023-01-02', score: 5.5 },
      ];
      expect(analyzeProgress(history)).toBe('declining');
    });
  });
});
