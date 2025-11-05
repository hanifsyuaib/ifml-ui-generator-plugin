import { Box } from "native-base";

const Table = ({ children, ...rest }) => {
  return (
    <Box borderWidth={1} borderColor={"#E5E7EB"} {...rest}>
      {children}
    </Box>
  );
};

export default Table;
