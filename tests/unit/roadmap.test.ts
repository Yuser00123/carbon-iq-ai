import { generateReductionRoadmap } from '@/lib/roadmap';
import { UserData } from '@/store/useEcoStore';

describe('Reduction Roadmap Logic', () => {
  const mockUser: Partial<UserData> = {
    breakdown: {
      transport: 5,
      energy: 2,
      diet: 1,
      shopping: 1,
    }
  };

  it('should generate a roadmap with three phases', () => {
    const roadmap = generateReductionRoadmap(mockUser as UserData);
    expect(roadmap).toHaveProperty('days30');
    expect(roadmap).toHaveProperty('days90');
    expect(roadmap).toHaveProperty('days365');
  });

  it('should include actions in each phase', () => {
    const roadmap = generateReductionRoadmap(mockUser as UserData);
    expect(roadmap.days30.actions.length).toBeGreaterThan(0);
    expect(roadmap.days90.actions.length).toBeGreaterThan(0);
    expect(roadmap.days365.actions.length).toBeGreaterThan(0);
  });

  it('should calculate estimated reduction for each phase', () => {
    const roadmap = generateReductionRoadmap(mockUser as UserData);
    expect(roadmap.days30.estimatedReduction).toBeGreaterThan(0);
  });
});
