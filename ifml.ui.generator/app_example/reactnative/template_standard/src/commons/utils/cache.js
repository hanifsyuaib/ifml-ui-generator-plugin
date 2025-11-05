import AsyncStorage from "@react-native-async-storage/async-storage";

const CACHE_KEY = "AppMobileCache_V1";

const cacheManager = () => {
  const key = CACHE_KEY;

  const getCache = async () => {
    try {
      const cacheRaw = await AsyncStorage.getItem(key);
      const cache = cacheRaw == null ? {} : JSON.parse(cacheRaw);
      return cache;
    } catch (error) {
      console.error(error);
    }
  };

  const getCacheById = async (id) => {
    const cache = await getCache();
    const result = cache?.[id];
    return result;
  };

  const addCache = async (id, value) => {
    try {
      let cache = await getCache();
      cache[id] = value;
      const newCache = JSON.stringify(cache);
      await AsyncStorage.setItem(key, newCache);
    } catch (error) {
      console.error(error);
    }
  };

  const clearCache = async () => {
    await AsyncStorage.removeItem(key);
  };

  return { getCache, getCacheById, addCache, clearCache };
};

export default cacheManager;
