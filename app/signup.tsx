import { router } from "expo-router"; // <-- use router instead of navigation
import React, { useContext, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { UserContext } from "./context/UserContext";

export default function SignupScreen() {
  const { setUser, theme } = useContext(UserContext);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpVerified, setOtpVerified] = useState(false);

  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState<"Weak" | "Medium" | "Strong" | "">(
    ""
  );

  const bgColor = theme === "light" ? "#F9FAFB" : "#121212";
  const cardColor = theme === "light" ? "#fff" : "#1E1E1E";
  const textColor = theme === "light" ? "#111" : "#fff";
  const placeholder = theme === "light" ? "#666" : "#aaa";

  // --- OTP ---
  const handleSendOtp = () => {
    if (!phone) return;
    setOtpSent(true);
    alert("OTP sent to " + phone);
  };

  const handleVerifyOtp = () => {
    if (otp === "1234") {
      setOtpVerified(true);
      alert("OTP Verified ✅");
    } else {
      alert("Invalid OTP ❌");
    }
  };

  // --- Password strength logic ---
  const evaluateStrength = (pwd: string) => {
    if (!pwd) return "";
    let score = 0;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[!@#$%^&*]/.test(pwd)) score++;

    if (score <= 1) return "Weak";
    if (score === 2 || score === 3) return "Medium";
    return "Strong";
  };

  const handlePasswordChange = (pwd: string) => {
    setPassword(pwd);
    setStrength(evaluateStrength(pwd));
  };

  // --- Signup ---
  const handleSignup = () => {
    if (!otpVerified) {
      alert("Please verify OTP first");
      return;
    }
    if (strength !== "Strong") {
      alert("Password must be Strong before signup!");
      return;
    }

    setUser({ firstName, lastName, email, phone });

    // Navigate to ProfileSetup using Expo Router
    router.push("/profile-setup");
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.title, { color: textColor }]}>
          Create an Account
        </Text>

        {/* First Name */}
        <View style={styles.inputWrapper}>
          <Ionicons
            name="person-outline"
            size={20}
            color={placeholder}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="First Name"
            placeholderTextColor={placeholder}
            value={firstName}
            onChangeText={setFirstName}
          />
        </View>

        {/* Last Name */}
        <View style={styles.inputWrapper}>
          <Ionicons
            name="person-circle-outline"
            size={20}
            color={placeholder}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Last Name"
            placeholderTextColor={placeholder}
            value={lastName}
            onChangeText={setLastName}
          />
        </View>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <Ionicons
            name="mail-outline"
            size={20}
            color={placeholder}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Email"
            placeholderTextColor={placeholder}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Phone */}
        <View style={styles.inputWrapper}>
          <Ionicons
            name="call-outline"
            size={20}
            color={placeholder}
            style={styles.icon}
          />
          <TextInput
            style={[styles.input, { color: textColor }]}
            placeholder="Phone"
            placeholderTextColor={placeholder}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />
        </View>

        {!otpSent && (
          <TouchableOpacity style={styles.button} onPress={handleSendOtp}>
            <Text style={styles.buttonText}>Send OTP</Text>
          </TouchableOpacity>
        )}

        {otpSent && !otpVerified && (
          <>
            <View style={styles.inputWrapper}>
              <Ionicons
                name="key-outline"
                size={20}
                color={placeholder}
                style={styles.icon}
              />
              <TextInput
                style={[styles.input, { color: textColor }]}
                placeholder="Enter OTP"
                placeholderTextColor={placeholder}
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
              />
            </View>
            <TouchableOpacity style={styles.button} onPress={handleVerifyOtp}>
              <Text style={styles.buttonText}>Verify OTP</Text>
            </TouchableOpacity>
          </>
        )}

        {otpVerified && (
          <>
            <View style={styles.inputWrapper}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color={placeholder}
                style={styles.icon}
              />
              <TextInput
                style={[styles.input, { color: textColor }]}
                placeholder="Create Strong Password"
                placeholderTextColor={placeholder}
                value={password}
                onChangeText={handlePasswordChange}
                secureTextEntry
              />
            </View>

            {strength ? (
              <View style={styles.meterWrapper}>
                <View
                  style={[
                    styles.meterBar,
                    strength === "Weak" && {
                      backgroundColor: "red",
                      width: "33%",
                    },
                    strength === "Medium" && {
                      backgroundColor: "orange",
                      width: "66%",
                    },
                    strength === "Strong" && {
                      backgroundColor: "green",
                      width: "100%",
                    },
                  ]}
                />
                <Text
                  style={{
                    color: textColor,
                    marginTop: 4,
                    textAlign: "center",
                  }}
                >
                  {strength} Password
                </Text>
              </View>
            ) : null}

            <TouchableOpacity style={styles.button} onPress={handleSignup}>
              <Text style={styles.buttonText}>Sign Up</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={[styles.link, { color: "#3B82F6" }]}>
            Already have an account? Login
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  card: {
    margin: 20,
    padding: 25,
    borderRadius: 16,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 15,
  },
  icon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 10, fontSize: 16 },
  button: {
    backgroundColor: "#3B82F6",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },
  link: { marginTop: 15, textAlign: "center", fontSize: 14 },
  meterWrapper: { marginVertical: 10 },
  meterBar: { height: 8, borderRadius: 5 },
});
