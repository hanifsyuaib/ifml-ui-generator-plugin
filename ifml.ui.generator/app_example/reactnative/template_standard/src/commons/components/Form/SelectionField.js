import React, { forwardRef } from "react";
import { Picker } from "@react-native-picker/picker";
import { Controller } from "react-hook-form";
import { Box, Flex } from "native-base";
import Text from "../Text";
import { StyleSheet } from "react-native";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const SelectionField = forwardRef((props, ref) => {
  const {
    name,
    control,
    type,
    label,
    options,
    rules,
    placeholder,
    kit,
    defaultValue,
    ...rest
  } = props;
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      render={({
        field: { value, onChange, onBlur },
        fieldState: { error },
      }) => (
        <Box>
          {label && (
            <Text px="1" py="2">
              {label}
            </Text>
          )}
          <Flex style={styles.selectContainer(rounded)}>
            <Picker
              style={styles.select(rounded)}
              selectedValue={value}
              onValueChange={(itemValue, itemIndex) => {
                if (!itemValue) {
                  return;
                }
                onChange(itemValue);
              }}
            >
              <Picker.Item label={placeholder} value={""} />
              {options?.map((option, idx) => (
                <Picker.Item
                  key={idx}
                  label={option?.name}
                  value={option?.id}
                />
              ))}
            </Picker>
          </Flex>
          {error && <Text color="custom.error">{error.message}</Text>}
        </Box>
      )}
    />
  );
});

const styles = StyleSheet.create({
  selectContainer: (rounded) => ({
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: rounded && 8,
    height: 48,
  }),
  select: (rounded) => ({
    borderColor: "hsla(0, 0%, 20%, 0.2)",
    borderWidth: 1,
    borderRadius: rounded && 8,
    height: 46,
    fontSize: 16,
    color: "hsla(0, 0%, 20%, 0.8)",
  }),
});

export default SelectionField;
