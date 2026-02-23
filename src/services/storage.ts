import { Preferences } from '@capacitor/preferences';

const DOWNLOADS_KEY = 'zannime_downloads';
const HISTORY_KEY = 'zannime_history';
const FAVORITES_KEY = 'zannime_favorites';

export const saveDownload = async (download: any) => {
  try {
    const existingDownloads = await getDownloads();
    const newDownloads = [download, ...existingDownloads];
    await Preferences.set({ key: DOWNLOADS_KEY, value: JSON.stringify(newDownloads) });
    return true;
  } catch (error) {
    console.error('Error saving download:', error);
    return false;
  }
};

export const getDownloads = async () => {
  try {
    const { value } = await Preferences.get({ key: DOWNLOADS_KEY });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting downloads:', error);
    return [];
  }
};

export const removeDownload = async (id: string) => {
  try {
    const existingDownloads = await getDownloads();
    const newDownloads = existingDownloads.filter((item: any) => item.id !== id);
    await Preferences.set({ key: DOWNLOADS_KEY, value: JSON.stringify(newDownloads) });
    return true;
  } catch (error) {
    console.error('Error removing download:', error);
    return false;
  }
};

export const saveToHistory = async (history: any) => {
  try {
    const existingHistory = await getHistory();
    const newHistory = [history, ...existingHistory.filter((h: any) => h.id !== history.id)];
    await Preferences.set({ key: HISTORY_KEY, value: JSON.stringify(newHistory) });
    return true;
  } catch (error) {
    console.error('Error saving history:', error);
    return false;
  }
};

export const getHistory = async () => {
  try {
    const { value } = await Preferences.get({ key: HISTORY_KEY });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting history:', error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await Preferences.remove({ key: HISTORY_KEY });
    return true;
  } catch (error) {
    console.error('Error clearing history:', error);
    return false;
  }
};

export const addToFavorites = async (anime: any) => {
  try {
    const existingFavorites = await getFavorites();
    if (!existingFavorites.find((f: any) => f.id === anime.id)) {
      const newFavorites = [anime, ...existingFavorites];
      await Preferences.set({ key: FAVORITES_KEY, value: JSON.stringify(newFavorites) });
      return true;
    }
    return false;
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return false;
  }
};

export const getFavorites = async () => {
  try {
    const { value } = await Preferences.get({ key: FAVORITES_KEY });
    return value ? JSON.parse(value) : [];
  } catch (error) {
    console.error('Error getting favorites:', error);
    return [];
  }
};

export const removeFromFavorites = async (id: string) => {
  try {
    const existingFavorites = await getFavorites();
    const newFavorites = existingFavorites.filter((item: any) => item.id !== id);
    await Preferences.set({ key: FAVORITES_KEY, value: JSON.stringify(newFavorites) });
    return true;
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return false;
  }
};

export const isFavorite = async (id: string) => {
  try {
    const favorites = await getFavorites();
    return favorites.some((f: any) => f.id === id);
  } catch (error) {
    console.error('Error checking favorite:', error);
    return false;
  }
};
