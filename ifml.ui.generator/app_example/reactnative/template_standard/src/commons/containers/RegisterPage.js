import React from "react";
import { Box, Divider, Flex } from "native-base";
import { Button, InputField, Text } from "commons/components";
import { useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import useAuth from "commons/auth";

const RegisterPage = () => {
  const { control, handleSubmit } = useForm();
  const navigation = useNavigation();
  const { loginGoogle, isAuth, registerPassword } = useAuth();

  const registerWithPassword = (data) => {
    registerPassword(data);
  };

  if (isAuth) {
    return navigation.navigate("/");
  }

  return (
    <Box h="full" py="16" px="6">
      <Box w="full">
        <Text
          fontSize="36"
          mb="2"
          fontWeight={700}
          color="#333333"
          lineHeight="40"
        >
          Daftar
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
          name="name"
          label="Nama Lengkap"
          control={control}
          placeholder="Masukkan nama lengkap Anda"
        />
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
        <Button variant="primary" onPress={handleSubmit(registerWithPassword)}>
          <Text>DAFTAR</Text>
        </Button>
        <Flex
          mt="1"
          flexDir="row"
          alignItems={"center"}
          justifyContent="center"
        >
          <Text color="#242428B2">Sudah punya akun?</Text>
          <Button
            customVariant="text-link"
            onPress={() => navigation.navigate("/login")}
          >
            <Text underline fontWeight={400}>
              Log in
            </Text>
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
};

export default RegisterPage;
