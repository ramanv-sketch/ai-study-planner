const express = require('express');
const cors = require('cors');
//const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
//app.use(bodyParser.json());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend')));

// Data persistence directory
const DATA_DIR = path.join(__dirname, 'data');
const PLANS_FILE = path.join(DATA_DIR, 'plans.json');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');
const REWARDS_FILE = path.join(DATA_DIR, 'rewards.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Load data from files
function loadData() {
  try {
    if (fs.existsSync(PLANS_FILE)) {
      const plansData = JSON.parse(fs.readFileSync(PLANS_FILE, 'utf8'));
      Object.entries(plansData).forEach(([key, value]) => studyPlans.set(key, value));
    }
    if (fs.existsSync(PROFILES_FILE)) {
      const profilesData = JSON.parse(fs.readFileSync(PROFILES_FILE, 'utf8'));
      Object.entries(profilesData).forEach(([key, value]) => userProfiles.set(key, value));
    }
    if (fs.existsSync(REWARDS_FILE)) {
      const rewardsData = JSON.parse(fs.readFileSync(REWARDS_FILE, 'utf8'));
      Object.entries(rewardsData).forEach(([key, value]) => rewardData.set(key, value));
    }
    console.log('✅ Data loaded from disk');
  } catch (error) {
    console.log('📝 Starting with fresh data');
  }
}

// Save data to files
function saveData() {
  try {
    const plansObj = Object.fromEntries(studyPlans);
    const profilesObj = Object.fromEntries(userProfiles);
    const rewardsObj = Object.fromEntries(rewardData);
    
    fs.writeFileSync(PLANS_FILE, JSON.stringify(plansObj, null, 2));
    fs.writeFileSync(PROFILES_FILE, JSON.stringify(profilesObj, null, 2));
    fs.writeFileSync(REWARDS_FILE, JSON.stringify(rewardsObj, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}

// Auto-save every 30 seconds
setInterval(saveData, 30000);

// In-memory storage
const studyPlans = new Map();
const userProfiles = new Map();
const rewardData = new Map();

// Load existing data on startup
loadData();

// Subject difficulty multipliers
const SUBJECT_DIFFICULTY = {
  'Mathematics': 1.5,
  'Physics': 1.4,
  'Chemistry': 1.3,
  'Biology': 1.1,
  'Computer Science': 1.4,
  'Programming': 1.4,
  'History': 1.0,
  'Literature': 1.0,
  'Economics': 1.2,
  'Psychology': 1.1,
  'Engineering': 1.4,
  'Medicine': 1.5,
  'Law': 1.2,
  'Business': 1.1,
  'Languages': 1.1,
  'Art': 0.9,
  'Music': 0.9,
  'Other': 1.2
};

// Level system configuration
const LEVELS = [
  { level: 1, title: 'Novice', xpRequired: 0, color: '#94a3b8' },
  { level: 2, title: 'Beginner', xpRequired: 100, color: '#64748b' },
  { level: 3, title: 'Apprentice', xpRequired: 250, color: '#3b82f6' },
  { level: 4, title: 'Learner', xpRequired: 500, color: '#8b5cf6' },
  { level: 5, title: 'Scholar', xpRequired: 1000, color: '#ec4899' },
  { level: 6, title: 'Expert', xpRequired: 2000, color: '#f59e0b' },
  { level: 7, title: 'Master', xpRequired: 4000, color: '#10b981' },
  { level: 8, title: 'Grand Master', xpRequired: 8000, color: '#7c3aed' },
  { level: 9, title: 'Legend', xpRequired: 15000, color: '#ef4444' },
  { level: 10, title: 'Mythical', xpRequired: 30000, color: '#fbbf24' }
];

// Achievement badges
const BADGES = {
  // Streak badges
  'streak_3': { id: 'streak_3', name: 'Getting Warm', description: '3-day study streak', icon: '🔥', xp: 50, color: '#f97316' },
  'streak_7': { id: 'streak_7', name: 'Week Warrior', description: '7-day study streak', icon: '⚡', xp: 150, color: '#eab308' },
  'streak_14': { id: 'streak_14', name: 'Fortnight Fighter', description: '14-day study streak', icon: '💪', xp: 350, color: '#22c55e' },
  'streak_30': { id: 'streak_30', name: 'Monthly Master', description: '30-day study streak', icon: '👑', xp: 1000, color: '#a855f7' },

  // Session badges
  'sessions_10': { id: 'sessions_10', name: 'Dedicated Student', description: 'Complete 10 sessions', icon: '📚', xp: 100, color: '#3b82f6' },
  'sessions_50': { id: 'sessions_50', name: 'Study Champion', description: 'Complete 50 sessions', icon: '🏆', xp: 500, color: '#fbbf24' },
  'sessions_100': { id: 'sessions_100', name: 'Learning Legend', description: 'Complete 100 sessions', icon: '🌟', xp: 1500, color: '#ec4899' },

  // Time badges
  'early_bird': { id: 'early_bird', name: 'Early Bird', description: 'Study before 7 AM', icon: '🌅', xp: 75, color: '#fb923c' },
  'night_owl': { id: 'night_owl', name: 'Night Owl', description: 'Study after 10 PM', icon: '🦉', xp: 75, color: '#6366f1' },
  'marathon': { id: 'marathon', name: 'Marathon Session', description: 'Study for 4+ hours in a day', icon: '🏃', xp: 200, color: '#14b8a6' },

  // Subject badges
  'multi_subject': { id: 'multi_subject', name: 'Polymath', description: 'Study 5+ different subjects', icon: '🧠', xp: 250, color: '#8b5cf6' },
  'math_master': { id: 'math_master', name: 'Math Master', description: 'Complete 20 math sessions', icon: '📐', xp: 300, color: '#06b6d4' },
  'code_ninja': { id: 'code_ninja', name: 'Code Ninja', description: 'Complete 20 programming sessions', icon: '💻', xp: 300, color: '#10b981' },

  // Achievement badges
  'perfect_day': { id: 'perfect_day', name: 'Perfect Day', description: 'Complete all scheduled sessions in a day', icon: '✨', xp: 150, color: '#f472b6' },
  'goal_crusher': { id: 'goal_crusher', name: 'Goal Crusher', description: 'Reach 100% productivity score', icon: '🎯', xp: 200, color: '#22c55e' },
  'first_plan': { id: 'first_plan', name: 'New Journey', description: 'Create your first study plan', icon: '🚀', xp: 50, color: '#60a5fa' }
};

// Daily challenges generator
function generateDailyChallenges() {
  const today = new Date().toDateString();
  const challenges = [
    { id: 'daily_1', title: 'Morning Start', description: 'Complete a session before 10 AM', xp: 50, icon: '🌄', type: 'morning' },
    { id: 'daily_2', title: 'Subject Explorer', description: 'Study 3 different subjects', xp: 75, icon: '🗺️', type: 'variety' },
    { id: 'daily_3', title: 'Focus Master', description: 'Complete 4+ hours of study', xp: 100, icon: '🎯', type: 'duration' },
    { id: 'daily_4', title: 'Perfect Attendance', description: 'Complete all scheduled sessions', xp: 125, icon: '✅', type: 'completion' },
    { id: 'daily_5', title: 'Quick Learner', description: 'Complete 5 sessions in a day', xp: 100, icon: '⚡', type: 'speed' }
  ];

  // Pick 3 random challenges for today
  const shuffled = challenges.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 3).map(c => ({ ...c, date: today, completed: false }));
}

// Reward store items
const REWARD_STORE = [
  { id: 'theme_dark', name: 'Dark Theme', description: 'Unlock dark mode', icon: '🌙', cost: 500, type: 'theme' },
  { id: 'theme_light', name: 'Light Theme', description: 'Classic light mode', icon: '☀️', cost: 500, type: 'theme' },
  { id: 'avatar_1', name: 'Cool Avatar #1', description: 'Stylish profile picture', icon: '😎', cost: 300, type: 'avatar' },
  { id: 'avatar_2', name: 'Cool Avatar #2', description: 'Another stylish pic', icon: '🤓', cost: 300, type: 'avatar' },
  { id: 'avatar_3', name: 'Cool Avatar #3', description: 'Yet another pic', icon: '🧑‍🎓', cost: 300, type: 'avatar' },
  { id: 'badge_frame', name: 'Golden Frame', description: 'Special badge frame', icon: '🖼️', cost: 750, type: 'cosmetic' },
  { id: 'confetti', name: 'Confetti Effect', description: 'Extra celebration', icon: '🎉', cost: 400, type: 'effect' },
  { id: 'sound_pack', name: 'Sound Pack', description: 'Custom achievement sounds', icon: '🔔', cost: 600, type: 'audio' }
];

// Get or create user profile
function getOrCreateProfile(userId) {
  if (!userProfiles.has(userId)) {
    const profile = {
      id: userId,
      name: 'Student',
      email: '',
      avatar: 'default',
      createdAt: new Date().toISOString(),
      totalXP: 0,
      currentXP: 0,
      level: 1,
      streak: 0,
      lastStudyDate: null,
      totalSessions: 0,
      totalHours: 0,
      completedChallenges: [],
      unlockedBadges: [],
      purchasedItems: [],
      settings: {
        theme: 'light',
        notifications: true,
        soundEnabled: true
      }
    };
    userProfiles.set(userId, profile);

    // Initialize reward data
    rewardData.set(userId, {
      dailyChallenges: generateDailyChallenges(),
      sessionHistory: [],
      subjectStats: {},
      lastChallengeUpdate: new Date().toDateString()
    });
  }
  return userProfiles.get(userId);
}

// Calculate level from XP
function calculateLevel(totalXP) {
  for (let i = LEVELS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVELS[i].xpRequired) {
      return LEVELS[i];
    }
  }
  return LEVELS[0];
}

// Add XP to user
function addXP(userId, amount, source = '') {
  const profile = getOrCreateProfile(userId);
  const oldLevel = profile.level;

  profile.totalXP += amount;
  profile.currentXP = profile.totalXP - LEVELS[profile.level - 1].xpRequired;

  const newLevel = calculateLevel(profile.totalXP);
  const leveledUp = newLevel.level > oldLevel;

  if (leveledUp) {
    profile.level = newLevel.level;
    profile.currentXP = profile.totalXP - newLevel.xpRequired;
  }

  userProfiles.set(userId, profile);

  return {
    newTotalXP: profile.totalXP,
    newLevel: profile.level,
    leveledUp,
    oldLevel,
    levelData: newLevel
  };
}

// Check and award badges
function checkBadges(userId, profile, rewardData) {
  const newBadges = [];

  // Streak badges
  if (profile.streak >= 3 && !profile.unlockedBadges.includes('streak_3')) {
    newBadges.push(BADGES['streak_3']);
    profile.unlockedBadges.push('streak_3');
  }
  if (profile.streak >= 7 && !profile.unlockedBadges.includes('streak_7')) {
    newBadges.push(BADGES['streak_7']);
    profile.unlockedBadges.push('streak_7');
  }
  if (profile.streak >= 14 && !profile.unlockedBadges.includes('streak_14')) {
    newBadges.push(BADGES['streak_14']);
    profile.unlockedBadges.push('streak_14');
  }
  if (profile.streak >= 30 && !profile.unlockedBadges.includes('streak_30')) {
    newBadges.push(BADGES['streak_30']);
    profile.unlockedBadges.push('streak_30');
  }

  // Session badges
  if (profile.totalSessions >= 10 && !profile.unlockedBadges.includes('sessions_10')) {
    newBadges.push(BADGES['sessions_10']);
    profile.unlockedBadges.push('sessions_10');
  }
  if (profile.totalSessions >= 50 && !profile.unlockedBadges.includes('sessions_50')) {
    newBadges.push(BADGES['sessions_50']);
    profile.unlockedBadges.push('sessions_50');
  }
  if (profile.totalSessions >= 100 && !profile.unlockedBadges.includes('sessions_100')) {
    newBadges.push(BADGES['sessions_100']);
    profile.unlockedBadges.push('sessions_100');
  }

  // Time-based badges
  const todayHistory = rewardData.sessionHistory.filter(s => 
    new Date(s.completedAt).toDateString() === new Date().toDateString()
  );
  
  // Early bird (before 7 AM)
  if (!profile.unlockedBadges.includes('early_bird')) {
    const hasEarlySession = rewardData.sessionHistory.some(s => 
      new Date(s.completedAt).getHours() < 7
    );
    if (hasEarlySession) {
      newBadges.push(BADGES['early_bird']);
      profile.unlockedBadges.push('early_bird');
    }
  }
  
  // Night owl (after 10 PM)
  if (!profile.unlockedBadges.includes('night_owl')) {
    const hasLateSession = rewardData.sessionHistory.some(s => 
      new Date(s.completedAt).getHours() >= 22
    );
    if (hasLateSession) {
      newBadges.push(BADGES['night_owl']);
      profile.unlockedBadges.push('night_owl');
    }
  }
  
  // Marathon (4+ hours in a day)
  if (!profile.unlockedBadges.includes('marathon')) {
    const todayMinutes = todayHistory.reduce((sum, s) => sum + s.duration, 0);
    if (todayMinutes >= 240) {
      newBadges.push(BADGES['marathon']);
      profile.unlockedBadges.push('marathon');
    }
  }

  // Subject badges
  const uniqueSubjects = new Set(rewardData.sessionHistory.map(s => s.subject));
  
  // Polymath (5+ subjects)
  if (uniqueSubjects.size >= 5 && !profile.unlockedBadges.includes('multi_subject')) {
    newBadges.push(BADGES['multi_subject']);
    profile.unlockedBadges.push('multi_subject');
  }
  
  // Math master (20 math sessions)
  if (!profile.unlockedBadges.includes('math_master')) {
    const mathSessions = rewardData.sessionHistory.filter(s => 
      s.subject.toLowerCase().includes('math')
    ).length;
    if (mathSessions >= 20) {
      newBadges.push(BADGES['math_master']);
      profile.unlockedBadges.push('math_master');
    }
  }
  
  // Code ninja (20 programming sessions)
  if (!profile.unlockedBadges.includes('code_ninja')) {
    const codeSessions = rewardData.sessionHistory.filter(s => 
      s.subject.toLowerCase().includes('programming') || 
      s.subject.toLowerCase().includes('computer science')
    ).length;
    if (codeSessions >= 20) {
      newBadges.push(BADGES['code_ninja']);
      profile.unlockedBadges.push('code_ninja');
    }
  }

  userProfiles.set(userId, profile);
  return newBadges;
}

// Generate intelligent study schedule
function generateSchedule(subjects, hoursPerDay, startDate, preferences = {}) {
  const schedule = [];
  const totalSubjects = subjects.length;

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const currentDate = new Date(startDate);

  for (let day = 0; day < 14; day++) {
    const dayDate = new Date(currentDate);
    dayDate.setDate(currentDate.getDate() + day);
    const dayName = daysOfWeek[dayDate.getDay()];

    const isWeekend = dayDate.getDay() === 0 || dayDate.getDay() === 6;
    const dayHours = isWeekend ? hoursPerDay * 0.7 : hoursPerDay;

    const dayPlan = {
      date: dayDate.toISOString().split('T')[0],
      dayName: dayName,
      isWeekend: isWeekend,
      sessions: [],
      totalHours: 0,
      focus: '',
      xpAvailable: 0
    };

    let remainingHours = dayHours;
    const sessionLength = preferences.sessionLength || 50;
    const breakLength = preferences.breakLength || 10;

    const subjectIndex = day % totalSubjects;
    const primarySubject = subjects[subjectIndex];

    // Morning session
    if (remainingHours >= sessionLength / 60) {
      const adjustedSession = Math.min(sessionLength, remainingHours * 60);
      const xpEarned = Math.round(adjustedSession / 25 * 10); // 10 XP per 25 min

      dayPlan.sessions.push({
        id: `session_${dayDate.toISOString().split('T')[0]}_morning`,
        time: '09:00 AM',
        subject: primarySubject.name,
        duration: adjustedSession,
        type: 'focus',
        topic: primarySubject.topics?.[day % (primarySubject.topics?.length || 1)] || 'Review & Practice',
        break: breakLength,
        completed: false,
        xpReward: xpEarned
      });
      remainingHours -= adjustedSession / 60;
      dayPlan.xpAvailable += xpEarned;
    }

    // Afternoon session
    const secondaryIndex = (subjectIndex + 1) % totalSubjects;
    const secondarySubject = subjects[secondaryIndex];

    if (remainingHours >= sessionLength / 60) {
      const adjustedSession = Math.min(sessionLength, remainingHours * 60);
      const xpEarned = Math.round(adjustedSession / 25 * 10);

      dayPlan.sessions.push({
        id: `session_${dayDate.toISOString().split('T')[0]}_afternoon`,
        time: '02:00 PM',
        subject: secondarySubject.name,
        duration: adjustedSession,
        type: 'practice',
        topic: secondarySubject.topics?.[(day + 3) % (secondarySubject.topics?.length || 1)] || 'Problem Solving',
        break: breakLength,
        completed: false,
        xpReward: xpEarned
      });
      remainingHours -= adjustedSession / 60;
      dayPlan.xpAvailable += xpEarned;
    }

    // Evening session
    if (remainingHours >= 0.5) {
      const reviewSubject = subjects[(subjectIndex + 2) % totalSubjects];
      const eveningDuration = Math.min(30, remainingHours * 60);
      const xpEarned = Math.round(eveningDuration / 25 * 10);

      dayPlan.sessions.push({
        id: `session_${dayDate.toISOString().split('T')[0]}_evening`,
        time: '07:00 PM',
        subject: reviewSubject.name,
        duration: eveningDuration,
        type: 'review',
        topic: 'Quick Review & Flashcards',
        break: 0,
        completed: false,
        xpReward: xpEarned
      });
      remainingHours -= eveningDuration / 60;
      dayPlan.xpAvailable += xpEarned;
    }

    dayPlan.totalHours = parseFloat(dayPlan.sessions.reduce((sum, s) => sum + s.duration / 60, 0).toFixed(1));
    dayPlan.focus = primarySubject.name;

    const tips = [
      "Start with the hardest task when your mind is fresh!",
      "Take regular breaks to maintain focus.",
      "Active recall is more effective than passive reading.",
      "Teach someone else to reinforce your learning.",
      "Use spaced repetition for better retention.",
      "Stay hydrated and maintain good posture.",
      "Reward yourself after completing challenging tasks."
    ];
    dayPlan.tip = tips[day % tips.length];

    schedule.push(dayPlan);
  }

  return schedule;
}

// Calculate statistics
function calculateStatistics(schedule, subjects) {
  const stats = {
    totalHours: 0,
    subjectDistribution: {},
    weeklyHours: 0,
    averageDailyHours: 0,
    focusAreas: [],
    productivityScore: 0,
    totalXP: 0
  };

  schedule.forEach(day => {
    stats.totalHours += day.totalHours;
    stats.totalXP += day.xpAvailable;
    day.sessions.forEach(session => {
      stats.subjectDistribution[session.subject] =
        (stats.subjectDistribution[session.subject] || 0) + session.duration / 60;
    });
  });

  stats.weeklyHours = parseFloat((stats.totalHours / 2).toFixed(1));
  stats.averageDailyHours = parseFloat((stats.totalHours / 14).toFixed(1));
  stats.focusAreas = Object.entries(stats.subjectDistribution)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([subject]) => subject);

  const targetHours = subjects.reduce((sum, s) => sum + s.hoursPerWeek, 0) * 2;
  stats.productivityScore = Math.min(100, Math.round((stats.totalHours / targetHours) * 100));

  return stats;
}

// ==================== API ROUTES ====================

// Generate new study plan
// fetch("http://localhost:5000/api/generate-plan", {
//   method: "POST",
//   headers: {
//     "Content-Type": "application/json"
//   },
//   body: JSON.stringify(data)
// })
app.post('/api/generate-plan', (req, res) => {
  const { name, email, userId, subjects, hoursPerDay, startDate, preferences } = req.body;

  if (!subjects || subjects.length === 0) {
    return res.status(400).json({ error: 'At least one subject is required' });
  }

  const planId = `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const schedule = generateSchedule(subjects, hoursPerDay || 4, startDate || new Date().toISOString(), preferences);
  const statistics = calculateStatistics(schedule, subjects);

  const plan = {
    id: planId,
    userId: userId || 'default',
    userName: name || 'Student',
    email: email || '',
    createdAt: new Date().toISOString(),
    subjects,
    hoursPerDay: hoursPerDay || 4,
    preferences: preferences || {},
    schedule,
    statistics
  };

  studyPlans.set(planId, plan);

  // Award first plan badge
  const profile = getOrCreateProfile(userId || 'default');
  profile.name = name || profile.name;
  profile.email = email || profile.email;
  if (!profile.unlockedBadges.includes('first_plan')) {
    profile.unlockedBadges.push('first_plan');
  }
  userProfiles.set(userId || 'default', profile);

  // Save to disk
  saveData();

  res.json({ success: true, planId, plan });
});

// Get existing plan
app.get('/api/plan/:planId', (req, res) => {
  const plan = studyPlans.get(req.params.planId);
  if (!plan) {
    return res.status(404).json({ error: 'Plan not found' });
  }
  res.json({ success: true, plan });
});

// Complete a session and award XP
app.post('/api/plan/:planId/sessions/:sessionId/complete', (req, res) => {
  const { planId, sessionId } = req.params;
  const { userId } = req.body;

  const plan = studyPlans.get(planId);
  if (!plan) {
    return res.status(404).json({ error: 'Plan not found' });
  }

  let sessionFound = null;
  let dayFound = null;

  for (const day of plan.schedule) {
    const session = day.sessions.find(s => s.id === sessionId);
    if (session) {
      sessionFound = session;
      dayFound = day;
      break;
    }
  }

  if (!sessionFound) {
    return res.status(404).json({ error: 'Session not found' });
  }

  if (sessionFound.completed) {
    return res.json({ success: true, message: 'Already completed', session: sessionFound });
  }

  sessionFound.completed = true;
  sessionFound.completedAt = new Date().toISOString();

  // Update user rewards
  const profile = getOrCreateProfile(userId || 'default');
  const rData = rewardData.get(userId || 'default');

  // Add XP
  const xpResult = addXP(userId || 'default', sessionFound.xpReward, 'session_completion');

  // Update stats
  profile.totalSessions++;
  profile.totalHours += sessionFound.duration / 60;
  profile.lastStudyDate = new Date().toDateString();

  // Update streak
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const lastStudy = profile.lastStudyDate;
  
  if (lastStudy !== today) {
    if (lastStudy === yesterday) {
      profile.streak++;
    } else {
      profile.streak = 1;
    }
    profile.lastStudyDate = today;
  }

  // Update subject stats
  rData.sessionHistory.push({
    sessionId,
    subject: sessionFound.subject,
    duration: sessionFound.duration,
    xp: sessionFound.xpReward,
    completedAt: new Date().toISOString()
  });

  rData.subjectStats[sessionFound.subject] =
    (rData.subjectStats[sessionFound.subject] || 0) + sessionFound.duration;

  // Check for new badges
  const newBadges = checkBadges(userId || 'default', profile, rData);

  // Check daily challenges
  const completedChallenges = [];
  rData.dailyChallenges.forEach(challenge => {
    if (!challenge.completed) {
      let isCompleted = false;
      switch (challenge.type) {
        case 'morning':
          isCompleted = rData.sessionHistory.some(s => {
            const hour = new Date(s.completedAt).getHours();
            return hour < 10;
          });
          break;
        case 'variety':
          isCompleted = new Set(rData.sessionHistory.map(s => s.subject)).size >= 3;
          break;
        case 'duration':
          isCompleted = rData.sessionHistory
            .filter(s => new Date(s.completedAt).toDateString() === today)
            .reduce((sum, s) => sum + s.duration, 0) >= 240;
          break;
        case 'speed':
          isCompleted = rData.sessionHistory
            .filter(s => new Date(s.completedAt).toDateString() === today).length >= 5;
          break;
        case 'completion':
          // Perfect attendance - all sessions for today completed
          const todayPlan = dayFound?.sessions || [];
          const todayCompleted = todayPlan.filter(s => s.completed).length;
          isCompleted = todayPlan.length > 0 && todayCompleted === todayPlan.length;
          break;
      }
      if (isCompleted) {
        challenge.completed = true;
        completedChallenges.push(challenge);
        addXP(userId || 'default', challenge.xp, 'challenge_completion');
      }
    }
  });

  // Check for perfect day
  const todaySessions = dayFound?.sessions.filter(s =>
    new Date(s.completedAt || 0).toDateString() === today
  );
  if (todaySessions && todaySessions.length === dayFound.sessions.length &&
      todaySessions.every(s => s.completed)) {
    if (!profile.unlockedBadges.includes('perfect_day')) {
      const perfectDayBadge = BADGES['perfect_day'];
      newBadges.push(perfectDayBadge);
      profile.unlockedBadges.push('perfect_day');
      addXP(userId || 'default', perfectDayBadge.xp, 'badge_unlock');
    }
  }
  
  // Check for goal crusher (100% productivity across entire plan)
  const allSessions = plan.schedule.flatMap(day => day.sessions);
  const completedCount = allSessions.filter(s => s.completed).length;
  const completionRate = allSessions.length > 0 ? (completedCount / allSessions.length) : 0;
  
  if (completionRate === 1.0 && allSessions.length > 0 && !profile.unlockedBadges.includes('goal_crusher')) {
    const goalCrusherBadge = BADGES['goal_crusher'];
    newBadges.push(goalCrusherBadge);
    profile.unlockedBadges.push('goal_crusher');
    addXP(userId || 'default', goalCrusherBadge.xp, 'badge_unlock');
  }

  userProfiles.set(userId || 'default', profile);
  rewardData.set(userId || 'default', rData);
  studyPlans.set(planId, plan);

  // Save to disk
  saveData();

  res.json({
    success: true,
    session: sessionFound,
    xpEarned: sessionFound.xpReward,
    xpResult,
    newBadges,
    completedChallenges,
    profile: {
      totalXP: profile.totalXP,
      level: profile.level,
      streak: profile.streak,
      totalSessions: profile.totalSessions
    },
    levelUp: xpResult.leveledUp
  });
});

// Get user profile
app.get('/api/profile/:userId', (req, res) => {
  const profile = getOrCreateProfile(req.params.userId);
  const rData = rewardData.get(req.params.userId) || { dailyChallenges: [], sessionHistory: [] };

  // Update challenges if new day
  const today = new Date().toDateString();
  if (rData.lastChallengeUpdate !== today) {
    rData.dailyChallenges = generateDailyChallenges();
    rData.lastChallengeUpdate = today;
    rewardData.set(req.params.userId, rData);
  }

  const levelData = calculateLevel(profile.totalXP);
  const nextLevel = LEVELS.find(l => l.level === profile.level + 1);
  const xpProgress = nextLevel
    ? (profile.totalXP - levelData.xpRequired) / (nextLevel.xpRequired - levelData.xpRequired) * 100
    : 100;

  res.json({
    success: true,
    profile: {
      ...profile,
      levelData,
      xpProgress: Math.min(100, Math.max(0, xpProgress)),
      nextLevelXP: nextLevel?.xpRequired || 'Max'
    },
    dailyChallenges: rData.dailyChallenges,
    unlockedBadges: profile.unlockedBadges.map(id => BADGES[id]).filter(Boolean),
    rewardStore: REWARD_STORE,
    sessionHistory: rData.sessionHistory.slice(-20)
  });
});

// Update profile
app.put('/api/profile/:userId', (req, res) => {
  const { name, email, avatar, settings } = req.body;
  const profile = getOrCreateProfile(req.params.userId);

  if (name) profile.name = name;
  if (email) profile.email = email;
  if (avatar) profile.avatar = avatar;
  if (settings) profile.settings = { ...profile.settings, ...settings };

  userProfiles.set(req.params.userId, profile);
  saveData();
  res.json({ success: true, profile });
});

// Purchase item from reward store
app.post('/api/profile/:userId/purchase', (req, res) => {
  const { itemId } = req.body;
  const profile = getOrCreateProfile(req.params.userId);

  const item = REWARD_STORE.find(i => i.id === itemId);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }

  if (profile.purchasedItems.includes(itemId)) {
    return res.status(400).json({ error: 'Already purchased' });
  }

  if (profile.totalXP < item.cost) {
    return res.status(400).json({ error: 'Not enough XP' });
  }

  // Deduct XP cost
  profile.totalXP -= item.cost;
  profile.purchasedItems.push(itemId);
  userProfiles.set(req.params.userId, profile);
  saveData();

  res.json({ success: true, item, profile: { totalXP: profile.totalXP, level: profile.level }, message: `Purchased ${item.name}!` });
});

// Get all subjects
app.get('/api/subjects', (req, res) => {
  const subjects = Object.keys(SUBJECT_DIFFICULTY).map(name => ({
    name,
    difficulty: SUBJECT_DIFFICULTY[name],
    color: getSubjectColor(name)
  }));
  res.json({ success: true, subjects });
});

function getSubjectColor(subject) {
  const colors = {
    'Mathematics': '#3b82f6',
    'Physics': '#8b5cf6',
    'Chemistry': '#10b981',
    'Biology': '#22c55e',
    'Computer Science': '#6366f1',
    'Programming': '#7c3aed',
    'History': '#f59e0b',
    'Literature': '#ec4899',
    'Economics': '#f97316',
    'Psychology': '#14b8a6',
    'Engineering': '#64748b',
    'Medicine': '#ef4444',
    'Law': '#8b5cf6',
    'Business': '#06b6d4',
    'Languages': '#f472b6',
    'Art': '#fb923c',
    'Music': '#a78bfa',
    'Other': '#94a3b8'
  };
  return colors[subject] || colors['Other'];
}

// Get all badges
app.get('/api/badges', (req, res) => {
  res.json({ success: true, badges: Object.values(BADGES) });
});

// Get levels info
app.get('/api/levels', (req, res) => {
  res.json({ success: true, levels: LEVELS });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Serve frontend for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI Study Planner Backend running on http://localhost:${PORT}`);
  console.log(`📚 Features: XP System, Levels, Badges, Streaks, Daily Challenges, Reward Store`);
  console.log(`🎮 Ready to gamify your learning!`);
});
