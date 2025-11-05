import React from "react";
import { Flex } from "native-base";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const ListItem = ({ children }) => {
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  return (
    <Flex
      w="full"
      backgroundColor="custom.base-100"
      shadow="3"
      mb="6"
      rounded={rounded && "lg"}
      p="4"
      gap="2"
    >
      {children}
    </Flex>
  );
};

export default ListItem;
