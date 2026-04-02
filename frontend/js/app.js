/**
 * AI Study Planner V2 - Main Application
 * Production-Grade Multi-Page SPA with Gamification
 */

// ==================== API CLIENT ====================
const api = {
  baseURL: 'http://localhost:3000/api',

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // Plans
  async generatePlan(planData) {
    return this.request('/generate-plan', {
      method: 'POST',
      body: JSON.stringify(planData)
    });
  },

  async getPlan(planId) {
    return this.request(`/plan/${planId}`);
  },

  async completeSession(planId, sessionId, userId) {
    return this.request(`/plan/${planId}/sessions/${sessionId}/complete`, {
      method: 'POST',
      body: JSON.stringify({ userId })
    });
  },

  // Profile & Rewards
  async getProfile(userId) {
    return this.request(`/profile/${userId}`);
  },

  async updateProfile(userId, data) {
    return this.request(`/profile/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  },

  async purchaseItem(userId, itemId) {
    return this.request(`/profile/${userId}/purchase`, {
      method: 'POST',
      body: JSON.stringify({ itemId })
    });
  },

  // Reference Data
  async getSubjects() {
    return this.request('/subjects');
  },

  async getBadges() {
    return this.request('/badges');
  },

  async getLevels() {
    return this.request('/levels');
  },

  // Health Check
  async health() {
    return this.request('/health');
  }
};

// ==================== STATE MANAGEMENT ====================
const state = {
  // User state
  userId: null,
  profile: null,

  // Plan state
  currentPlan: null,
  currentPlanId: null,

  // UI state
  currentRoute: '/',
  currentView: 'calendar',

  // Subjects data
  subjects: [],

  // Form state
  addedSubjects: [],

  // Initialize state from localStorage
  init() {
    const savedUserId = localStorage.getItem('asp_userId');
    if (savedUserId) {
      this.userId = savedUserId;
    } else {
      this.userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('asp_userId', this.userId);
    }

    const savedPlanId = localStorage.getItem('asp_currentPlanId');
    if (savedPlanId) {
      this.currentPlanId = savedPlanId;
    }
  },

  // Save plan ID to localStorage
  savePlanId(planId) {
    this.currentPlanId = planId;
    localStorage.setItem('asp_currentPlanId', planId);
  },

  // Clear plan
  clearPlan() {
    this.currentPlan = null;
    this.currentPlanId = null;
    localStorage.removeItem('asp_currentPlanId');
  }
};

// ==================== ROUTER ====================
const router = {
  routes: {
    '/': 'home',
    '/planner': 'planner',
    '/schedule': 'schedule',
    '/analytics': 'analytics',
    '/rewards': 'rewards',
    '/profile': 'profile'
  },

  init() {
    window.addEventListener('hashchange', () => this.handleRoute());
    window.addEventListener('load', () => this.handleRoute());
  },

  handleRoute() {
    const hash = window.location.hash.slice(1) || '/';
    const pageName = this.routes[hash] || 'home';

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.route === hash);
    });

    state.currentRoute = hash;

    // Load page-specific content (handles page visibility)
    this.loadPage(pageName);

    // Scroll to top
    window.scrollTo(0, 0);
  },

  async loadPage(pageName) {
    // Hide footer on rewards and profile pages (separate pages)
    const footer = document.getElementById('footer');
    if (footer) {
      footer.style.display = (pageName === 'rewards' || pageName === 'profile') ? 'none' : 'block';
    }

    // Hide all pages first
    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active');
    });

    // Show target page
    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) {
      targetPage.classList.add('active');
    }

    switch (pageName) {
      case 'home':
        app.home.init();
        break;
      case 'planner':
        app.planner.init();
        break;
      case 'schedule':
        app.schedule.init();
        break;
      case 'analytics':
        app.analytics.init();
        break;
      case 'rewards':
        // Navigate to separate rewards page
        setTimeout(() => {
          window.location.href = 'rewards.html';
        }, 100);
        return;
      case 'profile':
        // Navigate to separate profile page
        setTimeout(() => {
          window.location.href = 'profile.html';
        }, 100);
        return;
    }
  },

  navigate(route) {
    window.location.hash = route;
  }
};

// ==================== UTILITIES ====================
const utils = {
  // Generate unique ID
  generateId(prefix = '') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  },

  // Format date
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  },

  // Format time
  formatTime(date) {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  },

  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // Get subject color
  getSubjectColor(subject) {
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
  },

  // Calculate XP for session
  calculateXP(duration) {
    return Math.round(duration / 25 * 10);
  },

  // Check if date is today
  isToday(dateString) {
    const today = new Date().toDateString();
    return new Date(dateString).toDateString() === today;
  },

  // Get day name
  getDayName(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  },

  // Is weekend
  isWeekend(dateString) {
    const day = new Date(dateString).getDay();
    return day === 0 || day === 6;
  }
};

// ==================== TOAST NOTIFICATIONS ====================
const toast = {
  container: null,

  init() {
    this.container = document.getElementById('toastContainer');
  },

  show(message, type = 'info', title = null) {
    if (!this.container) this.init();

    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };

    const titles = {
      success: 'Success',
      error: 'Error',
      warning: 'Warning',
      info: 'Info'
    };

    const toastEl = document.createElement('div');
    toastEl.className = `toast ${type}`;
    toastEl.innerHTML = `
      <span class="toast-icon">${icons[type]}</span>
      <div class="toast-content">
        <div class="toast-title">${title || titles[type]}</div>
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" onclick="toast.remove(this.parentElement)">×</button>
    `;

    this.container.appendChild(toastEl);

    // Auto remove after 5 seconds
    setTimeout(() => this.remove(toastEl), 5000);
  },

  success(message, title = 'Success') {
    this.show(message, 'success', title);
  },

  error(message, title = 'Error') {
    this.show(message, 'error', title);
  },

  warning(message, title = 'Warning') {
    this.show(message, 'warning', title);
  },

  info(message, title = 'Info') {
    this.show(message, 'info', title);
  },

  remove(toastEl) {
    toastEl.style.animation = 'slideInRight 0.3s ease-out reverse';
    setTimeout(() => toastEl.remove(), 300);
  }
};

// ==================== LOADING OVERLAY ====================
const loading = {
  overlay: null,

  init() {
    this.overlay = document.getElementById('loadingOverlay');
  },

  show(text = 'Loading...') {
    if (!this.overlay) this.init();
    this.overlay.querySelector('.loading-text').textContent = text;
    this.overlay.classList.add('active');
  },

  hide() {
    if (this.overlay) {
      this.overlay.classList.remove('active');
    }
  }
};

// ==================== CONFETTI EFFECT ====================
const confetti = {
  container: null,
  colors: ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#3b82f6', '#8b5cf6', '#ef4444', '#06b6d4'],

  init() {
    this.container = document.getElementById('confettiContainer');
  },

  burst(x = 50, count = 100) {
    if (!this.container) this.init();

    for (let i = 0; i < count; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.cssText = `
        left: ${x + (Math.random() - 0.5) * 80}%;
        background: ${this.colors[Math.floor(Math.random() * this.colors.length)]};
        animation-delay: ${Math.random() * 0.5}s;
        animation-duration: ${2 + Math.random() * 2}s;
      `;
      this.container.appendChild(piece);

      // Remove after animation
      setTimeout(() => piece.remove(), 4000);
    }
  },

  celebrate() {
    // Multiple bursts
    setTimeout(() => this.burst(20, 50), 0);
    setTimeout(() => this.burst(50, 80), 200);
    setTimeout(() => this.burst(80, 50), 400);
  }
};

// ==================== PAGE CONTROLLERS ====================

// Home Page Controller
app.home = {
  init() {
    this.setupAnimations();
    this.setupInteractions();
  },

  setupAnimations() {
    // Animate stat numbers
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    statNumbers.forEach(stat => {
      const target = parseInt(stat.dataset.count);
      this.animateCounter(stat, target);
    });
  },

  animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const duration = 1500;
    const stepTime = duration / 50;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, stepTime);
  },

  setupInteractions() {
    // Watch demo button
    const demoBtn = document.getElementById('watchDemoBtn');
    if (demoBtn) {
      demoBtn.addEventListener('click', () => {
        toast.info('Demo video coming soon! 🎬', 'Demo');
      });
    }

    // CTA buttons with route
    document.querySelectorAll('[data-route]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(el.dataset.route);
      });
    });
  }
};

// Planner Page Controller
app.planner = {
  init() {
    this.setupForm();
    this.setupSliders();
    this.loadSubjects();
    this.setMinDate();
  },

  setupForm() {
    const form = document.getElementById('studyForm');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  },

  setupSliders() {
    const hoursSlider = document.getElementById('hoursPerDay');
    const sessionSlider = document.getElementById('sessionLength');
    const breakSlider = document.getElementById('breakLength');

    if (hoursSlider) {
      hoursSlider.addEventListener('input', (e) => {
        document.getElementById('hoursValue').textContent = e.target.value;
        this.updatePreview();
      });
    }

    if (sessionSlider) {
      sessionSlider.addEventListener('input', (e) => {
        document.getElementById('sessionValue').textContent = e.target.value;
        this.updatePreview();
      });
    }

    if (breakSlider) {
      breakSlider.addEventListener('input', (e) => {
        document.getElementById('breakValue').textContent = e.target.value;
        this.updatePreview();
      });
    }
  },

  async loadSubjects() {
    try {
      const data = await api.getSubjects();
      state.subjects = data.subjects;

      const select = document.getElementById('subjectSelect');
      if (select) {
        select.innerHTML = '<option value="">Select a subject...</option>' +
          data.subjects.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
      }
    } catch (error) {
      toast.error('Failed to load subjects');
    }
  },

  setMinDate() {
    const startDateInput = document.getElementById('startDate');
    if (startDateInput) {
      const today = new Date().toISOString().split('T')[0];
      startDateInput.min = today;
      startDateInput.value = today;
    }
  },

  addSubject() {
    const subjectSelect = document.getElementById('subjectSelect');
    const topicInput = document.getElementById('topicInput');
    const prioritySelect = document.getElementById('prioritySelect');
    const hoursPerWeekSelect = document.getElementById('hoursPerWeek');

    const subjectName = subjectSelect.value;

    if (!subjectName) {
      toast.error('Please select a subject');
      return;
    }

    if (state.addedSubjects.some(s => s.name === subjectName)) {
      toast.error('This subject is already added');
      return;
    }

    const topics = topicInput.value.split(',').map(t => t.trim()).filter(t => t);

    const subject = {
      name: subjectName,
      topics: topics.length > 0 ? topics : ['General Study'],
      priority: prioritySelect.value,
      hoursPerWeek: parseInt(hoursPerWeekSelect.value),
      color: utils.getSubjectColor(subjectName)
    };

    state.addedSubjects.push(subject);

    this.renderAddedSubjects();
    this.updatePreview();

    // Reset inputs
    topicInput.value = '';
    subjectSelect.value = '';
  },

  removeSubject(index) {
    state.addedSubjects.splice(index, 1);
    this.renderAddedSubjects();
    this.updatePreview();
  },

  renderAddedSubjects() {
    const container = document.getElementById('addedSubjects');
    if (!container) return;

    if (state.addedSubjects.length === 0) {
      container.innerHTML = '<span style="color: var(--gray-500); padding: var(--space-2);">No subjects added yet</span>';
      return;
    }

    container.innerHTML = state.addedSubjects.map((subject, index) => `
      <div class="subject-tag" data-index="${index}" style="background: linear-gradient(135deg, ${subject.color} 0%, ${subject.color}99 100%);">
        <span>${subject.name}</span>
        <span class="priority">${subject.priority}</span>
        <button type="button" onclick="app.planner.removeSubject(${index})">&times;</button>
      </div>
    `).join('');
  },

  updatePreview() {
    const container = document.getElementById('previewContent');
    if (!container) return;

    if (state.addedSubjects.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📝</div>
          <p>Add subjects to see your plan preview</p>
        </div>
      `;
      return;
    }

    const hoursPerDay = document.getElementById('hoursPerDay')?.value || 4;
    const sessionLength = document.getElementById('sessionLength')?.value || 50;
    const breakLength = document.getElementById('breakLength')?.value || 10;

    const totalHoursPerWeek = state.addedSubjects.reduce((sum, s) => sum + s.hoursPerWeek, 0);
    const estimatedWeeks = Math.ceil(totalHoursPerWeek / (hoursPerDay * 5));
    const totalXP = totalHoursPerWeek * 2; // Approximate XP

    container.innerHTML = `
      <div class="preview-summary">
        <div class="preview-item">
          <span class="preview-item-name">📚 Subjects</span>
          <span class="preview-item-info">${state.addedSubjects.length} subjects</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">⏰ Daily Hours</span>
          <span class="preview-item-info">${hoursPerDay} hours/day</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">🎯 Session Length</span>
          <span class="preview-item-info">${sessionLength} min</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">☕ Break Length</span>
          <span class="preview-item-info">${breakLength} min</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">📊 Weekly Load</span>
          <span class="preview-item-info">${totalHoursPerWeek} hours/week</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">⚡ Est. XP/Week</span>
          <span class="preview-item-info">${totalXP} XP</span>
        </div>
        <div class="preview-item">
          <span class="preview-item-name">📅 Est. Duration</span>
          <span class="preview-item-info">${estimatedWeeks} weeks</span>
        </div>
      </div>
      <div style="margin-top: 1rem; padding-top: 1rem; border-top: 2px solid var(--gray-200);">
        <strong style="color: var(--primary);">📋 Subjects:</strong>
        <div style="margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${state.addedSubjects.map(s => `
            <span style="background: ${s.color}22; color: ${s.color}; padding: 0.25rem 0.75rem; border-radius: var(--radius-full); font-size: 0.75rem; font-weight: 500; border: 1px solid ${s.color}44;">
              ${s.name} (${s.hoursPerWeek}h/w)
            </span>
          `).join('')}
        </div>
      </div>
    `;
  },

  async handleSubmit(e) {
    e.preventDefault();

    if (state.addedSubjects.length === 0) {
      toast.error('Please add at least one subject');
      return;
    }

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const hoursPerDay = parseInt(document.getElementById('hoursPerDay').value);
    const startDate = document.getElementById('startDate').value;

    const preferences = {
      sessionLength: parseInt(document.getElementById('sessionLength').value),
      breakLength: parseInt(document.getElementById('breakLength').value)
    };

    loading.show('Generating your personalized study plan...');

    try {
      const data = await api.generatePlan({
        name,
        email,
        userId: state.userId,
        subjects: state.addedSubjects,
        hoursPerDay,
        startDate,
        preferences
      });

      if (data.success) {
        state.currentPlan = data.plan;
        state.savePlanId(data.planId);

        toast.success('Study plan generated successfully!', 'Plan Created');

        // Award first plan badge XP
        try {
          await api.getProfile(state.userId);
        } catch (e) {}

        setTimeout(() => {
          router.navigate('/schedule');
        }, 1000);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to generate plan');
    } finally {
      loading.hide();
    }
  }
};

// Schedule Page Controller
app.schedule = {
  init() {
    this.setupViewToggle();
    this.loadSchedule();
    this.setupActions();
  },

  setupViewToggle() {
    document.querySelectorAll('.toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentView = btn.dataset.view;
        this.loadSchedule();
      });
    });
  },

  setupActions() {
    const printBtn = document.getElementById('printBtn');
    const exportBtn = document.getElementById('exportBtn');

    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => this.exportSchedule());
    }
  },

  async loadSchedule() {
    const container = document.getElementById('scheduleContainer');
    if (!container) return;

    if (!state.currentPlanId) {
      container.innerHTML = `
        <div class="empty-state large">
          <div class="empty-illustration">🗓️</div>
          <h3>No Schedule Yet</h3>
          <p>Create your personalized study plan to get started</p>
          <button class="btn btn-primary" onclick="router.navigate('/planner')">Create Plan</button>
        </div>
      `;
      return;
    }

    loading.show('Loading schedule...');

    try {
      const data = await api.getPlan(state.currentPlanId);
      state.currentPlan = data.plan;

      this.renderSchedule(data.plan.schedule);

      // Update XP banner
      const today = new Date().toISOString().split('T')[0];
      const todayPlan = data.plan.schedule.find(d => d.date === today);
      if (todayPlan) {
        const xpBanner = document.getElementById('xpBanner');
        const totalXPBanner = document.getElementById('totalXPBanner');
        if (xpBanner && totalXPBanner) {
          xpBanner.style.display = 'flex';
          totalXPBanner.textContent = todayPlan.xpAvailable;
        }
      }

      // Show tip
      const tipCard = document.getElementById('tipCard');
      const tipText = document.getElementById('tipText');
      if (tipCard && tipText && todayPlan?.tip) {
        tipCard.style.display = 'flex';
        tipText.textContent = todayPlan.tip;
      }
    } catch (error) {
      container.innerHTML = `
        <div class="empty-state large">
          <div class="empty-illustration">❌</div>
          <h3>Failed to Load Schedule</h3>
          <p>${error.message}</p>
          <button class="btn btn-primary" onclick="app.schedule.loadSchedule()">Retry</button>
        </div>
      `;
    } finally {
      loading.hide();
    }
  },

  renderSchedule(schedule) {
    const container = document.getElementById('scheduleContainer');
    if (!container) return;

    const today = new Date().toISOString().split('T')[0];

    if (state.currentView === 'calendar') {
      container.innerHTML = `
        <div class="calendar-grid">
          ${schedule.map((day, index) => `
            <div class="calendar-day ${utils.isWeekend(day.date) ? 'weekend' : ''} ${day.date === today ? 'today' : ''}"
                 style="animation-delay: ${index * 0.05}s">
              <div class="day-header">
                <div class="day-name">${day.dayName}</div>
                <div class="day-date">${utils.formatDate(day.date)}</div>
              </div>
              <div class="day-sessions">
                ${day.sessions.map(session => `
                  <div class="session-card ${session.completed ? 'completed' : ''}"
                       onclick="app.schedule.toggleSession('${session.id}', '${day.date}')">
                    <div class="session-subject">${session.subject}</div>
                    <div class="session-time">🕐 ${session.time}</div>
                    <div class="session-duration">⏱️ ${session.duration} min</div>
                    <span class="session-type ${session.type}">${session.type}</span>
                    <div class="session-xp">+${session.xpReward} XP</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (state.currentView === 'list') {
      container.innerHTML = `
        <div class="list-view">
          ${schedule.map((day, index) => `
            <div class="list-day" style="animation-delay: ${index * 0.05}s">
              <div class="list-day-header">
                <span class="list-day-title">${day.dayName}, ${utils.formatDate(day.date)}</span>
                <span class="list-day-hours">${day.totalHours} hours • ${day.xpAvailable} XP</span>
              </div>
              <div class="list-sessions">
                ${day.sessions.map(session => `
                  <div class="session-card ${session.completed ? 'completed' : ''}"
                       onclick="app.schedule.toggleSession('${session.id}', '${day.date}')">
                    <div class="session-subject">${session.subject}</div>
                    <div class="session-time">🕐 ${session.time}</div>
                    <div class="session-duration">⏱️ ${session.duration} min</div>
                    <span class="session-type ${session.type}">${session.type}</span>
                    <div class="session-xp">+${session.xpReward} XP</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `;
    }
  },

  async toggleSession(sessionId, date) {
    if (!state.currentPlan) return;

    // Find the session
    let sessionFound = null;
    state.currentPlan.schedule.forEach(day => {
      const session = day.sessions.find(s => s.id === sessionId);
      if (session) sessionFound = session;
    });

    if (!sessionFound) return;

    // Optimistic UI update
    sessionFound.completed = !sessionFound.completed;
    this.loadSchedule();

    if (sessionFound.completed) {
      // Complete the session
      try {
        const data = await api.completeSession(state.currentPlanId, sessionId, state.userId);

        if (data.success) {
          const xpEarned = data.xpEarned;
          toast.success(`+${xpEarned} XP earned!`, 'Session Completed');

          // Show level up animation if leveled up
          if (data.xpResult.leveledUp) {
            this.showLevelUp(data.xpResult.oldLevel, data.xpResult.newLevel);
          }

          // Show new badges
          if (data.newBadges && data.newBadges.length > 0) {
            data.newBadges.forEach(badge => {
              toast.success(`Unlocked: ${badge.name}!`, 'Badge Earned');
            });
            confetti.celebrate();
          }

          // Update nav XP display
          this.updateNavXP(data.profile);
        }
      } catch (error) {
        toast.error('Failed to complete session');
        sessionFound.completed = false;
        this.loadSchedule();
      }
    }
  },

  showLevelUp(oldLevel, newLevel) {
    const modal = document.getElementById('modalOverlay');
    const modalContent = document.getElementById('modalContent');

    modalContent.innerHTML = `
      <div class="text-center" style="padding: var(--space-8);">
        <div class="animate-level-up" style="font-size: 5rem; margin-bottom: var(--space-4);">🎉</div>
        <h2 style="font-size: var(--text-3xl); font-weight: 700; color: var(--primary); margin-bottom: var(--space-2);">Level Up!</h2>
        <p style="font-size: var(--text-xl); color: var(--gray-600); margin-bottom: var(--space-6);">
          You've reached Level ${newLevel}!
        </p>
        <div style="display: flex; justify-content: center; gap: var(--space-4); margin-bottom: var(--space-6);">
          <div style="text-align: center;">
            <div style="font-size: var(--text-4xl);">📚</div>
            <div style="font-size: var(--text-sm); color: var(--gray-500);">Level ${oldLevel}</div>
          </div>
          <div style="font-size: var(--text-4xl); align-self: center;">→</div>
          <div style="text-align: center;">
            <div style="font-size: var(--text-4xl);">🎓</div>
            <div style="font-size: var(--text-sm); color: var(--gray-500);">Level ${newLevel}</div>
          </div>
        </div>
        <button class="btn btn-primary btn-large" onclick="document.getElementById('modalOverlay').classList.remove('active')">
          Continue Learning
        </button>
      </div>
    `;

    modal.classList.add('active');
    confetti.celebrate();
  },

  updateNavXP(profile) {
    const navXP = document.getElementById('navXP');
    const navLevel = document.getElementById('navLevel');

    if (navXP) navXP.textContent = profile.totalXP;
    if (navLevel) navLevel.textContent = profile.level;
  },

  exportSchedule() {
    if (!state.currentPlan) {
      toast.error('No schedule to export');
      return;
    }

    const dataStr = JSON.stringify(state.currentPlan, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `study-plan-${new Date().toISOString().split('T')[0]}.json`;
    link.click();

    URL.revokeObjectURL(url);
    toast.success('Schedule exported successfully!', 'Exported');
  }
};

// Analytics Page Controller
app.analytics = {
  init() {
    this.loadAnalytics();
  },

  async loadAnalytics() {
    const container = document.getElementById('analyticsGrid');
    if (!container) return;

    if (!state.currentPlanId) {
      container.innerHTML = `
        <div class="empty-state large" style="grid-column: 1 / -1;">
          <div class="empty-illustration">📈</div>
          <h3>No Analytics Yet</h3>
          <p>Generate a study plan and complete sessions to see your analytics</p>
          <button class="btn btn-primary" onclick="router.navigate('/planner')">Create Plan</button>
        </div>
      `;
      return;
    }

    try {
      const planData = await api.getPlan(state.currentPlanId);
      const profileData = await api.getProfile(state.userId);

      this.renderAnalytics(planData.plan, profileData);
    } catch (error) {
      container.innerHTML = `
        <div class="empty-state large" style="grid-column: 1 / -1;">
          <div class="empty-illustration">❌</div>
          <h3>Failed to Load Analytics</h3>
          <p>${error.message}</p>
        </div>
      `;
    }
  },

  renderAnalytics(plan, profileData) {
    const container = document.getElementById('analyticsGrid');
    const stats = plan.statistics;
    const profile = profileData.profile;

    const maxHours = Math.max(...Object.values(stats.subjectDistribution), 5);

    container.innerHTML = `
      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon purple">⏱️</div>
          <div>
            <div class="stat-box-title">Total Study Hours</div>
            <div class="stat-box-value">${stats.totalHours.toFixed(1)}</div>
            <div class="stat-box-subtitle">over 2 weeks</div>
          </div>
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon pink">📊</div>
          <div>
            <div class="stat-box-title">Weekly Average</div>
            <div class="stat-box-value">${stats.weeklyHours}</div>
            <div class="stat-box-subtitle">hours per week</div>
          </div>
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon green">🎯</div>
          <div>
            <div class="stat-box-title">Daily Average</div>
            <div class="stat-box-value">${stats.averageDailyHours}</div>
            <div class="stat-box-subtitle">hours per day</div>
          </div>
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon blue">⚡</div>
          <div>
            <div class="stat-box-title">Your Level</div>
            <div class="stat-box-value">Lvl ${profile.level}</div>
            <div class="stat-box-subtitle">${profile.levelData.title}</div>
          </div>
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon orange">🏆</div>
          <div>
            <div class="stat-box-title">Total XP</div>
            <div class="stat-box-value">${profile.totalXP}</div>
            <div class="stat-box-subtitle">experience points</div>
          </div>
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon yellow">🔥</div>
          <div>
            <div class="stat-box-title">Current Streak</div>
            <div class="stat-box-value">${profile.streak}</div>
            <div class="stat-box-subtitle">days in a row</div>
          </div>
        </div>
      </div>

      <div class="stat-box" style="grid-column: span 2;">
        <div class="stat-box-header">
          <div class="stat-box-icon purple">📈</div>
          <div class="stat-box-title">Subject Distribution</div>
        </div>
        <div class="bar-chart">
          ${Object.entries(stats.subjectDistribution).map(([subject, hours]) => `
            <div class="bar-container">
              <div class="bar" style="height: ${(hours / maxHours) * 150}px; background: linear-gradient(135deg, ${utils.getSubjectColor(subject)} 0%, ${utils.getSubjectColor(subject)}99 100%);">
                <span class="bar-value">${hours.toFixed(1)}h</span>
              </div>
              <span class="bar-label">${subject.length > 10 ? subject.substring(0, 10) + '...' : subject}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="stat-box">
        <div class="stat-box-header">
          <div class="stat-box-icon pink">🎯</div>
          <div class="stat-box-title">Focus Areas</div>
        </div>
        <div class="focus-areas">
          ${stats.focusAreas.map(area => `
            <span class="focus-tag">${area}</span>
          `).join('')}
        </div>
      </div>

      <div class="chart-container" style="grid-column: 1 / -1;">
        <div class="chart-header">
          <div class="chart-title">Weekly Breakdown</div>
        </div>
        <div class="bar-chart" style="height: 250px;">
          ${this.getWeeklyBreakdown(plan.schedule).map((day, i) => `
            <div class="bar-container">
              <div class="bar" style="height: ${(day.hours / 8) * 200}px; background: linear-gradient(135deg, ${i % 2 === 0 ? '#667eea' : '#f093fb'} 0%, ${i % 2 === 0 ? '#764ba2' : '#f5576c'} 100%);">
                <span class="bar-value">${day.hours}h</span>
              </div>
              <span class="bar-label">${day.day}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  getWeeklyBreakdown(schedule) {
    const week1 = schedule.slice(0, 7);
    const week2 = schedule.slice(7, 14);

    const week1Total = week1.reduce((sum, day) => sum + day.totalHours, 0);
    const week2Total = week2.reduce((sum, day) => sum + day.totalHours, 0);

    return [
      { day: 'Week 1', hours: week1Total.toFixed(1) },
      { day: 'Week 2', hours: week2Total.toFixed(1) }
    ];
  }
};

// ==================== MAIN APP INITIALIZATION ====================
const app = {
  init() {
    // Initialize state
    state.init();

    // Initialize router
    router.init();

    // Initialize UI components
    toast.init();
    loading.init();
    confetti.init();

    // Setup navigation
    this.setupNavigation();

    // Setup scroll effects
    this.setupScrollEffects();

    // Load initial XP display
    this.loadUserProfile();

    console.log('%c📚 AI Study Planner V2', 'font-size: 24px; font-weight: bold; color: #6366f1;');
    console.log('%c🎮 Gamified learning experience initialized!', 'font-size: 14px; color: #666;');
  },

  setupNavigation() {
    // Handle all navigation links
    document.querySelectorAll('[data-route]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        router.navigate(link.dataset.route);
      });
    });

    // Mobile menu toggle
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }
  },

  setupScrollEffects() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', utils.throttle(() => {
      if (window.scrollY > 50) {
        navbar?.classList.add('scrolled');
      } else {
        navbar?.classList.remove('scrolled');
      }
    }, 100));
  },

  async loadUserProfile() {
    try {
      const data = await api.getProfile(state.userId);
      state.profile = data.profile;

      // Update nav XP display
      const navXP = document.getElementById('navXP');
      const navLevel = document.getElementById('navLevel');

      if (navXP) navXP.textContent = data.profile.totalXP;
      if (navLevel) navLevel.textContent = data.profile.level;
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  }
};

// Make app globally available
window.app = app;
window.router = router;
window.toast = toast;
window.loading = loading;
window.confetti = confetti;
window.utils = utils;
window.api = api;
window.state = state;

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => app.init());
