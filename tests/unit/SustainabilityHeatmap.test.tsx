import { render, screen } from '@testing-library/react';
import SustainabilityHeatmap from '@/components/dashboard/SustainabilityHeatmap';
import { useEcoStore } from '@/store/useEcoStore';

jest.mock('@/store/useEcoStore');

describe('SustainabilityHeatmap Component', () => {
  const mockBreakdown = {
    transport: 5,
    energy: 2,
    diet: 1,
    shopping: 0.5,
  };

  beforeEach(() => {
    (useEcoStore as unknown as jest.Mock).mockReturnValue({
      user: { breakdown: mockBreakdown },
    });
  });

  it('renders intensity values for each category', () => {
    render(<SustainabilityHeatmap />);
    expect(screen.getByText(/5.0/i)).toBeInTheDocument();
    expect(screen.getByText(/2.0/i)).toBeInTheDocument();
    expect(screen.getByText(/transport/i)).toBeInTheDocument();
  });
});
