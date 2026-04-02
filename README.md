# AI Study Planner 📚

An intelligent, **fully functional** study scheduling web application with gamification that generates personalized study plans for students across different fields of study.

## ✨ Features

### Core Functionality
- **AI-Powered Scheduling** - Intelligent algorithms optimize study times based on subject difficulty and preferences
- **Personalized Plans** - Every 14-day schedule is tailored to your specific subjects, goals, and available time
- **Multi-Field Support** - From STEM to Arts, Business to Medicine - supports all fields of study
- **Session Management** - Mark sessions as completed and earn rewards in real-time
- **Data Persistence** - All your progress is automatically saved (plans, sessions, XP, badges)

### Gamification System 🎮
- **10-Level Progression System** - From Novice (Level 1) to Mythical (Level 10)
- **XP Rewards** - Earn 10 XP per 25 minutes of study
- **16 Achievement Badges** - Including streak badges, session milestones, time-based achievements, and subject mastery
- **Daily Challenges** - 3 new challenges every day with bonus XP rewards
- **Reward Store** - Purchase themes, avatars, and cosmetic items with earned XP
- **Streak Tracking** - Build and maintain study streaks for bonus rewards

### Analytics & Insights 📊
- **Progress Tracking** - Visualize your study patterns and improve learning efficiency
- **Subject Distribution** - See how your time is allocated across subjects
- **Weekly Breakdown** - Compare study hours week-over-week
- **Productivity Metrics** - Track total hours, average daily study time, and focus areas

### User Experience
- **Animated UI** - Beautiful gradient backgrounds and smooth animations
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Calendar & List Views** - Switch between visual calendar or detailed list view
- **Export/Print** - Download your schedule as JSON or print it out
- **Real-time Notifications** - Get instant feedback when earning XP, badges, and leveling up

## 🛠 Tech Stack

### Frontend
- **HTML5, CSS3, JavaScript** (Vanilla JS - no frameworks needed)
- **Animated UI** with gradient backgrounds and floating elements
- **Responsive Design** for all devices
- **Interactive Charts** for analytics visualization
- **Progressive Enhancement** for optimal performance

### Backend
- **Node.js** with Express.js
- **RESTful API** architecture with 11 endpoints
- **Intelligent Scheduling Algorithm** with subject difficulty multipliers
- **File-based Data Persistence** (JSON storage)
- **Auto-save** every 30 seconds
- **Complete Gamification Engine** (XP, levels, badges, challenges, rewards)

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Quick Start

#### Option 1: Using the Batch Script (Windows)
1. **Double-click** `start-server.bat`
2. The script will automatically install dependencies and start the server
3. Open your browser to `http://localhost:5000`

#### Option 2: Manual Installation
1. **Navigate to the backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:5000
   ```

The server will automatically serve both the frontend and API.

## 📖 Usage Guide

### Step 1: Create Your Study Plan
1. **Enter your details** - Name and email (optional)
2. **Set preferences** - Daily study hours (1-12), session length (30-120 min), break time (5-30 min)
3. **Add subjects** - Select subject, add topics, set priority (1-5), and weekly hours
4. **Choose start date** - When you want to begin studying
5. **Generate plan** - Click "Generate My Study Plan"

### Step 2: View Your Schedule
- **Calendar View** - See your 14-day plan in a visual calendar format
- **List View** - Get detailed breakdown of each day's sessions
- Each session shows:
  - Subject and topic
  - Time and duration
  - Session type (Focus/Practice/Review)
  - Break time
  - XP reward

### Step 3: Complete Study Sessions
1. Click the **checkmark** on any session to mark it complete
2. **Earn XP** based on session duration (10 XP per 25 minutes)
3. **Level up** when you reach XP thresholds
4. **Unlock badges** by achieving milestones
5. **Complete challenges** for bonus XP
6. **Track your streak** by studying daily

### Step 4: Track Progress & Rewards
- **Profile Page** - View your level, stats, activity history, and settings
- **Rewards Page** - See all badges, levels, daily challenges, and the reward store
- **Main Dashboard** - Check analytics showing total hours, subject distribution, and weekly breakdown
- **Header Display** - Monitor your XP and level from any page

## 🎯 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/generate-plan` | Generate a new 14-day study plan |
| `GET` | `/api/plan/:planId` | Retrieve an existing plan |
| `POST` | `/api/plan/:planId/sessions/:sessionId/complete` | Mark session as completed and earn XP |
| `GET` | `/api/profile/:userId` | Get user profile with stats and rewards |
| `PUT` | `/api/profile/:userId` | Update user profile (name, avatar, settings) |
| `POST` | `/api/profile/:userId/purchase` | Purchase items from reward store |
| `GET` | `/api/subjects` | List all available subjects with difficulty ratings |
| `GET` | `/api/badges` | Get all achievement badges |
| `GET` | `/api/levels` | Get level progression system details |
| `GET` | `/api/health` | Health check endpoint |

## 📂 Project Structure

```
ai-study-planner/
├── backend/
│   ├── server.js           # Express server with complete API & gamification
│   ├── package.json        # Dependencies (express, cors, body-parser)
│   ├── data/               # Persistent data storage (auto-created)
│   │   ├── plans.json      # Study plans
│   │   ├── profiles.json   # User profiles
│   │   └── rewards.json    # Rewards data
│   └── node_modules/       # Installed packages
├── frontend/
│   ├── index.html          # Main application page
│   ├── profile.html        # User profile page
│   ├── rewards.html        # Rewards & gamification page
│   ├── app.js              # Frontend logic with API integration
│   ├── css/
│   │   ├── main.css        # Main styles with CSS custom properties
│   │   └── animations.css  # Animation library
│   └── js/                 # Modular JavaScript (components, pages, utils)
├── start-server.bat        # Windows startup script
└── README.md               # This file
```

## 🏆 Gamification Details

### Level System
- **Level 1 (Novice)**: 0 XP
- **Level 2 (Beginner)**: 100 XP  
- **Level 3 (Apprentice)**: 250 XP
- **Level 4 (Learner)**: 500 XP
- **Level 5 (Scholar)**: 1,000 XP
- **Level 6 (Expert)**: 2,000 XP
- **Level 7 (Master)**: 4,000 XP
- **Level 8 (Grand Master)**: 8,000 XP
- **Level 9 (Legend)**: 15,000 XP
- **Level 10 (Mythical)**: 30,000 XP

### Achievement Badges (16 Total)
**Streak Badges:**
- 🔥 Getting Warm (3-day streak) - 50 XP
- ⚡ Week Warrior (7-day streak) - 150 XP
- 💪 Fortnight Fighter (14-day streak) - 350 XP
- 👑 Monthly Master (30-day streak) - 1,000 XP

**Session Badges:**
- 📚 Dedicated Student (10 sessions) - 100 XP
- 🏆 Study Champion (50 sessions) - 500 XP
- 🌟 Learning Legend (100 sessions) - 1,500 XP

**Time Badges:**
- 🌅 Early Bird (study before 7 AM) - 75 XP
- 🦉 Night Owl (study after 10 PM) - 75 XP
- 🏃 Marathon Session (4+ hours in a day) - 200 XP

**Subject Badges:**
- 🧠 Polymath (study 5+ subjects) - 250 XP
- 📐 Math Master (20 math sessions) - 300 XP
- 💻 Code Ninja (20 programming sessions) - 300 XP

**Achievement Badges:**
- ✨ Perfect Day (complete all sessions) - 150 XP
- 🎯 Goal Crusher (100% productivity) - 200 XP
- 🚀 New Journey (create first plan) - 50 XP

### Daily Challenges
Rotate daily with these types:
- Morning Start (complete before 10 AM) - 50 XP
- Subject Explorer (study 3 subjects) - 75 XP
- Focus Master (4+ hours study) - 100 XP
- Perfect Attendance (all sessions) - 125 XP
- Quick Learner (5 sessions) - 100 XP

## 🎨 Supported Subjects

**STEM:** Mathematics, Physics, Chemistry, Biology, Computer Science, Programming, Engineering  
**Health:** Medicine, Psychology  
**Business:** Business, Economics, Law  
**Humanities:** History, Literature, Languages  
**Arts:** Art, Music  
**Other:** Custom subjects supported!

Each subject has a difficulty multiplier that affects scheduling:
- **Hard** (1.4-1.5x): Mathematics, Physics, Medicine, Computer Science, Programming, Engineering
- **Medium** (1.1-1.3x): Chemistry, Biology, Economics, Psychology, Law, Business, Languages
- **Standard** (1.0x): History, Literature
- **Creative** (0.9x): Art, Music

## 🔧 Configuration

### Backend Configuration
Edit `backend/server.js`:
- **Port**: Change `PORT` variable (default: 5000)
- **Auto-save interval**: Modify `setInterval(saveData, 30000)` (default: 30 seconds)
- **XP formula**: Adjust in session completion handler
- **Add subjects**: Update `SUBJECT_DIFFICULTY` object

### Frontend Configuration
Edit `frontend/app.js`:
- **API URL**: Change `API_URL` constant if backend port changes
- **Session display**: Modify rendering functions
- **Analytics**: Customize charts and statistics

## 💾 Data Persistence

All data is automatically saved to JSON files:
- **Auto-save**: Every 30 seconds while server is running
- **Manual save**: On every important operation (plan creation, session completion, profile update)
- **Location**: `backend/data/` directory
- **Format**: Human-readable JSON
- **Backup**: Simply copy the `data/` folder

## 🐛 Troubleshooting

### Server won't start
- **Check Node.js**: Run `node --version` to verify installation
- **Install dependencies**: Run `npm install` in the backend folder
- **Port conflict**: Change port in `server.js` if 5000 is taken

### Frontend not loading
- **Check browser console**: Press F12 to see errors
- **Verify API URL**: Ensure `API_URL` in app.js matches backend port
- **Clear cache**: Hard refresh with Ctrl+Shift+R

### Sessions not saving
- **Check network tab**: Verify API calls are successful
- **Check backend logs**: Server console shows save operations
- **Verify userId**: Check localStorage for `asp_userId`

### Missing XP/Badges
- **Complete sessions**: Click the checkmark to complete (not just view)
- **Check profile page**: All rewards visible in Rewards section
- **Refresh**: Reload page to sync latest data

## 🌟 Features in Detail

### Intelligent Scheduling Algorithm
- Distributes subjects across 14 days based on weekly hours
- Prioritizes difficult subjects in morning sessions
- Alternates subjects to prevent burnout
- Includes focus, practice, and review sessions
- Adapts to user preferences (hours/day, session length, breaks)

### Responsive XP System
- Dynamic calculation: 10 XP per 25 minutes
- Instant feedback on completion
- Level-up notifications
- Badge unlock celebrations
- Challenge completion rewards

### Complete Persistence
- Plans saved with all session data
- User profiles with stats and settings
- Reward history and unlocked badges
- Daily challenges progress
- Subject-specific statistics

## 📄 License

MIT License - Built with ❤️ for students everywhere

## 🎓 Perfect For

- **Students** preparing for exams
- **Self-learners** studying multiple subjects
- **Professionals** learning new skills
- **Anyone** wanting to gamify their study routine

## 🚀 Start Learning Today!

Run `start-server.bat` (Windows) or `node backend/server.js`, then open `http://localhost:5000` and start earning XP! 🎯

