import * as SecureStore from 'expo-secure-store';

class SecureStoreService {
  static async saveItem(key, value) {
    await SecureStore.setItemAsync(key, value);
  }

  static async updateItem(key, value) {
    await SecureStore.setItemAsync(key, value);
  }

  static async itemExists(key) {
    const value = await SecureStore.getItemAsync(key);
    return value !== null;
  }

  static async getItem(key) {
    return SecureStore.getItemAsync(key);
  }

  static async deleteItem(key) {
    await SecureStore.deleteItemAsync(key);
  }
}

export default SecureStoreService;
