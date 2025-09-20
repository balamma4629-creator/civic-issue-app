import { router } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Terms() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Terms & Conditions</Text>
      <Text style={styles.text}>
        1. You must provide accurate and valid information.{"\n\n"}
        2. Your account credentials must be kept secure and confidential.
        {"\n\n"}
        3. You agree not to share your account with others.{"\n\n"}
        4. By creating an account, you consent to receive important updates.
        {"\n\n"}
        5. We are not responsible for data loss due to forgotten passwords.
        {"\n\n"}
        6. Misuse or fraudulent activity may result in account suspension.
        {"\n\n"}
        7. You agree to comply with all applicable laws and regulations.{"\n\n"}
        8. These Terms may be updated, and continued use implies acceptance.
        {"\n\n"}
      </Text>

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  text: { fontSize: 16, lineHeight: 22 },
  button: {
    marginTop: 20,
    backgroundColor: "#2196F3",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
