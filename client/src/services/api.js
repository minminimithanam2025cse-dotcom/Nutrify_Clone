
import { CURATED_FOODS, enrichFood } from '../data/curatedFoods';

// ==========================================
// API CONFIGURATION
// ==========================================

const BACKEND_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/+$/, '');

const API_BASE_URL = `${BACKEND_URL}/api`;

// ==========================================
// AUTH TOKEN
// ==========================================

export const getToken = () =>
  localStorage.getItem('nutrify_token') ||
  sessionStorage.getItem('nutrify_token');

export function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map(
          (c) =>
            '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        )
        .join('')
    );

    return JSON.parse(json);
  } catch {
    return null;
  }
}

// ==========================================
// DATE FORMATTING
// ==========================================

export function formatNutrifyDate(dateObj = new Date()) {
  const d = new Date(dateObj);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export function formatISODate(dateObj = new Date()) {
  const d = new Date(dateObj);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');

  return `${d.getFullYear()}-${m}-${day}`;
}

const isMongoId = (id) => /^[a-f\d]{24}$/i.test(String(id || ''));

// ==========================================
// USER LOCAL STORAGE
// ==========================================

const metaKey = (userId) => `nutrify_meta_${userId || 'guest'}`;

export function readUserMeta(userId) {
  try {
    const raw = localStorage.getItem(metaKey(userId));
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function writeUserMeta(userId, patch) {
  const current = readUserMeta(userId);
  const next = { ...current, ...patch };

  localStorage.setItem(metaKey(userId), JSON.stringify(next));

  return next;
}

// ==========================================
// COMMON API REQUEST
// ==========================================

async function rawRequest(path, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res;

  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
    });
  } catch (error) {
    throw new Error(
      `Unable to connect to Nutrify server. Check backend URL and server status. ${error.message}`
    );
  }

  const text = await res.text();

  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    const err = new Error(
      data?.message || `Request failed (${res.status})`
    );

    err.status = res.status;
    err.data = data;

    throw err;
  }

  return data;
}

// ==========================================
// API FUNCTIONS
// ==========================================

export const api = {

  // ========================================
  // AUTHENTICATION
  // ========================================

  async login({ email, password }) {
    const res = await rawRequest('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (!res?.Token) {
      throw new Error(res?.message || 'Login failed');
    }

    const decoded = decodeJwt(res.Token);
    const meta = readUserMeta(decoded?.id);

    const user = {
      id: decoded?.id,
      _id: decoded?.id,
      email: decoded?.email || email,
      role: decoded?.role || 'user',
      name: meta.name || (decoded?.email || email).split('@')[0],
      age: meta.age ?? 25,
      mobile: meta.mobile ?? '',
      height: meta.height ?? 170,
      weight: meta.weight ?? 65,
      avatar: meta.avatar || '/images/hero-bowl.jpg',
      bio: meta.bio || 'Nourishing mindfully every day.',
      dailyCalorieGoal: meta.dailyCalorieGoal ?? 2100,
      proteinGoal: meta.proteinGoal ?? 130,
      carbsGoal: meta.carbsGoal ?? 230,
      fatsGoal: meta.fatsGoal ?? 70,
      waterGoalMl: meta.waterGoalMl ?? 2500,
      dietaryPreferences:
        meta.dietaryPreferences || ['Balanced Whole Foods'],
      favourites: meta.favourites || [],
      notifications: meta.notifications || {
        mealReminders: true,
        hydrationAlerts: true,
        weeklyInsights: true,
      },
    };

    return { Token: res.Token, user };
  },

  async register(payload) {
    const body = {
      name: payload.name,
      email: payload.email,
      password: payload.password,
      age: Number(payload.age) || 25,
      mobile: payload.mobile || String(Date.now()).slice(-10),
      height: Number(payload.height) || 170,
      weight: Number(payload.weight) || 65,
      role: payload.role === 'admin' ? 'admin' : 'user',
    };

    await rawRequest('/users/register', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    const loginRes = await this.login({
      email: payload.email,
      password: payload.password,
    });

    writeUserMeta(loginRes.user.id, {
      name: body.name,
      age: body.age,
      mobile: body.mobile,
      height: body.height,
      weight: body.weight,
    });

    return {
      Token: loginRes.Token,
      user: {
        ...loginRes.user,
        name: body.name,
        age: body.age,
        mobile: body.mobile,
        height: body.height,
        weight: body.weight,
      },
    };
  },

  // ========================================
  // PROFILE
  // ========================================

  async getProfile() {
    const token = getToken();
    const decoded = decodeJwt(token);

    if (!decoded?.id) {
      throw new Error('Not authenticated');
    }

    const meta = readUserMeta(decoded.id);

    return {
      id: decoded.id,
      _id: decoded.id,
      email: decoded.email,
      role: decoded.role || 'user',
      name: meta.name || (decoded.email || 'Member').split('@')[0],
      age: meta.age ?? 25,
      mobile: meta.mobile ?? '',
      height: meta.height ?? 170,
      weight: meta.weight ?? 65,
      avatar: meta.avatar || '/images/hero-bowl.jpg',
      bio: meta.bio || 'Nourishing mindfully every day.',
      dailyCalorieGoal: meta.dailyCalorieGoal ?? 2100,
      proteinGoal: meta.proteinGoal ?? 130,
      carbsGoal: meta.carbsGoal ?? 230,
      fatsGoal: meta.fatsGoal ?? 70,
      waterGoalMl: meta.waterGoalMl ?? 2500,
      dietaryPreferences:
        meta.dietaryPreferences || ['Balanced Whole Foods'],
      favourites: meta.favourites || [],
      notifications: meta.notifications || {
        mealReminders: true,
        hydrationAlerts: true,
        weeklyInsights: true,
      },
    };
  },

  async updateProfile(userId, updates) {
    writeUserMeta(userId, updates);

    const updatedUser = await this.getProfile();

    return {
      message: 'Profile Updated Successfully',
      user: updatedUser,
    };
  },

  // ========================================
  // FOODS
  // ========================================

  async getShowcaseFoods() {
    const token = getToken();

    if (token) {
      try {
        const dbFoods = await rawRequest('/foods/getfoods');

        if (Array.isArray(dbFoods) && dbFoods.length > 0) {
          return dbFoods.map(enrichFood);
        }
      } catch {
        // Use curated food list as fallback
      }
    }

    return CURATED_FOODS;
  },

  async getShowcaseFoodById(id) {
    const list = await this.getShowcaseFoods();

    const found = list.find((f) => f._id === id);

    if (found) return found;

    const curated = CURATED_FOODS.find((f) => f._id === id);

    if (curated) return curated;

    throw new Error('Food item not found');
  },

  async searchFoods(name) {
    try {
      const res = await rawRequest(
        `/foods/getfoods/${encodeURIComponent(name)}`
      );

      if (Array.isArray(res) && res.length > 0) {
        return res.map(enrichFood);
      }
    } catch {
      // Search curated foods as fallback
    }

    return CURATED_FOODS.filter((f) =>
      f.name.toLowerCase().includes(name.toLowerCase())
    );
  },

  async addFood(payload) {
    return rawRequest('/foods/addNewfoods', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  // ========================================
  // FOOD TRACKING
  // ========================================

  async addFoodTrack({
    userId,
    food,
    foodId,
    mealType = 'Snacks',
    quantity = 1,
    date,
  }) {
    const isoDate =
      date && /^\d{4}-\d{2}-\d{2}$/.test(date)
        ? date
        : formatISODate(new Date());

    const nutrifyDate = formatNutrifyDate(
      new Date(isoDate + 'T12:00:00')
    );

    if (isMongoId(foodId)) {
      await rawRequest('/track/addfoodTrack', {
        method: 'POST',
        body: JSON.stringify({
          userId,
          foodId,
          quantity: Number(quantity),
          date: nutrifyDate,
        }),
      });
    } else {
      const meta = readUserMeta(userId);
      const localTracks = meta.localTracks || [];

      localTracks.unshift({
        _id: `local-${Date.now()}`,
        userId,
        foodId:
          food || CURATED_FOODS.find((f) => f._id === foodId),
        date: nutrifyDate,
        quantity: Number(quantity),
        mealType,
        createdAt: new Date().toISOString(),
      });

      writeUserMeta(userId, { localTracks });
    }

    const meta = readUserMeta(userId);
    const mealTags = meta.mealTags || {};

    mealTags[`${foodId}_${nutrifyDate}`] = mealType;

    writeUserMeta(userId, { mealTags });

    return { message: 'Data Added Successfully' };
  },

  async getTracksForDate(userId, isoDate) {
    const nutrifyDate = formatNutrifyDate(
      new Date(isoDate + 'T12:00:00')
    );

    const meta = readUserMeta(userId);
    const hiddenIds = new Set(meta.hiddenTrackIds || []);
    const mealTags = meta.mealTags || {};

    let backendTracks = [];

    try {
      const data = await rawRequest(
        `/track/myTrack/${userId}/${isoDate}`
      );

      if (Array.isArray(data)) {
        backendTracks = data
          .filter((t) => !hiddenIds.has(t._id))
          .map((t) => ({
            ...t,
            foodId: enrichFood(t.foodId),
            mealType:
              mealTags[`${t.foodId?._id}_${t.date}`] || 'Lunch',
          }));
      }
    } catch {
      // Continue with local tracking history
    }

    const localTracks = (meta.localTracks || []).filter(
      (t) =>
        t.date === nutrifyDate && !hiddenIds.has(t._id)
    );

    return [...localTracks, ...backendTracks];
  },

  async getTracksForLastDays(userId, numDays = 7) {
    const tasks = [];

    for (let i = 0; i < numDays; i++) {
      const d = new Date();

      d.setDate(d.getDate() - i);

      const iso = formatISODate(d);

      tasks.push(this.getTracksForDate(userId, iso));
    }

    const results = await Promise.all(tasks);

    return results.flat();
  },

  async removeTrackEntry(userId, trackId) {
    const meta = readUserMeta(userId);

    const localTracks = (meta.localTracks || []).filter(
      (t) => t._id !== trackId
    );

    const hiddenTrackIds = Array.from(
      new Set([...(meta.hiddenTrackIds || []), trackId])
    );

    writeUserMeta(userId, {
      localTracks,
      hiddenTrackIds,
    });
  },

  // ========================================
  // FAVOURITES
  // ========================================

  toggleFavourite(userId, foodId) {
    const meta = readUserMeta(userId);
    const current = meta.favourites || [];

    const exists = current.includes(foodId);

    const favourites = exists
      ? current.filter((id) => id !== foodId)
      : [...current, foodId];

    writeUserMeta(userId, { favourites });

    return {
      favourites,
      message: exists
        ? 'Removed from favourites'
        : 'Added to favourites',
    };
  },

  // ========================================
  // WATER & HABITS
  // ========================================

  getDailyLog(userId, nutrifyDate) {
    const meta = readUserMeta(userId);
    const logs = meta.dailyLogs || {};

    return (
      logs[nutrifyDate] || {
        date: nutrifyDate,
        waterMl: 0,
        habits: {},
      }
    );
  },

  getAllDailyLogs(userId) {
    const meta = readUserMeta(userId);

    return Object.values(meta.dailyLogs || {});
  },

  updateDailyLog(userId, nutrifyDate, patch) {
    const meta = readUserMeta(userId);
    const logs = meta.dailyLogs || {};

    const existing = logs[nutrifyDate] || {
      date: nutrifyDate,
      waterMl: 0,
      habits: {},
    };

    const next = {
      ...existing,
      ...(typeof patch.waterMl === 'number'
        ? { waterMl: Math.max(0, patch.waterMl) }
        : {}),
      habits: {
        ...(existing.habits || {}),
        ...(patch.habits || {}),
      },
    };

    writeUserMeta(userId, {
      dailyLogs: {
        ...logs,
        [nutrifyDate]: next,
      },
    });

    return next;
  },

  // ========================================
  // MEAL PLANNER
  // ========================================

  getMealPlan(userId) {
    const meta = readUserMeta(userId);

    return meta.mealPlan || null;
  },

  saveMealPlan(userId, days) {
    writeUserMeta(userId, { mealPlan: days });

    return {
      message: 'Meal plan saved successfully',
      days,
    };
  },
};

export default API_BASE_URL;
