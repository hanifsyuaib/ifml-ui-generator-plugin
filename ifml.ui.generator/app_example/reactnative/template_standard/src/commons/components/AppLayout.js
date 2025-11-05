import React, { useRef } from "react";
import { Flex, ScrollView } from "native-base";
import { Dimensions, SafeAreaView } from "react-native";
import { DrawerLayout } from "react-native-gesture-handler";

import Header from "./Navigation/Header";
import Sidebar from "./Navigation/Sidebar";
import { ConditionalWrapper } from "commons/utils/helper";

const AppLayout = ({ children, isStatic = false }) => {
  const drawerRef = useRef();

  const handleOpenSidebar = () => {
    drawerRef?.current?.openDrawer();
  };

  const handleCloseSidebar = () => {
    drawerRef?.current?.closeDrawer();
  };

  return (
    <DrawerLayout
      ref={drawerRef}
      drawerWidth={Dimensions.get("window").width * 0.75}
      drawerBackgroundColor="#FFF"
      drawerContainerStyle={{ flex: 1 }}
      renderNavigationView={() => (
        <Sidebar handleCloseSidebar={handleCloseSidebar} />
      )}
    >
      <Flex flex={1} backgroundColor="custom.base-200">
        <SafeAreaView style={{ flex: 1 }}>
          <Header handleOpenSidebar={handleOpenSidebar} />
          <ConditionalWrapper
            condition={!isStatic}
            wrapper={(wrapChildren) => <ScrollView>{wrapChildren}</ScrollView>}
          >
            <Flex flex={1}>{children}</Flex>
          </ConditionalWrapper>
        </SafeAreaView>
      </Flex>
    </DrawerLayout>
  );
};

export default AppLayout;
