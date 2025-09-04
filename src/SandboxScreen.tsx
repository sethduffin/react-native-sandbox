import LottieView from "lottie-react-native";
import { StyleSheet, Text, View } from "react-native";
import animationSource from './kyl-splash.json';
import { SafeAreaView } from "react-native-safe-area-context";

export function SandboxScreen() {
  return (
    <View style={styles.container}>
      <SafeAreaView>
        <Text style={styles.text}>React Native Sandbox</Text>
      </SafeAreaView>
      <LottieView
        source={animationSource}
        style={styles.animation}
        autoPlay
      />
    </View>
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
  animation: {
    ...StyleSheet.absoluteFillObject,
  }
});