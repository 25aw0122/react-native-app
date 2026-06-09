import { preventScreenCaptureAsync, allowScreenCaptureAsync } from "expo-screen-capture";
import ScreenshotDetect from "react-native-screenshot-detect";
import { Platform, Alert } from "react-native";
import { useEffect } from "react";

// useEffectをHomeScreen内に追加
useEffect(() => {

    {Platform.OS === "ios" && (
  <ScreenshotDetect
    onScreenshot={() => {
      Alert.alert("注意", "スクリーンショットは禁止されています。");
    }}
  />
)}

  if (Platform.OS === "android") {
    // Androidは防止
    preventScreenCaptureAsync();
    return () => {
      allowScreenCaptureAsync();
    };
  }
}, []);