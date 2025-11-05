import { useAuth } from ".";
import { useNavigation } from "@react-navigation/native";

function RequireAuth({ permissionNeeded, children }) {
  const { permissions, isAuth } = useAuth();
  const navigation = useNavigation();

  // user is not logged in
  if (!isAuth) {
    navigation.navigate("/login");
    return;
  }

  // user doesn't have any permission
  if (isAuth && !permissions) {
    navigation.navigate("/unauthorized");
    return;
  }

  // user doesn't have permission needed
  if (
    !permissions.includes(permissionNeeded) &&
    !permissions.includes("administrator")
  ) {
    navigation.navigate("/unauthorized");
    return;
  }

  return children;
}

export default RequireAuth;
