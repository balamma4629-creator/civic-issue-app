import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import React, { useContext, useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { UserContext } from "./context/UserContext";

export default function ProfileSetup() {
  const { user, setUser } = useContext(UserContext);

  const [localFirstName, setLocalFirstName] = useState(user?.firstName || "");
  const [localLastName, setLocalLastName] = useState(user?.lastName || "");
  const [localPhoto, setLocalPhoto] = useState(
    user?.photo || "https://via.placeholder.com/150"
  );

  // Pick image from gallery
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) setLocalPhoto(result.assets[0].uri);
  };

  // Save profile and navigate
  const handleSaveProfile = () => {
    if (!localFirstName || !localLastName) {
      Alert.alert("Error", "Please fill in your name");
      return;
    }

    const updatedUser = {
      ...user,
      firstName: localFirstName,
      lastName: localLastName,
      photo: localPhoto,
    };

    setUser(updatedUser);

    Alert.alert("✅ Success", "Profile setup completed!", [
      {
        text: "OK",
        onPress: () => {
          router.replace("/(tabs)/report"); // Navigate to report inside (tabs)
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set Up Your Profile</Text>

      <TouchableOpacity style={styles.imageWrapper} onPress={pickImage}>
        <Image source={{ uri: localPhoto }} style={styles.profileImage} />
        <Text style={styles.changePhotoText}>Change Photo</Text>
      </TouchableOpacity>

      <TextInput
        placeholder="First Name"
        value={localFirstName}
        onChangeText={setLocalFirstName}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TextInput
        placeholder="Last Name"
        value={localLastName}
        onChangeText={setLocalLastName}
        style={styles.input}
        placeholderTextColor="#999"
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSaveProfile}>
        <Text style={styles.saveButtonText}>Save Profile</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#f0f4f8",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  imageWrapper: {
    alignItems: "center",
    marginBottom: 25,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: "#4A90E2",
  },
  changePhotoText: {
    color: "#4A90E2",
    marginTop: 10,
    fontWeight: "600",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 18,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: "#4A90E2",
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: "#4A90E2",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
