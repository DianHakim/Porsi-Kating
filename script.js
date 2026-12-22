/* =========================================================
   PORSIKATING - Main Application Logic (Vanilla JS)
   ========================================================= */

(() => {
  "use strict";

  // ==================== STORAGE KEYS ====================
  const STORAGE_KEYS = {
    USERS: "porsikating_users",
    SESSION: "porsikating_session",
    MENUS: "porsikating_menus_v2",
    USER_DATA: "porsikating_user_data"
  };
  const LEGACY_MENUS_KEY = "porsikating_menus_v1";

  const SURVIVAL_THRESHOLD = 15000; // < Rp15.000/hari dianggap kondisi tanggal tua kritis
  const CALORIE_MIN = 1500;
  const CALORIE_MAX = 2000;
  const CALORIE_IDEAL_STOP = 1850;

  // ==================== DEFAULT DUMMY WARTEG MENU ====================
  const DEFAULT_MENUS = [
    {
      id: "m1",
      name: "Nasi Putih (1 Porsi)",
      category: "Karbohidrat",
      price: 4000,
      calories: 325,
      survivalFriendly: true
    },
    {
      id: "m2",
      name: "Nasi Putih (Setengah)",
      category: "Karbohidrat",
      price: 2500,
      calories: 175,
      survivalFriendly: true
    },
    {
      id: "m3",
      name: "Nasi Kuning Pagi",
      category: "Karbohidrat",
      price: 5000,
      calories: 360,
      survivalFriendly: true,
      mealTimes: ["pagi", "siang"]
    },
    {
      id: "m5",
      name: "Tempe Goreng Satuan",
      category: "Lauk Nabati",
      price: 1500,
      calories: 115,
      survivalFriendly: true
    },
    {
      id: "m6",
      name: "Tahu Goreng Satuan",
      category: "Lauk Nabati",
      price: 1500,
      calories: 105,
      survivalFriendly: true
    },
    {
      id: "m7",
      name: "Tempe Orek",
      category: "Lauk Nabati",
      price: 3000,
      calories: 210,
      survivalFriendly: true
    },
    {
      id: "m8",
      name: "Tahu Bacem",
      category: "Lauk Nabati",
      price: 2500,
      calories: 150,
      survivalFriendly: true
    },
    {
      id: "m9",
      name: "Tempe Mendoan (2 pcs)",
      category: "Pelengkap",
      price: 3000,
      calories: 240,
      survivalFriendly: true
    },
    {
      id: "m10",
      name: "Perkedel Kentang",
      category: "Pelengkap",
      price: 2500,
      calories: 165,
      survivalFriendly: true
    },
    {
      id: "m11",
      name: "Sayur Sop",
      category: "Sayuran",
      price: 3500,
      calories: 115,
      survivalFriendly: true
    },
    {
      id: "m12",
      name: "Sayur Asem",
      category: "Sayuran",
      price: 3500,
      calories: 105,
      survivalFriendly: true
    },
    {
      id: "m13",
      name: "Tumis Kangkung",
      category: "Sayuran",
      price: 4000,
      calories: 130,
      survivalFriendly: true
    },
    {
      id: "m14",
      name: "Pecel Sayur + Bumbu Kacang",
      category: "Sayuran",
      price: 6000,
      calories: 260,
      survivalFriendly: false
    },
    {
      id: "m15",
      name: "Telur Dadar Warteg",
      category: "Lauk Hewani",
      price: 5000,
      calories: 240,
      survivalFriendly: true
    },
    {
      id: "m16",
      name: "Telur Balado",
      category: "Lauk Hewani",
      price: 5500,
      calories: 215,
      survivalFriendly: false
    },
    {
      id: "m17",
      name: "Kikil / Usus Bumbu Kuning",
      category: "Lauk Hewani",
      price: 6000,
      calories: 220,
      survivalFriendly: false
    },
    {
      id: "m18",
      name: "Ikan Lele Goreng",
      category: "Lauk Hewani",
      price: 9000,
      calories: 290,
      survivalFriendly: false
    },
    {
      id: "m19",
      name: "Ayam Goreng Serundeng",
      category: "Lauk Hewani",
      price: 11000,
      calories: 350,
      survivalFriendly: false
    },
    {
      id: "m20",
      name: "Soto Ayam Kampus",
      category: "Lauk Hewani",
      price: 10000,
      calories: 360,
      survivalFriendly: false
    },
    {
      id: "m21",
      name: "Ayam Geprek + Nasi",
      category: "Lauk Hewani",
      price: 12000,
      calories: 560,
      survivalFriendly: false,
      mealTimes: ["siang", "malam"]
    },
    {
      id: "m22",
      name: "Nasi Padang Ayam Rendang",
      category: "Lauk Hewani",
      price: 14000,
      calories: 650,
      survivalFriendly: false,
      mealTimes: ["siang", "malam"]
    },
    {
      id: "m23",
      name: "Nasi Putih + Ayam Bakar",
      category: "Lauk Hewani",
      price: 12000,
      calories: 520,
      survivalFriendly: false,
      mealTimes: ["siang", "malam"]
    },
    {
      id: "m24",
      name: "Nasi Kuning Pagi + Telur",
      category: "Karbohidrat",
      price: 6500,
      calories: 430,
      survivalFriendly: true,
      mealTimes: ["pagi"]
    },
    {
      id: "m25",
      name: "Roti Telur",
      category: "Karbohidrat",
      price: 6000,
      calories: 340,
      survivalFriendly: true,
      mealTimes: ["pagi"]
    },
    {
      id: "m26",
      name: "Bubur Ayam",
      category: "Karbohidrat",
      price: 8000,
      calories: 330,
      survivalFriendly: false,
      mealTimes: ["pagi"]
    }
  ];

  // ==================== APP STATE ====================
  let currentSession = null;
  let menus = [];
  let userState = {
    saldo: 180000,
    daysLeft: 7,
    survivalMode: false,
    history: []
  };
  let currentPlan = null;
  let loggedSlotsInPlan = new Set();
  let variationSeed = 0;

  // ==================== DOM REFERENCES ====================
  const els = {
    toastContainer: document.getElementById("toast-container"),

    // Views
    authView: document.getElementById("auth-view"),
    dashboardView: document.getElementById("dashboard-view"),

    // Auth
    authTabs: document.querySelectorAll(".auth-tab"),
    loginForm: document.getElementById("login-form"),
    registerForm: document.getElementById("register-form"),
    loginIdentifier: document.getElementById("login-identifier"),
    loginPassword: document.getElementById("login-password"),
    loginError: document.getElementById("login-error"),
    btnGuestLogin: document.getElementById("btn-guest-login"),

    regFullname: document.getElementById("reg-fullname"),
    regUsername: document.getElementById("reg-username"),
    regEmail: document.getElementById("reg-email"),
    regPassword: document.getElementById("reg-password"),
    registerError: document.getElementById("register-error"),

    // Header & Nav
    headerUserName: document.getElementById("header-user-name"),
    headerUserMeta: document.getElementById("header-user-meta"),
    btnLogout: document.getElementById("btn-logout"),
    navPills: document.querySelectorAll(".nav-pill"),
    mobileNavBtns: document.querySelectorAll(".mobile-nav-btn"),
    sections: {
      planner: document.getElementById("section-planner"),
      catalog: document.getElementById("section-catalog"),
      tracker: document.getElementById("section-tracker")
    },

    // Survival Banner & Stats
    survivalBanner: document.getElementById("survival-banner"),
    survivalBannerTitle: document.getElementById("survival-banner-title"),
    survivalBannerDesc: document.getElementById("survival-banner-desc"),
    btnToggleSurvivalBanner: document.getElementById("btn-toggle-survival-banner"),

    statSaldo: document.getElementById("stat-saldo"),
    statDaysLabel: document.getElementById("stat-days-label"),
    statDailyBudget: document.getElementById("stat-daily-budget"),
    statBudgetStatus: document.getElementById("stat-budget-status"),
    statSpentToday: document.getElementById("stat-spent-today"),
    statCaloriesToday: document.getElementById("stat-calories-today"),
    statModeLabel: document.getElementById("stat-mode-label"),
    statModeNote: document.getElementById("stat-mode-note"),

    // Calculator & Planner
    budgetForm: document.getElementById("budget-form"),
    inputSaldo: document.getElementById("input-saldo"),
    inputDays: document.getElementById("input-days"),
    presetBtns: document.querySelectorAll(".chip-btn"),
    btnSurvivalMode: document.getElementById("btn-survival-mode"),
    btnSurvivalText: document.getElementById("btn-survival-text"),
    greedyExplanation: document.getElementById("greedy-explanation"),
    planSubtitle: document.getElementById("plan-subtitle"),
    btnRegenerate: document.getElementById("btn-regenerate"),

    recTotalCost: document.getElementById("rec-total-cost"),
    recDailyRemaining: document.getElementById("rec-daily-remaining"),
    recTotalCalories: document.getElementById("rec-total-calories"),
    calorieStatusBadge: document.getElementById("calorie-status-badge"),
    calorieProgressBar: document.getElementById("calorie-progress-bar"),
    mealCardsGrid: document.getElementById("meal-cards-grid"),

    // Catalog
    btnToggleAddMenu: document.getElementById("btn-toggle-add-menu"),
    addMenuForm: document.getElementById("add-menu-form"),
    btnCancelAddMenu: document.getElementById("btn-cancel-add-menu"),
    newMenuName: document.getElementById("new-menu-name"),
    newMenuCategory: document.getElementById("new-menu-category"),
    newMenuPrice: document.getElementById("new-menu-price"),
    newMenuCalories: document.getElementById("new-menu-calories"),
    catalogSearch: document.getElementById("catalog-search"),
    catalogPriceFilter: document.getElementById("catalog-price-filter"),
    catalogCategoryFilter: document.getElementById("catalog-category-filter"),
    catalogSort: document.getElementById("catalog-sort"),
    catalogCount: document.getElementById("catalog-count"),
    catalogGrid: document.getElementById("catalog-grid"),

    // Tracker
    btnClearHistory: document.getElementById("btn-clear-history"),
    trackerTotalCount: document.getElementById("tracker-total-count"),
    trackerTotalSpent: document.getElementById("tracker-total-spent"),
    trackerTotalCalories: document.getElementById("tracker-total-calories"),
    trackerList: document.getElementById("tracker-list")
  };

  // ==================== UTILITIES ====================
  function formatRupiah(amount) {
    const num = Math.max(0, Math.round(Number(amount) || 0));
    return "Rp " + num.toLocaleString("id-ID");
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatTimestamp(isoString) {
    const date = new Date(isoString);
    return date.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${type !== "success" ? `toast-${type}` : ""}`;
    toast.textContent = message;
    els.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3400);
  }

  function readStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // ==================== DATA INITIALIZATION ====================
  function initMenus() {
    const stored = readStorage(STORAGE_KEYS.MENUS, null);
    if (Array.isArray(stored) && stored.length >= 15) {
      menus = stored.filter(
        (item) =>
          item.id !== "m4" &&
          String(item.name || "").toLowerCase() !== "mie goreng warteg"
      );
      writeStorage(STORAGE_KEYS.MENUS, menus);
    } else {
      const legacyMenus = readStorage(LEGACY_MENUS_KEY, []);
      const customMenus = Array.isArray(legacyMenus)
        ? legacyMenus.filter((item) => !/^m(?:[1-9]|1\d|20)$/.test(item.id))
        : [];
      menus = [...DEFAULT_MENUS, ...customMenus];
      writeStorage(STORAGE_KEYS.MENUS, menus);
    }
  }

  function loadUserState(userId) {
    const allUserData = readStorage(STORAGE_KEYS.USER_DATA, {});
    if (allUserData[userId]) {
      userState = {
        saldo: Number(allUserData[userId].saldo) || 0,
        daysLeft: Math.max(1, Number(allUserData[userId].daysLeft) || 7),
        survivalMode: Boolean(allUserData[userId].survivalMode),
        history: Array.isArray(allUserData[userId].history) ? allUserData[userId].history : []
      };
    } else {
      // Initial default state for new or demo account
      userState = {
        saldo: 180000,
        daysLeft: 7,
        survivalMode: false,
        history: []
      };
      saveUserState();
    }
  }

  function saveUserState() {
    if (!currentSession) return;
    const allUserData = readStorage(STORAGE_KEYS.USER_DATA, {});
    allUserData[currentSession.userId] = userState;
    writeStorage(STORAGE_KEYS.USER_DATA, allUserData);
  }

  // ==================== AUTHENTICATION ====================
  function switchAuthTab(tabName) {
    els.authTabs.forEach((tab) => {
      const isActive = tab.dataset.authTab === tabName;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    els.loginForm.classList.toggle("active", tabName === "login");
    els.registerForm.classList.toggle("active", tabName === "register");
    els.loginError.hidden = true;
    els.registerError.hidden = true;
  }

  function showAuthError(el, message) {
    el.textContent = message;
    el.hidden = false;
  }

  function handleRegister(event) {
    event.preventDefault();
    els.registerError.hidden = true;

    const fullName = els.regFullname.value.trim();
    const username = els.regUsername.value.trim();
    const email = els.regEmail.value.trim().toLowerCase();
    const password = els.regPassword.value;

    if (!fullName || !username || !email || !password) {
      showAuthError(els.registerError, "Semua kolom wajib diisi.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAuthError(els.registerError, "Format email tidak valid.");
      return;
    }

    if (password.length < 4) {
      showAuthError(els.registerError, "Password minimal 4 karakter.");
      return;
    }

    const users = readStorage(STORAGE_KEYS.USERS, []);
    const exists = users.some(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() ||
        u.email.toLowerCase() === email
    );

    if (exists) {
      showAuthError(els.registerError, "NIM/Username atau Email sudah terdaftar.");
      return;
    }

    const newUser = {
      id: "usr_" + Date.now(),
      fullName,
      username,
      email,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    writeStorage(STORAGE_KEYS.USERS, users);

    startSession({
      userId: newUser.id,
      fullName: newUser.fullName,
      username: newUser.username,
      email: newUser.email,
      isGuest: false
    });

    els.registerForm.reset();
    showToast(`Akun berhasil dibuat! Selamat datang, ${newUser.fullName}.`);
  }

  function handleLogin(event) {
    event.preventDefault();
    els.loginError.hidden = true;

    const identifier = els.loginIdentifier.value.trim().toLowerCase();
    const password = els.loginPassword.value;

    if (!identifier || !password) {
      showAuthError(els.loginError, "Masukkan NIM/Username/Email dan Password.");
      return;
    }

    const users = readStorage(STORAGE_KEYS.USERS, []);
    const matched = users.find(
      (u) =>
        (u.username.toLowerCase() === identifier ||
          u.email.toLowerCase() === identifier) &&
        u.password === password
    );

    if (!matched) {
      showAuthError(els.loginError, "Username/Email atau Password salah.");
      return;
    }

    startSession({
      userId: matched.id,
      fullName: matched.fullName,
      username: matched.username,
      email: matched.email,
      isGuest: false
    });

    els.loginForm.reset();
    showToast(`Berhasil masuk sebagai ${matched.fullName}.`);
  }

  function handleGuestLogin() {
    startSession({
      userId: "guest_demo",
      fullName: "Mahasiswa Demo",
      username: "DEMO-TAMU",
      email: "tamu@porsikating.id",
      isGuest: true
    });
    showToast("Masuk dengan akun Tamu (Demo). Silakan uji semua fitur!");
  }

  function startSession(sessionData) {
    currentSession = sessionData;
    writeStorage(STORAGE_KEYS.SESSION, currentSession);
    loadUserState(currentSession.userId);
    renderAppAccess();
  }

  function handleLogout() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    currentSession = null;
    currentPlan = null;
    loggedSlotsInPlan.clear();
    document.body.classList.remove("survival-active");
    renderAppAccess();
    showToast("Kamu telah logout dari PORSIKATING.");
  }

  function renderAppAccess() {
    const savedSession = readStorage(STORAGE_KEYS.SESSION, null);
    if (!savedSession || !savedSession.userId) {
      currentSession = null;
      els.authView.hidden = false;
      els.dashboardView.hidden = true;
      return;
    }

    currentSession = savedSession;
    loadUserState(currentSession.userId);

    els.authView.hidden = true;
    els.dashboardView.hidden = false;

    els.headerUserName.textContent = currentSession.fullName;
    els.headerUserMeta.textContent = currentSession.isGuest
      ? "Mode Demo / Penguji"
      : `NIM: ${currentSession.username}`;

    els.inputSaldo.value = userState.saldo;
    els.inputDays.value = userState.daysLeft;

    switchDashboardSection("planner");
    recalculateAndRenderPlan(false);
    renderCatalog();
    renderTracker();
  }

  // ==================== NAVIGATION ====================
  function switchDashboardSection(sectionKey) {
    Object.keys(els.sections).forEach((key) => {
      const isMatch = key === sectionKey;
      els.sections[key].hidden = !isMatch;
      els.sections[key].classList.toggle("active", isMatch);
    });

    els.navPills.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });

    els.mobileNavBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionKey);
    });
  }

  // ==================== GREEDY ALGORITHM & SURVIVAL LOGIC ====================
  function getDailyBudget() {
    const days = Math.max(1, Number(userState.daysLeft) || 1);
    const saldo = Math.max(0, Number(userState.saldo) || 0);
    return Math.floor(saldo / days);
  }

  /**
   * Menyusun 3 waktu makan dengan prioritas:
   * karbohidrat -> protein -> sayur -> pelengkap, lalu mengisi sampai target.
   */
  function generateGreedyMealPlan(dailyBudget, menuPool, isSurvival, seed = 0) {
    const slots = ["pagi", "siang", "malam"];
    const meals = { pagi: [], siang: [], malam: [] };

    if (dailyBudget <= 0 || menuPool.length === 0) {
      return {
        meals,
        totalCost: 0,
        totalCalories: 0,
        remainingDaily: dailyBudget
      };
    }

    // 1. Filter candidates based on mode
    const candidates = isSurvival
      ? menuPool.filter((m) => m.survivalFriendly || m.price <= 5000)
      : menuPool.slice();

    // 2. Compute Greedy metric
    const sorted = candidates
      .map((item, idx) => ({
        ...item,
        ratio: item.calories / Math.max(1, item.price),
        tieNoise: seed > 0 ? ((idx + seed * 3) % 5) * 0.001 : 0
      }))
      .sort((a, b) => {
        if (isSurvival) {
          if (a.price !== b.price) return a.price - b.price;
          return b.ratio - a.ratio;
        }
        const diff = (b.ratio + b.tieNoise) - (a.ratio + a.tieNoise);
        if (Math.abs(diff) > 0.0005) return diff;
        return a.price - b.price;
      });

    const rotateForSlot = (pool, slot) => {
      if (pool.length === 0 || seed === 0) return pool;
      const slotIndex = slots.indexOf(slot);
      const hashItem = (item) => {
        let hash = seed * 1009 + slotIndex * 917;
        const key = `${slot}:${item.id}`;
        for (let i = 0; i < key.length; i++) {
          hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
        }
        return hash;
      };
      const shuffled = [...pool].sort((a, b) => hashItem(a) - hashItem(b));
      const offset = (seed + slotIndex) % shuffled.length;
      return [
        ...shuffled.slice(offset),
        ...shuffled.slice(0, offset)
      ];
    };

    let remainingBudget = dailyBudget;
    let totalCalories = 0;

    const slotCalories = (slot) =>
      meals[slot].reduce((sum, item) => sum + item.calories, 0);

    // Helper to count how many times an item id appears across the whole day
    const countItemToday = (itemId) =>
      slots.reduce(
        (sum, s) => sum + meals[s].filter((i) => i.id === itemId).length,
        0
      );

    const canPick = (item, slot, enforceVariety) => {
      if (item.price > remainingBudget) return false;
      if (totalCalories + item.calories > CALORIE_MAX) return false;
      if (item.mealTimes && !item.mealTimes.includes(slot)) return false;
      if (meals[slot].some((i) => i.id === item.id)) return false;

      const repeatLimit =
        item.category === "Karbohidrat"
          ? 2
          : isSurvival
            ? Math.max(1, Number(item.repeatLimit) || 2)
            : 1;
      if (enforceVariety && countItemToday(item.id) >= repeatLimit) return false;

      const carbsInSlot = meals[slot].filter(
        (i) => i.category === "Karbohidrat"
      ).length;
      if (item.category === "Karbohidrat" && carbsInSlot >= 1) return false;

      return true;
    };

    const findForSlot = (slot, categoryGroup, enforceVariety = true) => {
      const isGroupMatch = (item) => {
        if (categoryGroup === "protein") {
          return item.category === "Lauk Nabati" || item.category === "Lauk Hewani";
        }
        if (categoryGroup === "vegetable") {
          return item.category === "Sayuran";
        }
        return item.category === categoryGroup;
      };

      return rotateForSlot(sorted, slot).find(
        (item) => isGroupMatch(item) && canPick(item, slot, enforceVariety)
      );
    };

    const addItem = (slot, item) => {
      if (!item) return false;
      meals[slot].push(item);
      remainingBudget -= item.price;
      totalCalories += item.calories;
      return true;
    };

    // Phase 1: satu karbohidrat per waktu makan
    const carbs = sorted.filter((item) => item.category === "Karbohidrat");
    const proteins = sorted.filter(
      (item) =>
        item.category === "Lauk Nabati" || item.category === "Lauk Hewani"
    );
    const minCarbPrice = carbs.length
      ? Math.min(...carbs.map((c) => c.price))
      : Infinity;
    const minProteinPrice = proteins.length
      ? Math.min(...proteins.map((p) => p.price))
      : 0;
    const carbBudgetCap = dailyBudget - minProteinPrice * slots.length;
    let allocatedCarbCost = 0;

    slots.forEach((slot, idx) => {
      const remainingSlotsAfterThis = slots.length - 1 - idx;
      const candidate = rotateForSlot(carbs, slot).find((c) => {
        if (!canPick(c, slot, true)) return false;
        const projectedCarbCost =
          allocatedCarbCost +
          c.price +
          remainingSlotsAfterThis * minCarbPrice;
        if (projectedCarbCost > carbBudgetCap) {
          return false;
        }
        return true;
      });
      if (addItem(slot, candidate)) {
        allocatedCarbCost += candidate.price;
      }
    });

    // Phase 2: pastikan tiap slot punya sumber protein
    slots.forEach((slot) => {
      addItem(slot, findForSlot(slot, "protein"));
    });

    // Phase 3: pastikan tiap slot punya sayuran bila budget memungkinkan
    slots.forEach((slot) => {
      addItem(slot, findForSlot(slot, "vegetable"));
    });

    // Phase 4: isi kalori sampai target dengan pilihan sehat dan beragam
    const fillPool = sorted.filter((item) => item.category !== "Karbohidrat");

    let guard = 0;
    while (totalCalories < CALORIE_IDEAL_STOP && guard < 30) {
      guard++;

      // Pick the meal slot with the fewest items (tie-breaker: lowest calories)
      const targetSlot = slots
        .slice()
        .sort((a, b) => {
          if (meals[a].length !== meals[b].length) {
            return meals[a].length - meals[b].length;
          }
          return slotCalories(a) - slotCalories(b);
        })[0];

      // Max 4 items per meal slot so meals stay realistic
      if (meals[targetSlot].length >= 4) break;

      const rotatedFillPool = rotateForSlot(fillPool, targetSlot);
      const candidate =
        rotatedFillPool.find((item) => canPick(item, targetSlot, true)) ||
        rotatedFillPool.find((item) => canPick(item, targetSlot, false));

      if (!candidate) break;
      addItem(targetSlot, candidate);
    }

    const totalCost = dailyBudget - remainingBudget;

    return {
      meals,
      totalCost,
      totalCalories,
      remainingDaily: remainingBudget
    };
  }

  function recalculateAndRenderPlan(resetSeed = true) {
    if (resetSeed) variationSeed = 0;
    loggedSlotsInPlan.clear();

    const dailyBudget = getDailyBudget();
    currentPlan = generateGreedyMealPlan(
      dailyBudget,
      menus,
      userState.survivalMode,
      variationSeed
    );

    renderSummaryAndSurvivalUI(dailyBudget);
    renderMealPlanOutput(dailyBudget, currentPlan);
  }

  // ==================== UI RENDERERS ====================
  function renderSummaryAndSurvivalUI(dailyBudget) {
    const todayKey = getTodayKey();
    const todayEntries = userState.history.filter((h) => h.dateKey === todayKey);
    const spentToday = todayEntries.reduce((sum, h) => sum + h.totalCost, 0);
    const caloriesToday = todayEntries.reduce((sum, h) => sum + h.totalCalories, 0);

    els.statSaldo.textContent = formatRupiah(userState.saldo);
    els.statDaysLabel.textContent = `Untuk ${userState.daysLeft} hari ke depan`;
    els.statDailyBudget.textContent = formatRupiah(dailyBudget);

    const isCritical = dailyBudget < SURVIVAL_THRESHOLD;
    if (dailyBudget === 0) {
      els.statBudgetStatus.textContent = "Saldo habis / Rp 0";
    } else if (isCritical) {
      els.statBudgetStatus.textContent = "Status Kritis (< Rp15.000/hr)";
    } else {
      els.statBudgetStatus.textContent = "Status Aman untuk 3x makan";
    }

    els.statSpentToday.textContent = formatRupiah(spentToday);
    els.statCaloriesToday.textContent = `${caloriesToday.toLocaleString("id-ID")} Kkal tercatat hari ini`;

    // Mode UI
    document.body.classList.toggle("survival-active", userState.survivalMode);

    if (userState.survivalMode) {
      els.statModeLabel.textContent = "Mode Survival";
      els.statModeLabel.className = "stat-value mode-survival";
      els.statModeNote.textContent = "Paket Ekstrem Hemat Tanggal Tua";
      els.btnSurvivalText.textContent = "Nonaktifkan Mode Survival";
      els.btnSurvivalMode.classList.add("is-active");
      els.greedyExplanation.innerHTML =
        "<strong>Mode Survival Aktif:</strong> Sistem tetap menyusun nasi/karbohidrat, protein, dan sayur dengan harga paling ekonomis agar saldo cukup bertahan sampai hari terakhir.";
      els.planSubtitle.textContent =
        "Paket darurat paling hemat untuk bertahan sampai kiriman tiba.";
    } else {
      els.statModeLabel.textContent = "Normal Greedy";
      els.statModeLabel.className = "stat-value mode-normal";
      els.statModeNote.textContent = "Prioritas Rasio Kalori/Rp";
      els.btnSurvivalText.textContent = "Aktifkan Mode Survival";
      els.btnSurvivalMode.classList.remove("is-active");
      els.greedyExplanation.innerHTML =
        "Sistem menyusun <strong>karbohidrat + protein + sayur</strong> untuk Pagi, Siang, dan Malam, lalu mengisi sisanya sampai target <strong>1.500–2.000 Kkal</strong> tanpa melewati budget harian.";
      els.planSubtitle.textContent =
        "Kombinasi Pagi, Siang & Malam hasil optimasi Greedy.";
    }

    // Survival Banner Visibility
    if (isCritical || userState.survivalMode) {
      els.survivalBanner.hidden = false;
      els.survivalBanner.classList.toggle("is-active", userState.survivalMode);

      if (userState.survivalMode) {
        els.survivalBannerTitle.textContent = "Mode Survival Tanggal Tua Aktif!";
        els.survivalBannerDesc.textContent = `Budget harian ${formatRupiah(dailyBudget)}/hari. Menampilkan kombinasi menu paling ekstrem & hemat untuk ${userState.daysLeft} hari ke depan.`;
        els.btnToggleSurvivalBanner.textContent = "Matikan Mode Survival";
      } else {
        els.survivalBannerTitle.textContent = "Peringatan Tanggal Tua!";
        els.survivalBannerDesc.textContent = `Budget harian kamu ${formatRupiah(dailyBudget)}/hari (< Rp15.000). Aktifkan Mode Survival untuk paket ekstrem hemat.`;
        els.btnToggleSurvivalBanner.textContent = "Aktifkan Mode Survival";
      }
    } else {
      els.survivalBanner.hidden = true;
    }
  }

  function renderMealPlanOutput(dailyBudget, plan) {
    els.recTotalCost.textContent = formatRupiah(plan.totalCost);
    els.recDailyRemaining.textContent = formatRupiah(plan.remainingDaily);
    els.recTotalCalories.textContent = `${plan.totalCalories.toLocaleString("id-ID")} Kkal`;

    // Calorie progress bar (target 1500 - 2000 Kkal)
    const pct = Math.min(100, Math.round((plan.totalCalories / CALORIE_MAX) * 100));
    els.calorieProgressBar.style.width = `${pct}%`;

    const isLow = plan.totalCalories < CALORIE_MIN;
    els.calorieProgressBar.classList.toggle("is-low", isLow);

    if (plan.totalCalories === 0) {
      els.calorieStatusBadge.textContent = "Budget Tidak Cukup";
      els.calorieStatusBadge.className = "badge badge-danger";
    } else if (plan.totalCalories >= CALORIE_MIN && plan.totalCalories <= CALORIE_MAX) {
      els.calorieStatusBadge.textContent = "Target Terpenuhi (Ideal)";
      els.calorieStatusBadge.className = "badge badge-success";
    } else if (plan.totalCalories < CALORIE_MIN) {
      els.calorieStatusBadge.textContent = "Di Bawah 1.500 Kkal (Maksimalkan Budget)";
      els.calorieStatusBadge.className = "badge badge-warning";
    } else {
      els.calorieStatusBadge.textContent = "Di Atas 2.000 Kkal";
      els.calorieStatusBadge.className = "badge badge-success";
    }

    const slotMeta = [
      { key: "pagi", title: "Makan Pagi", icon: "🌅" },
      { key: "siang", title: "Makan Siang", icon: "☀️" },
      { key: "malam", title: "Makan Malam", icon: "🌙" }
    ];

    els.mealCardsGrid.innerHTML = "";

    slotMeta.forEach(({ key, title, icon }) => {
      const items = plan.meals[key];
      const slotCost = items.reduce((s, i) => s + i.price, 0);
      const slotCal = items.reduce((s, i) => s + i.calories, 0);
      const isLogged = loggedSlotsInPlan.has(key);

      const card = document.createElement("article");
      card.className = "meal-card";

      const itemsMarkup =
        items.length > 0
          ? `<ul class="meal-items-list">
              ${items
                .map(
                  (item) => `
                  <li class="meal-item-row">
                    <div>
                      <span class="meal-item-name">${escapeHTML(item.name)}</span>
                      <span class="meal-item-cat">${escapeHTML(item.category)}</span>
                    </div>
                    <div class="meal-item-meta">
                      <span class="meal-item-price">${formatRupiah(item.price)}</span>
                      <span class="meal-item-cal">${item.calories} Kkal</span>
                    </div>
                  </li>`
                )
                .join("")}
            </ul>`
          : `<div class="meal-empty">
              Tidak ada menu dialokasikan untuk slot ini karena batas budget harian (${formatRupiah(dailyBudget)}).
            </div>`;

      const actionBtnMarkup =
        items.length > 0
          ? `<button
              type="button"
              class="btn ${isLogged ? "btn-outline" : "btn-primary"} btn-full btn-eat-slot"
              data-slot="${key}"
              ${isLogged ? "disabled" : ""}
            >
              ${isLogged ? "✓ Sudah Dicatat di Tracker" : "Pilih / Makan Menu Ini"}
            </button>`
          : "";

      card.innerHTML = `
        <div class="meal-card-head">
          <div class="meal-slot-title">
            <span aria-hidden="true">${icon}</span>
            <span>${title}</span>
          </div>
          <div class="meal-slot-totals">
            <strong>${formatRupiah(slotCost)}</strong>
            <span>${slotCal} Kkal</span>
          </div>
        </div>
        ${itemsMarkup}
        ${actionBtnMarkup}
      `;

      els.mealCardsGrid.appendChild(card);
    });
  }

  // ==================== CATALOG LOGIC ====================
  function renderCatalog() {
    const query = els.catalogSearch.value.trim().toLowerCase();
    const priceFilter = els.catalogPriceFilter.value;
    const categoryFilter = els.catalogCategoryFilter.value;
    const sortBy = els.catalogSort.value;

    let filtered = menus.filter((item) => {
      const matchQuery =
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      let matchPrice = true;
      if (priceFilter === "cheap") matchPrice = item.price <= 4000;
      else if (priceFilter === "mid") matchPrice = item.price > 4000 && item.price <= 7000;
      else if (priceFilter === "high") matchPrice = item.price > 7000;

      const matchCat = categoryFilter === "all" || item.category === categoryFilter;
      return matchQuery && matchPrice && matchCat;
    });

    filtered.sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "calories-desc") return b.calories - a.calories;
      // default: efficiency (calories per rupiah desc)
      return b.calories / b.price - a.calories / a.price;
    });

    els.catalogCount.textContent = `Menampilkan ${filtered.length} dari ${menus.length} menu warteg`;
    els.catalogGrid.innerHTML = "";

    if (filtered.length === 0) {
      els.catalogGrid.innerHTML =
        '<div class="empty-state">Tidak ada menu warteg yang cocok dengan pencarian atau filter kamu.</div>';
      return;
    }

    filtered.forEach((item) => {
      const kkalPer1000 = Math.round((item.calories / item.price) * 1000);
      const card = document.createElement("article");
      card.className = "catalog-item-card";
      card.innerHTML = `
        <div>
          <div class="catalog-item-top">
            <h3 class="catalog-item-name">${escapeHTML(item.name)}</h3>
            <span class="catalog-tag ${item.survivalFriendly ? "tag-survival" : ""}">
              ${item.survivalFriendly ? "Hemat" : escapeHTML(item.category)}
            </span>
          </div>
          <span class="catalog-ratio">${escapeHTML(item.category)} • Efisiensi: ${kkalPer1000} Kkal / Rp1.000</span>
        </div>

        <div class="catalog-item-stats">
          <span class="catalog-price">${formatRupiah(item.price)}</span>
          <span>🔥 ${item.calories} Kkal</span>
        </div>

        <button
          type="button"
          class="btn btn-outline btn-sm btn-full btn-eat-catalog"
          data-menu-id="${escapeHTML(item.id)}"
        >
          Pilih / Makan Menu Ini
        </button>
      `;
      els.catalogGrid.appendChild(card);
    });
  }

  function handleAddMenuSubmit(event) {
    event.preventDefault();

    const name = els.newMenuName.value.trim();
    const category = els.newMenuCategory.value;
    const price = Number(els.newMenuPrice.value);
    const calories = Number(els.newMenuCalories.value);

    if (!name || price < 500 || calories < 20) {
      showToast("Isi nama, harga (min Rp500), dan kalori dengan benar.", "error");
      return;
    }

    const newItem = {
      id: "m_custom_" + Date.now(),
      name,
      category,
      price,
      calories,
      survivalFriendly: price <= 5000
    };

    menus.push(newItem);
    writeStorage(STORAGE_KEYS.MENUS, menus);

    els.addMenuForm.reset();
    els.addMenuForm.hidden = true;
    renderCatalog();
    recalculateAndRenderPlan(false);
    showToast(`Menu "${name}" ditambahkan ke katalog!`);
  }

  // ==================== EXPENSE TRACKER LOGIC ====================
  function logExpense({ label, items, totalCost, totalCalories }) {
    if (totalCost > userState.saldo) {
      showToast(
        `Saldo tidak cukup! Sisa saldo ${formatRupiah(userState.saldo)}, butuh ${formatRupiah(totalCost)}.`,
        "warning"
      );
      return false;
    }

    userState.saldo -= totalCost;
    const entry = {
      id: "exp_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      timestamp: new Date().toISOString(),
      dateKey: getTodayKey(),
      label,
      items: items.map((i) => ({
        name: i.name,
        price: i.price,
        calories: i.calories
      })),
      totalCost,
      totalCalories
    };

    userState.history.unshift(entry);
    saveUserState();

    els.inputSaldo.value = userState.saldo;
    renderSummaryAndSurvivalUI(getDailyBudget());
    renderTracker();

    showToast(
      `Dicatat (${label}): -${formatRupiah(totalCost)} | +${totalCalories} Kkal`
    );
    return true;
  }

  function handleDeleteExpense(entryId) {
    const idx = userState.history.findIndex((h) => h.id === entryId);
    if (idx === -1) return;

    const [removed] = userState.history.splice(idx, 1);
    userState.saldo += removed.totalCost;
    saveUserState();

    els.inputSaldo.value = userState.saldo;
    recalculateAndRenderPlan(false);
    renderTracker();
    showToast(`Transaksi dihapus & saldo dikembalikan +${formatRupiah(removed.totalCost)}.`);
  }

  function handleClearHistory() {
    if (userState.history.length === 0) {
      showToast("Riwayat pengeluaran sudah kosong.", "warning");
      return;
    }
    userState.history = [];
    saveUserState();
    renderSummaryAndSurvivalUI(getDailyBudget());
    renderTracker();
    showToast("Semua riwayat pengeluaran telah dibersihkan.");
  }

  function renderTracker() {
    const history = userState.history;
    const totalSpent = history.reduce((sum, h) => sum + h.totalCost, 0);
    const totalCal = history.reduce((sum, h) => sum + h.totalCalories, 0);

    els.trackerTotalCount.textContent = `${history.length}x`;
    els.trackerTotalSpent.textContent = formatRupiah(totalSpent);
    els.trackerTotalCalories.textContent = `${totalCal.toLocaleString("id-ID")} Kkal`;

    els.trackerList.innerHTML = "";

    if (history.length === 0) {
      els.trackerList.innerHTML = `
        <div class="empty-state">
          Belum ada catatan makan. Pilih menu dari <strong>Kalkulator Menu</strong> atau <strong>Katalog Warteg</strong> untuk mulai mencatat pengeluaran.
        </div>
      `;
      return;
    }

    history.forEach((entry) => {
      const row = document.createElement("article");
      row.className = "tracker-entry";
      const itemNames = entry.items.map((i) => i.name).join(", ");

      row.innerHTML = `
        <div class="tracker-entry-main">
          <span class="tracker-entry-title">${escapeHTML(entry.label)}</span>
          <span class="tracker-entry-items">${escapeHTML(itemNames)}</span>
          <span class="tracker-entry-time">${escapeHTML(formatTimestamp(entry.timestamp))}</span>
        </div>
        <div class="tracker-entry-right">
          <div class="tracker-entry-cost">
            <strong>-${formatRupiah(entry.totalCost)}</strong>
            <span>+${entry.totalCalories} Kkal</span>
          </div>
          <button
            type="button"
            class="btn btn-outline btn-sm btn-refund-entry"
            data-entry-id="${escapeHTML(entry.id)}"
            title="Batalkan & kembalikan saldo"
          >
            Batal
          </button>
        </div>
      `;
      els.trackerList.appendChild(row);
    });
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Auth Tabs
    els.authTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
    });

    // Auth Forms
    els.registerForm.addEventListener("submit", handleRegister);
    els.loginForm.addEventListener("submit", handleLogin);
    els.btnGuestLogin.addEventListener("click", handleGuestLogin);
    els.btnLogout.addEventListener("click", handleLogout);

    // Navigation (Desktop & Mobile)
    [...els.navPills, ...els.mobileNavBtns].forEach((btn) => {
      btn.addEventListener("click", () => switchDashboardSection(btn.dataset.section));
    });

    // Calculator Form
    els.budgetForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const saldoVal = Math.max(0, Number(els.inputSaldo.value) || 0);
      const daysVal = Math.max(1, Number(els.inputDays.value) || 1);

      userState.saldo = saldoVal;
      userState.daysLeft = daysVal;
      saveUserState();

      recalculateAndRenderPlan(true);
      showToast("Menu Greedy berhasil dihitung ulang!");
    });

    // Quick Presets
    els.presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const saldo = Number(btn.dataset.presetSaldo);
        const days = Number(btn.dataset.presetDays);
        els.inputSaldo.value = saldo;
        els.inputDays.value = days;
        userState.saldo = saldo;
        userState.daysLeft = days;
        saveUserState();
        recalculateAndRenderPlan(true);
      });
    });

    // Survival Mode Toggle (Form button & Banner button)
    const toggleSurvival = () => {
      userState.survivalMode = !userState.survivalMode;
      saveUserState();
      recalculateAndRenderPlan(true);
      showToast(
        userState.survivalMode
          ? "Mode Survival diaktifkan! Menampilkan kombinasi paling hemat."
          : "Mode Survival dimatikan. Kembali ke Normal Greedy.",
        userState.survivalMode ? "warning" : "success"
      );
    };

    els.btnSurvivalMode.addEventListener("click", toggleSurvival);
    els.btnToggleSurvivalBanner.addEventListener("click", toggleSurvival);

    // Regenerate Variation
    els.btnRegenerate.addEventListener("click", () => {
      variationSeed += 1;
      recalculateAndRenderPlan(false);
      showToast("Kombinasi menu disusun ulang.");
    });

    // Choose / Eat Recommended Meal Slot
    els.mealCardsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-eat-slot");
      if (!btn || !currentPlan) return;

      const slot = btn.dataset.slot;
      const items = currentPlan.meals[slot];
      if (!items || items.length === 0) return;

      const slotLabels = {
        pagi: "Makan Pagi (Rekomendasi)",
        siang: "Makan Siang (Rekomendasi)",
        malam: "Makan Malam (Rekomendasi)"
      };

      const totalCost = items.reduce((s, i) => s + i.price, 0);
      const totalCalories = items.reduce((s, i) => s + i.calories, 0);

      const ok = logExpense({
        label: slotLabels[slot] || "Makan Harian",
        items,
        totalCost,
        totalCalories
      });

      if (ok) {
        loggedSlotsInPlan.add(slot);
        renderMealPlanOutput(getDailyBudget(), currentPlan);
      }
    });

    // Catalog Search, Filter, Sort
    [
      els.catalogSearch,
      els.catalogPriceFilter,
      els.catalogCategoryFilter,
      els.catalogSort
    ].forEach((control) => {
      control.addEventListener("input", renderCatalog);
      control.addEventListener("change", renderCatalog);
    });

    // Catalog Add Custom Menu
    els.btnToggleAddMenu.addEventListener("click", () => {
      els.addMenuForm.hidden = !els.addMenuForm.hidden;
    });
    els.btnCancelAddMenu.addEventListener("click", () => {
      els.addMenuForm.hidden = true;
    });
    els.addMenuForm.addEventListener("submit", handleAddMenuSubmit);

    // Eat Directly From Catalog
    els.catalogGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-eat-catalog");
      if (!btn) return;
      const item = menus.find((m) => m.id === btn.dataset.menuId);
      if (!item) return;

      logExpense({
        label: `Katalog: ${item.name}`,
        items: [item],
        totalCost: item.price,
        totalCalories: item.calories
      });
    });

    // Tracker Clear & Refund
    els.btnClearHistory.addEventListener("click", handleClearHistory);
    els.trackerList.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-refund-entry");
      if (!btn) return;
      handleDeleteExpense(btn.dataset.entryId);
    });
  }

  // ==================== BOOTSTRAP ====================
  document.addEventListener("DOMContentLoaded", () => {
    initMenus();
    bindEvents();
    renderAppAccess();
  });
})();
