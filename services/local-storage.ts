import AsyncStorage from '@react-native-async-storage/async-storage';

export default class LocalStorage {
  constructor() {}

  static async set(key: string, value: any): Promise<void> {
    if (value === undefined || value === null) {
      await AsyncStorage.removeItem(key);
      return;
    }
    await AsyncStorage.setItem(key, JSON.stringify(value));
  }
  static async get(key: string): Promise<any> {
    const value = await AsyncStorage.getItem(key);
    if (value === null || value === undefined) return null;
    return JSON.parse(value);
  }
}
