import AsyncStorage from "@react-native-async-storage/async-storage";

const APPEARANCE_KEY = "appearance";

const useAppearancePersistStore = () => {
  const setAppearance = async (appearance) => {
    try {
      await AsyncStorage.setItem(APPEARANCE_KEY, JSON.stringify(appearance));
    } catch (e) {
      console.error(e);
    }
  };
  const getAppearance = async () => {
    try {
      const appearanceRaw = await AsyncStorage.getItem(APPEARANCE_KEY);
      const appearance = JSON.parse(appearanceRaw);
      return appearance;
    } catch (e) {
      console.error(e);
    }
  };

  return { getAppearance, setAppearance };
};

export default useAppearancePersistStore;
