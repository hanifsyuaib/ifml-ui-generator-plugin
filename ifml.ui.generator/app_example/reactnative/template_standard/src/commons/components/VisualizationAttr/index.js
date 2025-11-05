import { AspectRatio, Box, Flex } from "native-base";
import React from "react";
import { Image } from "react-native";
import Text from "../Text";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const VisualizationAttr = ({ label, content, isCurrency }) => {
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const rounded = interfaceKit?.rounded;

  const checkIsImage = (content) => {
    if (content.match(/\.(jpeg|jpg|gif|png)$/) != null) return true;
    return content.match(/(data:image)/) != null;
  };

  const formatCurrency = (children) => {
    return children.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + ",00";
  };

  const isImage = typeof content == "string" && checkIsImage(content);
  const isArray = content instanceof Array;

  return (
    <Box>
      {!isImage && (
        <Text py="2" px="1" color="#9ca3af">
          {label?.toUpperCase()}
        </Text>
      )}
      <Flex flexDir={"row"} w="full">
        {isImage ? (
          <Image
            source={{
              uri: content,
            }}
            style={{
              width: "100%",
              aspectRatio: 4 / 3,
              overflow: "hidden",
              borderRadius: 8,
            }}
          />
        ) : (
          <Text color="#333333" fontSize="md" lineHeight="28">
            {isCurrency
              ? `Rp ${formatCurrency(content)}`
              : isArray
              ? content.join(", ")
              : content}
          </Text>
        )}
      </Flex>
    </Box>
  );
};

export default VisualizationAttr;
