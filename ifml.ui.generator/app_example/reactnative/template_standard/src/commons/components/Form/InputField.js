import useAppearanceStore from "commons/appearance/useAppearanceStore";
import { Box, Flex } from "native-base";
import React, { forwardRef } from "react";
import { StyleSheet, TextInput } from "react-native";
import Text from "../Text";
import InputDateField from "./InputDateField";
import { Controller } from "react-hook-form";

const InputField = (props) => {
  const {
    name,
    control,
    type,
    label,
    kit,
    rules,
    disabled = false,
    defaultValue,
    placeholder,
    isRequired,
    ...rest
  } = props;
  const fontFamily = useAppearanceStore((state) => state.fontFamily);
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
        <Box>
          {label && (
            <Flex flexDir={"row"} alignItems={"center"}>
              <Text px="1" py="2">
                {label}
              </Text>
              {isRequired && (
                <Text ml="1" color="red.600">
                  *
                </Text>
              )}
            </Flex>
          )}
          {type === "date" ? (
            <InputDateField
              onChange={onChange}
              fontFamily={fontFamily}
              placeholder={placeholder}
              error={error}
              {...props}
            />
          ) : (
            <TextInput
              style={{
                ...styles.input(disabled, rounded, error),
                fontFamily: `${fontFamily}_400Regular`,
              }}
              placeholderTextColor="#9CA3AE"
              {...(type === "password"
                ? { secureTextEntry: true }
                : type === "number"
                ? { keyboardType: "numeric" }
                : {})}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              editable={!disabled}
              placeholder={placeholder}
              defaultValue={defaultValue?.toString()}
              {...rest}
            />
          )}
          {error && <Text color="custom.error">{error.message}</Text>}
        </Box>
      )}
    />
  );
};

const styles = StyleSheet.create({
  input: (disabled, rounded, error) => ({
    backgroundColor: disabled ? "hsla(0, 0%, 20%, 0.2)" : "white",
    borderWidth: 1,
    borderColor: !error ? "hsla(0, 0%, 20%, 0.2)" : "#dc2626",
    paddingHorizontal: 16,
    borderRadius: rounded && 8,
    height: 48,
    fontSize: 16,
    color: "hsla(0, 0%, 20%, 0.8)",
  }),
});

export default InputField;
