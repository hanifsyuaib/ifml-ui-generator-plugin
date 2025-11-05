import React, { useState } from "react";
import { Box, Flex } from "native-base";
import { Button, InputField, Text } from "commons/components";
import { useForm } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import AuthForgotPasswordTokenService from "commons/services/AuthForgotPasswordTokenService";
import AuthForgotPasswordService from "commons/services/AuthForgotPasswordService";
import { Alert } from "react-native";
import useAuth from "commons/auth";

const ForgotPasswordPage = () => {
  const navigation = useNavigation();
  const { isAuth } = useAuth();
  const [forgotPasswordToken, setForgotPasswordToken] = useState();
  const { control: emailControl, handleSubmit: handleSubmitEmail } = useForm();
  const { control: newPasswordControl, handleSubmit: handleSubmitNewPassword } =
    useForm();

  const requestForgotPasswordToken = async (data) => {
    const { data: response } = await AuthForgotPasswordTokenService.call(data);
    if (response) {
      setForgotPasswordToken(response.data?.forgotPasswordToken);
    }
  };

  const changePassword = async (data) => {
    data = { ...data, forgotPasswordToken };
    const response = await AuthForgotPasswordService.call(data);
    if (response["data"]) {
      Alert.alert("Berhasil mengganti password. Silakan login kembali.", [
        { text: "OK" },
      ]);
      navigation.navigate("/login");
    }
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
          Lupa Password
        </Text>
      </Box>
      {!forgotPasswordToken ? (
        <Flex
          key={"email"}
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
            control={emailControl}
            placeholder="Masukkan email"
          />
          <Text color="#242428B2">
            Masukkan email akun Anda untuk mengganti password.
          </Text>
          <Button onPress={handleSubmitEmail(requestForgotPasswordToken)}>
            <Text>SUBMIT</Text>
          </Button>
        </Flex>
      ) : (
        <Flex
          key={"password"}
          backgroundColor="white"
          w="full"
          p="8"
          shadow="2"
          rounded="2xl"
          gap="2"
        >
          <InputField
            name="password"
            type="password"
            label="Password"
            control={newPasswordControl}
            placeholder="Masukkan password"
          />
          <Text color="#242428B2">Masukkan password baru</Text>
          <Button onPress={handleSubmitNewPassword(changePassword)}>
            <Text>Ganti Password</Text>
          </Button>
        </Flex>
      )}
    </Box>
  );
};

export default ForgotPasswordPage;
