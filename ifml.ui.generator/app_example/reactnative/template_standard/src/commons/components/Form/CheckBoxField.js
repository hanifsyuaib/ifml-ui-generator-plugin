import React, { forwardRef } from "react";
import { Checkbox, Flex } from "native-base";
import Text from "../Text";

const CheckBoxField = forwardRef(function CheckBoxField(props, ref) {
  const { label, value, onChange, checked } = props;

  return (
    <Flex flexDir={"row"} justifyContent={"space-between"} px="1" py="2">
      <Text color="#333333">{label}</Text>
      <Checkbox
        ref={ref}
        defaultIsChecked={checked}
        value={value}
        onChange={onChange}
      />
    </Flex>
  );
});

export default CheckBoxField;
