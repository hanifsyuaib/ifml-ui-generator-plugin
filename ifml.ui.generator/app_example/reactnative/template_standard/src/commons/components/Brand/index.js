import React from "react";
import { useNavigation } from "@react-navigation/native";
import Text from "../Text";
import { Box } from "native-base";
import Button from "../Button";

const Brand = ({ color }) => {
  const navigation = useNavigation();
  return (
    <Box>
      <Button
        onPress={() => navigation.navigate("/")}
        customVariant="text"
        py="0"
        isUpperCase={false}
      >
        <Text fontSize="xl" fontWeight={700} {...(color && { color })}>
          BisaKita
        </Text>
      </Button>
    </Box>
  );
};

export default Brand;
