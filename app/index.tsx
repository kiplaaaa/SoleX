import { verifyPolyfills } from "./utils/verifySetup";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { useEffect } from "react";
import { transact, Web3MobileWallet} from "@solana-mobile/mobile-wallet-adapter-protocol-web3js";
import { PublicKey } from "@solana/web3.js";
export default function App() {
  useEffect(() => {
    const ready = verifyPolyfills();
    if (!ready) {
      console.error("Polyfills not loaded correctly!");
    }
  }, []);
  // ... rest of your app
  return (
    <View style= {styles.container}>
      <Text>Welcome Back</Text>
    </View>
  )
}
const styles = StyleSheet.create({
  container:
{
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
}})