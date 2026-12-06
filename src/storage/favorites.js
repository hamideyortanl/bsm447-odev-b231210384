import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@bsm447_chess_daily_favorites';

export async function getFavorites() {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.log('Okuma hatası:', e);
    return [];
  }
}

export async function saveFavorites(list) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.log('Kaydetme hatası:', e);
  }
}