import DateTimePicker from "@react-native-community/datetimepicker";
import { Pressable } from "native-base";
import { useEffect, useState } from "react";
import { Platform, StyleSheet, TextInput } from "react-native";
import useAppearanceStore from "commons/appearance/useAppearanceStore";
import Text from "../Text";

const InputDateField = (props) => {
  const { onChange, placeholder, defaultValue, error } = props;
  const [date, setDate] = useState(null);
  const [dateStr, setDateStr] = useState("");
  const [show, setShow] = useState(false);
  const fontFamily = useAppearanceStore((state) => state.fontFamily);
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  const onDateChange = (event, selectedDate) => {
    setShow(false);
    let currentDate = new Date(selectedDate);
    currentDate.setHours(currentDate.getHours() + 7);
    setDate(currentDate);
    const dateStr = currentDate.toISOString().slice(0, 10);
    setDateStr(dateStr);
    onChange(dateStr);
  };

  const onDateChangeWeb = (newDate) => {
    setDateStr(newDate);
    onChange(newDate);
  };

  const showDatePicker = () => {
    if (Platform.OS === "android") {
      setShow(true);
    }
  };

  useEffect(() => {
    if (defaultValue) {
      const currentDate = new Date(defaultValue);
      setDate(currentDate);
      const dateStr = currentDate.toISOString().slice(0, 10);
      setDateStr(dateStr);
    }
  }, [defaultValue]);

  return Platform.OS === "android" ? (
    <Pressable style={styles.input(rounded)} onPress={showDatePicker}>
      {show && (
        <DateTimePicker
          value={date || new Date()}
          mode={"date"}
          onChange={onDateChange}
        />
      )}
      <Text
        color={date ? "#333333CC" : "#9CA3AE"}
        fontSize={16}
        isTruncated
        noOfLines={1}
      >
        {date ? dateStr : placeholder}
      </Text>
    </Pressable>
  ) : (
    <TextInput
      style={{
        ...styles.input(rounded, error),
        fontFamily: `${fontFamily}_400Regular`,
      }}
      placeholderTextColor="#9CA3AE"
      value={dateStr}
      onChangeText={onDateChangeWeb}
      placeholder={placeholder}
      defaultValue={defaultValue?.toString()}
    />
  );
};

const styles = StyleSheet.create({
  input: (rounded, error) => ({
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: !error ? "hsla(0, 0%, 20%, 0.2)" : "#dc2626",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: rounded && 8,
    height: 48,
    fontSize: 16,
    color: "hsla(0, 0%, 20%, 0.8)",
  }),
});

export default InputDateField;
