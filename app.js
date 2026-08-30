// ==========================================================================
// MY LIFE PLANNER ✨ - Interactive Engine & Template Controller
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {

  const readStoredJson = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Planner ignored invalid local data for ${key}.`, error);
      return fallback;
    }
  };

  const readStoredArray = (key, fallback) => {
    const value = readStoredJson(key, fallback);
    return Array.isArray(value) ? value : fallback;
  };

  const readStoredNumber = (key, fallback) => {
    const stored = localStorage.getItem(key);
    if (stored === null || stored === '') return fallback;
    const value = Number(stored);
    return Number.isFinite(value) ? value : fallback;
  };

  const defaultCustomization = {
    brandName: 'MY LIFE PLANNER',
    workspaceTitle: 'My Life Planner • Digital Workspace',
    profileName: 'My Life Workspace',
    profileTagline: '"Design your days with intention"',
    accentColor: '',
    coverUrl: '',
    coverData: '',
    coverPosition: 'center',
    musicName: '',
    musicUrl: '',
    musicData: '',
    focusWeeklyGoal: 150,
    taskCategories: ['Work', 'Study', 'Personal'],
    widgetVisibility: {
      dailyOverview: true,
      quickLinks: true,
      efficiency: true,
      habits: true,
      tasks: true,
      vision: true,
      music: true,
      notes: true,
      customComponents: true
    },
    sectionLabels: {
      dashboard: 'Command Center',
      habits: 'Daily Habits & Streaks',
      tasks: 'Master Task & Projects',
      finance: '50/30/20 Finance Hub',
      academics: 'Academics & Study',
      wellness: 'Wellness & Meal Prep',
      media: 'Book & Media Library',
      journal: 'Daily Reflection'
    }
  };

  const savedCustomization = readStoredJson('planner_customization', {});

  // --- STATE MANAGEMENT ---
  const state = {
    theme: localStorage.getItem('planner_theme') || localStorage.getItem('aura_theme') || 'matcha',
    coverIndex: 0,
    covers: [
      'assets/covers/matcha_cover.jpg',
      'assets/covers/mocha_cover.jpg',
      'assets/covers/lavender_cover.jpg'
    ],
    habits: readStoredArray('planner_habits', readStoredArray('aura_habits', [
      { id: 1, name: '🌅 Thức dậy 6:30 AM & Uống 500ml nước ấm', streak: 14, completed: true },
      { id: 2, name: '🧘 10 phút Thiền tĩnh tâm & Kéo giãn cơ', streak: 8, completed: true },
      { id: 3, name: '📖 Đọc 15 trang sách phát triển bản thân', streak: 21, completed: true },
      { id: 4, name: '⚡ 60 phút Deep Work không xao nhãng', streak: 5, completed: true },
      { id: 5, name: '🍵 Uống trà xanh / Matcha & Skincare tối', streak: 12, completed: true }
    ])),
    habitHistory: readStoredJson('planner_habit_history', {}),
    tasks: readStoredArray('planner_tasks', readStoredArray('aura_tasks', [
      { id: 1, title: 'Hoàn thiện landing page sản phẩm để ra mắt', goal: 'Ra mắt sản phẩm số đầu tiên', priority: 'P1', impact: 'high', urgency: 'now', category: 'Work', dueDate: '2026-09-02', estimate: 120, dependsOn: 4, completed: false },
      { id: 2, title: 'Ôn tập chương 4 và làm bộ flashcard', goal: 'Đạt kết quả tốt môn Kinh tế vi mô', priority: 'P2', impact: 'high', urgency: 'soon', category: 'Study', dueDate: '2026-09-04', estimate: 90, dependsOn: null, completed: false },
      { id: 3, title: 'Mua nguyên liệu Meal Prep cho tuần mới', goal: 'Duy trì chế độ ăn lành mạnh', priority: 'P3', impact: 'medium', urgency: 'later', category: 'Personal', dueDate: '2026-09-06', estimate: 45, dependsOn: null, completed: true },
      { id: 4, title: 'Thiết kế bộ cover và mockup sản phẩm', goal: 'Ra mắt sản phẩm số đầu tiên', priority: 'P1', impact: 'high', urgency: 'now', category: 'Work', dueDate: '2026-09-01', estimate: 150, dependsOn: null, completed: true },
      { id: 5, title: 'Lên lịch chiến dịch truyền thông ra mắt', goal: 'Ra mắt sản phẩm số đầu tiên', priority: 'P2', impact: 'high', urgency: 'soon', category: 'Work', dueDate: '2026-09-05', estimate: 90, dependsOn: 1, completed: false }
    ])),
    transactions: readStoredArray('planner_transactions', readStoredArray('aura_transactions', [
      { id: 1, date: '30/08', item: 'Lương & Thu nhập từ sản phẩm số', category: 'Income', rule: 'Income', wallet: 'Vietcombank', amount: 35000000 },
      { id: 2, date: '29/08', item: 'Tiền thuê căn hộ & phí dịch vụ', category: 'Expense', rule: 'Needs (50%)', wallet: 'Vietcombank', amount: -6500000 },
      { id: 3, date: '28/08', item: 'Đi chợ & Siêu thị An Nam Gourmet', category: 'Expense', rule: 'Needs (50%)', wallet: 'Momo', amount: -1850000 },
      { id: 4, date: '28/08', item: 'Trải nghiệm Matcha Café & Brunch cuối tuần', category: 'Expense', rule: 'Wants (30%)', wallet: 'Apple Pay', amount: -320000 },
      { id: 5, date: '27/08', item: 'Mua tích lũy Chứng chỉ quỹ ETF (VN30)', category: 'Savings', rule: 'Savings (20%)', wallet: 'TCBS', amount: -7000000 }
    ])),
    courses: readStoredArray('planner_courses', [
      { id: 1, code: 'MKT301', name: 'Digital Marketing & Growth', credits: 3, grade: 'A (3.9)', schedule: 'Thứ 3 • 08:00' },
      { id: 2, code: 'FIN202', name: 'Financial Management & Investment', credits: 3, grade: 'A- (3.7)', schedule: 'Thứ 5 • 13:30' },
      { id: 3, code: 'UXD101', name: 'UI/UX Design & Human Psychology', credits: 3, grade: 'A+ (4.0)', schedule: 'Thứ 6 • 09:30' }
    ]),
    deadlines: readStoredArray('planner_deadlines', [
      { id: 1, title: 'Nộp Proposal Đồ án UI/UX', course: 'UXD101', due: '2026-09-02' },
      { id: 2, title: 'Bài tập nhóm Case Study Marketing', course: 'MKT301', due: '2026-09-05' },
      { id: 3, title: 'Kiểm tra giữa kỳ Financial Management', course: 'FIN202', due: '2026-09-12' }
    ]),
    books: readStoredArray('planner_books', [
      { id: 1, title: 'Atomic Habits (Thay Đổi Tí Hon)', author: 'James Clear', rating: 5, status: 'Đang đọc', progress: 78, icon: '🌱' },
      { id: 2, title: 'Show Your Work!', author: 'Austin Kleon', rating: 5, status: 'Đã hoàn thành', progress: 100, icon: '🎨' },
      { id: 3, title: 'The Psychology of Money', author: 'Morgan Housel', rating: 5, status: 'Đang đọc', progress: 45, icon: '💰' }
    ]),
    meals: readStoredArray('planner_meals', [
      { id: 1, day: 'Thứ Hai', meal: 'Salad gà nướng & bơ', notes: 'Meal prep • 30 phút' },
      { id: 2, day: 'Thứ Ba', meal: 'Cơm gạo lứt, cá hồi', notes: 'Protein cao' },
      { id: 3, day: 'Thứ Tư', meal: 'Pasta rau củ', notes: 'Nhanh • 20 phút' }
    ]),
    budgetRules: readStoredJson('planner_budget_rules', { needs: 50, wants: 30, savings: 20 }),
    waterCups: Math.max(0, Math.min(10, readStoredNumber('planner_water_cups', 6))),
    journalHistory: readStoredArray('planner_journal_history', []),
    hubBlocks: readStoredJson('planner_hub_blocks', {}),
    pomoTime: 25 * 60,
    pomoRunning: false,
    pomoInterval: null,
    pomoMode: 'focus', // 'focus' | 'break'
    soundPlaying: false,
    uiSoundsEnabled: (localStorage.getItem('planner_ui_sounds') || localStorage.getItem('aura_ui_sounds')) !== 'false',
    activeTrack: Number(localStorage.getItem('planner_active_track') || localStorage.getItem('aura_active_track')) || 0,
    selectedMood: localStorage.getItem('planner_selected_mood') || localStorage.getItem('aura_selected_mood') || 'Productive',
    efficiencyHistory: readStoredArray('planner_efficiency_history', []),
    customWidgets: readStoredArray('planner_custom_widgets', []),
    editableContent: readStoredJson('planner_editable_content', {}),
    editMode: false,
    activeHub: (window.location.hash || '#dashboard').replace('#', ''),
    customization: {
      ...defaultCustomization,
      ...savedCustomization,
      taskCategories: Array.isArray(savedCustomization.taskCategories) && savedCustomization.taskCategories.length
        ? savedCustomization.taskCategories
        : defaultCustomization.taskCategories,
      sectionLabels: {
        ...defaultCustomization.sectionLabels,
        ...(savedCustomization.sectionLabels || {})
      },
      widgetVisibility: {
        ...defaultCustomization.widgetVisibility,
        ...(savedCustomization.widgetVisibility || {})
      }
    },
    audioContext: null
  };

  const ambientTracks = [
    { title: 'Midnight Matcha Beats', status: 'Chill Lo-Fi • Focus Mode', icon: '🍵', chord: [130.81, 164.81, 196.00, 246.94] },
    { title: 'Lavender Study Clouds', status: 'Soft Keys • Calm Flow', icon: '☁️', chord: [146.83, 174.61, 220.00, 261.63] },
    { title: 'Mocha Rain Ritual', status: 'Warm Vinyl • Deep Work', icon: '☕', chord: [110.00, 138.59, 164.81, 220.00] }
  ];

  const hubMeta = {
    dashboard: { label: 'Dashboard', add: 'Add component' },
    habits: { label: 'Habits', add: 'Add habit' },
    tasks: { label: 'Tasks', add: 'Add task' },
    finance: { label: 'Finance', add: 'Add transaction' },
    academics: { label: 'Academics', add: 'Add academic item' },
    wellness: { label: 'Wellness', add: 'Add meal' },
    media: { label: 'Media', add: 'Add media' },
    journal: { label: 'Journal', add: 'New reflection' }
  };

  let currentTaskFilter = 'all';
  let ambientNodes = [];
  let lastFocusedElement = null;

  // --- DOM ELEMENTS ---
  const htmlRoot = document.documentElement;
  const liveClockEl = document.getElementById('liveClock');
  const liveDateEl = document.getElementById('liveDate');
  const themePills = document.querySelectorAll('.theme-pill');
  const bannerCoverEl = document.getElementById('bannerCover');
  const changeCoverBtn = document.getElementById('changeCoverBtn');
  const editTextModeBtn = document.getElementById('editTextModeBtn');
  const dashboardEditBtn = document.getElementById('dashboardEditBtn');
  const addComponentBtn = document.getElementById('addComponentBtn');
  const dashboardAddWidgetBtn = document.getElementById('dashboardAddWidgetBtn');
  const inlineAddWidgetBtn = document.getElementById('inlineAddWidgetBtn');
  const sidebarLinks = document.querySelectorAll('.sidebar-menu .menu-link');
  const viewPanels = document.querySelectorAll('.view-panel');
  const navTiles = document.querySelectorAll('.nav-tile');
  const brainDumpNoteEl = document.getElementById('brainDumpNote');

  // Habit elements
  const habitsListEl = document.getElementById('habitsList');
  const habitProgressBarEl = document.getElementById('habitProgressBar');
  const habitProgressPercentageEl = document.getElementById('habitProgressPercentage');
  const dashboardHabitSummaryEl = document.getElementById('dashboardHabitSummary');
  const newHabitInput = document.getElementById('newHabitInput');
  const addHabitBtn = document.getElementById('addHabitBtn');
  const weeklyHabitsBodyEl = document.getElementById('weeklyHabitsBody');

  // Task elements
  const tasksListEl = document.getElementById('tasksList');
  const addTaskForm = document.getElementById('addTaskForm');
  const taskTitleInput = document.getElementById('taskTitleInput');
  const taskGoalInput = document.getElementById('taskGoalInput');
  const taskCategorySelect = document.getElementById('taskCategorySelect');
  const taskImpactSelect = document.getElementById('taskImpactSelect');
  const taskUrgencySelect = document.getElementById('taskUrgencySelect');
  const taskDueDateInput = document.getElementById('taskDueDateInput');
  const taskEstimateInput = document.getElementById('taskEstimateInput');
  const taskDependencySelect = document.getElementById('taskDependencySelect');
  const taskFilterPills = document.querySelectorAll('.filter-pill');
  const dashboardTaskSummaryEl = document.getElementById('dashboardTaskSummary');
  const taskGoalCountEl = document.getElementById('taskGoalCount');
  const taskLinkedCountEl = document.getElementById('taskLinkedCount');
  const taskBlockedCountEl = document.getElementById('taskBlockedCount');
  const taskEffortTotalEl = document.getElementById('taskEffortTotal');

  // Pomodoro elements
  const pomoDisplayEl = document.getElementById('pomoDisplay');
  const pomoStartBtn = document.getElementById('pomoStartBtn');
  const pomoResetBtn = document.getElementById('pomoResetBtn');
  const pomoBreakBtn = document.getElementById('pomoBreakBtn');
  const pomoModeBadgeEl = document.getElementById('pomoModeBadge');

  // Ambient sound elements
  const ambientSoundToggle = document.getElementById('ambientSoundToggle');
  const soundLabelEl = document.getElementById('soundLabel');
  const mainPlayBtn = document.getElementById('mainPlayBtn');
  const playIconEl = document.getElementById('playIcon');
  const ambientSoundIcon = document.getElementById('ambientSoundIcon');
  const uiSoundToggle = document.getElementById('uiSoundToggle');
  const uiSoundIcon = document.getElementById('uiSoundIcon');
  const sfxLabelEl = document.getElementById('sfxLabel');
  const prevTrackBtn = document.getElementById('prevTrackBtn');
  const nextTrackBtn = document.getElementById('nextTrackBtn');
  const trackTitleEl = document.getElementById('trackTitle');
  const trackIconEl = document.getElementById('trackIcon');
  const playerStatusTextEl = document.getElementById('playerStatusText');
  const trackArtistEl = document.getElementById('trackArtist');
  const customAudioPlayer = document.getElementById('customAudioPlayer');

  // Efficiency & custom component elements
  const efficiencyScoreRing = document.getElementById('efficiencyScoreRing');
  const efficiencyScoreEl = document.getElementById('efficiencyScore');
  const efficiencyTaskRateEl = document.getElementById('efficiencyTaskRate');
  const efficiencyHabitRateEl = document.getElementById('efficiencyHabitRate');
  const efficiencyOnTimeRateEl = document.getElementById('efficiencyOnTimeRate');
  const efficiencyFocusTimeEl = document.getElementById('efficiencyFocusTime');
  const efficiencyTrendEl = document.getElementById('efficiencyTrend');
  const efficiencyInsightEl = document.getElementById('efficiencyInsight');
  const logFocusBtn = document.getElementById('logFocusBtn');
  const customWidgetsGrid = document.getElementById('customWidgetsGrid');
  const customWidgetsEmpty = document.getElementById('customWidgetsEmpty');
  const componentModal = document.getElementById('componentModal');
  const closeComponentModal = document.getElementById('closeComponentModal');
  const cancelComponentBtn = document.getElementById('cancelComponentBtn');
  const componentForm = document.getElementById('componentForm');
  const componentEditId = document.getElementById('componentEditId');
  const componentTitleInput = document.getElementById('componentTitleInput');
  const componentIconInput = document.getElementById('componentIconInput');
  const componentTypeInput = document.getElementById('componentTypeInput');
  const componentHubInput = document.getElementById('componentHubInput');
  const componentLinkInput = document.getElementById('componentLinkInput');
  const componentContentInput = document.getElementById('componentContentInput');

  // Hub-specific interactive controls
  const editBudgetRulesBtn = document.getElementById('editBudgetRulesBtn');
  const addCourseBtn = document.getElementById('addCourseBtn');
  const addDeadlineBtn = document.getElementById('addDeadlineBtn');
  const resetWaterBtn = document.getElementById('resetWaterBtn');
  const addMealBtn = document.getElementById('addMealBtn');
  const addBookBtn = document.getElementById('addBookBtn');
  const newJournalBtn = document.getElementById('newJournalBtn');
  const journalHistoryList = document.getElementById('journalHistoryList');

  // Export Modal elements
  const openExportBtn = document.getElementById('openExportBtn');
  const exportModal = document.getElementById('exportModal');
  const closeExportModal = document.getElementById('closeExportModal');
  const modalCloseAction = document.getElementById('modalCloseAction');
  const copyMarkdownBtn = document.getElementById('copyMarkdownBtn');
  const copyFormulasBtn = document.getElementById('copyFormulasBtn');
  const exportPreviewArea = document.getElementById('exportPreviewArea');
  const toastStack = document.getElementById('toastStack');
  const mobileDockLinks = document.querySelectorAll('[data-mobile-view]');
  const moodButtons = document.querySelectorAll('.mood-btn');
  const gratitudeInputs = document.querySelectorAll('.gratitude-input');
  const journalTextarea = document.querySelector('.journal-textarea');

  // White-label customization elements
  const openCustomizeBtn = document.getElementById('openCustomizeBtn');
  const customizeModal = document.getElementById('customizeModal');
  const closeCustomizeModal = document.getElementById('closeCustomizeModal');
  const customizeForm = document.getElementById('customizeForm');
  const resetCustomizeBtn = document.getElementById('resetCustomizeBtn');
  const customBrandName = document.getElementById('customBrandName');
  const customWorkspaceTitle = document.getElementById('customWorkspaceTitle');
  const customProfileName = document.getElementById('customProfileName');
  const customProfileTagline = document.getElementById('customProfileTagline');
  const customAccentColor = document.getElementById('customAccentColor');
  const customTaskCategories = document.getElementById('customTaskCategories');
  const customFocusWeeklyGoal = document.getElementById('customFocusWeeklyGoal');
  const customCoverUrl = document.getElementById('customCoverUrl');
  const customCoverFile = document.getElementById('customCoverFile');
  const customCoverPosition = document.getElementById('customCoverPosition');
  const resetCoverBtn = document.getElementById('resetCoverBtn');
  const customMusicName = document.getElementById('customMusicName');
  const customMusicUrl = document.getElementById('customMusicUrl');
  const customMusicFile = document.getElementById('customMusicFile');
  const resetMusicBtn = document.getElementById('resetMusicBtn');
  const customSectionInputs = document.querySelectorAll('[data-section-input]');
  const widgetToggleInputs = document.querySelectorAll('[data-widget-toggle]');

  // --- INITIALIZATION ---
  state.tasks = state.tasks.map(normalizeTask);
  state.courses = state.courses.map((course, index) => ({ ...course, id: course.id ?? Date.now() + index }));
  state.deadlines = state.deadlines.map((deadline, index) => ({ ...deadline, id: deadline.id ?? Date.now() + 100 + index, completed: Boolean(deadline.completed) }));
  state.books = state.books.map((book, index) => ({
    ...book,
    id: book.id ?? Date.now() + 200 + index,
    rating: Math.max(0, Math.min(5, Number(book.rating) || String(book.rating || '').split('⭐').length - 1 || 0)),
    progress: Math.max(0, Math.min(100, Number(book.progress) || Number(String(book.status || '').match(/\d+/)?.[0]) || (String(book.status).includes('hoàn thành') ? 100 : 0)))
  }));
  state.meals = state.meals.map((meal, index) => ({ ...meal, id: meal.id ?? Date.now() + 300 + index }));
  state.journalHistory = state.journalHistory.map((entry, index) => ({
    ...entry,
    id: entry.id || (entry.savedAt ? getLocalDateKey(new Date(entry.savedAt)) : `entry-${index + 1}`)
  }));
  state.customWidgets = state.customWidgets.map((widget, index) => ({
    ...widget,
    id: String(widget.id ?? Date.now() + index),
    hub: widget.hub || 'dashboard'
  }));
  applyCustomization(state.customization);
  renderTaskCategories();
  setDefaultTaskDueDate();
  applyTheme(state.theme);
  startClock();
  renderHabits();
  renderTasks();
  renderKanban();
  renderTransactions();
  renderAcademics();
  renderBooks();
  renderWater();
  renderMeals();
  loadNotes();
  loadJournal();
  renderJournalHistory();
  setupHubBuilders();
  setupHubBlocks();
  recordDailySnapshot();
  renderEfficiency();
  renderCustomWidgets();
  renderPlayerTrack();
  syncAudioUI();
  enhanceInteractions();
  setupEditableContent();
  if (document.getElementById(`view-${state.activeHub}`) && state.activeHub !== 'dashboard') switchView(state.activeHub);

  // --- THEME SWITCHER ---
  themePills.forEach(pill => {
    pill.addEventListener('click', () => {
      const selectedTheme = pill.getAttribute('data-set-theme');
      applyTheme(selectedTheme);
      playUiSound('nav');
      showToast(`Đã chuyển sang giao diện ${pill.textContent.trim()}`, 'info');
    });
  });

  function applyTheme(themeName) {
    state.theme = themeName;
    htmlRoot.setAttribute('data-theme', themeName);
    localStorage.setItem('planner_theme', themeName);

    themePills.forEach(pill => {
      if (pill.getAttribute('data-set-theme') === themeName) {
        pill.classList.add('active');
      } else {
        pill.classList.remove('active');
      }
    });

    // Update the theme fallback cover; personal cover always wins.
    if (themeName === 'mocha') state.coverIndex = 1;
    else if (themeName === 'lavender') state.coverIndex = 2;
    else state.coverIndex = 0;

    applyCover();
  }

  function applyCover() {
    if (!bannerCoverEl) return;
    const customCover = state.customization.coverData || state.customization.coverUrl;
    const source = customCover || state.covers[state.coverIndex];
    bannerCoverEl.style.backgroundImage = `url("${String(source).replace(/"/g, '%22')}")`;
    bannerCoverEl.style.backgroundPosition = state.customization.coverPosition || 'center';
  }

  // Cover Switcher
  if (changeCoverBtn) {
    changeCoverBtn.addEventListener('click', () => {
      openCustomizationDialog();
      setTimeout(() => customCoverUrl?.focus(), 0);
    });
  }

  // --- VIEW SWITCHING ---
  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = link.getAttribute('data-view');
      switchView(targetView);
    });
  });

  navTiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const jumpTarget = tile.getAttribute('data-jump');
      switchView(jumpTarget);
    });
  });

  mobileDockLinks.forEach(link => {
    link.addEventListener('click', () => switchView(link.getAttribute('data-mobile-view')));
  });

  function switchView(viewName) {
    const targetPanel = document.getElementById(`view-${viewName}`);
    if (!targetPanel) return;
    state.activeHub = viewName;

    sidebarLinks.forEach(link => {
      if (link.getAttribute('data-view') === viewName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    viewPanels.forEach(panel => {
      if (panel.id === `view-${viewName}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    mobileDockLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('data-mobile-view') === viewName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.location.hash !== `#${viewName}`) history.replaceState(null, '', `#${viewName}`);
    playUiSound('nav');
  }

  // --- LIVE CLOCK & CALENDAR ---
  function startClock() {
    updateTime();
    setInterval(updateTime, 1000);
  }

  function updateTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (liveClockEl) {
      liveClockEl.textContent = `${hours}:${minutes}:${seconds}`;
    }

    if (liveDateEl) {
      const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
      const dayName = days[now.getDay()];
      const day = now.getDate();
      const month = now.getMonth() + 1;
      const year = now.getFullYear();
      liveDateEl.textContent = `${dayName}, ${day} Tháng ${month}, ${year}`;
    }
  }

  // --- HABIT TRACKER ---
  function renderHabits() {
    if (!habitsListEl) return;
    habitsListEl.innerHTML = '';

    let completedCount = 0;

    state.habits.forEach(habit => {
      if (habit.completed) completedCount++;

      const itemEl = document.createElement('div');
      itemEl.className = 'habit-item';
      itemEl.innerHTML = `
        <div class="habit-left">
          <div class="habit-check-box ${habit.completed ? 'checked' : ''}" data-id="${habit.id}">
            ${habit.completed ? '<i class="fa-solid fa-check"></i>' : ''}
          </div>
          <span class="habit-name ${habit.completed ? 'completed' : ''}">${escapeHtml(habit.name)}</span>
        </div>
        <div class="item-actions">
          <span class="habit-streak-pill">🔥 ${habit.streak} ngày</span>
          <button class="item-action" data-edit-habit="${habit.id}" aria-label="Sửa habit"><i class="fa-solid fa-pen"></i></button>
          <button class="item-action" data-delete-habit="${habit.id}" aria-label="Xóa habit"><i class="fa-solid fa-trash"></i></button>
        </div>
      `;

      itemEl.querySelector('.habit-check-box').addEventListener('click', (event) => {
        toggleHabit(habit.id, event.currentTarget);
      });
      itemEl.querySelector(`[data-edit-habit="${habit.id}"]`).addEventListener('click', () => {
        const nextName = prompt('Sửa tên thói quen:', habit.name);
        if (!nextName?.trim()) return;
        habit.name = nextName.trim();
        saveHabits();
        renderHabits();
        recordDailySnapshot();
        renderEfficiency();
        showToast('Đã cập nhật thói quen', 'success');
      });
      itemEl.querySelector(`[data-delete-habit="${habit.id}"]`).addEventListener('click', () => {
        if (!confirm(`Xóa thói quen “${habit.name}”?`)) return;
        state.habits = state.habits.filter(item => item.id !== habit.id);
        Object.values(state.habitHistory).forEach(day => {
          if (day && typeof day === 'object') delete day[habit.id];
        });
        saveHabits();
        renderHabits();
        recordDailySnapshot();
        renderEfficiency();
        playUiSound('delete');
      });

      habitsListEl.appendChild(itemEl);
    });

    const total = state.habits.length;
    const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;

    if (habitProgressBarEl) habitProgressBarEl.style.width = `${percentage}%`;
    if (habitProgressPercentageEl) habitProgressPercentageEl.textContent = `${percentage}%`;
    if (dashboardHabitSummaryEl) dashboardHabitSummaryEl.textContent = `${completedCount}/${total} Hoàn thành`;

    renderWeeklyHabits();
  }

  function toggleHabit(id, anchor) {
    const targetHabit = state.habits.find(h => h.id === id);
    const willComplete = targetHabit ? !targetHabit.completed : false;
    state.habits = state.habits.map(h => {
      if (h.id === id) {
        const nextCompleted = !h.completed;
        return {
          ...h,
          completed: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1)
        };
      }
      return h;
    });
    const todayKey = getLocalDateKey();
    state.habitHistory[todayKey] = state.habitHistory[todayKey] || {};
    state.habitHistory[todayKey][id] = willComplete;
    saveHabits();
    playUiSound(willComplete ? 'success' : 'soft');
    if (willComplete) {
      celebrateAt(anchor, ['✨', '🌿', '✦']);
      showToast('Habit hoàn thành — streak tiếp tục tăng!', 'success');
    }
    renderHabits();
    recordDailySnapshot();
    renderEfficiency();
  }

  function saveHabits() {
    localStorage.setItem('planner_habits', JSON.stringify(state.habits));
    localStorage.setItem('planner_habit_history', JSON.stringify(state.habitHistory));
  }

  if (addHabitBtn && newHabitInput) {
    addHabitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = newHabitInput.value.trim();
      if (!val) return;
      state.habits.push({
        id: Date.now(),
        name: val,
        streak: 1,
        completed: false
      });
      newHabitInput.value = '';
      saveHabits();
      renderHabits();
      recordDailySnapshot();
      renderEfficiency();
      playUiSound('add');
      showToast('Đã thêm thói quen mới', 'success');
    });
  }

  function renderWeeklyHabits() {
    if (!weeklyHabitsBodyEl) return;
    weeklyHabitsBodyEl.innerHTML = '';

    const today = new Date();
    const monday = new Date(today);
    const day = today.getDay() || 7;
    monday.setDate(today.getDate() - day + 1);
    const weekKeys = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return getLocalDateKey(date);
    });
    const todayKey = getLocalDateKey();
    state.habitHistory[todayKey] = state.habitHistory[todayKey] || {};

    state.habits.forEach(habit => {
      if (state.habitHistory[todayKey][habit.id] === undefined) {
        state.habitHistory[todayKey][habit.id] = habit.completed;
      }
      const completedDays = weekKeys.filter(key => Boolean(state.habitHistory[key]?.[habit.id])).length;
      const weeklyRate = Math.round((completedDays / 7) * 100);
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td><div class="habit-table-name"><b>${escapeHtml(habit.name)}</b><span class="item-actions"><button class="item-action" data-week-edit-habit="${habit.id}" aria-label="Sửa habit"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-week-delete-habit="${habit.id}" aria-label="Xóa habit"><i class="fa-solid fa-trash"></i></button></span></div></td>
        ${weekKeys.map(key => `<td><button class="habit-day-toggle ${state.habitHistory[key]?.[habit.id] ? 'is-complete' : ''}" data-habit-date="${key}" data-habit-id="${habit.id}" aria-label="Toggle ${key}">${state.habitHistory[key]?.[habit.id] ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-regular fa-circle"></i>'}</button></td>`).join('')}
        <td><span class="habit-streak-pill">🔥 ${habit.streak}</span></td>
        <td><div class="progress-bar-container" style="height: 6px; width: 80px;"><div class="progress-bar-fill" style="width: ${weeklyRate}%"></div></div></td>
      `;
      tr.querySelector('[data-week-edit-habit]').addEventListener('click', () => document.querySelector(`[data-edit-habit="${habit.id}"]`)?.click());
      tr.querySelector('[data-week-delete-habit]').addEventListener('click', () => document.querySelector(`[data-delete-habit="${habit.id}"]`)?.click());
      tr.querySelectorAll('[data-habit-date]').forEach(button => {
        button.addEventListener('click', () => {
          const dateKey = button.dataset.habitDate;
          state.habitHistory[dateKey] = state.habitHistory[dateKey] || {};
          state.habitHistory[dateKey][habit.id] = !state.habitHistory[dateKey][habit.id];
          if (dateKey === todayKey) {
            const nextValue = state.habitHistory[dateKey][habit.id];
            habit.completed = nextValue;
            habit.streak = Math.max(0, habit.streak + (nextValue ? 1 : -1));
          }
          saveHabits();
          renderHabits();
          recordDailySnapshot();
          renderEfficiency();
          playUiSound(state.habitHistory[dateKey][habit.id] ? 'success' : 'soft');
        });
      });
      weeklyHabitsBodyEl.appendChild(tr);
    });
    localStorage.setItem('planner_habit_history', JSON.stringify(state.habitHistory));
  }

  // --- TASKS & PRIORITIES ---

  function calculatePriority(impact, urgency) {
    if (impact === 'high' && urgency === 'now') return 'P1';
    if (impact === 'high' || urgency === 'now' || (impact === 'medium' && urgency === 'soon')) return 'P2';
    return 'P3';
  }

  function normalizeTask(task, index) {
    let normalizedTitle = task.title || 'Task chưa đặt tên';
    if (task.id === 1 && normalizedTitle.includes('Hoàn thiện bản thảo Notion Template')) {
      normalizedTitle = 'Hoàn thiện landing page sản phẩm để ra mắt';
    }
    if (task.id === 4 && normalizedTitle.includes('Thiết kế bộ Cover Banners')) {
      normalizedTitle = 'Thiết kế bộ cover và mockup sản phẩm';
    }
    const normalizedCategory = task.category === 'Life' ? 'Personal' : (task.category || 'Personal');
    const impact = task.impact || (task.priority === 'P1' || task.priority === 'P2' ? 'high' : 'medium');
    const urgency = task.urgency || (task.priority === 'P1' ? 'now' : task.priority === 'P2' ? 'soon' : 'later');
    const fallbackGoals = {
      Work: 'Hoàn thành mục tiêu công việc',
      Study: 'Tiến bộ trong học tập',
      Personal: 'Nâng cao chất lượng cuộc sống'
    };

    return {
      ...task,
      id: task.id ?? Date.now() + index,
      title: normalizedTitle,
      goal: task.goal || fallbackGoals[normalizedCategory] || 'Hoàn thành mục tiêu đã đặt ra',
      category: normalizedCategory,
      impact,
      urgency,
      priority: calculatePriority(impact, urgency),
      dueDate: task.dueDate || '',
      estimate: Math.max(5, Number(task.estimate) || 30),
      dependsOn: task.dependsOn ? Number(task.dependsOn) : null,
      completed: Boolean(task.completed),
      completedAt: task.completedAt || ''
    };
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>'"]/g, character => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
    })[character]);
  }

  function safeExternalUrl(value) {
    try {
      const url = new URL(String(value || ''), window.location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '#';
    } catch (error) {
      return '#';
    }
  }

  function getDependencyTask(task) {
    return task.dependsOn ? state.tasks.find(item => item.id === task.dependsOn) : null;
  }

  function isTaskBlocked(task) {
    const dependency = getDependencyTask(task);
    return Boolean(dependency && !dependency.completed);
  }

  function formatDueDate(value) {
    if (!value) return 'Chưa có hạn';
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
  }

  function renderTasks() {
    if (!tasksListEl) return;
    tasksListEl.innerHTML = '';

    let filtered = state.tasks;
    if (currentTaskFilter === 'p1') filtered = state.tasks.filter(t => t.priority === 'P1');
    else if (currentTaskFilter === 'pending') filtered = state.tasks.filter(t => !t.completed);
    else if (currentTaskFilter === 'completed') filtered = state.tasks.filter(t => t.completed);

    filtered.forEach(task => {
      const dependency = getDependencyTask(task);
      const blocked = isTaskBlocked(task);
      const taskEl = document.createElement('div');
      taskEl.className = `task-item ${task.priority.toLowerCase()} ${blocked ? 'is-blocked' : ''}`;
      taskEl.innerHTML = `
        <div class="task-left">
          <div class="task-check-circle ${task.completed ? 'completed' : ''} ${blocked ? 'blocked' : ''}" data-id="${task.id}" role="button" tabindex="0" aria-label="${blocked ? 'Task đang bị chặn bởi dependency' : task.completed ? 'Đánh dấu task chưa hoàn thành' : 'Đánh dấu task hoàn thành'}">
            ${task.completed ? '<i class="fa-solid fa-check"></i>' : blocked ? '<i class="fa-solid fa-lock"></i>' : ''}
          </div>
          <div class="task-copy">
            <span class="task-title ${task.completed ? 'completed' : ''}">${escapeHtml(task.title)}</span>
            <span class="task-goal"><i class="fa-solid fa-bullseye"></i> ${escapeHtml(task.goal)}</span>
          </div>
        </div>
        <div class="task-meta">
          ${blocked ? `<span class="task-status-badge blocked"><i class="fa-solid fa-link"></i> Chờ: ${escapeHtml(dependency.title)}</span>` : ''}
          <span class="task-priority-tag ${task.priority.toLowerCase()}-tag">${task.priority}</span>
          <span class="tag-pill">${escapeHtml(task.category)}</span>
          <span class="task-detail-pill"><i class="fa-regular fa-calendar"></i> ${formatDueDate(task.dueDate)}</span>
          <span class="task-detail-pill"><i class="fa-regular fa-clock"></i> ${task.estimate}m</span>
          <span class="item-actions">
            <button class="item-action" data-edit-task="${task.id}" aria-label="Sửa task"><i class="fa-solid fa-pen"></i></button>
            <button class="item-action" data-delete-task="${task.id}" aria-label="Xóa task"><i class="fa-solid fa-trash"></i></button>
          </span>
        </div>
      `;

      const checkControl = taskEl.querySelector('.task-check-circle');
      checkControl.addEventListener('click', (event) => {
        toggleTask(task.id, event.currentTarget);
      });
      checkControl.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          toggleTask(task.id, event.currentTarget);
        }
      });
      taskEl.querySelector(`[data-edit-task="${task.id}"]`).addEventListener('click', () => editTask(task.id));
      taskEl.querySelector(`[data-delete-task="${task.id}"]`).addEventListener('click', () => deleteTask(task.id));

      tasksListEl.appendChild(taskEl);
    });

    const pendingCount = state.tasks.filter(t => !t.completed).length;
    if (dashboardTaskSummaryEl) {
      dashboardTaskSummaryEl.textContent = `${pendingCount} Việc Cần Làm`;
    }
    updateTaskSummary();
    refreshDependencyOptions();
  }

  function toggleTask(id, anchor) {
    const targetTask = state.tasks.find(t => t.id === id);
    if (!targetTask) return;
    if (!targetTask.completed && isTaskBlocked(targetTask)) {
      const dependency = getDependencyTask(targetTask);
      playUiSound('delete');
      showToast(`Hoàn thành “${dependency.title}” trước để mở khóa task này`, 'info');
      return;
    }
    const willComplete = targetTask ? !targetTask.completed : false;
    state.tasks = state.tasks.map(t => {
      if (t.id === id) return {
        ...t,
        completed: !t.completed,
        completedAt: !t.completed ? new Date().toISOString() : ''
      };
      return t;
    });
    if (targetTask.sourceDeadlineId) {
      const linkedDeadline = state.deadlines.find(deadline => deadline.id === targetTask.sourceDeadlineId);
      if (linkedDeadline) {
        linkedDeadline.completed = willComplete;
        saveAcademics();
        renderAcademics();
      }
    }
    saveTasks();
    playUiSound(willComplete ? 'success' : 'soft');
    if (willComplete) {
      celebrateAt(anchor, ['✓', '✨', '✦']);
      showToast('Task đã hoàn thành. Nice work!', 'success');
    }
    renderTasks();
    renderKanban();
    recordDailySnapshot();
    renderEfficiency();
  }

  function editTask(id) {
    const task = state.tasks.find(item => item.id === id);
    if (!task) return;
    const title = prompt('Tên task:', task.title);
    if (!title?.trim()) return;
    const goal = prompt('Goal / Outcome:', task.goal);
    if (!goal?.trim()) return;
    const dueDate = prompt('Deadline (YYYY-MM-DD):', task.dueDate || '');
    task.title = title.trim();
    task.goal = goal.trim();
    if (dueDate !== null) task.dueDate = dueDate.trim();
    task.category = (prompt('Area:', task.category) || task.category).trim();
    const impact = (prompt('Impact (high / medium / low):', task.impact) || task.impact).toLowerCase();
    const urgency = (prompt('Urgency (now / soon / later):', task.urgency) || task.urgency).toLowerCase();
    if (['high', 'medium', 'low'].includes(impact)) task.impact = impact;
    if (['now', 'soon', 'later'].includes(urgency)) task.urgency = urgency;
    task.estimate = Math.max(5, Number(prompt('Thời lượng dự kiến (phút):', String(task.estimate))) || task.estimate);
    task.priority = calculatePriority(task.impact, task.urgency);
    saveTasks();
    renderTasks();
    renderKanban();
    recordDailySnapshot();
    renderEfficiency();
    showToast('Đã cập nhật task và liên kết mục tiêu', 'success');
  }

  function deleteTask(id) {
    const task = state.tasks.find(item => item.id === id);
    if (!task || !confirm(`Xóa task “${task.title}”?`)) return;
    state.tasks = state.tasks
      .filter(item => item.id !== id)
      .map(item => item.dependsOn === id ? { ...item, dependsOn: null } : item);
    saveTasks();
    renderTasks();
    renderKanban();
    recordDailySnapshot();
    renderEfficiency();
    playUiSound('delete');
    showToast('Đã xóa task và gỡ dependency liên quan', 'info');
  }

  function saveTasks() {
    localStorage.setItem('planner_tasks', JSON.stringify(state.tasks));
  }

  function renderTaskCategories() {
    if (!taskCategorySelect) return;
    const currentValue = taskCategorySelect.value;
    const categories = [...new Set([
      ...state.customization.taskCategories,
      ...state.tasks.map(task => task.category).filter(Boolean)
    ])];
    taskCategorySelect.innerHTML = categories
      .map(category => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`)
      .join('');
    if (categories.includes(currentValue)) taskCategorySelect.value = currentValue;
  }

  function refreshDependencyOptions() {
    if (!taskDependencySelect) return;
    const currentValue = taskDependencySelect.value;
    taskDependencySelect.innerHTML = '<option value="">Không có dependency</option>' + state.tasks
      .filter(task => !task.completed)
      .map(task => `<option value="${task.id}">${escapeHtml(task.title)}</option>`)
      .join('');
    if (Array.from(taskDependencySelect.options).some(option => option.value === currentValue)) {
      taskDependencySelect.value = currentValue;
    }
  }

  function setDefaultTaskDueDate() {
    if (!taskDueDateInput || taskDueDateInput.value) return;
    const date = new Date();
    date.setDate(date.getDate() + 7);
    taskDueDateInput.value = date.toISOString().slice(0, 10);
  }

  function updateTaskSummary() {
    const pendingTasks = state.tasks.filter(task => !task.completed);
    const goalCount = new Set(state.tasks.map(task => task.goal.trim().toLowerCase()).filter(Boolean)).size;
    const linkedCount = state.tasks.filter(task => task.goal && task.category).length;
    const blockedCount = pendingTasks.filter(isTaskBlocked).length;
    const effort = pendingTasks.reduce((total, task) => total + task.estimate, 0);
    if (taskGoalCountEl) taskGoalCountEl.textContent = goalCount;
    if (taskLinkedCountEl) taskLinkedCountEl.textContent = `${linkedCount}/${state.tasks.length}`;
    if (taskBlockedCountEl) taskBlockedCountEl.textContent = blockedCount;
    if (taskEffortTotalEl) taskEffortTotalEl.textContent = effort >= 60 ? `${Math.floor(effort / 60)}h ${effort % 60}m` : `${effort}m`;
  }

  if (addTaskForm) {
    addTaskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = taskTitleInput.value.trim();
      const goal = taskGoalInput.value.trim();
      if (!title || !goal) return;
      const impact = taskImpactSelect.value;
      const urgency = taskUrgencySelect.value;
      state.tasks.push({
        id: Date.now(),
        title,
        goal,
        impact,
        urgency,
        priority: calculatePriority(impact, urgency),
        category: taskCategorySelect.value,
        dueDate: taskDueDateInput.value,
        estimate: Math.max(5, Number(taskEstimateInput.value) || 30),
        dependsOn: taskDependencySelect.value ? Number(taskDependencySelect.value) : null,
        completed: false,
        completedAt: ''
      });
      taskTitleInput.value = '';
      taskGoalInput.value = '';
      taskDependencySelect.value = '';
      taskEstimateInput.value = '30';
      taskDueDateInput.value = '';
      setDefaultTaskDueDate();
      saveTasks();
      renderTasks();
      renderKanban();
      recordDailySnapshot();
      renderEfficiency();
      playUiSound('add');
      showToast('Đã thêm task mới', 'success');
    });
  }

  taskFilterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      taskFilterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentTaskFilter = pill.getAttribute('data-task-filter');
      renderTasks();
      playUiSound('soft');
    });
  });

  // Render Kanban Board
  function renderKanban() {
    const kanbanP1 = document.getElementById('kanbanListP1');
    const kanbanP2 = document.getElementById('kanbanListP2');
    const kanbanP3 = document.getElementById('kanbanListP3');
    const kanbanDone = document.getElementById('kanbanListDone');

    if (!kanbanP1 || !kanbanP2 || !kanbanP3 || !kanbanDone) return;

    kanbanP1.innerHTML = '';
    kanbanP2.innerHTML = '';
    kanbanP3.innerHTML = '';
    kanbanDone.innerHTML = '';

    let cP1 = 0, cP2 = 0, cP3 = 0, cDone = 0;

    state.tasks.forEach(task => {
      const dependency = getDependencyTask(task);
      const blocked = isTaskBlocked(task);
      const card = document.createElement('div');
      card.className = `kanban-card ${blocked ? 'is-blocked' : ''}`;
      card.innerHTML = `
        <div class="kanban-card-top"><div class="kanban-card-title">${escapeHtml(task.title)}</div><span class="item-actions"><button class="item-action" data-kanban-toggle="${task.id}" title="${task.completed ? 'Mở lại' : 'Hoàn thành'}"><i class="fa-solid ${task.completed ? 'fa-rotate-left' : blocked ? 'fa-lock' : 'fa-check'}"></i></button><button class="item-action" data-kanban-edit="${task.id}" title="Sửa"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-kanban-delete="${task.id}" title="Xóa"><i class="fa-solid fa-trash"></i></button></span></div>
        <div class="kanban-card-goal"><i class="fa-solid fa-bullseye"></i> ${escapeHtml(task.goal)}</div>
        <div class="kanban-card-category">📁 ${escapeHtml(task.category)} • ${task.priority} • ${task.estimate}m • ${formatDueDate(task.dueDate)}</div>
        ${blocked ? `<div class="kanban-dependency"><i class="fa-solid fa-lock"></i> Chờ: ${escapeHtml(dependency.title)}</div>` : ''}
      `;
      card.querySelector('[data-kanban-toggle]').addEventListener('click', event => toggleTask(task.id, event.currentTarget));
      card.querySelector('[data-kanban-edit]').addEventListener('click', () => editTask(task.id));
      card.querySelector('[data-kanban-delete]').addEventListener('click', () => deleteTask(task.id));

      if (task.completed) {
        kanbanDone.appendChild(card);
        cDone++;
      } else if (task.priority === 'P1') {
        kanbanP1.appendChild(card);
        cP1++;
      } else if (task.priority === 'P2') {
        kanbanP2.appendChild(card);
        cP2++;
      } else {
        kanbanP3.appendChild(card);
        cP3++;
      }
    });

    document.getElementById('countP1').textContent = cP1;
    document.getElementById('countP2').textContent = cP2;
    document.getElementById('countP3').textContent = cP3;
    document.getElementById('countDone').textContent = cDone;
  }

  // --- POMODORO TIMER ---
  function updatePomoDisplay() {
    const mins = Math.floor(state.pomoTime / 60);
    const secs = state.pomoTime % 60;
    if (pomoDisplayEl) {
      pomoDisplayEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
  }

  if (pomoStartBtn) {
    pomoStartBtn.addEventListener('click', () => {
      if (state.pomoRunning) {
        clearInterval(state.pomoInterval);
        state.pomoRunning = false;
        pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        playUiSound('soft');
        showToast('Pomodoro đã tạm dừng', 'info');
      } else {
        state.pomoRunning = true;
        pomoStartBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        playUiSound('start');
        showToast(state.pomoMode === 'focus' ? 'Focus mode bắt đầu — giữ nhịp nhé!' : 'Break mode bắt đầu', 'info');
        state.pomoInterval = setInterval(() => {
          if (state.pomoTime > 0) {
            state.pomoTime--;
            updatePomoDisplay();
          } else {
            clearInterval(state.pomoInterval);
            state.pomoRunning = false;
            pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            playNotificationBeep();
            if (state.pomoMode === 'focus') addFocusMinutes(25, false);
            alert(state.pomoMode === 'focus' ? '🎉 Tuyệt vời! Bạn đã hoàn thành 25 phút Deep Work!' : '⏰ Đã hết giờ nghỉ giải lao. Bắt đầu phiên làm việc mới nhé!');
          }
        }, 1000);
      }
    });
  }

  if (pomoResetBtn) {
    pomoResetBtn.addEventListener('click', () => {
      clearInterval(state.pomoInterval);
      state.pomoRunning = false;
      state.pomoTime = 25 * 60;
      state.pomoMode = 'focus';
      if (pomoModeBadgeEl) pomoModeBadgeEl.textContent = 'Focus';
      pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      updatePomoDisplay();
      playUiSound('reset');
      showToast('Pomodoro đã được đặt lại', 'info');
    });
  }

  if (pomoBreakBtn) {
    pomoBreakBtn.addEventListener('click', () => {
      clearInterval(state.pomoInterval);
      state.pomoRunning = false;
      state.pomoTime = 5 * 60;
      state.pomoMode = 'break';
      if (pomoModeBadgeEl) pomoModeBadgeEl.textContent = '5m Break';
      pomoStartBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      updatePomoDisplay();
      playUiSound('soft');
      showToast('Đã chuyển sang 5 phút nghỉ', 'info');
    });
  }

  // --- AMBIENT LO-FI AUDIO ENGINE ---
  function ensureAudioContext() {
    if (!state.audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      state.audioContext = new AudioContextClass();
    }
    if (state.audioContext.state === 'suspended') state.audioContext.resume();
    return state.audioContext;
  }

  function playTone(frequency, duration = 0.1, options = {}) {
    if (!state.uiSoundsEnabled) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const { delay = 0, volume = 0.035, type = 'sine' } = options;
    const startAt = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, startAt);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(volume, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration + 0.02);
  }

  function playUiSound(kind = 'soft') {
    if (!state.uiSoundsEnabled) return;
    const sounds = {
      soft: [[420, 0.07, 0, 0.024]],
      nav: [[392, 0.06, 0, 0.022], [523.25, 0.08, 0.045, 0.018]],
      add: [[440, 0.07, 0, 0.026], [659.25, 0.1, 0.06, 0.024]],
      success: [[523.25, 0.08, 0, 0.032], [659.25, 0.1, 0.07, 0.03], [783.99, 0.14, 0.14, 0.026]],
      start: [[293.66, 0.08, 0, 0.028], [440, 0.11, 0.07, 0.024]],
      reset: [[493.88, 0.07, 0, 0.022], [369.99, 0.1, 0.06, 0.02]],
      delete: [[330, 0.08, 0, 0.022], [220, 0.11, 0.06, 0.018]]
    };

    (sounds[kind] || sounds.soft).forEach(([frequency, duration, delay, volume]) => {
      playTone(frequency, duration, { delay, volume, type: kind === 'delete' ? 'triangle' : 'sine' });
    });
  }

  function getCustomAudioSource() {
    return state.customization.musicData || state.customization.musicUrl || '';
  }

  async function toggleAmbientSound() {
    if (!state.soundPlaying) {
      const customSource = getCustomAudioSource();
      if (customSource && customAudioPlayer) {
        stopAmbientOscillator();
        if (customAudioPlayer.src !== customSource) customAudioPlayer.src = customSource;
        customAudioPlayer.volume = 0.55;
        try {
          await customAudioPlayer.play();
        } catch (error) {
          state.soundPlaying = false;
          syncAudioUI();
          showToast('Không thể phát file nhạc này. Hãy kiểm tra URL hoặc định dạng audio.', 'info');
          return;
        }
      } else {
        if (!ensureAudioContext()) {
          showToast('Trình duyệt này không hỗ trợ Web Audio', 'info');
          return;
        }
        startAmbientOscillator();
      }
      state.soundPlaying = true;
      playUiSound('start');
      showToast(customSource ? 'Đã phát playlist cá nhân' : 'Lo-Fi ambient đã bật', 'info');
    } else {
      stopAmbientOscillator();
      if (customAudioPlayer) customAudioPlayer.pause();
      state.soundPlaying = false;
      playUiSound('soft');
      showToast('Lo-Fi ambient đã tắt', 'info');
    }
    syncAudioUI();
  }

  function startAmbientOscillator() {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    stopAmbientOscillator();
    if (customAudioPlayer) customAudioPlayer.pause();

    const track = ambientTracks[state.activeTrack % ambientTracks.length];
    track.chord.forEach(frequency => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.012, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      ambientNodes.push({ osc, gain });
    });
  }

  function stopAmbientOscillator() {
    ambientNodes.forEach(node => {
      try {
        node.gain.gain.exponentialRampToValueAtTime(0.0001, state.audioContext.currentTime + 0.5);
        setTimeout(() => node.osc.stop(), 500);
      } catch (e) {}
    });
    ambientNodes = [];
  }

  function playNotificationBeep() {
    playUiSound('success');
  }

  function renderPlayerTrack() {
    const customSource = getCustomAudioSource();
    if (customSource) {
      if (trackTitleEl) trackTitleEl.textContent = state.customization.musicName || 'My Focus Track';
      if (trackIconEl) trackIconEl.textContent = '🎧';
      if (playerStatusTextEl) playerStatusTextEl.textContent = 'Personal Playlist • Focus Mode';
      if (trackArtistEl) trackArtistEl.textContent = 'Custom audio • Loop enabled';
      if (customAudioPlayer && customAudioPlayer.src !== customSource) customAudioPlayer.src = customSource;
      return;
    }
    const track = ambientTracks[state.activeTrack % ambientTracks.length];
    if (trackTitleEl) trackTitleEl.textContent = track.title;
    if (trackIconEl) trackIconEl.textContent = track.icon;
    if (playerStatusTextEl) playerStatusTextEl.textContent = track.status;
    if (trackArtistEl) trackArtistEl.textContent = 'Focus Sound Lab • Study Ambience';
  }

  function changeTrack(direction) {
    if (getCustomAudioSource()) {
      playUiSound('soft');
      showToast('Đang dùng track cá nhân. Reset music trong Customize để chuyển ambient.', 'info');
      return;
    }
    state.activeTrack = (state.activeTrack + direction + ambientTracks.length) % ambientTracks.length;
    localStorage.setItem('planner_active_track', String(state.activeTrack));
    renderPlayerTrack();
    if (state.soundPlaying) startAmbientOscillator();
    playUiSound('nav');
    showToast(`Đang chọn: ${ambientTracks[state.activeTrack].title}`, 'info');
  }

  function toggleUiSounds() {
    state.uiSoundsEnabled = !state.uiSoundsEnabled;
    localStorage.setItem('planner_ui_sounds', String(state.uiSoundsEnabled));
    syncAudioUI();
    if (state.uiSoundsEnabled) playUiSound('success');
    showToast(`Hiệu ứng âm thanh: ${state.uiSoundsEnabled ? 'Bật' : 'Tắt'}`, 'info');
  }

  function syncAudioUI() {
    const wave = document.getElementById('musicWaveIndicator');
    if (soundLabelEl) soundLabelEl.textContent = `Lo-Fi: ${state.soundPlaying ? 'ON' : 'OFF'}`;
    if (playIconEl) playIconEl.className = state.soundPlaying ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    if (ambientSoundIcon) ambientSoundIcon.className = state.soundPlaying ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    if (ambientSoundToggle) {
      ambientSoundToggle.classList.toggle('is-active', state.soundPlaying);
      ambientSoundToggle.setAttribute('aria-pressed', String(state.soundPlaying));
    }
    if (wave) wave.style.display = state.soundPlaying ? 'flex' : 'none';

    if (sfxLabelEl) sfxLabelEl.textContent = `SFX: ${state.uiSoundsEnabled ? 'ON' : 'OFF'}`;
    if (uiSoundIcon) uiSoundIcon.className = state.uiSoundsEnabled ? 'fa-solid fa-bell' : 'fa-solid fa-bell-slash';
    if (uiSoundToggle) {
      uiSoundToggle.classList.toggle('is-active', state.uiSoundsEnabled);
      uiSoundToggle.setAttribute('aria-pressed', String(state.uiSoundsEnabled));
    }
  }

  if (ambientSoundToggle) ambientSoundToggle.addEventListener('click', toggleAmbientSound);
  if (mainPlayBtn) mainPlayBtn.addEventListener('click', toggleAmbientSound);
  if (uiSoundToggle) uiSoundToggle.addEventListener('click', toggleUiSounds);
  if (prevTrackBtn) prevTrackBtn.addEventListener('click', () => changeTrack(-1));
  if (nextTrackBtn) nextTrackBtn.addEventListener('click', () => changeTrack(1));

  // --- FINANCE TRANSACTIONS ---
  function renderTransactions() {
    const tbody = document.getElementById('transactionsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    state.transactions.forEach(t => {
      const tr = document.createElement('tr');
      const formattedAmount = (t.amount > 0 ? '+' : '') + t.amount.toLocaleString('vi-VN') + ' ₫';
      const amountColorClass = t.amount > 0 ? 'text-success' : 'text-main';

      tr.innerHTML = `
        <td>${escapeHtml(t.date)}</td>
        <td><b>${escapeHtml(t.item)}</b></td>
        <td><span class="tag-pill">${escapeHtml(t.rule)}</span></td>
        <td>${escapeHtml(t.wallet)}</td>
        <td class="${amountColorClass}" style="font-weight: 700;">${formattedAmount}</td>
        <td><span class="item-actions">
          <button class="item-action" data-edit-trans="${t.id}" aria-label="Sửa giao dịch"><i class="fa-solid fa-pen"></i></button>
          <button class="item-action" data-del-trans="${t.id}" aria-label="Xóa giao dịch"><i class="fa-solid fa-trash"></i></button>
        </span></td>
      `;

      tr.querySelector(`[data-edit-trans="${t.id}"]`).addEventListener('click', () => {
        const item = prompt('Tên giao dịch:', t.item);
        if (!item?.trim()) return;
        const amountText = prompt('Số tiền:', String(t.amount));
        if (amountText === null || Number.isNaN(Number(amountText))) return;
        const wallet = prompt('Ví / tài khoản:', t.wallet);
        t.item = item.trim();
        t.amount = Number(amountText);
        t.date = (prompt('Ngày hiển thị:', t.date) || t.date).trim();
        t.rule = (prompt('Nhóm ngân sách:', t.rule) || t.rule).trim();
        t.category = /saving/i.test(t.rule) ? 'Savings' : t.amount > 0 ? 'Income' : 'Expense';
        if (wallet?.trim()) t.wallet = wallet.trim();
        localStorage.setItem('planner_transactions', JSON.stringify(state.transactions));
        renderTransactions();
        playUiSound('success');
        showToast('Đã cập nhật giao dịch', 'success');
      });

      tr.querySelector(`[data-del-trans="${t.id}"]`).addEventListener('click', () => {
        if (!confirm(`Xóa giao dịch “${t.item}”?`)) return;
        state.transactions = state.transactions.filter(item => item.id !== t.id);
        localStorage.setItem('planner_transactions', JSON.stringify(state.transactions));
        renderTransactions();
        playUiSound('delete');
        showToast('Đã xóa giao dịch', 'info');
      });

      tbody.appendChild(tr);
    });
    updateFinanceSummary();
  }

  function formatCurrency(value) {
    return `${Math.round(value).toLocaleString('vi-VN')} ₫`;
  }

  function updateFinanceSummary() {
    const income = state.transactions.filter(item => item.amount > 0).reduce((sum, item) => sum + item.amount, 0);
    const needsSpent = state.transactions.filter(item => item.amount < 0 && String(item.rule).toLowerCase().includes('needs')).reduce((sum, item) => sum + Math.abs(item.amount), 0);
    const wantsSpent = state.transactions.filter(item => item.amount < 0 && String(item.rule).toLowerCase().includes('wants')).reduce((sum, item) => sum + Math.abs(item.amount), 0);
    const savings = state.transactions.filter(item => item.amount < 0 && (item.category === 'Savings' || String(item.rule).toLowerCase().includes('saving'))).reduce((sum, item) => sum + Math.abs(item.amount), 0);
    const expenses = needsSpent + wantsSpent;
    const allOutflow = state.transactions.filter(item => item.amount < 0).reduce((sum, item) => sum + Math.abs(item.amount), 0);
    const remaining = income - allOutflow;

    const setText = (id, value) => { const element = document.getElementById(id); if (element) element.textContent = value; };
    setText('finTotalIncome', formatCurrency(income));
    setText('finTotalExpense', formatCurrency(expenses));
    setText('finTotalSavings', formatCurrency(savings));
    setText('finRemainingBudget', formatCurrency(remaining));

    const usage = {
      needs: income ? Math.round((needsSpent / (income * state.budgetRules.needs / 100)) * 100) : 0,
      wants: income ? Math.round((wantsSpent / (income * state.budgetRules.wants / 100)) * 100) : 0,
      savings: income ? Math.round((savings / (income * state.budgetRules.savings / 100)) * 100) : 0
    };
    setText('needsPercent', `${usage.needs}% used • target ${state.budgetRules.needs}%`);
    setText('wantsPercent', `${usage.wants}% used • target ${state.budgetRules.wants}%`);
    setText('savingsPercent', `${usage.savings}% saved • target ${state.budgetRules.savings}%`);
    const fillMap = { needs: 'needsProgressFill', wants: 'wantsProgressFill', savings: 'savingsProgressFill' };
    Object.entries(fillMap).forEach(([key, id]) => {
      const fill = document.getElementById(id);
      if (fill) fill.style.width = `${Math.min(100, usage[key])}%`;
    });
  }

  if (editBudgetRulesBtn) {
    editBudgetRulesBtn.addEventListener('click', () => {
      const needs = Number(prompt('Tỷ lệ Needs (%):', String(state.budgetRules.needs)));
      if (!Number.isFinite(needs)) return;
      const wants = Number(prompt('Tỷ lệ Wants (%):', String(state.budgetRules.wants)));
      if (!Number.isFinite(wants)) return;
      const savings = Number(prompt('Tỷ lệ Savings (%):', String(state.budgetRules.savings)));
      if (!Number.isFinite(savings)) return;
      if (needs <= 0 || wants <= 0 || savings <= 0 || Math.round(needs + wants + savings) !== 100) {
        showToast('Ba tỷ lệ phải lớn hơn 0 và có tổng bằng 100%', 'info');
        return;
      }
      state.budgetRules = { needs, wants, savings };
      localStorage.setItem('planner_budget_rules', JSON.stringify(state.budgetRules));
      updateFinanceSummary();
      playUiSound('success');
      showToast('Đã cập nhật quy tắc ngân sách', 'success');
    });
  }

  const addTransactionBtn = document.getElementById('addTransactionBtn');
  if (addTransactionBtn) {
    addTransactionBtn.addEventListener('click', () => {
      const item = prompt('Nhập tên khoản mục chi tiêu hoặc thu nhập:', 'Cà phê & Bánh ngọt');
      if (!item) return;
      const amountStr = prompt('Nhập số tiền (dùng dấu - nếu là chi tiêu, vd: -65000):', '-65000');
      if (!amountStr) return;
      const amount = parseInt(amountStr, 10);
      if (isNaN(amount)) return;
      const ruleInput = amount > 0 ? 'Income' : (prompt('Nhóm ngân sách (Needs / Wants / Savings):', 'Wants') || 'Wants');
      const normalizedRule = amount > 0 ? 'Income' : /saving/i.test(ruleInput) ? `Savings (${state.budgetRules.savings}%)` : /need/i.test(ruleInput) ? `Needs (${state.budgetRules.needs}%)` : `Wants (${state.budgetRules.wants}%)`;

      state.transactions.unshift({
        id: Date.now(),
        date: new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
        item,
        category: amount > 0 ? 'Income' : /saving/i.test(ruleInput) ? 'Savings' : 'Expense',
        rule: normalizedRule,
        wallet: 'Momo / Thẻ',
        amount
      });
      localStorage.setItem('planner_transactions', JSON.stringify(state.transactions));
      renderTransactions();
      playUiSound('add');
      showToast('Đã thêm giao dịch mới', 'success');
    });
  }

  // --- ACADEMICS ---
  function saveAcademics() {
    localStorage.setItem('planner_courses', JSON.stringify(state.courses));
    localStorage.setItem('planner_deadlines', JSON.stringify(state.deadlines));
  }

  function parseFlexibleDate(value) {
    if (!value) return null;
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return new Date(`${value}T23:59:59`);
    const match = String(value).match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    return match ? new Date(`${match[3]}-${String(match[2]).padStart(2, '0')}-${String(match[1]).padStart(2, '0')}T23:59:59`) : null;
  }

  function getDaysLeft(value) {
    const due = parseFlexibleDate(value);
    if (!due || Number.isNaN(due.getTime())) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.ceil((due - today) / 86400000);
  }

  function renderAcademics() {
    const coursesListEl = document.getElementById('coursesList');
    const deadlinesListEl = document.getElementById('deadlinesList');

    if (coursesListEl) {
      coursesListEl.innerHTML = '';
      state.courses.forEach(course => {
        const div = document.createElement('div');
        div.className = 'course-item';
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <b>${escapeHtml(course.code)}: ${escapeHtml(course.name)}</b>
            <span class="academic-item-actions"><span class="tag-pill">${escapeHtml(course.grade)}</span><button class="item-action" data-edit-course="${course.id}" aria-label="Sửa course"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-delete-course="${course.id}" aria-label="Xóa course"><i class="fa-solid fa-trash"></i></button></span>
          </div>
          <p style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">${course.credits} Tín chỉ • Lịch học: ${escapeHtml(course.schedule)}</p>
        `;
        div.querySelector('[data-edit-course]').addEventListener('click', () => editCourse(course.id));
        div.querySelector('[data-delete-course]').addEventListener('click', () => deleteCourse(course.id));
        coursesListEl.appendChild(div);
      });
      const gradePoints = state.courses.map(course => Number(String(course.grade).match(/\d(?:\.\d+)?/)?.[0])).filter(Number.isFinite);
      const gpa = gradePoints.length ? (gradePoints.reduce((sum, value) => sum + value, 0) / gradePoints.length).toFixed(2) : '0.00';
      const gpaBadge = document.getElementById('academicGpaBadge');
      if (gpaBadge) gpaBadge.textContent = `GPA Dự Kiến: ${gpa} / 4.0`;
    }

    if (deadlinesListEl) {
      deadlinesListEl.innerHTML = '';
      state.deadlines.forEach(deadline => {
        const daysLeft = getDaysLeft(deadline.due);
        const urgent = daysLeft !== null && daysLeft >= 0 && daysLeft <= 3;
        const dueLabel = deadline.completed ? 'Đã hoàn thành' : daysLeft === null ? 'Chưa rõ hạn' : daysLeft < 0 ? `Quá hạn ${Math.abs(daysLeft)} ngày` : daysLeft === 0 ? 'Hôm nay' : `Còn ${daysLeft} ngày`;
        const div = document.createElement('div');
        div.className = 'deadline-item';
        div.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <b>${escapeHtml(deadline.title)}</b>
            <span class="academic-item-actions"><span class="${!deadline.completed && (urgent || (daysLeft !== null && daysLeft < 0)) ? 'badge-urgent' : 'tag-pill'}">${dueLabel}</span><button class="item-action" data-link-deadline="${deadline.id}" aria-label="Tạo task liên kết" title="Tạo task liên kết"><i class="fa-solid fa-link"></i></button><button class="item-action" data-edit-deadline="${deadline.id}" aria-label="Sửa deadline"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-delete-deadline="${deadline.id}" aria-label="Xóa deadline"><i class="fa-solid fa-trash"></i></button></span>
          </div>
          <p style="font-size:0.75rem; color:var(--text-muted); margin-top:4px;">Môn: ${escapeHtml(deadline.course)} • Hạn nộp: ${formatDueDate(deadline.due)}</p>
        `;
        div.querySelector('[data-edit-deadline]').addEventListener('click', () => editDeadline(deadline.id));
        div.querySelector('[data-delete-deadline]').addEventListener('click', () => deleteDeadline(deadline.id));
        div.querySelector('[data-link-deadline]').addEventListener('click', () => linkDeadlineToTask(deadline.id));
        deadlinesListEl.appendChild(div);
      });
      const openCount = state.deadlines.filter(deadline => !deadline.completed && (getDaysLeft(deadline.due) ?? 1) >= 0).length;
      const countBadge = document.getElementById('deadlineCountBadge');
      if (countBadge) countBadge.textContent = `${openCount} Mốc Sắp Tới`;
    }
  }

  function addCourse() {
    const code = prompt('Mã môn học:', 'NEW101');
    if (!code?.trim()) return;
    const name = prompt('Tên môn học:', 'New Course');
    if (!name?.trim()) return;
    const grade = prompt('Điểm dự kiến (vd: A (4.0)):', 'A (4.0)') || 'Chưa có';
    const schedule = prompt('Lịch học:', 'Thứ Hai • 09:00') || 'Chưa xếp lịch';
    const credits = Math.max(1, Number(prompt('Số tín chỉ:', '3')) || 3);
    state.courses.push({ id: Date.now(), code: code.trim(), name: name.trim(), grade: grade.trim(), schedule: schedule.trim(), credits });
    saveAcademics();
    renderAcademics();
    setupEditableContent();
    playUiSound('add');
    showToast('Đã thêm môn học', 'success');
  }

  function editCourse(id) {
    const course = state.courses.find(item => item.id === id);
    if (!course) return;
    const name = prompt('Tên môn học:', course.name);
    if (!name?.trim()) return;
    course.name = name.trim();
    course.grade = (prompt('Điểm dự kiến:', course.grade) || course.grade).trim();
    course.schedule = (prompt('Lịch học:', course.schedule) || course.schedule).trim();
    saveAcademics();
    renderAcademics();
    setupEditableContent();
    showToast('Đã cập nhật môn học', 'success');
  }

  function deleteCourse(id) {
    const course = state.courses.find(item => item.id === id);
    if (!course || !confirm(`Xóa môn “${course.name}”?`)) return;
    state.courses = state.courses.filter(item => item.id !== id);
    saveAcademics();
    renderAcademics();
    playUiSound('delete');
  }

  function addDeadline() {
    const title = prompt('Tên deadline / kỳ thi:', 'Nộp bài tập');
    if (!title?.trim()) return;
    const course = prompt('Môn / dự án:', state.courses[0]?.code || 'General') || 'General';
    const due = prompt('Ngày hết hạn (YYYY-MM-DD):', new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10));
    if (!due?.trim() || !parseFlexibleDate(due.trim())) return showToast('Ngày hết hạn không hợp lệ', 'info');
    state.deadlines.push({ id: Date.now(), title: title.trim(), course: course.trim(), due: due.trim() });
    saveAcademics();
    renderAcademics();
    setupEditableContent();
    playUiSound('add');
    showToast('Đã thêm deadline', 'success');
  }

  function editDeadline(id) {
    const deadline = state.deadlines.find(item => item.id === id);
    if (!deadline) return;
    const title = prompt('Tên deadline:', deadline.title);
    if (!title?.trim()) return;
    const due = prompt('Ngày hết hạn (YYYY-MM-DD):', deadline.due);
    if (!due?.trim() || !parseFlexibleDate(due.trim())) return showToast('Ngày hết hạn không hợp lệ', 'info');
    deadline.title = title.trim();
    deadline.course = (prompt('Môn / dự án:', deadline.course) || deadline.course).trim();
    deadline.due = due.trim();
    saveAcademics();
    renderAcademics();
    setupEditableContent();
    showToast('Đã cập nhật deadline', 'success');
  }

  function deleteDeadline(id) {
    const deadline = state.deadlines.find(item => item.id === id);
    if (!deadline || !confirm(`Xóa deadline “${deadline.title}”?`)) return;
    state.deadlines = state.deadlines.filter(item => item.id !== id);
    saveAcademics();
    renderAcademics();
    playUiSound('delete');
  }

  function linkDeadlineToTask(id) {
    const deadline = state.deadlines.find(item => item.id === id);
    if (!deadline) return;
    const existing = state.tasks.find(task => task.sourceDeadlineId === id);
    if (existing) {
      switchView('tasks');
      showToast('Deadline này đã có task liên kết', 'info');
      return;
    }
    const impact = 'high';
    const urgency = (getDaysLeft(deadline.due) ?? 7) <= 3 ? 'now' : 'soon';
    state.tasks.push({ id: Date.now(), title: deadline.title, goal: `Hoàn thành ${deadline.course}`, category: 'Study', impact, urgency, priority: calculatePriority(impact, urgency), dueDate: /^\d{4}-/.test(deadline.due) ? deadline.due : '', estimate: 60, dependsOn: null, completed: false, completedAt: '', sourceDeadlineId: id });
    saveTasks();
    renderTasks();
    renderKanban();
    recordDailySnapshot();
    renderEfficiency();
    playUiSound('success');
    showToast('Đã tạo task liên kết từ deadline', 'success');
  }

  if (addCourseBtn) addCourseBtn.addEventListener('click', addCourse);
  if (addDeadlineBtn) addDeadlineBtn.addEventListener('click', addDeadline);

  // --- BOOK LIBRARY ---
  function saveBooks() {
    localStorage.setItem('planner_books', JSON.stringify(state.books));
  }

  function renderBooks() {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;
    booksGrid.innerHTML = '';

    state.books.forEach(book => {
      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div class="book-card-actions"><button class="item-action" data-progress-book="${book.id}" title="Tăng tiến độ 10%"><i class="fa-solid fa-arrow-trend-up"></i></button><button class="item-action" data-edit-book="${book.id}" title="Sửa"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-delete-book="${book.id}" title="Xóa"><i class="fa-solid fa-trash"></i></button></div>
        <div class="book-cover-wrap">${escapeHtml(book.icon || '📚')}</div>
        <div class="book-title">${escapeHtml(book.title)}</div>
        <div class="book-author">${escapeHtml(book.author)}</div>
        <div class="stars-row">${'⭐'.repeat(book.rating)}${'☆'.repeat(5 - book.rating)}</div>
        <div class="progress-bar-container" style="height:6px;"><div class="progress-bar-fill" style="width: ${book.progress}%;"></div></div>
        <p style="font-size:0.72rem; color:var(--text-muted); margin-top:6px;">${escapeHtml(book.status)} • ${book.progress}%</p>
      `;
      card.querySelector('[data-progress-book]').addEventListener('click', () => {
        book.progress = Math.min(100, book.progress + 10);
        if (book.progress >= 100) book.status = 'Đã hoàn thành';
        saveBooks();
        renderBooks();
        setupEditableContent();
        playUiSound(book.progress >= 100 ? 'success' : 'soft');
      });
      card.querySelector('[data-edit-book]').addEventListener('click', () => editBook(book.id));
      card.querySelector('[data-delete-book]').addEventListener('click', () => deleteBook(book.id));
      booksGrid.appendChild(card);
    });
    if (document.querySelector('[data-hub-toolbar="media"]')) setupHubBlocks();
  }

  function addBook() {
    const title = prompt('Tên sách / phim / media:', 'New title');
    if (!title?.trim()) return;
    const author = prompt('Tác giả / creator:', 'Unknown') || 'Unknown';
    const icon = prompt('Emoji cover:', '📚') || '📚';
    const rating = Math.max(0, Math.min(5, Number(prompt('Đánh giá 0–5:', '5')) || 0));
    const progress = Math.max(0, Math.min(100, Number(prompt('Tiến độ %:', '0')) || 0));
    state.books.push({ id: Date.now(), title: title.trim(), author: author.trim(), icon: icon.trim(), rating, progress, status: progress >= 100 ? 'Đã hoàn thành' : 'Đang theo dõi' });
    saveBooks();
    renderBooks();
    setupEditableContent();
    setupHubBlocks();
    playUiSound('add');
    showToast('Đã thêm vào thư viện', 'success');
  }

  function editBook(id) {
    const book = state.books.find(item => item.id === id);
    if (!book) return;
    const title = prompt('Tên sách / media:', book.title);
    if (!title?.trim()) return;
    book.title = title.trim();
    book.author = (prompt('Tác giả / creator:', book.author) || book.author).trim();
    book.status = (prompt('Trạng thái:', book.status) || book.status).trim();
    book.rating = Math.max(0, Math.min(5, Number(prompt('Đánh giá 0–5:', String(book.rating))) || 0));
    book.progress = Math.max(0, Math.min(100, Number(prompt('Tiến độ %:', String(book.progress))) || 0));
    saveBooks();
    renderBooks();
    setupEditableContent();
    showToast('Đã cập nhật media', 'success');
  }

  function deleteBook(id) {
    const book = state.books.find(item => item.id === id);
    if (!book || !confirm(`Xóa “${book.title}” khỏi thư viện?`)) return;
    state.books = state.books.filter(item => item.id !== id);
    saveBooks();
    renderBooks();
    setupHubBlocks();
    playUiSound('delete');
  }

  if (addBookBtn) addBookBtn.addEventListener('click', addBook);

  // --- WATER TRACKER ---
  function renderWater() {
    const row = document.getElementById('waterTrackerRow');
    if (!row) return;
    row.innerHTML = '';

    for (let i = 1; i <= 10; i++) {
      const cup = document.createElement('div');
      cup.className = `water-cup ${i <= state.waterCups ? 'filled' : ''}`;
      cup.innerHTML = '<i class="fa-solid fa-glass-water"></i>';
      cup.title = `${i * 250}ml`;
      cup.setAttribute('role', 'button');
      cup.setAttribute('tabindex', '0');
      cup.setAttribute('aria-label', `Đặt lượng nước hôm nay thành ${i * 250}ml`);
      const updateWater = () => {
        const reachedGoal = i === 10 && state.waterCups !== 10;
        state.waterCups = i;
        localStorage.setItem('planner_water_cups', String(state.waterCups));
        playUiSound(reachedGoal ? 'success' : 'soft');
        if (reachedGoal) {
          celebrateAt(cup, ['💧', '✨', '✦']);
          showToast('Đã đạt mục tiêu 2.5L nước hôm nay!', 'success');
        }
        renderWater();
      };
      cup.addEventListener('click', updateWater);
      cup.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          updateWater();
        }
      });
      row.appendChild(cup);
    }

    const currentMl = state.waterCups * 250;
    const waterStat = document.getElementById('waterStatText');
    if (waterStat) {
      const pct = Math.round((currentMl / 2500) * 100);
      waterStat.textContent = `Đã uống: ${currentMl}ml / 2500ml (${pct}%) - ${pct >= 100 ? '🎉 Đạt mục tiêu ngày!' : 'Tiếp tục duy trì nhé!'}`;
    }
  }

  if (resetWaterBtn) {
    resetWaterBtn.addEventListener('click', () => {
      state.waterCups = 0;
      localStorage.setItem('planner_water_cups', '0');
      renderWater();
      playUiSound('reset');
      showToast('Đã reset water tracker', 'info');
    });
  }

  // --- MEAL PLANNER ---
  function saveMeals() {
    localStorage.setItem('planner_meals', JSON.stringify(state.meals));
  }

  function renderMeals() {
    const grid = document.getElementById('mealPrepGrid');
    if (!grid) return;
    grid.innerHTML = '';
    state.meals.forEach(meal => {
      const card = document.createElement('div');
      card.className = 'meal-day-card';
      card.innerHTML = `
        <div class="meal-card-header"><h4>${escapeHtml(meal.day)}</h4><span class="item-actions"><button class="item-action" data-edit-meal="${meal.id}" aria-label="Sửa meal"><i class="fa-solid fa-pen"></i></button><button class="item-action" data-delete-meal="${meal.id}" aria-label="Xóa meal"><i class="fa-solid fa-trash"></i></button></span></div>
        <strong>${escapeHtml(meal.meal)}</strong>
        <p>${escapeHtml(meal.notes || 'Chưa có ghi chú')}</p>`;
      card.querySelector('[data-edit-meal]').addEventListener('click', () => editMeal(meal.id));
      card.querySelector('[data-delete-meal]').addEventListener('click', () => deleteMeal(meal.id));
      grid.appendChild(card);
    });
    if (!state.meals.length) grid.innerHTML = '<div class="hub-empty-state">Chưa có bữa ăn — nhấn Add Meal để bắt đầu.</div>';
  }

  function addMeal() {
    const day = prompt('Ngày / buổi:', 'Thứ Hai');
    if (!day?.trim()) return;
    const meal = prompt('Món ăn:', 'Healthy meal');
    if (!meal?.trim()) return;
    const notes = prompt('Ghi chú / prep time:', 'Meal prep • 30 phút') || '';
    state.meals.push({ id: Date.now(), day: day.trim(), meal: meal.trim(), notes: notes.trim() });
    saveMeals();
    renderMeals();
    setupEditableContent();
    playUiSound('add');
    showToast('Đã thêm meal plan', 'success');
  }

  function editMeal(id) {
    const item = state.meals.find(meal => meal.id === id);
    if (!item) return;
    const meal = prompt('Món ăn:', item.meal);
    if (!meal?.trim()) return;
    item.day = (prompt('Ngày / buổi:', item.day) || item.day).trim();
    item.meal = meal.trim();
    item.notes = (prompt('Ghi chú:', item.notes) || item.notes).trim();
    saveMeals();
    renderMeals();
    setupEditableContent();
    showToast('Đã cập nhật meal plan', 'success');
  }

  function deleteMeal(id) {
    const item = state.meals.find(meal => meal.id === id);
    if (!item || !confirm(`Xóa meal “${item.meal}”?`)) return;
    state.meals = state.meals.filter(meal => meal.id !== id);
    saveMeals();
    renderMeals();
    playUiSound('delete');
  }

  if (addMealBtn) addMealBtn.addEventListener('click', addMeal);

  // --- BRAIN DUMP NOTES AUTO SAVE ---
  function loadNotes() {
    if (brainDumpNoteEl) {
      brainDumpNoteEl.value = localStorage.getItem('planner_notes') || localStorage.getItem('aura_notes') || '';
      brainDumpNoteEl.addEventListener('input', () => {
        localStorage.setItem('planner_notes', brainDumpNoteEl.value);
      });
    }
  }

  // --- JOURNAL SAVE ---
  const saveJournalBtn = document.getElementById('saveJournalBtn');
  if (saveJournalBtn) {
    saveJournalBtn.addEventListener('click', () => {
      const payload = {
        id: getLocalDateKey(),
        mood: state.selectedMood,
        gratitude: Array.from(gratitudeInputs).map(input => input.value),
        journal: journalTextarea ? journalTextarea.value : '',
        savedAt: new Date().toISOString()
      };
      localStorage.setItem('planner_journal', JSON.stringify(payload));
      state.journalHistory = [payload, ...state.journalHistory.filter(entry => entry.id !== payload.id)].slice(0, 60);
      localStorage.setItem('planner_journal_history', JSON.stringify(state.journalHistory));
      renderJournalHistory();
      playUiSound('success');
      celebrateAt(saveJournalBtn, ['🌸', '✨', '✦']);
      showToast('Nhật ký hôm nay đã được lưu trên thiết bị', 'success');
    });
  }

  function loadJournal() {
    const saved = readStoredJson('planner_journal', readStoredJson('aura_journal', {}));
    state.selectedMood = saved.mood || state.selectedMood;
    moodButtons.forEach(button => {
      const isActive = button.getAttribute('data-mood') === state.selectedMood;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
    if (Array.isArray(saved.gratitude)) {
      gratitudeInputs.forEach((input, index) => { input.value = saved.gratitude[index] || ''; });
    }
    if (journalTextarea && saved.journal) journalTextarea.value = saved.journal;
  }

  function setMood(button) {
    state.selectedMood = button.getAttribute('data-mood');
    localStorage.setItem('planner_selected_mood', state.selectedMood);
    moodButtons.forEach(item => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    playUiSound('soft');
  }

  function renderJournalHistory() {
    if (!journalHistoryList) return;
    journalHistoryList.innerHTML = '';
    if (!state.journalHistory.length) {
      journalHistoryList.innerHTML = '<div class="hub-empty-state">Chưa có reflection đã lưu.</div>';
      return;
    }
    state.journalHistory.forEach(entry => {
      const card = document.createElement('article');
      card.className = 'journal-history-item';
      const preview = entry.journal || entry.gratitude?.filter(Boolean).join(' • ') || 'Không có nội dung';
      card.innerHTML = `<div><strong>${escapeHtml(entry.id || getLocalDateKey(new Date(entry.savedAt)))}</strong><span>${escapeHtml(entry.mood || '—')}</span><p>${escapeHtml(preview.slice(0, 150))}</p></div>
        <span class="item-actions"><button class="item-action" data-load-journal="${escapeHtml(entry.id)}" title="Mở"><i class="fa-solid fa-folder-open"></i></button><button class="item-action" data-delete-journal="${escapeHtml(entry.id)}" title="Xóa"><i class="fa-solid fa-trash"></i></button></span>`;
      card.querySelector('[data-load-journal]').addEventListener('click', () => {
        state.selectedMood = entry.mood || 'Productive';
        moodButtons.forEach(button => button.classList.toggle('active', button.dataset.mood === state.selectedMood));
        gratitudeInputs.forEach((input, index) => { input.value = entry.gratitude?.[index] || ''; });
        if (journalTextarea) journalTextarea.value = entry.journal || '';
        showToast(`Đã mở reflection ${entry.id}`, 'info');
      });
      card.querySelector('[data-delete-journal]').addEventListener('click', () => {
        if (!confirm(`Xóa reflection ngày ${entry.id}?`)) return;
        state.journalHistory = state.journalHistory.filter(item => item.id !== entry.id);
        localStorage.setItem('planner_journal_history', JSON.stringify(state.journalHistory));
        renderJournalHistory();
        playUiSound('delete');
      });
      journalHistoryList.appendChild(card);
    });
  }

  if (newJournalBtn) {
    newJournalBtn.addEventListener('click', () => {
      gratitudeInputs.forEach(input => { input.value = ''; });
      if (journalTextarea) journalTextarea.value = '';
      showToast('Đã tạo trang reflection mới', 'info');
      journalTextarea?.focus();
    });
  }

  function enhanceInteractions() {
    const interactiveSelector = 'button, .menu-link, .nav-tile, .water-cup';
    document.querySelectorAll(interactiveSelector).forEach(element => element.classList.add('motion-interactive'));
    document.addEventListener('pointerdown', event => {
      const element = event.target.closest(interactiveSelector);
      if (!element) return;
      element.classList.add('motion-interactive');
      createRipple(event, element);
    });

    navTiles.forEach(tile => {
      tile.setAttribute('role', 'button');
      tile.setAttribute('tabindex', '0');
      tile.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          tile.click();
        }
      });
    });

    moodButtons.forEach(button => button.addEventListener('click', () => { if (!state.editMode) setMood(button); }));
  }

  function createRipple(event, target = event.currentTarget) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = target.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ui-ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }

  function celebrateAt(anchor, symbols = ['✨', '✦', '🌿']) {
    if (!anchor || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = anchor.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let index = 0; index < 9; index++) {
      const particle = document.createElement('span');
      const angle = (Math.PI * 2 * index) / 9;
      const distance = 48 + (index % 3) * 16;
      particle.className = 'celebration-particle';
      particle.textContent = symbols[index % symbols.length];
      particle.style.left = `${centerX}px`;
      particle.style.top = `${centerY}px`;
      particle.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--y', `${Math.sin(angle) * distance - 28}px`);
      document.body.appendChild(particle);
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
  }

  function showToast(message, type = 'info') {
    if (!toastStack) return;
    const toast = document.createElement('div');
    toast.className = `aura-toast ${type}`;
    toast.innerHTML = `<i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-info'}"></i><span></span>`;
    toast.querySelector('span').textContent = message;
    toastStack.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('is-leaving');
      toast.addEventListener('animationend', () => toast.remove(), { once: true });
    }, 2600);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (error) {
      const fallback = document.createElement('textarea');
      fallback.value = text;
      fallback.setAttribute('readonly', '');
      fallback.style.position = 'fixed';
      fallback.style.opacity = '0';
      document.body.appendChild(fallback);
      fallback.select();
      const copied = document.execCommand('copy');
      fallback.remove();
      return copied;
    }
  }

  // --- CONNECTED EFFICIENCY TRACKING ---
  function getLocalDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function calculateOnTimeRate() {
    const datedCompletedTasks = state.tasks.filter(task => task.completed && task.dueDate);
    if (!datedCompletedTasks.length) return state.tasks.some(task => task.completed) ? 100 : 0;
    const onTimeCount = datedCompletedTasks.filter(task => {
      const finished = task.completedAt ? new Date(task.completedAt) : new Date();
      const deadline = new Date(`${task.dueDate}T23:59:59`);
      return !Number.isNaN(deadline.getTime()) && finished <= deadline;
    }).length;
    return Math.round((onTimeCount / datedCompletedTasks.length) * 100);
  }

  function calculateCurrentMetrics(focusMinutes = 0) {
    const taskRate = state.tasks.length
      ? Math.round((state.tasks.filter(task => task.completed).length / state.tasks.length) * 100)
      : 0;
    const habitRate = state.habits.length
      ? Math.round((state.habits.filter(habit => habit.completed).length / state.habits.length) * 100)
      : 0;
    const onTimeRate = calculateOnTimeRate();
    const dailyFocusTarget = Math.max(20, Math.round((state.customization.focusWeeklyGoal || 150) / 6));
    const focusRate = Math.min(100, Math.round((focusMinutes / dailyFocusTarget) * 100));
    const score = Math.round(taskRate * 0.4 + habitRate * 0.3 + onTimeRate * 0.2 + focusRate * 0.1);
    return { taskRate, habitRate, onTimeRate, focusRate, score };
  }

  function recordDailySnapshot() {
    const date = getLocalDateKey();
    const existing = state.efficiencyHistory.find(entry => entry.date === date) || { date, focusMinutes: 0, sessions: 0 };
    const metrics = calculateCurrentMetrics(existing.focusMinutes || 0);
    const nextEntry = { ...existing, ...metrics };
    state.efficiencyHistory = [
      ...state.efficiencyHistory.filter(entry => entry.date !== date),
      nextEntry
    ].sort((a, b) => a.date.localeCompare(b.date)).slice(-60);
    localStorage.setItem('planner_efficiency_history', JSON.stringify(state.efficiencyHistory));
    return nextEntry;
  }

  function getLastSevenDateKeys() {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      return getLocalDateKey(date);
    });
  }

  function formatFocusMinutes(minutes) {
    const safeMinutes = Math.max(0, Number(minutes) || 0);
    return safeMinutes >= 60 ? `${Math.floor(safeMinutes / 60)}h ${safeMinutes % 60}m` : `${safeMinutes}m`;
  }

  function renderEfficiency() {
    if (!efficiencyScoreEl) return;
    const today = recordDailySnapshot();
    const weekKeys = getLastSevenDateKeys();
    const weekEntries = weekKeys.map(date => state.efficiencyHistory.find(entry => entry.date === date));
    const weekFocus = weekEntries.reduce((total, entry) => total + (entry?.focusMinutes || 0), 0);
    const focusGoal = state.customization.focusWeeklyGoal || 150;
    const focusContribution = Math.min(100, Math.round((weekFocus / focusGoal) * 100));
    const weeklyScore = Math.round(today.taskRate * 0.4 + today.habitRate * 0.3 + today.onTimeRate * 0.2 + focusContribution * 0.1);

    efficiencyScoreEl.textContent = weeklyScore;
    if (efficiencyScoreRing) efficiencyScoreRing.style.setProperty('--score', weeklyScore);
    if (efficiencyTaskRateEl) efficiencyTaskRateEl.textContent = `${today.taskRate}%`;
    if (efficiencyHabitRateEl) efficiencyHabitRateEl.textContent = `${today.habitRate}%`;
    if (efficiencyOnTimeRateEl) efficiencyOnTimeRateEl.textContent = `${today.onTimeRate}%`;
    if (efficiencyFocusTimeEl) efficiencyFocusTimeEl.textContent = `${formatFocusMinutes(weekFocus)} / ${formatFocusMinutes(focusGoal)}`;

    if (efficiencyTrendEl) {
      const dayFormatter = new Intl.DateTimeFormat('vi-VN', { weekday: 'short' });
      efficiencyTrendEl.innerHTML = weekKeys.map((dateKey, index) => {
        const entry = weekEntries[index];
        const score = entry?.score || 0;
        const date = new Date(`${dateKey}T12:00:00`);
        return `<div class="trend-day" title="${dateKey}: ${score}/100">
          <div class="trend-bar-track"><div class="trend-bar-fill" style="height:${Math.max(4, score)}%"></div></div>
          <small>${dayFormatter.format(date).replace('Th ', 'T')}</small>
        </div>`;
      }).join('');
    }

    if (efficiencyInsightEl) {
      const blocked = state.tasks.filter(task => !task.completed && isTaskBlocked(task)).length;
      if (blocked) efficiencyInsightEl.textContent = `${blocked} task đang bị khóa. Hoàn thành dependency trước để tăng flow và completion rate.`;
      else if (weeklyScore >= 80) efficiencyInsightEl.textContent = 'Momentum rất tốt. Hãy giữ nhịp thay vì tăng thêm quá nhiều việc mới.';
      else if (today.habitRate < 60) efficiencyInsightEl.textContent = 'Habit consistency đang là đòn bẩy lớn nhất. Chọn một habit nhỏ để hoàn thành ngay hôm nay.';
      else if (weekFocus < focusGoal * 0.6) efficiencyInsightEl.textContent = `Cần thêm ${formatFocusMinutes(Math.max(0, focusGoal - weekFocus))} focus để đạt mục tiêu tuần.`;
      else efficiencyInsightEl.textContent = 'Hệ thống đang cân bằng. Ưu tiên P1 có deadline gần nhất để cải thiện momentum.';
    }
  }

  function addFocusMinutes(minutes, notify = true) {
    const date = getLocalDateKey();
    const entry = state.efficiencyHistory.find(item => item.date === date) || { date, focusMinutes: 0, sessions: 0 };
    entry.focusMinutes = (entry.focusMinutes || 0) + minutes;
    entry.sessions = (entry.sessions || 0) + 1;
    state.efficiencyHistory = [...state.efficiencyHistory.filter(item => item.date !== date), entry];
    recordDailySnapshot();
    renderEfficiency();
    playUiSound('success');
    if (notify) showToast(`Đã ghi nhận ${minutes} phút focus`, 'success');
  }

  if (logFocusBtn) logFocusBtn.addEventListener('click', () => addFocusMinutes(25));

  // --- UNIVERSAL HUB BUILDER ---
  function setupHubBuilders() {
    viewPanels.forEach(panel => {
      const hub = panel.id.replace('view-', '');
      if (hub === 'dashboard' || panel.querySelector(':scope > .hub-builder-bar')) return;
      const header = panel.querySelector(':scope > .view-header-banner');
      const toolbar = document.createElement('div');
      toolbar.className = 'hub-builder-bar';
      toolbar.dataset.hubToolbar = hub;
      toolbar.innerHTML = `<div><strong><i class="fa-solid fa-sliders"></i> ${escapeHtml(hubMeta[hub]?.label || hub)} Hub Studio</strong><span>Sửa nội dung, thêm dữ liệu, thêm component và quản lý khối hiển thị.</span></div>
        <div class="hub-builder-actions">
          <button class="btn-secondary-pill compact" data-hub-edit="${hub}"><i class="fa-solid fa-pen"></i> Edit text</button>
          <button class="btn-secondary-pill compact" data-hub-record="${hub}"><i class="fa-solid fa-database"></i> ${escapeHtml(hubMeta[hub]?.add || 'Add data')}</button>
          <button class="btn-primary-pill compact" data-hub-component="${hub}"><i class="fa-solid fa-square-plus"></i> Component</button>
          <button class="btn-secondary-pill compact" data-hub-blocks="${hub}"><i class="fa-solid fa-eye"></i> Blocks</button>
        </div>
        <div class="hub-block-popover" data-hub-block-menu="${hub}" hidden></div>`;
      header?.insertAdjacentElement('afterend', toolbar);

      const customSection = document.createElement('section');
      customSection.className = 'custom-components-section hub-custom-components';
      customSection.dataset.hubCustomSection = hub;
      customSection.innerHTML = `<div class="custom-components-header"><div><h3><i class="fa-solid fa-shapes"></i> ${escapeHtml(hubMeta[hub]?.label || hub)} Components</h3><p>Component riêng của hub này.</p></div><button class="btn-secondary-pill compact" data-inline-hub-component="${hub}"><i class="fa-solid fa-plus"></i> Add component</button></div><div class="custom-widgets-grid" data-custom-widgets-for="${hub}"></div><div class="custom-widgets-empty" data-custom-empty-for="${hub}">Chưa có component riêng trong hub này.</div>`;
      panel.appendChild(customSection);

      toolbar.querySelector('[data-hub-edit]').addEventListener('click', toggleEditMode);
      toolbar.querySelector('[data-hub-record]').addEventListener('click', () => addHubRecord(hub));
      toolbar.querySelector('[data-hub-component]').addEventListener('click', () => openComponentDialog(null, hub));
      toolbar.querySelector('[data-hub-blocks]').addEventListener('click', () => toggleHubBlockMenu(hub));
      customSection.querySelector('[data-inline-hub-component]').addEventListener('click', () => openComponentDialog(null, hub));
    });
  }

  function addHubRecord(hub) {
    if (hub === 'habits') {
      const name = prompt('Tên habit mới:', '🌱 New habit');
      if (!name?.trim()) return;
      state.habits.push({ id: Date.now(), name: name.trim(), streak: 0, completed: false });
      saveHabits();
      renderHabits();
      recordDailySnapshot();
      renderEfficiency();
      showToast('Đã thêm habit', 'success');
    } else if (hub === 'tasks') {
      const title = prompt('Tên task:', 'Hoàn thành bước tiếp theo');
      if (!title?.trim()) return;
      const goal = prompt('Goal / Outcome:', 'Hoàn thành mục tiêu chính');
      if (!goal?.trim()) return;
      const category = prompt('Area:', state.customization.taskCategories[0] || 'Personal') || 'Personal';
      const dueDate = prompt('Deadline (YYYY-MM-DD):', new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10)) || '';
      state.tasks.push({ id: Date.now(), title: title.trim(), goal: goal.trim(), category: category.trim(), impact: 'medium', urgency: 'soon', priority: 'P2', dueDate, estimate: 30, dependsOn: null, completed: false, completedAt: '' });
      saveTasks();
      renderTasks();
      renderKanban();
      recordDailySnapshot();
      renderEfficiency();
      showToast('Đã thêm task liên kết', 'success');
    } else if (hub === 'finance') {
      addTransactionBtn?.click();
    } else if (hub === 'academics') {
      const type = (prompt('Nhập “course” hoặc “deadline”:', 'course') || '').toLowerCase();
      if (type.startsWith('d')) addDeadline(); else if (type) addCourse();
    } else if (hub === 'wellness') addMeal();
    else if (hub === 'media') addBook();
    else if (hub === 'journal') newJournalBtn?.click();
    playUiSound('add');
  }

  function getHubBlockElements(hub) {
    const selectorMap = {
      habits: '#view-habits .habits-extended-grid > .glass-card',
      tasks: '#view-tasks > .task-science-grid, #view-tasks > .kanban-board-grid',
      finance: '#view-finance > .finance-overview-grid, #view-finance > .glass-card',
      academics: '#view-academics .academic-grid > .glass-card',
      wellness: '#view-wellness .wellness-grid > .glass-card',
      media: '#view-media > .media-library-grid',
      journal: '#view-journal > .glass-card'
    };
    const nativeBlocks = Array.from(document.querySelectorAll(selectorMap[hub] || ''));
    const customSection = document.querySelector(`#view-${hub} > [data-hub-custom-section="${hub}"]`);
    return customSection ? [...nativeBlocks, customSection] : nativeBlocks;
  }

  function getHubBlockLabel(block, index) {
    return block.querySelector('h3, h4')?.textContent.trim().replace(/\s+/g, ' ').slice(0, 45)
      || ({ 'task-science-grid': 'Task analytics', 'kanban-board-grid': 'Kanban board', 'finance-overview-grid': 'Finance overview', 'media-library-grid': 'Media library' }[Array.from(block.classList)[0]])
      || `Block ${index + 1}`;
  }

  function setupHubBlocks() {
    Object.keys(hubMeta).filter(hub => hub !== 'dashboard').forEach(hub => {
      getHubBlockElements(hub).forEach((block, index) => {
        const key = `${hub}:${index}`;
        block.dataset.hubBlock = key;
        block.classList.add('hub-customizable-block');
        block.classList.toggle('hidden-by-user', state.hubBlocks[key] === false);
        if (!block.querySelector(':scope > .hub-block-controls')) {
          const controls = document.createElement('div');
          controls.className = 'hub-block-controls';
          controls.innerHTML = `<span>${escapeHtml(getHubBlockLabel(block, index))}</span><button class="item-action" title="Ẩn block"><i class="fa-solid fa-eye-slash"></i></button>`;
          controls.querySelector('button').addEventListener('click', () => {
            state.hubBlocks[key] = false;
            localStorage.setItem('planner_hub_blocks', JSON.stringify(state.hubBlocks));
            block.classList.add('hidden-by-user');
            renderHubBlockMenu(hub);
          });
          block.appendChild(controls);
        }
      });
      renderHubBlockMenu(hub);
    });
  }

  function renderHubBlockMenu(hub) {
    const menu = document.querySelector(`[data-hub-block-menu="${hub}"]`);
    if (!menu) return;
    const blocks = getHubBlockElements(hub);
    menu.innerHTML = `<strong>Visible blocks</strong>${blocks.map((block, index) => {
      const key = `${hub}:${index}`;
      return `<label><input type="checkbox" data-hub-block-toggle="${key}" ${state.hubBlocks[key] === false ? '' : 'checked'} /> ${escapeHtml(getHubBlockLabel(block, index))}</label>`;
    }).join('')}`;
    menu.querySelectorAll('[data-hub-block-toggle]').forEach(input => {
      input.addEventListener('change', () => {
        state.hubBlocks[input.dataset.hubBlockToggle] = input.checked;
        localStorage.setItem('planner_hub_blocks', JSON.stringify(state.hubBlocks));
        document.querySelector(`[data-hub-block="${input.dataset.hubBlockToggle}"]`)?.classList.toggle('hidden-by-user', !input.checked);
      });
    });
  }

  function toggleHubBlockMenu(hub) {
    const menu = document.querySelector(`[data-hub-block-menu="${hub}"]`);
    if (!menu) return;
    renderHubBlockMenu(hub);
    menu.hidden = !menu.hidden;
  }

  // --- USER-CREATED COMPONENTS ---
  function saveCustomWidgets() {
    localStorage.setItem('planner_custom_widgets', JSON.stringify(state.customWidgets));
  }

  function renderCustomWidgets() {
    const grids = document.querySelectorAll('[data-custom-widgets-for]');
    if (!grids.length) return;
    grids.forEach(grid => { grid.innerHTML = ''; });

    Object.keys(hubMeta).forEach(hub => {
      const empty = hub === 'dashboard' ? customWidgetsEmpty : document.querySelector(`[data-custom-empty-for="${hub}"]`);
      if (empty) empty.hidden = state.customWidgets.some(widget => (widget.hub || 'dashboard') === hub);
    });

    state.customWidgets.forEach(widget => {
      const hub = widget.hub || 'dashboard';
      const hubWidgets = state.customWidgets.filter(item => (item.hub || 'dashboard') === hub);
      const index = hubWidgets.findIndex(item => item.id === widget.id);
      const grid = document.querySelector(`[data-custom-widgets-for="${hub}"]`);
      if (!grid) return;
      const card = document.createElement('article');
      card.className = 'glass-card custom-widget';
      card.dataset.widgetId = widget.id;
      const contentLines = String(widget.content || '').split(/\r?\n/).filter(Boolean);
      let body = `<p class="custom-widget-copy">${escapeHtml(widget.content || '')}</p>`;

      if (widget.type === 'metric') {
        body = `<div class="custom-widget-metric">${escapeHtml(contentLines[0] || '0')}</div>
          <p class="custom-widget-copy">${escapeHtml(contentLines.slice(1).join('\n') || 'Custom metric')}</p>`;
      } else if (widget.type === 'checklist') {
        const checked = Array.isArray(widget.checked) ? widget.checked : [];
        body = `<div class="custom-checklist">${contentLines.map((line, itemIndex) => `
          <label class="custom-check-item ${checked[itemIndex] ? 'is-done' : ''}">
            <input type="checkbox" data-custom-check="${itemIndex}" ${checked[itemIndex] ? 'checked' : ''} />
            <span>${escapeHtml(line)}</span>
          </label>`).join('')}</div>`;
      } else if (widget.type === 'link') {
        body = `<p class="custom-widget-copy">${escapeHtml(widget.content || '')}</p>
          ${widget.link ? `<a class="custom-widget-link" href="${escapeHtml(safeExternalUrl(widget.link))}" target="_blank" rel="noopener noreferrer">Open resource <i class="fa-solid fa-arrow-up-right-from-square"></i></a>` : ''}`;
      }

      card.innerHTML = `<div class="custom-widget-header">
        <h4 class="custom-widget-title"><span>${escapeHtml(widget.icon || '✨')}</span>${escapeHtml(widget.title || 'Untitled')}</h4>
        <div class="custom-widget-actions">
          <button class="widget-action-btn" data-move-widget="up" title="Move left" ${index === 0 ? 'disabled' : ''}><i class="fa-solid fa-arrow-left"></i></button>
          <button class="widget-action-btn" data-move-widget="down" title="Move right" ${index === hubWidgets.length - 1 ? 'disabled' : ''}><i class="fa-solid fa-arrow-right"></i></button>
          <button class="widget-action-btn" data-edit-widget title="Edit"><i class="fa-solid fa-pen"></i></button>
          <button class="widget-action-btn" data-delete-widget title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>${body}`;

      card.querySelectorAll('[data-custom-check]').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
          widget.checked = Array.isArray(widget.checked) ? widget.checked : [];
          widget.checked[Number(checkbox.dataset.customCheck)] = checkbox.checked;
          saveCustomWidgets();
          renderCustomWidgets();
          playUiSound(checkbox.checked ? 'success' : 'soft');
        });
      });
      card.querySelector('[data-edit-widget]').addEventListener('click', () => openComponentDialog(widget, hub));
      card.querySelector('[data-delete-widget]').addEventListener('click', () => {
        if (!confirm(`Xóa component “${widget.title}”?`)) return;
        state.customWidgets = state.customWidgets.filter(item => item.id !== widget.id);
        saveCustomWidgets();
        renderCustomWidgets();
        playUiSound('delete');
      });
      card.querySelectorAll('[data-move-widget]').forEach(button => {
        button.addEventListener('click', () => moveCustomWidget(widget.id, button.dataset.moveWidget));
      });
      grid.appendChild(card);
    });
  }

  function moveCustomWidget(id, direction) {
    const index = state.customWidgets.findIndex(widget => widget.id === id);
    if (index < 0) return;
    const hub = state.customWidgets[index].hub || 'dashboard';
    const hubIndexes = state.customWidgets.map((widget, widgetIndex) => ({ hub: widget.hub || 'dashboard', widgetIndex })).filter(item => item.hub === hub).map(item => item.widgetIndex);
    const localIndex = hubIndexes.indexOf(index);
    const nextLocalIndex = direction === 'up' ? localIndex - 1 : localIndex + 1;
    if (nextLocalIndex < 0 || nextLocalIndex >= hubIndexes.length) return;
    const nextIndex = hubIndexes[nextLocalIndex];
    [state.customWidgets[index], state.customWidgets[nextIndex]] = [state.customWidgets[nextIndex], state.customWidgets[index]];
    saveCustomWidgets();
    renderCustomWidgets();
  }

  function openComponentDialog(widget = null, hub = state.activeHub || 'dashboard') {
    if (!componentModal) return;
    lastFocusedElement = document.activeElement;
    componentEditId.value = widget?.id || '';
    componentTitleInput.value = widget?.title || '';
    componentIconInput.value = widget?.icon || '✨';
    componentTypeInput.value = widget?.type || 'note';
    componentHubInput.value = widget?.hub || hub;
    componentLinkInput.value = widget?.link || '';
    componentContentInput.value = widget?.content || '';
    document.getElementById('componentModalTitle').textContent = widget ? 'Edit Component' : 'Add Component';
    componentModal.classList.add('active');
    componentModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => componentTitleInput.focus());
  }

  function closeComponentDialog() {
    if (!componentModal) return;
    componentModal.classList.remove('active');
    componentModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  if (addComponentBtn) addComponentBtn.addEventListener('click', () => openComponentDialog(null, state.activeHub || 'dashboard'));
  if (dashboardAddWidgetBtn) dashboardAddWidgetBtn.addEventListener('click', () => openComponentDialog(null, 'dashboard'));
  if (inlineAddWidgetBtn) inlineAddWidgetBtn.addEventListener('click', () => openComponentDialog(null, 'dashboard'));
  if (closeComponentModal) closeComponentModal.addEventListener('click', closeComponentDialog);
  if (cancelComponentBtn) cancelComponentBtn.addEventListener('click', closeComponentDialog);
  if (componentModal) componentModal.addEventListener('click', event => {
    if (event.target === componentModal) closeComponentDialog();
  });
  if (componentForm) componentForm.addEventListener('submit', event => {
    event.preventDefault();
    const id = componentEditId.value;
    const nextWidget = {
      id: id || String(Date.now()),
      title: componentTitleInput.value.trim(),
      icon: componentIconInput.value.trim() || '✨',
      type: componentTypeInput.value,
      hub: componentHubInput.value,
      link: componentLinkInput.value.trim(),
      content: componentContentInput.value.trim()
    };
    const existing = state.customWidgets.find(widget => widget.id === id);
    if (existing) Object.assign(existing, nextWidget);
    else state.customWidgets.push(nextWidget);
    saveCustomWidgets();
    renderCustomWidgets();
    closeComponentDialog();
    playUiSound('success');
    showToast(existing ? 'Đã cập nhật component' : 'Đã thêm component mới', 'success');
  });

  // --- DIRECT CONTENT EDITING ---
  function setupEditableContent() {
    const selector = [
      '#dailyQuote', '#quoteAuthor', '.weather-temp', '.weather-city',
      '.page-tags .tag-pill', '.view-panel h3', '.view-panel h4',
      '.view-panel p', '.vision-tile span', '.view-header-banner p',
      '.fin-stat-label', '.fin-stat-sub', '.rule-desc', '.rule-title span:first-child',
      '.task-science-card span', '.kanban-col-header > span:first-child', '.mood-btn'
    ].join(',');
    let editableIndex = 0;
    document.querySelectorAll(selector).forEach(element => {
      if (element.dataset.liveEditableBound === 'true' || element.children.length) return;
      if (element.matches('[data-section-heading]') || element.closest('#tasksList, #habitsList, #weeklyHabitsBody, [data-custom-widgets-for], #coursesList, #deadlinesList, #booksGrid, #mealPrepGrid, #journalHistoryList, .kanban-cards-list')) return;
      const key = element.id ? `id:${element.id}` : `static:${editableIndex++}`;
      element.dataset.liveEditable = 'true';
      element.dataset.editKey = key;
      element.dataset.liveEditableBound = 'true';
      element.contentEditable = state.editMode ? 'true' : 'false';
      if (Object.prototype.hasOwnProperty.call(state.editableContent, key)) {
        element.textContent = state.editableContent[key];
      }
      element.addEventListener('click', event => {
        if (state.editMode) event.stopPropagation();
      });
      element.addEventListener('blur', () => {
        if (!state.editMode) return;
        state.editableContent[key] = element.textContent.trim();
        localStorage.setItem('planner_editable_content', JSON.stringify(state.editableContent));
        showToast('Nội dung đã được lưu', 'success');
      });
    });
  }

  function toggleEditMode() {
    state.editMode = !state.editMode;
    document.body.classList.toggle('content-edit-mode', state.editMode);
    document.querySelectorAll('[data-live-editable="true"]').forEach(element => {
      element.contentEditable = state.editMode ? 'true' : 'false';
    });
    [editTextModeBtn, dashboardEditBtn, ...document.querySelectorAll('[data-hub-edit]')].forEach(button => {
      button?.classList.toggle('edit-mode-active', state.editMode);
      button?.setAttribute('aria-pressed', String(state.editMode));
    });
    playUiSound('nav');
    showToast(state.editMode ? 'Edit mode ON — nhấp vào chữ có viền để sửa' : 'Edit mode OFF — nội dung đã được lưu', 'info');
  }

  if (editTextModeBtn) editTextModeBtn.addEventListener('click', toggleEditMode);
  if (dashboardEditBtn) dashboardEditBtn.addEventListener('click', toggleEditMode);

  // --- WHITE-LABEL CUSTOMIZATION ---
  function hexToRgba(hex, alpha) {
    const normalized = hex.replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(normalized)) return `rgba(91, 138, 103, ${alpha})`;
    const value = Number.parseInt(normalized, 16);
    return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
  }

  function shiftHexColor(hex, amount) {
    const normalized = hex.replace('#', '');
    if (!/^[0-9a-f]{6}$/i.test(normalized)) return hex;
    const value = Number.parseInt(normalized, 16);
    const red = Math.max(0, Math.min(255, ((value >> 16) & 255) + amount));
    const green = Math.max(0, Math.min(255, ((value >> 8) & 255) + amount));
    const blue = Math.max(0, Math.min(255, (value & 255) + amount));
    return `#${[red, green, blue].map(channel => channel.toString(16).padStart(2, '0')).join('')}`;
  }

  function applyCustomization(settings) {
    const brandTitle = document.getElementById('brandTitle');
    const workspaceTitle = document.getElementById('workspaceTitle');
    const profileName = document.getElementById('userNameDisplay');
    const profileTagline = document.getElementById('profileStatus');
    const templateVersion = document.getElementById('templateVersion');
    if (brandTitle) brandTitle.textContent = settings.brandName;
    if (workspaceTitle) workspaceTitle.textContent = settings.workspaceTitle;
    if (profileName) profileName.textContent = settings.profileName;
    if (profileTagline) profileTagline.textContent = settings.profileTagline;
    if (templateVersion) templateVersion.textContent = settings.brandName;
    document.title = `${settings.brandName} ✨ | Personal Digital Workspace`;

    const sectionIcons = {
      habits: '🌱', tasks: '⚡', finance: '💰', academics: '🎓', wellness: '🌿', media: '📚', journal: '✨'
    };
    document.querySelectorAll('[data-nav-label]').forEach(element => {
      const key = element.getAttribute('data-nav-label');
      element.textContent = settings.sectionLabels[key] || defaultCustomization.sectionLabels[key];
    });
    document.querySelectorAll('[data-mobile-label]').forEach(element => {
      const key = element.getAttribute('data-mobile-label');
      element.textContent = settings.sectionLabels[key] || defaultCustomization.sectionLabels[key];
    });
    document.querySelectorAll('[data-section-heading]').forEach(element => {
      const key = element.getAttribute('data-section-heading');
      element.textContent = `${sectionIcons[key] || '✦'} ${settings.sectionLabels[key] || defaultCustomization.sectionLabels[key]}`;
    });

    if (settings.accentColor) {
      htmlRoot.style.setProperty('--accent-color', settings.accentColor);
      htmlRoot.style.setProperty('--accent-hover', shiftHexColor(settings.accentColor, -24));
      htmlRoot.style.setProperty('--accent-light', hexToRgba(settings.accentColor, 0.14));
      htmlRoot.style.setProperty('--accent-glow', hexToRgba(settings.accentColor, 0.28));
      htmlRoot.style.setProperty('--border-color', hexToRgba(settings.accentColor, 0.18));
    } else {
      ['--accent-color', '--accent-hover', '--accent-light', '--accent-glow', '--border-color']
        .forEach(property => htmlRoot.style.removeProperty(property));
    }
    applyCover();
    applyWidgetVisibility(settings.widgetVisibility || defaultCustomization.widgetVisibility);
    renderPlayerTrack();
  }

  function applyWidgetVisibility(visibility) {
    document.querySelectorAll('[data-dashboard-widget]').forEach(element => {
      const key = element.dataset.dashboardWidget;
      element.classList.toggle('hidden-by-user', visibility[key] === false);
    });
    document.querySelectorAll('.dashboard-2col-layout .col-main, .dashboard-2col-layout .col-side').forEach(column => {
      const widgets = Array.from(column.querySelectorAll(':scope > [data-dashboard-widget]'));
      column.classList.toggle('hidden-by-user', widgets.length > 0 && widgets.every(widget => widget.classList.contains('hidden-by-user')));
    });
    document.querySelectorAll('.dashboard-2col-layout').forEach(layout => {
      layout.classList.toggle('single-column', Boolean(layout.querySelector(':scope > .col-main.hidden-by-user, :scope > .col-side.hidden-by-user')));
    });
  }

  function populateCustomizationForm() {
    const settings = state.customization;
    customBrandName.value = settings.brandName;
    customWorkspaceTitle.value = settings.workspaceTitle;
    customProfileName.value = settings.profileName;
    customProfileTagline.value = settings.profileTagline;
    customAccentColor.value = settings.accentColor || getComputedStyle(htmlRoot).getPropertyValue('--accent-color').trim() || '#5b8a67';
    customTaskCategories.value = settings.taskCategories.join(', ');
    customFocusWeeklyGoal.value = settings.focusWeeklyGoal || 150;
    customCoverUrl.value = settings.coverUrl || '';
    customCoverPosition.value = settings.coverPosition || 'center';
    customCoverFile.value = '';
    customMusicName.value = settings.musicName || '';
    customMusicUrl.value = settings.musicUrl || '';
    customMusicFile.value = '';
    customSectionInputs.forEach(input => {
      const key = input.getAttribute('data-section-input');
      input.value = settings.sectionLabels[key] || defaultCustomization.sectionLabels[key];
    });
    widgetToggleInputs.forEach(input => {
      const key = input.getAttribute('data-widget-toggle');
      input.checked = settings.widgetVisibility?.[key] !== false;
    });
  }

  function openCustomizationDialog() {
    if (!customizeModal) return;
    lastFocusedElement = document.activeElement;
    populateCustomizationForm();
    customizeModal.classList.add('active');
    customizeModal.setAttribute('aria-hidden', 'false');
    playUiSound('nav');
    requestAnimationFrame(() => customBrandName.focus());
  }

  function closeCustomizationDialog() {
    if (!customizeModal) return;
    customizeModal.classList.remove('active');
    customizeModal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  if (openCustomizeBtn) openCustomizeBtn.addEventListener('click', openCustomizationDialog);
  if (closeCustomizeModal) closeCustomizeModal.addEventListener('click', closeCustomizationDialog);
  if (customizeModal) {
    customizeModal.addEventListener('click', event => {
      if (event.target === customizeModal) closeCustomizationDialog();
    });
  }

  function readFileAsDataUrl(file, maxBytes, expectedType) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve('');
      if (!file.type.startsWith(expectedType)) return reject(new Error(`File phải là ${expectedType.replace('/', '')}.`));
      if (file.size > maxBytes) return reject(new Error(`File vượt quá ${(maxBytes / 1024 / 1024).toFixed(1)} MB.`));
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Không thể đọc file đã chọn.'));
      reader.readAsDataURL(file);
    });
  }

  if (customizeForm) {
    customizeForm.addEventListener('submit', async event => {
      event.preventDefault();
      const previousMusicSource = getCustomAudioSource();
      const categories = customTaskCategories.value.split(',').map(value => value.trim()).filter(Boolean);
      const sectionLabels = { ...state.customization.sectionLabels };
      const widgetVisibility = { ...state.customization.widgetVisibility };
      customSectionInputs.forEach(input => {
        sectionLabels[input.getAttribute('data-section-input')] = input.value.trim();
      });
      widgetToggleInputs.forEach(input => {
        widgetVisibility[input.getAttribute('data-widget-toggle')] = input.checked;
      });
      try {
        let coverData = state.customization.coverData || '';
        let musicData = state.customization.musicData || '';
        if (customCoverFile.files[0]) coverData = await readFileAsDataUrl(customCoverFile.files[0], 1 * 1024 * 1024, 'image/');
        else if (customCoverUrl.value.trim()) coverData = '';
        if (customMusicFile.files[0]) musicData = await readFileAsDataUrl(customMusicFile.files[0], 2 * 1024 * 1024, 'audio/');
        else if (customMusicUrl.value.trim()) musicData = '';

        const nextCustomization = {
          ...state.customization,
          brandName: customBrandName.value.trim(),
          workspaceTitle: customWorkspaceTitle.value.trim(),
          profileName: customProfileName.value.trim(),
          profileTagline: customProfileTagline.value.trim(),
          accentColor: customAccentColor.value,
          coverUrl: coverData ? '' : customCoverUrl.value.trim(),
          coverData,
          coverPosition: customCoverPosition.value,
          musicName: customMusicName.value.trim(),
          musicUrl: musicData ? '' : customMusicUrl.value.trim(),
          musicData,
          focusWeeklyGoal: Math.max(25, Number(customFocusWeeklyGoal.value) || 150),
          taskCategories: categories.length ? [...new Set(categories)] : [...defaultCustomization.taskCategories],
          sectionLabels,
          widgetVisibility
        };
        localStorage.setItem('planner_customization', JSON.stringify(nextCustomization));
        state.customization = nextCustomization;
      } catch (error) {
        showToast(error.message || 'Không thể lưu file tùy chỉnh', 'info');
        return;
      }
      if (previousMusicSource !== getCustomAudioSource()) {
        if (customAudioPlayer) customAudioPlayer.pause();
        stopAmbientOscillator();
        state.soundPlaying = false;
        syncAudioUI();
      }
      applyCustomization(state.customization);
      renderTaskCategories();
      renderTasks();
      renderKanban();
      renderEfficiency();
      closeCustomizationDialog();
      playUiSound('success');
      showToast('Đã áp dụng bộ nhận diện và cấu trúc tùy chỉnh', 'success');
    });
  }

  if (resetCoverBtn) {
    resetCoverBtn.addEventListener('click', () => {
      state.customization.coverUrl = '';
      state.customization.coverData = '';
      state.customization.coverPosition = 'center';
      customCoverUrl.value = '';
      customCoverFile.value = '';
      customCoverPosition.value = 'center';
      localStorage.setItem('planner_customization', JSON.stringify(state.customization));
      applyCover();
      showToast('Đã khôi phục cover theo theme', 'info');
    });
  }

  if (resetMusicBtn) {
    resetMusicBtn.addEventListener('click', () => {
      state.customization.musicName = '';
      state.customization.musicUrl = '';
      state.customization.musicData = '';
      customMusicName.value = '';
      customMusicUrl.value = '';
      customMusicFile.value = '';
      if (customAudioPlayer) {
        customAudioPlayer.pause();
        customAudioPlayer.removeAttribute('src');
      }
      state.soundPlaying = false;
      localStorage.setItem('planner_customization', JSON.stringify(state.customization));
      renderPlayerTrack();
      syncAudioUI();
      showToast('Đã khôi phục ambient music mặc định', 'info');
    });
  }

  if (resetCustomizeBtn) {
    resetCustomizeBtn.addEventListener('click', () => {
      state.customization = {
        ...defaultCustomization,
        taskCategories: [...defaultCustomization.taskCategories],
        sectionLabels: { ...defaultCustomization.sectionLabels },
        widgetVisibility: { ...defaultCustomization.widgetVisibility }
      };
      localStorage.removeItem('planner_customization');
      applyCustomization(state.customization);
      renderTaskCategories();
      renderEfficiency();
      populateCustomizationForm();
      playUiSound('reset');
      showToast('Đã khôi phục tùy chỉnh mặc định', 'info');
    });
  }

  // --- EXPORT TO NOTION MODAL & SNIPPETS ---
  function buildNotionMarkdown() {
    const todayEfficiency = recordDailySnapshot();
    const weekFocus = getLastSevenDateKeys().reduce((total, date) => {
      const entry = state.efficiencyHistory.find(item => item.date === date);
      return total + (entry?.focusMinutes || 0);
    }, 0);
    const habitRows = state.habits
      .map(habit => `- [${habit.completed ? 'x' : ' '}] ${habit.name} \`Streak: ${habit.streak} days\``)
      .join('\n');
    const taskRows = state.tasks
      .map(task => {
        const dependency = getDependencyTask(task);
        const relation = dependency ? ` | Depends on: ${dependency.title}` : '';
        return `- [${task.completed ? 'x' : ' '}] **[${task.priority}] ${task.title}** — Goal: ${task.goal} | Area: ${task.category} | Due: ${task.dueDate || 'Open'} | Estimate: ${task.estimate}m${relation}`;
      })
      .join('\n');
    const componentRows = state.customWidgets.length
      ? state.customWidgets.map(widget => `- **${widget.icon || '✦'} ${widget.title}** (${widget.hub || 'dashboard'} / ${widget.type}) — ${String(widget.content || '').replace(/\r?\n/g, ' • ')}`).join('\n')
      : '- Chưa có component cá nhân';

    return `# ${state.customization.workspaceTitle}
> *Design your days with intention.*

---

## 🌱 ${state.customization.sectionLabels.habits}
${habitRows}

---

## 🎯 ${state.customization.sectionLabels.tasks}
${taskRows}

---

## 📈 Weekly Efficiency
- **Momentum score:** ${todayEfficiency.score}/100
- **Task completion:** ${todayEfficiency.taskRate}%
- **Habit consistency:** ${todayEfficiency.habitRate}%
- **On-time rate:** ${todayEfficiency.onTimeRate}%
- **Focus this week:** ${formatFocusMinutes(weekFocus)} / ${formatFocusMinutes(state.customization.focusWeeklyGoal || 150)}

---

## 🧩 My Components
${componentRows}

---

## 💰 ${state.customization.sectionLabels.finance}
- **${state.budgetRules.needs}% Needs:** Nhu cầu thiết yếu
- **${state.budgetRules.wants}% Wants:** Trải nghiệm và sở thích
- **${state.budgetRules.savings}% Savings:** Tiết kiệm và đầu tư

---

## 🎓 ${state.customization.sectionLabels.academics}
${state.courses.map(course => `- **${course.code}: ${course.name}** — ${course.grade} | ${course.schedule}`).join('\n')}
${state.deadlines.map(deadline => `- [${deadline.completed ? 'x' : ' '}] ${deadline.title} — ${deadline.course} | Due: ${deadline.due}`).join('\n')}

---

## 🌿 ${state.customization.sectionLabels.wellness}
- Water: ${state.waterCups * 250}ml / 2500ml
${state.meals.map(meal => `- **${meal.day}:** ${meal.meal} — ${meal.notes}`).join('\n')}

---

## 📚 ${state.customization.sectionLabels.media}
${state.books.map((book, index) => `${index + 1}. **${book.title}** — ${book.author} (${book.status}, ${book.progress}%)`).join('\n')}
`;
  }

  const NOTION_FORMULAS_CONTENT = `// ==========================================
// NOTION FORMULAS 2.0 FOR CUSTOM LIFE PLANNER
// ==========================================

// 1. Habit Completion Dynamic Visual Progress Bar
let(
  pct, round(prop("Completed Count") / prop("Total Habits") * 100),
  let(
    filled, repeat("🟩", floor(pct / 10)),
    empty, repeat("⬜", 10 - floor(pct / 10)),
    filled + empty + " " + format(pct) + "%"
  )
)

// 2. Reading Progress Percentage Bar
let(
  progress, round(prop("Current Page") / prop("Total Pages") * 100),
  if(
    progress >= 100,
    "✨ Hoàn thành",
    repeat("🟢", floor(progress / 10)) + repeat("⚪", 10 - floor(progress / 10)) + " " + format(progress) + "%"
  )
)

// 3. Due Date Urgency Indicator
let(
  diff, dateBetween(prop("Due Date"), now(), "days"),
  if(
    empty(prop("Due Date")), "⚪ Chưa có hạn",
    if(diff < 0, "🚨 Quá hạn " + format(abs(diff)) + " ngày",
    if(diff == 0, "🔥 Hạn chót Hôm nay!",
    if(diff <= 3, "⚠️ Gấp: Còn " + format(diff) + " ngày",
    "🌿 Còn " + format(diff) + " ngày"
  ))))
)
`;

  function openExportModal() {
    if (!exportModal) return;
    lastFocusedElement = document.activeElement;
    exportModal.classList.add('active');
    exportModal.setAttribute('aria-hidden', 'false');
    exportPreviewArea.value = buildNotionMarkdown();
    playUiSound('nav');
    requestAnimationFrame(() => closeExportModal?.focus());
  }

  function closeExportDialog() {
    if (!exportModal) return;
    exportModal.classList.remove('active');
    exportModal.setAttribute('aria-hidden', 'true');
    playUiSound('soft');
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }

  if (openExportBtn) openExportBtn.addEventListener('click', openExportModal);
  if (closeExportModal) closeExportModal.addEventListener('click', closeExportDialog);
  if (modalCloseAction) modalCloseAction.addEventListener('click', closeExportDialog);
  if (exportModal) {
    exportModal.addEventListener('click', event => {
      if (event.target === exportModal) closeExportDialog();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && exportModal?.classList.contains('active')) closeExportDialog();
    if (event.key === 'Escape' && customizeModal?.classList.contains('active')) closeCustomizationDialog();
    if (event.key === 'Escape' && componentModal?.classList.contains('active')) closeComponentDialog();
  });

  if (copyMarkdownBtn) {
    copyMarkdownBtn.addEventListener('click', async () => {
      const markdown = buildNotionMarkdown();
      exportPreviewArea.value = markdown;
      const copied = await copyText(markdown);
      playUiSound(copied ? 'success' : 'delete');
      showToast(copied ? 'Đã copy Notion Markdown vào clipboard' : 'Không thể truy cập clipboard', copied ? 'success' : 'info');
    });
  }

  if (copyFormulasBtn) {
    copyFormulasBtn.addEventListener('click', async () => {
      exportPreviewArea.value = NOTION_FORMULAS_CONTENT;
      const copied = await copyText(NOTION_FORMULAS_CONTENT);
      playUiSound(copied ? 'success' : 'delete');
      showToast(copied ? 'Đã copy Formulas 2.0 vào clipboard' : 'Không thể truy cập clipboard', copied ? 'success' : 'info');
    });
  }

});
