import { Center, Flex, IconButton } from "native-base";
import Brand from "../Brand";
import { MaterialIcons } from "@expo/vector-icons";

const Header = ({ handleOpenSidebar }) => {
  return (
    <Flex
      h="16"
      px="4"
      bg="custom.primary"
      flexDir={"row"}
      alignItems={"center"}
      justifyContent={"space-between"}
      shadow="5"
      zIndex="2"
    >
      <Brand color={"custom.primary-content"} />
      <Center w="12">
        <IconButton
          size={"lg"}
          colorScheme={"primary-content"}
          variant="ghost"
          _icon={{
            as: MaterialIcons,
            name: "menu",
          }}
          onPress={handleOpenSidebar}
        />
      </Center>
    </Flex>
  );
};

export default Header;
