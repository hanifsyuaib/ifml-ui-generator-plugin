import { Box, Flex } from "native-base";
import React, { useState } from "react";
import Text from "../Text";
import { Platform, StyleSheet } from "react-native";
import Button from "../Button";
import * as DocumentPicker from "expo-document-picker";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const FileInputField = (props) => {
  const { label, onChange } = props;
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;
  const [file, setFile] = useState(null);

  const pickFile = async () => {
    let result = await DocumentPicker.getDocumentAsync({});
    if (result?.type !== "success") {
      return;
    }
    if (Platform.OS === "web") {
      setFile(result?.file);
      onChange(result?.file);
      return;
    }
    let newFile = {
      uri: result?.uri,
      name: result?.name,
      type: result?.mimeType,
    };
    setFile(newFile);
    onChange(newFile);
  };

  return (
    <Box>
      {label && (
        <Text px="1" py="2">
          {label}
        </Text>
      )}
      <Flex
        flexDirection={"row"}
        alignItems={"center"}
        style={styles.file(rounded)}
        overflow={"hidden"}
      >
        <Button isUpperCase onPress={pickFile} width={120} px={2}>
          <Text>Choose File</Text>
        </Button>
        <Text padding="2" isTruncated noOfLines={1}>
          {file ? file?.name : "No file chosen"}
        </Text>
      </Flex>
    </Box>
  );
};

const styles = StyleSheet.create({
  file: (rounded) => ({
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "hsla(0, 0%, 20%, 0.2)",
    borderRadius: rounded && 8,
    height: 48,
    fontSize: 16,
    color: "hsla(0, 0%, 20%, 0.8)",
  }),
});

export default FileInputField;
