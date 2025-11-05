import useAppearanceStore from "commons/appearance/useAppearanceStore";
import { Box } from "native-base";
import React from "react";

const Detail = ({ children }) => {
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  return (
    <Box
      w="full"
      backgroundColor="white"
      shadow="3"
      rounded={rounded && "2xl"}
      p="8"
      gap="2"
    >
      {children}
    </Box>
  );
};

export default Detail;
