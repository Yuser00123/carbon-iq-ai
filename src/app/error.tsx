'use client';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="glass-card p-12 max-w-lg">
        <h2 className="text-3xl font-black mb-4">Intelligence Divergence</h2>
        <p className="text-muted-foreground mb-8">
          We've encountered an unexpected anomaly in the sustainability data stream. 
          Our systems are currently recalibrating.
        </p>
        <button
          onClick={() => reset()}
          className="px-8 py-4 rounded-xl bg-primary text-white font-bold hover:bg-emerald transition-all"
        >
          Attempt Recalibration
        </button>
      </div>
    </div>
  );
}
