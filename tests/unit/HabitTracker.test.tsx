import { render, screen } from '@testing-library/react';
import HabitTracker from '@/components/dashboard/HabitTracker';
import { useEcoStore } from '@/store/useEcoStore';

jest.mock('@/store/useEcoStore');

describe('HabitTracker Component', () => {
  const mockHabits = [
    { id: 'h1', title: 'Test Habit', frequency: 'daily', lastCompleted: null, completionCount: 0 },
  ];

  beforeEach(() => {
    (useEcoStore as unknown as jest.Mock).mockReturnValue({
      user: { habits: mockHabits },
      completeHabit: jest.fn(),
    });
  });

  it('renders the habit list', () => {
    render(<HabitTracker />);
    expect(screen.getByText(/Test Habit/i)).toBeInTheDocument();
  });
});
