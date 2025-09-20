import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Otp() {
  const [otp, setOtp] = useState("");
  const { type } = useLocalSearchParams();

  const handleVerify = () => {
    if (otp === "1234") {
      if (type === "signup") {
        router.replace("/create-password");
      } else if (type === "forgot") {
        router.replace("/reset-password");
      } else {
        router.replace("/(tabs)");
      }
    } else {
      Alert.alert("Error", "Invalid OTP");
    }
  };

  return (
    <ImageBackground
      source={require("../assets/background.jpeg")}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Enter OTP</Text>
        <TextInput
          placeholder="1234"
          value={otp}
          onChangeText={setOtp}
          keyboardType="number-pad"
          style={styles.input}
          maxLength={4}
        />
        <TouchableOpacity style={styles.button} onPress={handleVerify}>
          <Text style={styles.buttonText}>Verify OTP</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  title: { fontSize: 26, fontWeight: "bold", color: "#fff", marginBottom: 20 },
  input: {
    width: "50%",
    backgroundColor: "#fff",
    textAlign: "center",
    fontSize: 22,
    padding: 12,
    borderRadius: 8,
    marginVertical: 10,
  },
  button: {
    backgroundColor: "#2196F3",
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
