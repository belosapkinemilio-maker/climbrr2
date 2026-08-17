import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { mockData } from './mockData.js';
import { 
  Home, Dumbbell, Heart, Trophy, User, PlusCircle, 
  Video, Scan, LogOut, Settings, Award, Calendar,
  CheckCircle, Clock, XCircle
} from 'lucide-react';

// Landing Page Component
function LandingPage() {
  return (
    <div className="landing-page">
      <h1>🧗 Climb Gym App</h1>
      <p>
        Track your climbing progress, manage subscriptions, follow training plans, 
        monitor recovery, and compete in gym tournaments. Scan QR codes next to boulders 
        to watch beta videos and submit your attempts!
      </p>
      <a href="/app/" className="download-btn">
        Launch App
      </a>
      <p style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#888' }}>
        Or scan the QR code to install as PWA on your mobile device
      </p>
    </div>
  );
}

// Navigation Component
function NavBar({ currentUser, setCurrentView }) {
  const location = useLocation();
  
  const navItems = [
    { path: '/app/dashboard', label: 'Home', icon: Home },
    { path: '/app/training', label: 'Training', icon: Dumbbell },
    { path: '/app/recovery', label: 'Recovery', icon: Heart },
    { path: '/app/boulders', label: 'Boulders', icon: Award },
    { path: '/app/tournaments', label: 'Tournaments', icon: Trophy },
    { path: '/app/leaderboard', label: 'Leaderboard', icon: User },
  ];

  if (currentUser?.role === 'owner') {
    navItems.push({ path: '/app/owner', label: 'Owner Panel', icon: Settings });
  }

  return (
    <nav className="nav-bar">
      <Link to="/app/dashboard" className="nav-logo">🧗 ClimbGym</Link>
      <div className="nav-links">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <Icon size={20} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

// Dashboard Component
function Dashboard({ data }) {
  const user = data.currentUser;
  
  return (
    <div>
      <h2 className="page-title">Welcome back, {user.name}!</h2>
      
      <div className="grid grid-2">
        <div className="card">
          <h3>📊 Your Stats</h3>
          <p>Points: <strong>{user.points}</strong></p>
          <p>Level: <strong>{user.level}</strong></p>
          <p>Grade: <strong>{data.leaderboard.find(l => l.userId === user.id)?.grade || 'N/A'}</strong></p>
        </div>
        
        <div className="card">
          <h3>🎯 Quick Actions</h3>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button className="btn">Scan QR Code</button>
            <button className="btn btn-secondary">Log Recovery</button>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>🏆 Recent Achievements</h3>
        <p>Keep climbing to unlock more badges!</p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          {data.customizations.badges.slice(0, 3).map(badge => (
            <div key={badge.id} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem' }}>{badge.icon}</div>
              <div style={{ fontSize: '0.8rem' }}>{badge.name}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>📅 Upcoming Tournaments</h3>
        {data.tournaments.filter(t => t.status === 'open' || t.status === 'upcoming').slice(0, 2).map(tour => (
          <div key={tour.id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #0f3460' }}>
            <h4>{tour.name}</h4>
            <p>{tour.date} • {tour.format}</p>
            <span className={`badge ${tour.status === 'open' ? 'badge-success' : 'badge-warning'}`}>
              {tour.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Training Plans Component
function TrainingPlans({ data }) {
  return (
    <div>
      <h2 className="page-title">Training Plans</h2>
      <div className="grid grid-2">
        {data.trainingPlans.map(plan => (
          <div key={plan.id} className="card">
            <h3>{plan.name}</h3>
            <p><strong>Difficulty:</strong> {plan.difficulty}</p>
            <p><strong>Duration:</strong> {plan.duration}</p>
            <p><strong>Focus:</strong> {plan.focus.join(', ')}</p>
            <div style={{ marginTop: '1rem' }}>
              <h4>Sessions:</h4>
              {plan.sessions.map((session, idx) => (
                <div key={idx} style={{ marginBottom: '0.5rem' }}>
                  <strong>{session.day}:</strong> {session.exercises.join(', ')}
                </div>
              ))}
            </div>
            <button className="btn" style={{ marginTop: '1rem' }}>Start Plan</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Recovery Tracking Component
function RecoveryTracking({ data, addRecoveryLog }) {
  const [newLog, setNewLog] = useState({
    skinCondition: 'good',
    muscleFatigue: 'low',
    tendonHealth: 'excellent',
    notes: '',
    recoveryActions: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addRecoveryLog({
      ...newLog,
      id: `rec${Date.now()}`,
      userId: data.currentUser.id,
      date: new Date().toISOString().split('T')[0],
      recoveryActions: newLog.recoveryActions.split(',').map(a => a.trim())
    });
    setNewLog({ skinCondition: 'good', muscleFatigue: 'low', tendonHealth: 'excellent', notes: '', recoveryActions: '' });
  };

  return (
    <div>
      <h2 className="page-title">Recovery Tracking</h2>
      
      <div className="card">
        <h3>Log Today's Recovery</h3>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Skin Condition</label>
            <select value={newLog.skinCondition} onChange={(e) => setNewLog({...newLog, skinCondition: e.target.value})}>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor</option>
            </select>
          </div>
          
          <div className="input-group">
            <label>Muscle Fatigue</label>
            <select value={newLog.muscleFatigue} onChange={(e) => setNewLog({...newLog, muscleFatigue: e.target.value})}>
              <option value="low">Low</option>
              <option value="moderate">Moderate</option>
              <option value="high">High</option>
              <option value="extreme">Extreme</option>
            </select>
          </div>
          
          <div className="input-group">
            <label>Tendon Health</label>
            <select value={newLog.tendonHealth} onChange={(e) => setNewLog({...newLog, tendonHealth: e.target.value})}>
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="concerning">Concerning</option>
            </select>
          </div>
          
          <div className="input-group">
            <label>Notes</label>
            <textarea 
              value={newLog.notes}
              onChange={(e) => setNewLog({...newLog, notes: e.target.value})}
              placeholder="How are you feeling today?"
              rows="3"
            />
          </div>
          
          <div className="input-group">
            <label>Recovery Actions (comma separated)</label>
            <input 
              type="text"
              value={newLog.recoveryActions}
              onChange={(e) => setNewLog({...newLog, recoveryActions: e.target.value})}
              placeholder="e.g., Stretching, Ice, Massage"
            />
          </div>
          
          <button type="submit" className="btn">Log Recovery</button>
        </form>
      </div>

      <div className="card">
        <h3>Recent Logs</h3>
        {data.recoveryLogs.filter(log => log.userId === data.currentUser.id).map(log => (
          <div key={log.id} style={{ padding: '1rem 0', borderBottom: '1px solid #0f3460' }}>
            <p><strong>Date:</strong> {log.date}</p>
            <p>Skin: <span className="badge badge-info">{log.skinCondition}</span> | 
               Muscles: <span className="badge badge-warning">{log.muscleFatigue}</span> | 
               Tendons: <span className="badge badge-success">{log.tendonHealth}</span></p>
            <p>{log.notes}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Boulder List Component
function BoulderList({ data, onViewBoulder }) {
  return (
    <div>
      <h2 className="page-title">Gym Boulders</h2>
      <div className="grid grid-3">
        {data.boulders.map(boulder => (
          <div key={boulder.id} className="card">
            <h3>{boulder.name}</h3>
            <p><strong>Grade:</strong> {boulder.grade}</p>
            <p><strong>Color:</strong> {boulder.color}</p>
            <p><strong>Location:</strong> {boulder.location}</p>
            <p><strong>Setter:</strong> {boulder.setter}</p>
            <p><strong>Completions:</strong> {boulder.completions}</p>
            <button className="btn" onClick={() => onViewBoulder(boulder)} style={{ marginTop: '1rem' }}>
              View Details & Beta
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Single Boulder Detail with QR and Beta
function BoulderDetail({ boulder, data, onBack, onUploadAttempt, onVerifyAttempt }) {
  const isOwner = data.currentUser.role === 'owner';
  const qrValue = `${window.location.origin}/app/boulder/${boulder.id}`;
  
  return (
    <div>
      <button className="btn btn-outline" onClick={onBack} style={{ marginBottom: '1rem' }}>← Back</button>
      
      <div className="card">
        <h2>{boulder.name}</h2>
        <p><strong>Grade:</strong> {boulder.grade}</p>
        <p><strong>Color:</strong> {boulder.color}</p>
        <p><strong>Location:</strong> {boulder.location}</p>
        <p><strong>Setter:</strong> {boulder.setter}</p>
        <p><strong>Date Set:</strong> {boulder.dateSet}</p>
        <p><strong>Total Completions:</strong> {boulder.completions}</p>
      </div>

      {isOwner && (
        <div className="card qr-section">
          <h3>📱 QR Code for Print</h3>
          <p>Print this and place it next to the boulder</p>
          <div className="qr-code">
            <QRCodeSVG value={qrValue} size={256} />
          </div>
          <p style={{ fontSize: '0.8rem', color: '#888' }}>ID: {boulder.qrCodeId}</p>
        </div>
      )}

      <div className="card">
        <h3>🎬 Official Beta</h3>
        <video className="video-player" controls>
          <source src={boulder.betaVideo} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      </div>

      <div className="card">
        <h3>📤 Upload Your Attempt</h3>
        <p>Record yourself completing the boulder and upload for verification</p>
        <div className="input-group">
          <label>Video URL or File</label>
          <input type="file" accept="video/*" id="videoUpload" />
        </div>
        <button className="btn" onClick={() => {
          const fileInput = document.getElementById('videoUpload');
          if (fileInput.files[0]) {
            onUploadAttempt(boulder.id, URL.createObjectURL(fileInput.files[0]));
          }
        }}>Submit Attempt</button>
      </div>

      <div className="card">
        <h3>📋 Attempts</h3>
        {boulder.attempts.length === 0 ? (
          <p>No attempts yet. Be the first!</p>
        ) : (
          boulder.attempts.map((attempt, idx) => {
            const attemptUser = data.leaderboard.find(l => l.userId === attempt.userId);
            return (
              <div key={idx} style={{ padding: '1rem 0', borderBottom: '1px solid #0f3460' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="user-info">
                    <div className="avatar">{attemptUser?.avatar || '👤'}</div>
                    <div>
                      <strong>{attemptUser?.name || 'Unknown'}</strong>
                      <p>{attempt.date}</p>
                    </div>
                  </div>
                  <div>
                    {attempt.status === 'pending' && <span className="badge badge-warning"><Clock size={14} /> Pending</span>}
                    {attempt.status === 'verified' && <span className="badge badge-success"><CheckCircle size={14} /> Verified</span>}
                    {attempt.status === 'rejected' && <span className="badge" style={{ backgroundColor: '#e74c3c' }}><XCircle size={14} /> Rejected</span>}
                  </div>
                </div>
                
                {isOwner && attempt.status === 'pending' && (
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-success" onClick={() => onVerifyAttempt(boulder.id, attempt.userId, true)}>
                      Verify & Award Points
                    </button>
                    <button className="btn btn-secondary" onClick={() => onVerifyAttempt(boulder.id, attempt.userId, false)}>
                      Reject
                    </button>
                  </div>
                )}
                
                {attempt.status === 'verified' && (
                  <p style={{ marginTop: '0.5rem', color: '#f39c12' }}>+{attempt.pointsAwarded} points awarded</p>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// Tournaments Component
function Tournaments({ data, onRegister }) {
  return (
    <div>
      <h2 className="page-title">Tournaments</h2>
      <div className="grid grid-2">
        {data.tournaments.map(tour => (
          <div key={tour.id} className="card">
            <h3>{tour.name}</h3>
            <p><strong>Date:</strong> {tour.date}</p>
            <p><strong>Format:</strong> {tour.format}</p>
            <p><strong>Entry Fee:</strong> ${tour.entryFee}</p>
            <p><strong>Participants:</strong> {tour.currentParticipants}/{tour.maxParticipants}</p>
            <p>{tour.description}</p>
            
            <div style={{ margin: '1rem 0' }}>
              <h4>Prizes:</h4>
              <ul>
                {tour.prizes.map((prize, idx) => (
                  <li key={idx}>{prize}</li>
                ))}
              </ul>
            </div>
            
            <span className={`badge ${
              tour.status === 'open' ? 'badge-success' : 
              tour.status === 'upcoming' ? 'badge-warning' : 'badge-info'
            }`}>
              {tour.status.toUpperCase()}
            </span>
            
            {tour.status === 'open' && (
              <button className="btn" onClick={() => onRegister(tour.id)} style={{ marginTop: '1rem' }}>
                Register Now
              </button>
            )}
            
            {tour.winners && (
              <div style={{ marginTop: '1rem' }}>
                <h4>🏆 Winners:</h4>
                {tour.winners.map(winner => (
                  <p key={winner.rank}>#{winner.rank}: {winner.name}</p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Leaderboard Component
function Leaderboard({ data }) {
  return (
    <div>
      <h2 className="page-title">Leaderboard</h2>
      <div className="card">
        {data.leaderboard.map((entry, idx) => (
          <div key={entry.userId} className="leaderboard-row">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span className="rank">#{entry.rank}</span>
              <div className="user-info">
                <div className="avatar">{entry.avatar}</div>
                <div>
                  <strong>{entry.name}</strong>
                  <p style={{ fontSize: '0.9rem', color: '#888' }}>Max Grade: {entry.grade}</p>
                </div>
              </div>
            </div>
            <span className="points">{entry.points} pts</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Owner Panel - Add Boulders, Verify Attempts
function OwnerPanel({ data, onAddBoulder }) {
  const [newBoulder, setNewBoulder] = useState({
    name: '',
    grade: 'V0',
    color: '',
    location: '',
    betaVideo: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddBoulder({
      ...newBoulder,
      id: `boulder${Date.now()}`,
      setter: data.currentUser.name,
      dateSet: new Date().toISOString().split('T')[0],
      qrCodeId: `qr_boulder${Date.now()}`,
      attempts: [],
      completions: 0
    });
    setNewBoulder({ name: '', grade: 'V0', color: '', location: '', betaVideo: '' });
  };

  const pendingAttempts = data.boulders.flatMap(b => 
    b.attempts.filter(a => a.status === 'pending').map(a => ({ ...a, boulderName: b.name, boulderId: b.id }))
  );

  return (
    <div>
      <h2 className="page-title">Owner Panel</h2>
      
      <div className="card">
        <h3>➕ Add New Boulder</h3>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Boulder Name</label>
            <input 
              type="text" 
              value={newBoulder.name}
              onChange={(e) => setNewBoulder({...newBoulder, name: e.target.value})}
              required
            />
          </div>
          
          <div className="input-group">
            <label>Grade</label>
            <select value={newBoulder.grade} onChange={(e) => setNewBoulder({...newBoulder, grade: e.target.value})}>
              {Object.keys(data.gradePoints).map(grade => (
                <option key={grade} value={grade}>{grade}</option>
              ))}
            </select>
          </div>
          
          <div className="input-group">
            <label>Color</label>
            <input 
              type="text" 
              value={newBoulder.color}
              onChange={(e) => setNewBoulder({...newBoulder, color: e.target.value})}
              placeholder="e.g., Blue, Red, Black"
              required
            />
          </div>
          
          <div className="input-group">
            <label>Location</label>
            <input 
              type="text" 
              value={newBoulder.location}
              onChange={(e) => setNewBoulder({...newBoulder, location: e.target.value})}
              placeholder="e.g., Sector A, Wall 3"
              required
            />
          </div>
          
          <div className="input-group">
            <label>Beta Video URL</label>
            <input 
              type="url" 
              value={newBoulder.betaVideo}
              onChange={(e) => setNewBoulder({...newBoulder, betaVideo: e.target.value})}
              placeholder="https://example.com/video.mp4"
              required
            />
          </div>
          
          <button type="submit" className="btn">Create Boulder & Generate QR</button>
        </form>
      </div>

      {pendingAttempts.length > 0 && (
        <div className="card">
          <h3>⏳ Pending Verifications ({pendingAttempts.length})</h3>
          {pendingAttempts.map((attempt, idx) => {
            const user = data.leaderboard.find(l => l.userId === attempt.userId);
            return (
              <div key={idx} style={{ padding: '1rem 0', borderBottom: '1px solid #0f3460' }}>
                <p><strong>Boulder:</strong> {attempt.boulderName}</p>
                <p><strong>User:</strong> {user?.name || attempt.userId}</p>
                <p><strong>Date:</strong> {attempt.date}</p>
                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <button className="btn" onClick={() => {}}>Review Video</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="card">
        <h3>📊 Gym Statistics</h3>
        <p>Total Boulders: {data.boulders.length}</p>
        <p>Total Completions: {data.boulders.reduce((sum, b) => sum + b.completions, 0)}</p>
        <p>Active Users: {data.leaderboard.length}</p>
      </div>
    </div>
  );
}

// Subscriptions Component
function Subscriptions({ data }) {
  return (
    <div>
      <h2 className="page-title">Subscriptions</h2>
      <div className="grid grid-3">
        {data.subscriptions.map(sub => (
          <div key={sub.id} className="card" style={{ textAlign: 'center' }}>
            <h3>{sub.name}</h3>
            <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e94560' }}>
              ${sub.price}<span style={{ fontSize: '1rem' }}>/month</span>
            </p>
            <ul style={{ listStyle: 'none', textAlign: 'left', margin: '1rem 0' }}>
              {sub.features.map((feature, idx) => (
                <li key={idx} style={{ padding: '0.5rem 0', borderBottom: '1px solid #0f3460' }}>
                  ✓ {feature}
                </li>
              ))}
            </ul>
            <button className="btn">Choose Plan</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [data, setData] = useState(mockData);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedBoulder, setSelectedBoulder] = useState(null);
  const [showLanding, setShowLanding] = useState(true);

  // Handlers
  const addRecoveryLog = (log) => {
    setData(prev => ({
      ...prev,
      recoveryLogs: [log, ...prev.recoveryLogs]
    }));
  };

  const uploadAttempt = (boulderId, videoUrl) => {
    setData(prev => ({
      ...prev,
      boulders: prev.boulders.map(b => 
        b.id === boulderId 
          ? { 
              ...b, 
              attempts: [...b.attempts, { 
                userId: prev.currentUser.id, 
                videoUrl, 
                status: 'pending', 
                date: new Date().toISOString().split('T')[0] 
              }] 
            }
          : b
      )
    }));
    alert('Attempt submitted! Waiting for owner verification.');
  };

  const verifyAttempt = (boulderId, userId, verified) => {
    const boulder = data.boulders.find(b => b.id === boulderId);
    const points = verified ? data.gradePoints[boulder.grade] : 0;
    
    setData(prev => ({
      ...prev,
      boulders: prev.boulders.map(b => 
        b.id === boulderId 
          ? { 
              ...b, 
              attempts: b.attempts.map(a => 
                a.userId === userId 
                  ? { ...a, status: verified ? 'verified' : 'rejected', pointsAwarded: points }
                  : a
              ),
              completions: verified ? b.completions + 1 : b.completions
            }
          : b
      ),
      leaderboard: verified ? prev.leaderboard.map(l => 
        l.userId === userId ? { ...l, points: l.points + points } : l
      ) : prev.leaderboard,
      currentUser: verified && prev.currentUser.id === userId 
        ? { ...prev.currentUser, points: prev.currentUser.points + points }
        : prev.currentUser
    }));
  };

  const addBoulder = (boulder) => {
    setData(prev => ({
      ...prev,
      boulders: [...prev.boulders, boulder]
    }));
    alert('Boulder created! QR code generated and ready to print.');
  };

  const registerTournament = (tournamentId) => {
    setData(prev => ({
      ...prev,
      tournaments: prev.tournaments.map(t => 
        t.id === tournamentId 
          ? { ...t, currentParticipants: t.currentParticipants + 1 }
          : t
      )
    }));
    alert('Successfully registered for tournament!');
  };

  // Check if we should show landing page
  useEffect(() => {
    const isAppPath = window.location.pathname.startsWith('/app');
    setShowLanding(!isAppPath);
  }, []);

  if (showLanding && window.location.pathname === '/') {
    return <LandingPage />;
  }

  return (
    <Router>
      <div className="app-container">
        <NavBar currentUser={data.currentUser} setCurrentView={setCurrentView} />
        <main className="main-content">
          <Routes>
            <Route path="/app/dashboard" element={<Dashboard data={data} />} />
            <Route path="/app/training" element={<TrainingPlans data={data} />} />
            <Route path="/app/recovery" element={<RecoveryTracking data={data} addRecoveryLog={addRecoveryLog} />} />
            <Route path="/app/boulders" element={
              selectedBoulder ? (
                <BoulderDetail 
                  boulder={selectedBoulder} 
                  data={data} 
                  onBack={() => setSelectedBoulder(null)}
                  onUploadAttempt={uploadAttempt}
                  onVerifyAttempt={verifyAttempt}
                />
              ) : (
                <BoulderList data={data} onViewBoulder={setSelectedBoulder} />
              )
            } />
            <Route path="/app/boulder/:id" element={
              <BoulderDetail 
                boulder={selectedBoulder || data.boulders[0]} 
                data={data} 
                onBack={() => setSelectedBoulder(null)}
                onUploadAttempt={uploadAttempt}
                onVerifyAttempt={verifyAttempt}
              />
            } />
            <Route path="/app/tournaments" element={<Tournaments data={data} onRegister={registerTournament} />} />
            <Route path="/app/leaderboard" element={<Leaderboard data={data} />} />
            <Route path="/app/owner" element={
              data.currentUser.role === 'owner' 
                ? <OwnerPanel data={data} onAddBoulder={addBoulder} />
                : <div>Access denied. Owner privileges required.</div>
            } />
            <Route path="/app/subscriptions" element={<Subscriptions data={data} />} />
            <Route path="/app/profile" element={
              <div className="card">
                <h2>Profile Settings</h2>
                <p>Name: {data.currentUser.name}</p>
                <p>Email: {data.currentUser.email}</p>
                <p>Points: {data.currentUser.points}</p>
                <p>Level: {data.currentUser.level}</p>
              </div>
            } />
            <Route path="/app/*" element={<Dashboard data={data} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
