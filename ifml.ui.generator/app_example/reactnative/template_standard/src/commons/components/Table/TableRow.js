import useAppearanceStore from "commons/appearance/useAppearanceStore";
import { isOdd } from "commons/utils/helper";
import { Flex } from "native-base";

const TableRow = ({
  children,
  index = 1,
  backgroundColor,
  compact,
  ...rest
}) => {
  const interfaceKit = useAppearanceStore((state) => state.interfaceKit);
  const isStyleOutline = interfaceKit?.table === "outline";

  return (
    <Flex
      flexDir={"row"}
      p={compact ? 2 : 4}
      gap={2}
      borderBottomWidth={isStyleOutline ? 1 : 0}
      borderColor={isStyleOutline && "#E5E7EB"}
      {...{
        backgroundColor: backgroundColor
          ? backgroundColor
          : !isStyleOutline && isOdd(index)
          ? "custom.base-200"
          : "custom.base-100",
      }}
      {...rest}
    >
      {children}
    </Flex>
  );
};

export default TableRow;
