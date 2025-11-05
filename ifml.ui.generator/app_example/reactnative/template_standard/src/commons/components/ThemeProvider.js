import React, { useCallback, useEffect, useState } from "react";
import { Platform, SafeAreaView, StatusBar, View } from "react-native";
import { NativeBaseProvider, extendTheme } from "native-base";
import * as SplashScreen from "expo-splash-screen";
import * as Font from "expo-font";
import axios from "axios";
import useAppearancePersistStore from "commons/appearance/useAppearancePersistStore";
import useAppearanceStore from "commons/appearance/useAppearanceStore";
import { generateThemeColor } from "commons/utils/generateThemeColor";
import environment from "commons/utils/environment";
import { INTERFACE_KITS } from "commons/constants/interface";
import { COLOR_THEMES } from "commons/constants/theme";
import { FONT_STYLES } from "./Typography/variants";

const ThemeProvider = ({ children }) => {
  const [isAppReady, setIsAppReady] = useState(false);
  const [theme, setTheme] = useState({});
  const [colorTheme, setColorTheme] = useState("");
  const setFontFamily = useAppearanceStore((state) => state.setFontFamily);
  const setInterfaceKit = useAppearanceStore((state) => state.setInterfaceKit);
  const { getAppearance, setAppearance } = useAppearancePersistStore();

  useEffect(() => {
    const initTheme = async () => {
      try {
        const appearance = await getAppearance();
        var interfaceKitName = appearance?.interfaceKit;
        var colorThemeName = appearance?.colorTheme;
        if (!colorThemeName || !interfaceKitName) {
          const res = await axios
            .get(`${environment.staticServerApi}/appearance`)
            .catch((e) => {
              console.error(e);
            });
          setAppearance(res?.data);
          interfaceKitName = res?.data?.interfaceKit || "donor";
          colorThemeName = res?.data?.colorTheme || "forest";
        }
        const interfaceKit = INTERFACE_KITS[interfaceKitName];
        setInterfaceKit(interfaceKit);
        setColorTheme(colorThemeName);
        const typography =
          FONT_STYLES[interfaceKit?.typography] ?? FONT_STYLES["poppins"];
        setFontFamily(typography?.name);
        await Font.loadAsync({ ...typography?.data });
        const themeData = generateThemeColor(COLOR_THEMES?.[colorThemeName]);
        const theme = extendTheme(themeData);
        setTheme(theme);
      } catch (e) {
        console.error(e);
      } finally {
        setIsAppReady(true);
      }
    };
    initTheme();
  }, []);

  const onLayoutRootView = useCallback(async () => {
    if (isAppReady) {
      await SplashScreen.hideAsync();
    }
  }, [isAppReady]);

  if (!isAppReady) {
    return;
  }

  return (
    <NativeBaseProvider theme={theme}>
      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: COLOR_THEMES?.[colorTheme]?.primary,
          paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
        }}
      >
        <View
          onLayout={onLayoutRootView}
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          {children}
        </View>
      </SafeAreaView>
    </NativeBaseProvider>
  );
};

export default ThemeProvider;
