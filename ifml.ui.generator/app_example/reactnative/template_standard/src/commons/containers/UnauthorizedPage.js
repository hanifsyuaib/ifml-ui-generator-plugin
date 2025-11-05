import React from "react";
import { Box, Flex } from "native-base";
import { Button, Text } from "commons/components";
import UnauthorizedSvg from "commons/components/Svg/UnauthorizedSvg";
import { useNavigation } from "@react-navigation/native";

const UnauthorizedPage = () => {
  const navigation = useNavigation();

  return (
    <Flex h="full" p="6">
      <Box color={"custom.primary"}>
        <UnauthorizedSvg />
      </Box>
      <Text fontSize="md" textAlign="center">
        Mohon maaf, Anda tidak memiliki akses untuk mengunjungi halaman ini.
      </Text>
      <Box alignItems={"center"}>
        <Button mt="4" onPress={() => navigation.navigate("/")}>
          <Text fontSize="md">Kembali ke Beranda</Text>
        </Button>
      </Box>
    </Flex>
  );
};

export default UnauthorizedPage;
