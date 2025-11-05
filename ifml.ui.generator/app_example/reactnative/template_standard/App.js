import RootDrawerScreen from "./src/RootDrawerScreen";
import * as SplashScreen from "expo-splash-screen";
import { AuthProvider } from "./src/commons/auth";
import ThemeProvider from "./src/commons/components/ThemeProvider";
import ToastProvider from "./src/commons/components/ToastProvider";

SplashScreen.preventAutoHideAsync();

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ToastProvider>
          <RootDrawerScreen />
        </ToastProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
