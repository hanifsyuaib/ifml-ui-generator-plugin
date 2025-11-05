import { Flex, Modal as NBModal } from "native-base";
import Text from "../Text";

const Modal = ({ isShow, setShowModal, text, children }) => {
  return (
    <NBModal isOpen={isShow} onClose={() => setShowModal(false)}>
      <NBModal.Content maxWidth="400px" py={8}>
        <NBModal.Header borderBottomWidth={0}>
          <Text textAlign={"center"} fontSize="md">
            {text ? text : "Apakah anda yakin?"}
          </Text>
        </NBModal.Header>
        <NBModal.Body>
          <Flex
            flexDir={"row"}
            alignItems={"center"}
            justifyContent={"center"}
            gap={2}
          >
            {children}
          </Flex>
        </NBModal.Body>
      </NBModal.Content>
    </NBModal>
  );
};

export default Modal;
