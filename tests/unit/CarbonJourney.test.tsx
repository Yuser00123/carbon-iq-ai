import { render, screen } from '@testing-library/react';
import CarbonJourney from '@/components/dashboard/CarbonJourney';
import { UserData } from '@/store/useEcoStore';

describe('CarbonJourney Component', () => {
  const mockUser: Partial<UserData> = {
    onboarded: true,
    streak: 10,
    level: 5,
    lastUpdate: '2023-01-01T00:00:00Z',
    history: [{ date: '2023-01-01T00:00:00Z', score: 5 }],
  };

  it('renders the timeline title', () => {
    render(<CarbonJourney userData={mockUser as UserData} />);
    expect(screen.getByText(/Personal Carbon Journey/i)).toBeInTheDocument();
  });

  it('shows completed state for achieved milestones', () => {
    render(<CarbonJourney userData={mockUser as UserData} />);
    expect(screen.getByText(/Started Journey/i)).toBeInTheDocument();
    expect(screen.getByText(/Profile Analyzed/i)).toBeInTheDocument();
  });
});
