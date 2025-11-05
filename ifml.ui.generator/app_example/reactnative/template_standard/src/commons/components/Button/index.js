import React, { Children, cloneElement } from "react";
import { Button as NBButton } from "native-base";
import useAppearanceStore from "commons/appearance/useAppearanceStore";
import { BUTTON_VARIANTS } from "./variant";

const Button = ({
  disabled,
  children,
  color,
  style,
  minH = 12,
  px = 4,
  variant,
  customVariant = "solid-neutral",
  isUpperCase = true,
  isChildText = true,
  ...rest
}) => {
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const buttonVariant =
    BUTTON_VARIANTS[variant ? interfaceKit?.button[variant] : customVariant];
  const rounded = interfaceKit?.rounded;

  return (
    <NBButton
      minH={minH}
      px={px}
      rounded={rounded && "lg"}
      isDisabled={disabled}
      style={{
        ...style,
        ...(color
          ? { backgroundColor: color }
          : buttonVariant?.button?.color
          ? { backgroundColor: buttonVariant?.button?.color }
          : {}),
      }}
      {...buttonVariant?.button}
      {...rest}
    >
      {isChildText
        ? cloneElement(children, {
            isUpperCase: isUpperCase,
            fontWeight: children?.props?.fontWeight ?? 700,
            ...buttonVariant?.text,
          })
        : children}
    </NBButton>
  );
};

export default Button;
