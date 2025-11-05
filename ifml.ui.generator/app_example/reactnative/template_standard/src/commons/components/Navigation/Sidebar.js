import MenuLink from "../MenuLink";
import {
  Box,
  Divider,
  Flex,
  Icon,
  PresenceTransition,
  ScrollView,
} from "native-base";
import Brand from "../Brand";
import useAuth from "commons/auth";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons } from "@expo/vector-icons";
import Text from "../Text";
import menus, { settingsMenu } from "menus";
import { useState } from "react";

const SidebarMenu = ({ menu, handleCloseSidebar }) => {
  const [showSubMenu, setshowSubMenu] = useState(false);
  const toggleDropdown = () => {
    setshowSubMenu(!showSubMenu);
  };

  if (menu?.subMenus) {
    return (
      <Box w="full">
        <MenuLink
          to={menu?.route}
          toggleDropdown={toggleDropdown}
          showSubMenu={showSubMenu}
        >
          {menu.label}
        </MenuLink>
        {showSubMenu && (
          <PresenceTransition
            visible={showSubMenu}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
              transition: {
                duration: 250,
              },
            }}
          >
            <Box ml="4" mb="4" display={showSubMenu ? "flex" : "none"}>
              {menu.subMenus.map((subMenu, idx) => (
                <SidebarMenu
                  menu={subMenu}
                  key={idx}
                  handleCloseSidebar={handleCloseSidebar}
                />
              ))}
            </Box>
          </PresenceTransition>
        )}
      </Box>
    );
  }
  return (
    <Box>
      <MenuLink to={menu?.route} handleCloseSidebar={handleCloseSidebar}>
        {menu.label}
      </MenuLink>
    </Box>
  );
};

const Sidebar = ({ handleCloseSidebar }) => {
  const { isAuth, logout, checkPermission } = useAuth();
  const navigation = useNavigation();

  const logoutUser = () => {
    logout();
    navigation.navigate("/");
  };

  const loginUser = () => {
    navigation.navigate("/login");
  };

  return (
    <Flex h="full" bgColor={"#FFFFFF"}>
      <Box mr="auto" p="4">
        <Brand />
      </Box>
      <Divider w="full" />
      <ScrollView>
        <Box p="4">
          <Box className="menu flex-1 p-4">
            {menus.map((menu, idx) => (
              <SidebarMenu
                menu={menu}
                key={idx}
                handleCloseSidebar={handleCloseSidebar}
              />
            ))}
            {checkPermission("administrator") &&
              settingsMenu.map((menu, idx) => (
                <SidebarMenu
                  menu={menu}
                  key={idx}
                  handleCloseSidebar={handleCloseSidebar}
                />
              ))}
          </Box>
        </Box>
      </ScrollView>
      <Box p="4" mt="auto">
        {isAuth ? (
          <Button
            onPress={logoutUser}
            customVariant="outline-danger"
            leftIcon={
              <Icon
                as={MaterialIcons}
                name="logout"
                color="custom.error"
                size={"5"}
                mr="1"
              />
            }
          >
            <Text fontWeight={700}>Keluar</Text>
          </Button>
        ) : (
          <Button variant={"primary"} onPress={loginUser}>
            <Text fontWeight={700}>Login</Text>
          </Button>
        )}
      </Box>
    </Flex>
  );
};

export default Sidebar;
