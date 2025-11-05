import environment from "commons/utils/environment";
import { Text } from "commons/components";
import { Flex } from "native-base";
import WebView from "react-native-webview";

const StaticPageDetail = ({ slug = "" }) => {
  const uri = environment?.rootApi ? `${environment?.rootApi}/${slug}` : "";

  if (!uri) {
    return <Text>Sorry, this page is currently unavailable</Text>;
  }

  return (
    <Flex flex={1}>
      <WebView
        source={{ uri: uri }}
        style={{
          marginTop: -64,
          marginBottom: -196,
        }}
        renderError={() => {
          return <Text>Sorry, this page is currently unavailable</Text>;
        }}
      />
    </Flex>
  );
};

export default StaticPageDetail;
