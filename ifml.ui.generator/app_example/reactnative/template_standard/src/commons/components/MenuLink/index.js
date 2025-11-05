import React from "react";
import Text from "../Text";
import Button from "../Button";
import { MaterialIcons } from "@expo/vector-icons";
import { Icon, PresenceTransition, Pressable } from "native-base";
import { useNavigation } from "@react-navigation/native";

const MenuLink = ({
  to,
  toggleDropdown,
  handleCloseSidebar,
  showSubMenu = false,
  children,
}) => {
  const navigation = useNavigation();

  if (to === "#") {
    return (
      <Pressable
        onPress={toggleDropdown}
        variant="ghost"
        colorScheme="neutral"
        minH="60"
        px="4"
        w="full"
        display="flex"
        flexDir="row"
        alignItems="center"
        justifyContent="space-between"
      >
        <Text fontSize="md">{children}</Text>
        <PresenceTransition
          visible={showSubMenu}
          animate={{
            rotate: "180deg",
            transition: {
              duration: 250,
            },
          }}
        >
          <Icon
            as={MaterialIcons}
            name={"keyboard-arrow-down"}
            color="black"
            size={"5"}
          />
        </PresenceTransition>
      </Pressable>
    );
  }

  return (
    <Button
      onPress={() => {
        handleCloseSidebar();
        navigation.navigate(to);
      }}
      py="0"
      customVariant="text"
      justifyContent="flex-start"
      isUpperCase={false}
    >
      <Text fontSize="md" fontWeight={400}>
        {children}
      </Text>
    </Button>
  );
};

export default MenuLink;
