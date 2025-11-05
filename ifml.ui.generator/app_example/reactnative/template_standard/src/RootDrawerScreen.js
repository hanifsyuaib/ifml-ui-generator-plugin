import { NavigationContainer } from "@react-navigation/native";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { GlobalRoutes } from "./routes";
import AppLayout from "commons/components/AppLayout";
import React from "react";

const Drawer = createDrawerNavigator();

const RootDrawerScreen = () => {
  const routes = GlobalRoutes();
  return (
    <NavigationContainer>
      <Drawer.Navigator
        useLegacyImplementation
        screenOptions={{ headerShown: false }}
        initialRouteName="/"
      >
        {routes?.map((route, idx) => (
          <Drawer.Screen key={idx} name={route?.path}>
            {() => (
              <AppLayout isStatic={route?.isStatic}>{route?.element}</AppLayout>
            )}
          </Drawer.Screen>
        ))}
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default RootDrawerScreen;
