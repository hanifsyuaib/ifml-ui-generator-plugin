import { Box } from "native-base";
import React from "react";
import Text from "../Text";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const Form = (props) => {
  const { title, children } = props;
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  return (
    <Box p="6">
      <Text
        fontSize="24"
        mb="6"
        fontWeight={700}
        color="#333333"
        lineHeight="32"
      >
        {title}
      </Text>
      <Box
        w="full"
        backgroundColor="white"
        shadow="3"
        rounded={rounded && "2xl"}
        p="8"
        gap="4"
      >
        {children}
      </Box>
    </Box>
  );
};

export default Form;
