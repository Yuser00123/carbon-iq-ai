export default function Loading() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-8">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-primary/20 rounded-full animate-spin border-t-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-primary/10 rounded-full animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold animate-pulse">Syncing Intelligence</h2>
        <p className="text-muted-foreground animate-pulse [animation-delay:0.2s]">Accessing CarbonIQ data streams...</p>
      </div>
    </div>
  );
}
