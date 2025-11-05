import React from "react";
import { Text as NBText } from "native-base";
import useAppearanceStore from "commons/appearance/useAppearanceStore";

const Text = ({ children, style, fontWeight = 400, isUpperCase, ...rest }) => {
  const fontFamily = useAppearanceStore((state) => state.fontFamily);
  const weight = fontWeight === 700 ? "700Bold" : "400Regular";

  return (
    <NBText
      style={{
        fontFamily: `${fontFamily}_${weight}`,
        ...style,
      }}
      {...rest}
    >
      {isUpperCase ? children?.toString().toUpperCase() : children}
    </NBText>
  );
};

export default Text;
