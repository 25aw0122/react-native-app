import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
    screenOptions={{
      headerShown: false,
    }}
    />
  );
}//Expoが勝手に出す上の黒い index ヘッダーを消している。

