# Climb Gym App - Frontend

A Progressive Web App (PWA) for climbing gyms to manage subscriptions, training plans, recovery tracking, boulder problems with QR codes, and tournaments.

## Features

### For Users:
- **Dashboard**: View stats, points, level, and upcoming tournaments
- **Training Plans**: Browse and follow structured training programs
- **Recovery Tracking**: Log skin condition, muscle fatigue, and tendon health
- **Boulder Problems**: 
  - View all gym boulders with grades and locations
  - Scan QR codes next to physical boulders
  - Watch official beta videos
  - Upload attempt videos for verification
  - Earn points when attempts are verified by owners
- **Tournaments**: Register for and view gym competitions
- **Leaderboard**: Track rankings based on completed boulders
- **Profile**: Customize avatar and view achievements

### For Owners:
- **Add Boulders**: Create new boulder problems with grade, color, location, and beta video
- **QR Code Generation**: Automatically generate printable QR codes for each boulder
- **Verify Attempts**: Review user-submitted attempt videos and award points
- **Tournament Management**: Create and manage gym competitions
- **Gym Statistics**: View overall gym metrics

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool
- **React Router** - Navigation
- **qrcode.react** - QR code generation
- **lucide-react** - Icons
- **Vite PWA Plugin** - Progressive Web App support
- **Workbox** - Service worker for offline functionality

## Mock Data

The app uses mock data stored in `src/mockData.js`. To remove mock data and prepare for real API integration:

1. Delete the `src/mockData.js` file, OR
2. Call `clearMockData()` function exported from that file

All data is clearly commented and organized by feature for easy removal.

## Project Structure

```
climbing-app/
├── public/              # Static assets (PWA icons, etc.)
├── src/
│   ├── App.jsx          # Main app component with routing
│   ├── index.css        # Global styles
│   ├── main.jsx         # Entry point
│   └── mockData.js      # Mock data (easy to remove)
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite + PWA configuration
```

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## PWA Installation

The app is configured as a PWA with:
- **Landing Page** at `/` - Marketing page with download button
- **App** at `/app/` - The actual application
- **Service Worker** - Enabled for offline functionality
- **Manifest** - Configured for standalone mode

Users can:
1. Visit the site on mobile
2. Tap "Add to Home Screen"
3. Launch as a native app

## Routes

- `/` - Landing page
- `/app/dashboard` - User dashboard
- `/app/training` - Training plans
- `/app/recovery` - Recovery tracking
- `/app/boulders` - Boulder list
- `/app/boulder/:id` - Single boulder detail with QR and beta
- `/app/tournaments` - Tournament management
- `/app/leaderboard` - Rankings
- `/app/owner` - Owner panel (requires owner role)
- `/app/subscriptions` - Membership plans
- `/app/profile` - User profile

## Grade Points System

Points awarded for verified completions:
- V0: 5 pts
- V1: 10 pts
- V2: 15 pts
- V3: 25 pts
- V4: 35 pts
- V5: 50 pts
- V6: 75 pts
- V7: 100 pts
- V8: 150 pts
- V9: 200 pts
- V10: 300 pts

## Customization

Users can unlock:
- Different avatars (🧗, 🦍, 🐆, 🦅, etc.)
- Color themes (Dark, Light, Nature, Sunset)
- Achievement badges (First Send, V3 Master, Champion, etc.)

## License

MIT
