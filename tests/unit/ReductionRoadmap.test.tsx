import { render, screen } from '@testing-library/react';
import ReductionRoadmap from '@/components/dashboard/ReductionRoadmap';
import { useEcoStore } from '@/store/useEcoStore';

jest.mock('@/store/useEcoStore');

describe('ReductionRoadmap Component', () => {
  const mockUser = {
    breakdown: { transport: 5, energy: 2, diet: 1, shopping: 1 },
  };

  beforeEach(() => {
    (useEcoStore as unknown as jest.Mock).mockReturnValue({
      user: mockUser,
    });
  });

  it('renders the roadmap title', () => {
    render(<ReductionRoadmap />);
    expect(screen.getByText(/Strategic Reduction Roadmap/i)).toBeInTheDocument();
  });

  it('renders all three phases', () => {
    render(<ReductionRoadmap />);
    expect(screen.getByText(/30 Days/i)).toBeInTheDocument();
    expect(screen.getByText(/90 Days/i)).toBeInTheDocument();
    expect(screen.getByText(/1 Year/i)).toBeInTheDocument();
  });
});
