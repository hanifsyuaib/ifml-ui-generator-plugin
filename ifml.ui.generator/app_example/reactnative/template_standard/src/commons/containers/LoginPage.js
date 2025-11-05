import React from "react";
import { Box, Divider, Flex, Pressable } from "native-base";
import { Button, InputField, Text } from "commons/components";
import { useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import useAuth from "commons/auth";

const LoginPage = () => {
  const { control, handleSubmit } = useForm();
  const navigation = useNavigation();
  const { isAuth, loginGoogle, loginPassword } = useAuth();

  const loginWithPassword = async (data) => {
    loginPassword(data);
  };

  if (isAuth) {
    return navigation.navigate("/");
  }

  return (
    <Box h="full" py="16" px="6">
      <Box w="full">
        <Text
          fontSize="36"
          mb="8"
          fontWeight={700}
          color="#333333"
          lineHeight="40"
        >
          Log in
        </Text>
      </Box>
      <Flex
        backgroundColor="white"
        w="full"
        p="8"
        shadow="3"
        rounded="2xl"
        gap="2"
      >
        <InputField
          name="email"
          type="email"
          label="Email"
          control={control}
          placeholder="Masukkan email"
        />
        <InputField
          name="password"
          type="password"
          label="Password"
          control={control}
          placeholder="Masukkan password"
        />
        <Flex alignItems="flex-end">
          <Pressable
            justifyContent="center"
            minH={8}
            onPress={() => navigation.navigate("/forgot-password")}
          >
            <Text fontWeight={700} color={"#333333"}>
              Lupa Password
            </Text>
          </Pressable>
        </Flex>
        <Button variant="primary" onPress={handleSubmit(loginWithPassword)}>
          <Text>MASUK</Text>
        </Button>
        <Flex
          mt="1"
          flexDir="row"
          alignItems={"center"}
          justifyContent="center"
        >
          <Text color="#242428B2">Belum punya akun?</Text>
          <Button
            customVariant="text-link"
            onPress={() => navigation.navigate("/register")}
          >
            <Text underline fontWeight={400}>
              Daftar
            </Text>
          </Button>
        </Flex>
        <Flex
          flexDir={"row"}
          my="4"
          justifyItems={"space-between"}
          alignItems="center"
        >
          <Divider w="30%" />
          <Text fontSize="md" w="40%" textAlign="center" color="#242428B2">
            atau
          </Text>
          <Divider w="30%" />
        </Flex>
        <Button colorScheme="neutral" onPress={loginGoogle}>
          <Text fontWeight={700} color="custom.neutral-content">
            Masuk dengan Google
          </Text>
        </Button>
      </Flex>
    </Box>
  );
};

export default LoginPage;
