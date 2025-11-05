import React, { forwardRef, useEffect, useState } from "react";
import { Box } from "native-base";
import CheckBoxField from "./CheckBoxField";
import { capitalize } from "commons/utils/capitalize";
import Text from "../Text";
import { Controller } from "react-hook-form";

const MultiSelectionComp = (props) => {
  const { options, onChange, defaultValue } = props;
  const [value, setValue] = useState();

  useEffect(() => {
    let tempDefaultValue = [];

    if (!defaultValue) {
      tempDefaultValue = options.map((item) => {
        return false;
      });
    } else {
      tempDefaultValue = defaultValue.split(",");
      let tempAllChecked = options.map((item) => {
        for (let i = 0; i < tempDefaultValue.length; i++) {
          if (item.id === parseInt(tempDefaultValue[i])) {
            return true;
          }
        }
        return false;
      });
      tempDefaultValue = tempAllChecked;
    }
    setValue(tempDefaultValue);
  }, []);

  useEffect(() => {
    if (value) {
      let valueMultiSelectionField = [];
      for (let i = 0; i < options.length; i++) {
        if (value[i]) {
          valueMultiSelectionField.push(options[i].id);
        }
      }
      valueMultiSelectionField = valueMultiSelectionField.join(",");
      onChange(valueMultiSelectionField);
    }
  }, [value]);

  const handleChange = (index, updatedCheck) => {
    let valueTemp = [...value];
    valueTemp[index] = updatedCheck;
    setValue(valueTemp);
  };

  return (
    options &&
    value !== undefined &&
    options.map((option, index) => (
      <CheckBoxField
        key={option.id}
        label={capitalize(option.name)}
        checked={value[index]}
        value={option.id}
        onChange={() => handleChange(index, !value[index])}
      />
    ))
  );
};

const MultiSelectionField = forwardRef((props, ref) => {
  const { name, control, label, options, rules, variant, defaultValue } = props;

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
            <Text
              px="1"
              py="2"
              isUpperCase
              fontWeight={700}
              fontSize="16"
              color="#333333CC"
            >
              {label}
            </Text>
          )}
          <MultiSelectionComp
            value={value}
            onChange={onChange}
            defaultValue={defaultValue}
            options={options}
            variant={variant}
          />
        </Box>
      )}
    />
  );
});

export default MultiSelectionField;
