// AI Study Planner - Main JavaScript
// ==================================

const API_URL = 'http://localhost:5000/api';

// State
let addedSubjects = [];
let currentPlan = null;
let currentView = 'calendar';

// DOM Elements
const studyForm = document.getElementById('studyForm');
const addedSubjectsContainer = document.getElementById('addedSubjects');
const previewContent = document.getElementById('previewContent');
const scheduleContainer = document.getElementById('scheduleContainer');
const analyticsGrid = document.getElementById('analyticsGrid');
const loadingOverlay = document.getElementById('loadingOverlay');
const toastContainer = document.getElementById('toastContainer');

// Slider value displays
const hoursSlider = document.getElementById('hoursPerDay');
const sessionSlider = document.getElementById('sessionLength');
const breakSlider = document.getElementById('breakLength');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initializeSliders();
  initializeForm();
  initializeScrollAnimations();
  initializeNavigation();
  setMinDate();
  animateStats();
  loadUserProfile();
});

// Slider initialization
function initializeSliders() {
  hoursSlider.addEventListener('input', (e) => {
    document.getElementById('hoursValue').textContent = e.target.value;
    updatePreview();
  });

  sessionSlider.addEventListener('input', (e) => {
    document.getElementById('sessionValue').textContent = e.target.value;
    updatePreview();
  });

  breakSlider.addEventListener('input', (e) => {
    document.getElementById('breakValue').textContent = e.target.value;
    updatePreview();
  });
}

// Form initialization
function initializeForm() {
  studyForm.addEventListener('submit', handleSubmit);

  // Subject select change
  document.getElementById('subjectSelect').addEventListener('change', (e) => {
    const topicInput = document.getElementById('topicInput');
    if (e.target.value) {
      topicInput.placeholder = `Topics for ${e.target.value} (comma-separated)`;
    }
  });
}

// Set minimum date to today
function setMinDate() {
  const startDateInput = document.getElementById('startDate');
  const today = new Date().toISOString().split('T')[0];
  startDateInput.min = today;
  startDateInput.value = today;
}

// Scroll animations
function initializeScrollAnimations() {
  const revealElements = document.querySelectorAll('.feature-card, .stat-box, .section-header');

  const revealOnScroll = () => {
    revealElements.forEach((el) => {
      const elementTop = el.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      if (elementTop < windowHeight - 100) {
        el.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
}

// Navigation
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Update active state
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// Add subject to list
function addSubject() {
  const subjectSelect = document.getElementById('subjectSelect');
  const topicInput = document.getElementById('topicInput');
  const prioritySelect = document.getElementById('prioritySelect');
  const hoursPerWeekSelect = document.getElementById('hoursPerWeek');

  const subjectName = subjectSelect.value;

  if (!subjectName) {
    showToast('Please select a subject', 'error');
    return;
  }

  // Check if subject already exists
  if (addedSubjects.some(s => s.name === subjectName)) {
    showToast('This subject is already added', 'error');
    return;
  }

  const topics = topicInput.value.split(',').map(t => t.trim()).filter(t => t);

  const subject = {
    name: subjectName,
    topics: topics.length > 0 ? topics : ['General Study'],
    priority: prioritySelect.value,
    hoursPerWeek: parseInt(hoursPerWeekSelect.value)
  };

  addedSubjects.push(subject);

  // Update UI
  renderAddedSubjects();
  updatePreview();

  // Reset inputs
  topicInput.value = '';
  subjectSelect.value = '';
}

// Render added subjects
function renderAddedSubjects() {
  addedSubjectsContainer.innerHTML = addedSubjects.map((subject, index) => `
    <div class="subject-tag" data-index="${index}">
      <span>${subject.name}</span>
      <span class="priority">${subject.priority}</span>
      <button type="button" onclick="removeSubject(${index})">&times;</button>
    </div>
  `).join('');
}

// Remove subject
function removeSubject(index) {
  addedSubjects.splice(index, 1);
  renderAddedSubjects();
  updatePreview();
}

// Update preview
function updatePreview() {
  if (addedSubjects.length === 0) {
    previewContent.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📝</div>
        <p>Add subjects to see your plan preview</p>
      </div>
    `;
    return;
  }

  const hoursPerDay = hoursSlider.value;
  const sessionLength = sessionSlider.value;
  const breakLength = breakSlider.value;

  const totalHoursPerWeek = addedSubjects.reduce((sum, s) => sum + s.hoursPerWeek, 0);
  const estimatedWeeks = Math.ceil(totalHoursPerWeek / (hoursPerDay * 5));

  previewContent.innerHTML = `
    <div class="preview-summary">
      <div class="preview-item">
        <span class="preview-item-name">📚 Subjects</span>
        <span class="preview-item-info">${addedSubjects.length} subjects</span>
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
        <span class="preview-item-name">📅 Est. Duration</span>
        <span class="preview-item-info">${estimatedWeeks} weeks</span>
      </div>
    </div>
    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 2px solid var(--light);">
      <strong style="color: var(--primary);">📋 Subjects:</strong>
      <div style="margin-top: 0.5rem; display: flex; flex-wrap: wrap; gap: 0.25rem;">
        ${addedSubjects.map(s => `
          <span style="background: var(--lighter); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem;">
            ${s.name} (${s.hoursPerWeek}h/w)
          </span>
        `).join('')}
      </div>
    </div>
  `;
}

// Handle form submission
async function handleSubmit(e) {
  e.preventDefault();

  if (addedSubjects.length === 0) {
    showToast('Please add at least one subject', 'error');
    return;
  }

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const hoursPerDay = parseInt(hoursSlider.value);
  const startDate = document.getElementById('startDate').value;

  const preferences = {
    sessionLength: parseInt(sessionSlider.value),
    breakLength: parseInt(breakSlider.value)
  };

  // Show loading
  loadingOverlay.classList.add('active');
  document.getElementById('btnSpinner').innerHTML = '<div class="spinner-small"></div>';
  document.getElementById('btnText').textContent = 'Generating...';

  try {
    const response = await fetch(`${API_URL}/generate-plan`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        subjects: addedSubjects,
        hoursPerDay,
        startDate,
        preferences
      })
    });

    const data = await response.json();

    if (data.success) {
      currentPlan = data.plan;
      showToast('Study plan generated successfully!', 'success');

      // Scroll to schedule
      setTimeout(() => {
        document.getElementById('schedule').scrollIntoView({ behavior: 'smooth' });
        renderSchedule(data.plan.schedule);
        renderAnalytics(data.plan.statistics, data.plan.subjects);
      }, 500);
    } else {
      showToast(data.error || 'Failed to generate plan', 'error');
    }
  } catch (error) {
    console.error('Error:', error);
    showToast('Connection error. Make sure the backend is running.', 'error');
  } finally {
    loadingOverlay.classList.remove('active');
    document.getElementById('btnSpinner').innerHTML = '';
    document.getElementById('btnText').textContent = '🎯 Generate My Study Plan';
  }
}

// Render schedule
function renderSchedule(schedule) {
  if (currentView === 'calendar') {
    renderCalendarView(schedule);
  } else {
    renderListView(schedule);
  }
}

// Calendar view
function renderCalendarView(schedule) {
  const today = new Date().toISOString().split('T')[0];

  scheduleContainer.innerHTML = `
    <div class="calendar-grid">
      ${schedule.map((day, index) => `
        <div class="calendar-day ${day.isWeekend ? 'weekend' : ''} ${day.date === today ? 'today' : ''}" style="animation-delay: ${index * 0.05}s">
          <div class="day-header">
            <div class="day-name">${day.dayName}</div>
            <div class="day-date">${formatDate(day.date)}</div>
          </div>
          <div class="day-sessions">
            ${day.sessions.map(session => `
              <div class="session-card ${session.completed ? 'completed' : ''}"
                   onclick="toggleSession('${session.time}')">
                <div class="session-subject">${session.subject}</div>
                <div class="session-time">🕐 ${session.time}</div>
                <div class="session-duration">⏱️ ${session.duration} min</div>
                <span class="session-type ${session.type}">${session.type}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    ${schedule[0]?.tip ? `
      <div class="tip-card">
        <span class="tip-icon">💡</span>
        <span class="tip-text">${schedule[0].tip}</span>
      </div>
    ` : ''}
  `;
}

// List view
function renderListView(schedule) {
  scheduleContainer.innerHTML = `
    <div class="list-view">
      ${schedule.map((day, index) => `
        <div class="list-day" style="animation-delay: ${index * 0.05}s">
          <div class="list-day-header">
            <span class="list-day-title">${day.dayName}, ${formatDate(day.date)}</span>
            <span class="list-day-hours">${day.totalHours} hours</span>
          </div>
          <div class="list-sessions">
            ${day.sessions.map(session => `
              <div class="session-card ${session.completed ? 'completed' : ''}"
                   onclick="toggleSession('${session.time}')">
                <div class="session-subject">${session.subject}</div>
                <div class="session-time">🕐 ${session.time}</div>
                <div class="session-duration">⏱️ ${session.duration} min</div>
                <span class="session-type ${session.type}">${session.type}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
    ${schedule[0]?.tip ? `
      <div class="tip-card">
        <span class="tip-icon">💡</span>
        <span class="tip-text">${schedule[0].tip}</span>
      </div>
    ` : ''}
  `;
}

// Toggle session completion
async function toggleSession(sessionTime) {
  if (!currentPlan) return;

  // Find the session
  let foundSession = null;
  currentPlan.schedule.forEach(day => {
    day.sessions.forEach(session => {
      if (session.time === sessionTime) {
        foundSession = session;
      }
    });
  });

  if (!foundSession) return;

  // If uncompleting, just toggle locally
  if (foundSession.completed) {
    foundSession.completed = false;
    renderSchedule(currentPlan.schedule);
    updateAnalytics();
    return;
  }

  // If completing, call backend to persist and award XP
  try {
    showLoading(true);
    const userId = localStorage.getItem('asp_userId') || 'default';
    
    const response = await fetch(`${API_URL}/plan/${currentPlan.id}/sessions/${foundSession.id}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });

    if (!response.ok) throw new Error('Failed to complete session');
    
    const result = await response.json();
    
    // Update local state
    foundSession.completed = true;
    foundSession.completedAt = result.completedAt || new Date().toISOString();
    
    // Show XP reward notification
    if (result.xpEarned) {
      showToast(`✨ +${result.xpEarned} XP! Session completed!`, 'success');
    }
    
    // Show new badges
    if (result.newBadges && result.newBadges.length > 0) {
      result.newBadges.forEach(badge => {
        setTimeout(() => {
          showToast(`🏆 Badge Unlocked: ${badge.name}!`, 'success');
        }, 500);
      });
    }
    
    // Show level up
    if (result.levelUp) {
      setTimeout(() => {
        showToast(`🎉 Level Up! You're now Level ${result.profile.level}!`, 'success');
      }, 1000);
    }
    
    // Update header display
    if (result.profile) {
      updateHeaderDisplay(result.profile);
    }
    
    // Re-render
    renderSchedule(currentPlan.schedule);
    updateAnalytics();
    
  } catch (error) {
    console.error('Error completing session:', error);
    showToast('Failed to complete session. Please try again.', 'error');
  } finally {
    showLoading(false);
  }
}

// Render analytics
function renderAnalytics(statistics, subjects) {
  const maxHours = Math.max(...Object.values(statistics.subjectDistribution), 5);

  analyticsGrid.innerHTML = `
    <div class="stat-box">
      <div class="stat-box-header">
        <div class="stat-box-icon purple">⏱️</div>
        <div>
          <div class="stat-box-title">Total Study Hours</div>
          <div class="stat-box-value">${statistics.totalHours.toFixed(1)}</div>
          <div class="stat-box-subtitle">over 2 weeks</div>
        </div>
      </div>
    </div>

    <div class="stat-box">
      <div class="stat-box-header">
        <div class="stat-box-icon pink">📊</div>
        <div>
          <div class="stat-box-title">Weekly Average</div>
          <div class="stat-box-value">${statistics.weeklyHours}</div>
          <div class="stat-box-subtitle">hours per week</div>
        </div>
      </div>
    </div>

    <div class="stat-box">
      <div class="stat-box-header">
        <div class="stat-box-icon green">🎯</div>
        <div>
          <div class="stat-box-title">Daily Average</div>
          <div class="stat-box-value">${statistics.averageDailyHours}</div>
          <div class="stat-box-subtitle">hours per day</div>
        </div>
      </div>
    </div>

    <div class="stat-box">
      <div class="stat-box-header">
        <div class="stat-box-icon blue">⚡</div>
        <div>
          <div class="stat-box-title">Productivity Score</div>
          <div class="stat-box-value">${statistics.productivityScore}%</div>
          <div class="stat-box-subtitle">efficiency rating</div>
        </div>
      </div>
    </div>

    <div class="stat-box" style="grid-column: span 2;">
      <div class="stat-box-header">
        <div class="stat-box-icon purple">📈</div>
        <div class="stat-box-title">Subject Distribution</div>
      </div>
      <div class="bar-chart">
        ${Object.entries(statistics.subjectDistribution).map(([subject, hours]) => `
          <div class="bar-container">
            <div class="bar" style="height: ${(hours / maxHours) * 150}px;">
              <span class="bar-value">${hours.toFixed(1)}h</span>
            </div>
            <span class="bar-label">${subject.substring(0, 10)}${subject.length > 10 ? '...' : ''}</span>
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
        ${statistics.focusAreas.map(area => `
          <span class="focus-tag">${area}</span>
        `).join('')}
      </div>
    </div>

    <div class="chart-container" style="grid-column: 1 / -1;">
      <div class="chart-header">
        <div class="chart-title">Weekly Breakdown</div>
      </div>
      <div class="bar-chart" style="height: 250px;">
        ${getWeeklyBreakdown(currentPlan.schedule).map((day, i) => `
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
}

// Update analytics after session completion
function updateAnalytics() {
  if (!currentPlan) return;
  renderAnalytics(currentPlan.statistics, currentPlan.subjects);
}

// Get weekly breakdown
function getWeeklyBreakdown(schedule) {
  const week1 = schedule.slice(0, 7);
  const week2 = schedule.slice(7, 14);

  const week1Total = week1.reduce((sum, day) => sum + day.totalHours, 0);
  const week2Total = week2.reduce((sum, day) => sum + day.totalHours, 0);

  return [
    { day: 'Week 1', hours: week1Total.toFixed(1) },
    { day: 'Week 2', hours: week2Total.toFixed(1) }
  ];
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

// View toggle
document.querySelectorAll('.toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentView = btn.dataset.view;

    if (currentPlan) {
      renderSchedule(currentPlan.schedule);
    }
  });
});

// Scroll functions
function scrollToPlanner() {
  document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
}

function showDemo() {
  showToast('Demo video coming soon! 🎬', 'info');
}

// Print schedule
function printSchedule() {
  if (!currentPlan) {
    showToast('Generate a plan first', 'error');
    return;
  }
  window.print();
}

// Export schedule
function exportSchedule() {
  if (!currentPlan) {
    showToast('Generate a plan first', 'error');
    return;
  }

  const dataStr = JSON.stringify(currentPlan, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `study-plan-${new Date().toISOString().split('T')[0]}.json`;
  link.click();

  URL.revokeObjectURL(url);
  showToast('Schedule exported successfully!', 'success');
}

// Toast notifications
function showToast(message, type = 'info') {
  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <span class="toast-message">${message}</span>
  `;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideInRight 0.3s ease-out reverse';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Animate stats on load
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => observer.observe(stat));
}

// Counter animation
function animateCounter(element, target) {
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
}

// Add spinner styles
const style = document.createElement('style');
style.textContent = `
  .spinner-small {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255,255,255,0.3);
    border-top-color: white;
    border-radius: 50%;
    animation: spin 1s linear infinite;
    display: inline-block;
    vertical-align: middle;
    margin-right: 0.5rem;
  }
`;
document.head.appendChild(style);

// Load and display user profile
async function loadUserProfile() {
  try {
    const userId = localStorage.getItem('asp_userId') || 'default';
    if (!localStorage.getItem('asp_userId')) {
      localStorage.setItem('asp_userId', 'default');
    }
    
    const response = await fetch(`${API_URL}/profile/${userId}`);
    if (!response.ok) return;
    
    const data = await response.json();
    updateHeaderDisplay(data.profile);
  } catch (error) {
    console.log('Profile not yet created');
  }
}

// Update header with user stats
function updateHeaderDisplay(profile) {
  const navXP = document.getElementById('navXP');
  const navLevel = document.getElementById('navLevel');
  
  if (navXP) navXP.textContent = profile.totalXP || 0;
  if (navLevel) navLevel.textContent = profile.level || 1;
}

// Console welcome
console.log('%c📚 AI Study Planner', 'font-size: 24px; font-weight: bold; color: #6366f1;');
console.log('%cReady to optimize your learning!', 'font-size: 14px; color: #666;');
