// Mock Data - Easy to remove by deleting this file or clearing the objects

export const mockData = {
  // User data
  currentUser: {
    id: 'user1',
    name: 'Alex Climber',
    email: 'alex@example.com',
    role: 'user', // 'user' or 'owner'
    avatar: '🧗',
    points: 1250,
    level: 5,
    customizations: {
      theme: 'dark',
      badgeColor: '#e94560'
    }
  },

  // Subscriptions
  subscriptions: [
    {
      id: 'sub1',
      name: 'Basic Membership',
      price: 49.99,
      period: 'monthly',
      features: ['Gym access', 'Basic training plans', 'Locker rental']
    },
    {
      id: 'sub2',
      name: 'Pro Membership',
      price: 79.99,
      period: 'monthly',
      features: ['24/7 Gym access', 'All training plans', 'Personal locker', 'Guest passes (2/month)', 'Recovery tools']
    },
    {
      id: 'sub3',
      name: 'Elite Membership',
      price: 129.99,
      period: 'monthly',
      features: ['All Pro features', 'Personal coaching session (1/month)', 'Priority booking', 'Unlimited guest passes', 'Competition entry discounts']
    }
  ],

  // Training Plans
  trainingPlans: [
    {
      id: 'plan1',
      name: 'Beginner Strength Builder',
      difficulty: 'beginner',
      duration: '4 weeks',
      focus: ['strength', 'technique'],
      sessions: [
        { day: 'Monday', exercises: ['Pull-ups: 3x8', 'Push-ups: 3x12', 'Core work: 10min'] },
        { day: 'Wednesday', exercises: ['Bouldering drills: 45min', 'Campus board: 15min'] },
        { day: 'Friday', exercises: ['Route climbing: 60min', 'Flexibility: 15min'] }
      ]
    },
    {
      id: 'plan2',
      name: 'Advanced Power Training',
      difficulty: 'advanced',
      duration: '6 weeks',
      focus: ['power', 'endurance'],
      sessions: [
        { day: 'Monday', exercises: ['Dynamic moves: 30min', 'Limit bouldering: 45min'] },
        { day: 'Tuesday', exercises: ['ARC training: 60min'] },
        { day: 'Thursday', exercises: ['Campus board intervals: 30min', 'Strength circuits: 30min'] },
        { day: 'Saturday', exercises: ['Project climbing: 90min'] }
      ]
    },
    {
      id: 'plan3',
      name: 'Endurance Focus',
      difficulty: 'intermediate',
      duration: '5 weeks',
      focus: ['endurance', 'stamina'],
      sessions: [
        { day: 'Monday', exercises: ['4x4 bouldering: 45min'] },
        { day: 'Wednesday', exercises: ['Linked boulders: 60min'] },
        { day: 'Friday', exercises: ['Volume climbing: 90min'] }
      ]
    }
  ],

  // Recovery tracking
  recoveryLogs: [
    {
      id: 'rec1',
      userId: 'user1',
      date: '2024-01-15',
      skinCondition: 'good',
      muscleFatigue: 'moderate',
      tendonHealth: 'excellent',
      notes: 'Felt strong today, minor skin wear on middle finger',
      recoveryActions: ['Moisturized hands', 'Ice elbows post-session', 'Stretching routine']
    },
    {
      id: 'rec2',
      userId: 'user1',
      date: '2024-01-14',
      skinCondition: 'fair',
      muscleFatigue: 'high',
      tendonHealth: 'good',
      notes: 'Heavy training session, need rest day',
      recoveryActions: ['Rest day scheduled', 'Foam rolling', 'Extra hydration']
    }
  ],

  // Boulders with QR codes and betas
  boulders: [
    {
      id: 'boulder1',
      name: 'Crimpy Business',
      grade: 'V3',
      color: 'Blue',
      location: 'Sector A, Wall 3',
      setter: 'Mike Routes',
      dateSet: '2024-01-10',
      betaVideo: 'https://example.com/beta1.mp4',
      qrCodeId: 'qr_boulder1',
      attempts: [
        { userId: 'user2', videoUrl: 'https://example.com/attempt1.mp4', status: 'pending', date: '2024-01-14' },
        { userId: 'user3', videoUrl: 'https://example.com/attempt2.mp4', status: 'verified', date: '2024-01-13', pointsAwarded: 30 }
      ],
      completions: 15
    },
    {
      id: 'boulder2',
      name: 'Sloper Paradise',
      grade: 'V4',
      color: 'Red',
      location: 'Sector B, Wall 1',
      setter: 'Sarah Setter',
      dateSet: '2024-01-08',
      betaVideo: 'https://example.com/beta2.mp4',
      qrCodeId: 'qr_boulder2',
      attempts: [],
      completions: 8
    },
    {
      id: 'boulder3',
      name: 'Dyno Master',
      grade: 'V5',
      color: 'Black',
      location: 'Sector C, Wall 5',
      setter: 'Mike Routes',
      dateSet: '2024-01-12',
      betaVideo: 'https://example.com/beta3.mp4',
      qrCodeId: 'qr_boulder3',
      attempts: [
        { userId: 'user1', videoUrl: 'https://example.com/myattempt.mp4', status: 'pending', date: '2024-01-15' }
      ],
      completions: 5
    },
    {
      id: 'boulder4',
      name: 'Technical Edge',
      grade: 'V2',
      color: 'Green',
      location: 'Sector A, Wall 1',
      setter: 'Sarah Setter',
      dateSet: '2024-01-05',
      betaVideo: 'https://example.com/beta4.mp4',
      qrCodeId: 'qr_boulder4',
      attempts: [],
      completions: 25
    }
  ],

  // Tournaments
  tournaments: [
    {
      id: 'tour1',
      name: 'Winter Boulder Battle 2024',
      date: '2024-02-15',
      registrationDeadline: '2024-02-10',
      status: 'upcoming',
      format: 'Flash competition',
      entryFee: 25,
      maxParticipants: 50,
      currentParticipants: 32,
      prizes: ['1st: $200 + Trophy', '2nd: $100', '3rd: $50'],
      description: 'Annual winter bouldering competition featuring 5 challenging problems'
    },
    {
      id: 'tour2',
      name: 'Speed Climbing Challenge',
      date: '2024-01-20',
      registrationDeadline: '2024-01-18',
      status: 'open',
      format: 'Speed climbing',
      entryFee: 15,
      maxParticipants: 30,
      currentParticipants: 18,
      prizes: ['1st: Speed rope + Medal', '2nd: Chalk bag + Medal', '3rd: Medal'],
      description: 'Test your speed on our official speed climbing wall'
    },
    {
      id: 'tour3',
      name: 'Holiday Send Fest',
      date: '2023-12-20',
      registrationDeadline: '2023-12-18',
      status: 'completed',
      format: 'Open bouldering',
      entryFee: 20,
      maxParticipants: 40,
      currentParticipants: 40,
      prizes: ['1st: $150', '2nd: $75', '3rd: $50'],
      description: 'End of year celebration competition',
      winners: [
        { rank: 1, userId: 'user5', name: 'Chris Crusher' },
        { rank: 2, userId: 'user2', name: 'Jamie Jammer' },
        { rank: 3, userId: 'user3', name: 'Taylor Topper' }
      ]
    }
  ],

  // Leaderboard
  leaderboard: [
    { rank: 1, userId: 'user5', name: 'Chris Crusher', points: 2450, avatar: '🦍', grade: 'V7' },
    { rank: 2, userId: 'user2', name: 'Jamie Jammer', points: 2100, avatar: '🐆', grade: 'V6' },
    { rank: 3, userId: 'user3', name: 'Taylor Topper', points: 1850, avatar: '🦅', grade: 'V6' },
    { rank: 4, userId: 'user1', name: 'Alex Climber', points: 1250, avatar: '🧗', grade: 'V4' },
    { rank: 5, userId: 'user4', name: 'Morgan Mantle', points: 980, avatar: '🦊', grade: 'V3' },
    { rank: 6, userId: 'user6', name: 'Casey Crimp', points: 750, avatar: '🐻', grade: 'V3' },
    { rank: 7, userId: 'user7', name: 'Riley Rock', points: 620, avatar: '🦁', grade: 'V2' },
    { rank: 8, userId: 'user8', name: 'Drew Dyno', points: 450, avatar: '🐯', grade: 'V2' }
  ],

  // Grade points system
  gradePoints: {
    'V0': 5,
    'V1': 10,
    'V2': 15,
    'V3': 25,
    'V4': 35,
    'V5': 50,
    'V6': 75,
    'V7': 100,
    'V8': 150,
    'V9': 200,
    'V10': 300
  },

  // Profile customizations available
  customizations: {
    avatars: ['🧗', '🦍', '🐆', '🦅', '🦊', '🐻', '🦁', '🐯', '🐺', '🦄'],
    themes: [
      { id: 'dark', name: 'Dark Mode', colors: { bg: '#1a1a2e', accent: '#e94560' } },
      { id: 'light', name: 'Light Mode', colors: { bg: '#f5f5f5', accent: '#2c3e50' } },
      { id: 'nature', name: 'Nature', colors: { bg: '#1e3a2f', accent: '#27ae60' } },
      { id: 'sunset', name: 'Sunset', colors: { bg: '#2d1e2f', accent: '#f39c12' } }
    ],
    badges: [
      { id: 'first_send', name: 'First Send', icon: '🎉', requirement: 'Complete your first boulder' },
      { id: 'grade_master_v3', name: 'V3 Master', icon: '⭐', requirement: 'Complete 10 V3 boulders' },
      { id: 'tournament_winner', name: 'Champion', icon: '🏆', requirement: 'Win a tournament' },
      { id: 'beta_king', name: 'Beta King', icon: '👑', requirement: 'Upload 20 verified betas' },
      { id: 'consistent', name: 'Consistent', icon: '🔥', requirement: 'Train 30 days in a row' }
    ]
  }
};

// Helper function to clear all mock data
export const clearMockData = () => {
  console.log('Mock data cleared - ready for real API integration');
  return {
    currentUser: null,
    subscriptions: [],
    trainingPlans: [],
    recoveryLogs: [],
    boulders: [],
    tournaments: [],
    leaderboard: [],
    gradePoints: {},
    customizations: { avatars: [], themes: [], badges: [] }
  };
};

// Check if we're in PWA mode (app view) vs landing page
export const isPWA = () => {
  return window.location.pathname.startsWith('/app') || 
         window.matchMedia('(display-mode: standalone)').matches;
};
