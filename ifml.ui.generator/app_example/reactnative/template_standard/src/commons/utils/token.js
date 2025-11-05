import AsyncStorage from "@react-native-async-storage/async-storage";
import jwt_decode from "jwt-decode";

const tokenManager = (key = "token") => {
  const setToken = async (token) => {
    try {
      await AsyncStorage.setItem(key, token);
    } catch (error) {
      console.error(error);
    }
  };

  const getToken = async () => {
    try {
      let result = await AsyncStorage.getItem(key);
      return result;
    } catch (error) {
      console.error(error);
    }
  };

  const clearToken = async () => {
    await AsyncStorage.removeItem(key);
  };

  const getTokenPayload = async () => {
    const token = await getToken();
    const decoded = jwt_decode(token);
    return decoded;
  };

  const isTokenExist = async () => {
    const token = await getToken();
    if (!token || token === "") {
      return false;
    }
    const payload = await getTokenPayload();
    if (!payload) {
      return false;
    }
    return true;
  };

  return { getToken, setToken, clearToken, getTokenPayload, isTokenExist };
};

export default tokenManager;
