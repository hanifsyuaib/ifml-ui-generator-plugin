import { useEffect, useRef, useState } from "react";
import { useToast } from "native-base";
import NetInfo from "@react-native-community/netinfo";
import { Text, Toast } from "commons/components";
import { MaterialIcons } from "@expo/vector-icons";
import { Ionicons } from "@expo/vector-icons";

const ToastProvider = ({ children }) => {
  const [isOnline, setIsOnline] = useState(true);
  const toast = useToast();
  const toastIdRef = useRef();

  useEffect(() => {
    if (isOnline) {
      if (toastIdRef.current) {
        toast.show({
          duration: 2000,
          render: () => (
            <Toast>
              <Ionicons name="md-checkmark-circle" size={20} color="#61D345" />
              <Text fontSize="md">Anda kembali online</Text>
            </Toast>
          ),
        });
        toast.close(toastIdRef.current);
      }
      return;
    }
    toastIdRef.current = toast.show({
      duration: null,
      render: () => (
        <Toast>
          <MaterialIcons name="wifi-off" size={18} />
          <Text fontSize="md">Anda sedang dalam mode offline</Text>
        </Toast>
      ),
    });
  }, [isOnline]);

  useEffect(() => {
    const unsubscribeNetInfo = NetInfo.addEventListener((state) => {
      setIsOnline(state.isConnected);
    });

    return () => unsubscribeNetInfo();
  }, []);

  return children;
};

export default ToastProvider;
