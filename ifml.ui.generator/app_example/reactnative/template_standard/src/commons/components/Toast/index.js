import { Flex } from "native-base";
import React from "react";

const Toast = ({ children }) => {
  return (
    <Flex
      flexDir="row"
      bg="white"
      px="2"
      py="2"
      rounded="sm"
      gap="2"
      shadow="3"
    >
      {children}
    </Flex>
  );
};

export default Toast;
