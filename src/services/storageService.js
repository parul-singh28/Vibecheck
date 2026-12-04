import { INITIAL_WARDROBE } from '../data/curatedWardrobe';

const WARDROBE_KEY = 'avataar_wardrobe_v1';
const SAVED_OUTFITS_KEY = 'avataar_saved_outfits_v1';
const CALENDAR_PLANS_KEY = 'avataar_calendar_plans_v1';
const STYLE_PROFILE_KEY = 'avataar_style_profile_v1';
const GAP_STATUSES_KEY = 'avataar_gap_statuses_v1';
const THEME_KEY = 'avataar_theme_v1';

const INITIAL_SAVED_OUTFITS = [
  {
    id: 'saved-1',
    name: 'Boardroom Minimal',
    dateSaved: '2026-11-22',
    rating: 5,
    itemIds: ['top-1', 'bottom-1', 'outerwear-1', 'shoes-1', 'bag-1', 'jewel-1'],
    occasion: 'Formal Meeting',
    notes: 'Crisp poplin anchored by pleated flannel trousers and structured blazer.',
  },
  {
    id: 'saved-2',
    name: 'Weekend Campus & Studio',
    dateSaved: '2026-11-26',
    rating: 5,
    itemIds: ['top-5', 'bottom-2', 'shoes-2', 'bag-2'],
    occasion: 'Casual Outing',
    notes: 'Breton stripes with vintage denim and clean leather sneakers.',
  },
];

const INITIAL_CALENDAR_PLANS = [
  {
    id: 'plan-1',
    date: '2026-12-05',
    occasion: 'Product Design Review',
    outfitId: 'saved-1',
    itemIds: ['top-1', 'bottom-1', 'outerwear-1', 'shoes-1', 'bag-1'],
    notes: 'Full tailored suiting with laptop tote',
    isWorn: false,
  },
  {
    id: 'plan-2',
    date: '2026-12-06',
    occasion: 'Studio Coffee & Errands',
    outfitId: 'saved-2',
    itemIds: ['top-5', 'bottom-2', 'shoes-2', 'bag-2'],
    notes: 'Relaxed denim rotation',
    isWorn: false,
  },
  {
    id: 'plan-3',
    date: '2026-12-08',
    occasion: 'Family Dinner Celebration',
    outfitId: 'festive-1',
    itemIds: ['dress-2', 'scarf-1', 'jewel-1'],
    notes: 'Chanderi midi paired with tussar silk dupatta',
    isWorn: false,
  },
];

const INITIAL_STYLE_PROFILE = {
  name: 'Parul',
  role: 'Personal Wardrobe Studio',
  aesthetic: 'Modern Tailored Minimalist with Warm Neutral Accents',
  comfortPriority: 'Breathable natural fibers with structured silhouettes',
  formalityPreference: 3.5,
  ratingsHistory: [],
};

export const StorageService = {
  getTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch {
      return 'light';
    }
  },

  saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {}
  },

  getWardrobe() {
    try {
      const stored = localStorage.getItem(WARDROBE_KEY);
      if (stored !== null) return JSON.parse(stored);
      localStorage.setItem(WARDROBE_KEY, JSON.stringify(INITIAL_WARDROBE));
      return INITIAL_WARDROBE;
    } catch {
      return INITIAL_WARDROBE;
    }
  },

  saveWardrobe(items) {
    localStorage.setItem(WARDROBE_KEY, JSON.stringify(items));
  },

  addItem(item) {
    const updated = [item, ...StorageService.getWardrobe()];
    StorageService.saveWardrobe(updated);
    return updated;
  },

  updateItem(updatedItem) {
    const updated = StorageService.getWardrobe().map(item =>
      item.id === updatedItem.id ? updatedItem : item
    );
    StorageService.saveWardrobe(updated);
    return updated;
  },

  deleteItem(itemId) {
    const updated = StorageService.getWardrobe().filter(item => item.id !== itemId);
    StorageService.saveWardrobe(updated);
    return updated;
  },

  toggleLaundryStatus(itemId, newStatus) {
    const updated = StorageService.getWardrobe().map(item =>
      item.id === itemId ? { ...item, status: newStatus } : item
    );
    StorageService.saveWardrobe(updated);
    return updated;
  },

  logItemWorn(itemIds) {
    const today = new Date().toISOString().split('T')[0];
    const updated = StorageService.getWardrobe().map(item =>
      itemIds.includes(item.id)
        ? { ...item, wearCount: (item.wearCount || 0) + 1, lastWorn: today }
        : item
    );
    StorageService.saveWardrobe(updated);
    return updated;
  },

  getSavedOutfits() {
    try {
      const stored = localStorage.getItem(SAVED_OUTFITS_KEY);
      if (stored !== null) return JSON.parse(stored);
      localStorage.setItem(SAVED_OUTFITS_KEY, JSON.stringify(INITIAL_SAVED_OUTFITS));
      return INITIAL_SAVED_OUTFITS;
    } catch {
      return INITIAL_SAVED_OUTFITS;
    }
  },

  saveOutfit(outfit) {
    const updated = [outfit, ...StorageService.getSavedOutfits()];
    localStorage.setItem(SAVED_OUTFITS_KEY, JSON.stringify(updated));
    return updated;
  },

  getCalendarPlans() {
    try {
      const stored = localStorage.getItem(CALENDAR_PLANS_KEY);
      if (stored !== null) return JSON.parse(stored);
      localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(INITIAL_CALENDAR_PLANS));
      return INITIAL_CALENDAR_PLANS;
    } catch {
      return INITIAL_CALENDAR_PLANS;
    }
  },

  saveCalendarPlan(plan) {
    const updated = [plan, ...StorageService.getCalendarPlans()];
    localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(updated));
    return updated;
  },

  markPlanAsWorn(planId) {
    const plans = StorageService.getCalendarPlans();
    let wornIds = [];
    const updated = plans.map(p => {
      if (p.id === planId) {
        wornIds = p.itemIds || [];
        return { ...p, isWorn: true };
      }
      return p;
    });
    localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(updated));
    if (wornIds.length > 0) StorageService.logItemWorn(wornIds);
    return updated;
  },

  deleteCalendarPlan(planId) {
    const updated = StorageService.getCalendarPlans().filter(p => p.id !== planId);
    localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(updated));
    return updated;
  },

  getStyleProfile() {
    try {
      const stored = localStorage.getItem(STYLE_PROFILE_KEY);
      if (stored) return JSON.parse(stored);
      localStorage.setItem(STYLE_PROFILE_KEY, JSON.stringify(INITIAL_STYLE_PROFILE));
      return INITIAL_STYLE_PROFILE;
    } catch {
      return INITIAL_STYLE_PROFILE;
    }
  },

  saveStyleProfile(profile) {
    localStorage.setItem(STYLE_PROFILE_KEY, JSON.stringify(profile));
  },

  recordOutfitFeedback(outfit, liked, feedbackTag = '') {
    const profile = StorageService.getStyleProfile();
    const history = profile.ratingsHistory || [];
    history.push({
      date: new Date().toISOString(),
      outfitTitle: outfit.title || outfit.name,
      liked,
      feedbackTag,
      itemIds: (outfit.items || []).map(i => i.id),
    });
    profile.ratingsHistory = history;
    StorageService.saveStyleProfile(profile);
  },

  getGapStatuses() {
    try {
      const stored = localStorage.getItem(GAP_STATUSES_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  },

  setGapStatus(gapId, status) {
    const current = StorageService.getGapStatuses();
    current[gapId] = status;
    localStorage.setItem(GAP_STATUSES_KEY, JSON.stringify(current));
    return current;
  },

  loadSampleWardrobe() {
    localStorage.setItem(WARDROBE_KEY, JSON.stringify(INITIAL_WARDROBE));
    localStorage.setItem(SAVED_OUTFITS_KEY, JSON.stringify(INITIAL_SAVED_OUTFITS));
    localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(INITIAL_CALENDAR_PLANS));
    return INITIAL_WARDROBE;
  },

  clearWardrobe() {
    localStorage.setItem(WARDROBE_KEY, JSON.stringify([]));
    localStorage.setItem(SAVED_OUTFITS_KEY, JSON.stringify([]));
    localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify([]));
    localStorage.removeItem(GAP_STATUSES_KEY);
    return [];
  },

  exportFullData() {
    return JSON.stringify(
      {
        wardrobe: StorageService.getWardrobe(),
        savedOutfits: StorageService.getSavedOutfits(),
        calendarPlans: StorageService.getCalendarPlans(),
        styleProfile: StorageService.getStyleProfile(),
        gapStatuses: StorageService.getGapStatuses(),
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    );
  },

  importFullData(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      if (Array.isArray(data.wardrobe)) StorageService.saveWardrobe(data.wardrobe);
      if (Array.isArray(data.savedOutfits)) localStorage.setItem(SAVED_OUTFITS_KEY, JSON.stringify(data.savedOutfits));
      if (Array.isArray(data.calendarPlans)) localStorage.setItem(CALENDAR_PLANS_KEY, JSON.stringify(data.calendarPlans));
      if (data.styleProfile) StorageService.saveStyleProfile(data.styleProfile);
      if (data.gapStatuses) localStorage.setItem(GAP_STATUSES_KEY, JSON.stringify(data.gapStatuses));
      return true;
    } catch {
      return false;
    }
  },
};
