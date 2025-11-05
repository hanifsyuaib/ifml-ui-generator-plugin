import { useNavigation } from "@react-navigation/native";
import { Box, Center } from "native-base";
import React from "react";
import { ImageBackground, Dimensions } from "react-native";
import Button from "../Button";
import Text from "../Text";

const Hero = ({ banner }) => {
  const navigation = useNavigation();
  const { height, width } = Dimensions.get("window");

  return (
    <Box flex="1">
      <ImageBackground
        source={{
          uri: banner,
        }}
        resizeMode="cover"
        style={{
          width: width,
          height: height,
        }}
      >
        <Box
          position="absolute"
          w="full"
          h="full"
          backgroundColor="custom.neutral:alpha.60"
        />
        <Center flex={1}>
          <Center p={4}>
            <Text
              mb="5"
              fontSize="5xl"
              fontWeight={700}
              color={"custom.neutral-content"}
              textAlign="center"
              lineHeight="52"
            >
              Selamat Datang
            </Text>
            <Text mb="5" color={"custom.neutral-content"} fontSize="16">
              Yuk cari tahu lebih lanjut mengenai kami!
            </Text>
            <Button
              variant={"primary"}
              onPress={() => {
                navigation.navigate("/about");
              }}
            >
              <Text>TENTANG KAMI</Text>
            </Button>
          </Center>
        </Center>
      </ImageBackground>
    </Box>
  );
};

export default Hero;
