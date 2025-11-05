import { Flex } from "native-base";
import React from "react";
import { Image } from "react-native";
import Text from "../Text";

const TableCell = ({ isCurrency, isHeading, compact, children, level }) => {
  const formatCurrency = (children) => {
    const amount = parseInt(children);
    if (Number.isNaN(amount)) return "";
    const format = new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      currencyDisplay: "code",
    })
      .format(amount < 0 ? -amount : amount)
      .replace("IDR", "");
    return amount < 0 ? `(${format})` : format;
  };

  const checkIsImage = (children) => {
    if (children.match(/\.(jpeg|jpg|gif|png)$/) != null) return true;
    return children.match(/(data:image)/) != null;
  };
  const isImage = typeof children == "string" && checkIsImage(children);
  const isArray = children instanceof Array;

  return (
    <Flex
      flex={1}
      flexDir={"row"}
      justifyContent={"space-between"}
      alignSelf={"center"}
      w={200}
    >{isImage ? (
      <Image
        source={{
          uri: children,
        }}
        style={{
          width: "100%",
          aspectRatio: 4 / 3,
          overflow: "hidden",
          borderRadius: 8,
        }}
      />
    ) : (
      <>
        {isCurrency && !isHeading && (
          <Text fontSize={compact ? "sm" : "md"} color="#333333CC">
            Rp
          </Text>
        )}
        <Text
          fontSize={compact ? "sm" : isHeading ? "xs" : "md"}
          fontWeight={isHeading ? 700 : 400}
          color="#333333CC"
          style={{
            textAlign: isCurrency && !isHeading ? "right" : "left",
            width: 1,
            flex: 1,
          }}
          paddingLeft={level ? parseInt(level) * 4 : 0}
        >
          {isCurrency && !isHeading
            ? formatCurrency(children)
            : isArray
              ? children.join(", ")
              : isHeading
                ? children?.toString().toUpperCase()
                : children}
        </Text>
      </>
    )}
    </Flex>
  );
};

export default TableCell;
