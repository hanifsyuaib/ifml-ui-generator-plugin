import React, { createContext, useContext, useEffect, useState } from "react";
import tokenManager from "commons/utils/token";
import AuthLoginSocialService from "commons/services/AuthLoginSocialService";
import AuthLoginPwdService from "commons/services/AuthLoginPwdService";
import AuthRegisterPwdService from "commons/services/AuthRegisterPwdService";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { oauthClientId } from "commons/utils/oauth";

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [isAuth, setIsAuth] = useState(false);
  const [permissions, setPermissions] = useState(null);
  const { setToken, getToken, clearToken, isTokenExist } =
    tokenManager("token");
  const {
    setToken: setTokenKeepLogin,
    getTokenPayload: getTokenKeepLoginPayload,
    clearToken: clearTokenKeepLogin,
    isTokenExist: isTokenKeepLoginExist,
  } = tokenManager("token_keep_login");

  useEffect(() => {
    const initAuth = async () => {
      const tokenKeepLoginExist = await isTokenKeepLoginExist();
      const tokenExist = await isTokenExist();
      if (tokenKeepLoginExist && tokenExist) {
        const payload = await getTokenKeepLoginPayload();
        if (payload.email) {
          setIsAuth(true);
        }
        if (payload.permissions) {
          setPermissions(payload.permissions.split(","));
        }
      }
    };

    initAuth();
  }, []);

  const checkPermission = (permissionNeeded) => {
    if (permissions && isAuth) {
      if (permissionNeeded instanceof Array) {
        return permissions.some((r) => permissionNeeded.indexOf(r) >= 0);
      } else if (
        permissions.includes(permissionNeeded) ||
        permissions.includes("administrator")
      ) {
        return true;
      }
    }
    return false;
  };

  // GOOGLE Method

  const [googleRequest, googleResponse, googlePromptAsync] =
    Google.useAuthRequest({
      webClientId: oauthClientId.WEB,
      androidClientId: oauthClientId.ANDROID,
      expoClientId: oauthClientId.EXPO,
    });

  const loginGoogle = async () => {
    googlePromptAsync();
  };

  useEffect(() => {
    if (googleResponse?.type === "success") {
      loginGoogleHelper(googleResponse?.authentication?.accessToken);
    }
  }, [googleResponse]);

  const loginGoogleHelper = async (token) => {
    try {
      const response = await fetch(
        "https://www.googleapis.com/userinfo/v2/me",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const profile = await response.json();

      const data = await AuthLoginSocialService.call({
        email: profile?.email,
        name: profile?.name,
        social_id: profile?.id,
        social_token: token,
      });
      var status = data?.["status"];
      var allowedPermissions = data?.["data"]["data"]
        ? data?.["data"]["data"]["allowedPermissions"]
        : [];
      var tokenKeepLogin = data?.["data"]["data"]
        ? data?.["data"]["data"]["token_keep_login"]
        : [];
      if (status != 200) {
        return;
      }
      login(tokenKeepLogin, tokenKeepLogin);
      setPermissions(allowedPermissions);
    } catch (error) {
      console.error(error);
    }
  };

  // [END] GOOGLE Method

  const loginPassword = async (params) => {
    const response = await AuthLoginPwdService.call({
      email: params.email,
      password: params.password,
    });
    const status = response?.status;
    const data = response?.data?.data;
    const tokenId = data ? data?.token : [];
    const allowedPermissions = data ? data?.allowedPermissions : [];
    const tokenKeepLogin = data ? data?.token_keep_login : [];
    if (
      tokenId == [] ||
      !tokenId ||
      tokenKeepLogin == [] ||
      !tokenKeepLogin ||
      status != 200
    ) {
      return;
    }
    login(tokenId, tokenKeepLogin);
    setPermissions(allowedPermissions);
  };

  const registerPassword = async (params) => {
    const response = await AuthRegisterPwdService.call({
      name: params.name,
      email: params.email,
      password: params.password,
    });
    const status = response?.status;
    const data = response?.data?.data;
    const tokenId = data ? data?.token : [];
    const allowedPermissions = data ? data?.allowedPermissions : [];
    const tokenKeepLogin = data ? data?.token_keep_login : [];
    if (
      tokenId == [] ||
      !tokenId ||
      tokenKeepLogin == [] ||
      !tokenKeepLogin ||
      status != 200
    ) {
      return;
    }
    login(tokenId, tokenKeepLogin);
    setPermissions(allowedPermissions);
  };

  const login = (token, tokenKeepLogin, callback) => {
    setToken(token);
    if (tokenKeepLogin) {
      setTokenKeepLogin(tokenKeepLogin);
    }
    setIsAuth(true);
    if (callback) {
      callback();
    }
  };

  const logout = () => {
    clearToken();
    clearTokenKeepLogin();
    setIsAuth(false);
    setPermissions(null);
  };

  const value = {
    permissions,
    isAuth,
    loginPassword,
    registerPassword,
    login,
    loginGoogle,
    logout,
    checkPermission,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
};

export default useAuth;
