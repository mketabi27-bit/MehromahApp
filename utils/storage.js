import * as SecureStore from 'expo-secure-store';

export const saveData = async (key, value) => {
  try {
    await SecureStore.setItemAsync(key, JSON.stringify(value));
  } catch (error) {
    console.log('Error saving data:', error);
  }
};

export const getData = async (key) => {
  try {
    const data = await SecureStore.getItemAsync(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log('Error getting data:', error);
    return null;
  }
};

export const removeData = async (key) => {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch (error) {
    console.log('Error removing data:', error);
  }
};