import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


export function SandboxScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>React Native Sandbox</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});