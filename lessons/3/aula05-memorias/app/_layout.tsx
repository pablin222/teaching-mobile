import { Stack } from "expo-router";
import { ColecaoProvider } from "../src/colecao";

export default function RootLayout() {
  return <ColecaoProvider><Stack screenOptions={{ headerShown: false }} /></ColecaoProvider>;
}
