import '@testing-library/jest-dom';
import React from 'react';

jest.mock('@/lib/env', () => ({
  env: {
    GEMINI_API_KEY: 'test-key',
    NODE_ENV: 'test',
  },
}));

jest.mock('isomorphic-dompurify', () => ({
  sanitize: (text: string) => text,
}));

jest.mock('lucide-react', () => {
  const icons = {
    Leaf: () => React.createElement('div', null, 'LeafIcon'),
    BrainCircuit: () => React.createElement('div', null, 'BrainCircuitIcon'),
    Zap: () => React.createElement('div', null, 'ZapIcon'),
    Activity: () => React.createElement('div', null, 'ActivityIcon'),
    Target: () => React.createElement('div', null, 'TargetIcon'),
    Flag: () => React.createElement('div', null, 'FlagIcon'),
    Star: () => React.createElement('div', null, 'StarIcon'),
    Trophy: () => React.createElement('div', null, 'TrophyIcon'),
    CheckCircle2: () => React.createElement('div', null, 'CheckCircle2Icon'),
    Circle: () => React.createElement('div', null, 'CircleIcon'),
    ArrowRight: () => React.createElement('div', null, 'ArrowRightIcon'),
    ArrowLeft: () => React.createElement('div', null, 'ArrowLeftIcon'),
    ShieldCheck: () => React.createElement('div', null, 'ShieldCheckIcon'),
    Accessibility: () => React.createElement('div', null, 'AccessibilityIcon'),
    Sparkles: () => React.createElement('div', null, 'SparklesIcon'),
    TrendingUp: () => React.createElement('div', null, 'TrendingUpIcon'),
    TrendingDown: () => React.createElement('div', null, 'TrendingDownIcon'),
    AlertTriangle: () => React.createElement('div', null, 'AlertTriangleIcon'),
    LayoutDashboard: () => React.createElement('div', null, 'LayoutDashboardIcon'),
    ListChecks: () => React.createElement('div', null, 'ListChecksIcon'),
    Sun: () => React.createElement('div', null, 'SunIcon'),
    Moon: () => React.createElement('div', null, 'MoonIcon'),
    Bot: () => React.createElement('div', null, 'BotIcon'),
    User: () => React.createElement('div', null, 'UserIcon'),
    Send: () => React.createElement('div', null, 'SendIcon'),
    Award: () => React.createElement('div', null, 'AwardIcon'),
    Car: () => React.createElement('div', null, 'CarIcon'),
    Bus: () => React.createElement('div', null, 'BusIcon'),
    Plane: () => React.createElement('div', null, 'PlaneIcon'),
    Plug: () => React.createElement('div', null, 'PlugIcon'),
    Plus: () => React.createElement('div', null, 'PlusIcon'),
    Users: () => React.createElement('div', null, 'UsersIcon'),
    ShoppingBag: () => React.createElement('div', null, 'ShoppingBagIcon'),
    Utensils: () => React.createElement('div', null, 'UtensilsIcon'),
    Play: () => React.createElement('div', null, 'PlayIcon'),
    RotateCcw: () => React.createElement('div', null, 'RotateCcwIcon'),
    Calendar: () => React.createElement('div', null, 'CalendarIcon'),
  };
  return icons;
});

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => React.createElement('div', props, children),
    h1: ({ children, ...props }: any) => React.createElement('h1', props, children),
    p: ({ children, ...props }: any) => React.createElement('p', props, children),
    button: ({ children, ...props }: any) => React.createElement('button', props, children),
    span: ({ children, ...props }: any) => React.createElement('span', props, children),
    circle: ({ children, ...props }: any) => React.createElement('circle', props, children),
  },
  AnimatePresence: ({ children }: any) => React.createElement(React.Fragment, null, children),
}));
