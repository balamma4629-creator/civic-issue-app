import { MaterialIcons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router"; // ✅ Added for navigation
import React, { useContext, useEffect, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { UserContext } from "../context/UserContext";

export default function SettingsScreen() {
  const { user, setUser, theme, setTheme } = useContext(UserContext);

  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [editableName, setEditableName] = useState("");
  const [editableLastName, setEditableLastName] = useState("");
  const [editablePhoto, setEditablePhoto] = useState("");
  const [editableEmail, setEditableEmail] = useState("");
  const [editablePhone, setEditablePhone] = useState("");
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    if (user) {
      setEditableName(user.firstName || "");
      setEditableLastName(user.lastName || "");
      setEditablePhoto(user.photo || "https://via.placeholder.com/150");
      setEditableEmail(user.email || "");
      setEditablePhone(user.phone || "");
      setLanguage(user.language || "English");
    }
  }, [user]);

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
    setIsEditing(false);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) setEditablePhoto(result.assets[0].uri);
  };

  const handleSaveAccount = async () => {
    if (!editableName || !editableEmail) {
      return Alert.alert("Error", "Name and Email cannot be empty");
    }
    const updatedUser = {
      ...user,
      firstName: editableName,
      lastName: editableLastName,
      photo: editablePhoto,
      email: editableEmail,
      phone: editablePhone,
      language,
    };
    setUser(updatedUser);
    Alert.alert("✅ Account updated successfully!");
    setIsEditing(false);
  };

  const handleThemeToggle = () =>
    setTheme(theme === "light" ? "dark" : "light");

  const languages = ["English", "Telugu", "Hindi"];
  const bgColor = theme === "light" ? "#f2f2f2" : "#121212";
  const cardColor = theme === "light" ? "#fff" : "#1e1e1e";
  const textColor = theme === "light" ? "#000" : "#fff";
  const subTextColor = theme === "light" ? "#555" : "#bbb";

  return (
    <ScrollView style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Profile Display */}
      <View style={[styles.profileCard, { backgroundColor: cardColor }]}>
        <Image source={{ uri: editablePhoto }} style={styles.profileImage} />
        <View style={{ marginLeft: 15 }}>
          <Text style={[styles.profileName, { color: textColor }]}>
            {editableName} {editableLastName}
          </Text>
          <Text style={{ color: subTextColor, fontSize: 14 }}>
            {editablePhone || "Tap Account to add phone"}
          </Text>
        </View>
      </View>

      {/* Menu Options */}
      <View style={styles.menuContainer}>
        {/* Account */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardColor }]}
          onPress={() => toggleSection("Account")}
        >
          <MaterialIcons name="person" size={22} color="#4CAF50" />
          <Text style={[styles.menuText, { color: textColor }]}>Account</Text>
        </TouchableOpacity>
        {expandedSection === "Account" && (
          <View style={[styles.sectionContent, { backgroundColor: cardColor }]}>
            {!isEditing ? (
              <>
                <Image
                  source={{ uri: editablePhoto }}
                  style={styles.accountPhoto}
                />
                <Text style={[styles.sectionText, { color: textColor }]}>
                  Name: {editableName} {editableLastName}
                </Text>
                <Text style={[styles.sectionText, { color: textColor }]}>
                  Email: {editableEmail}
                </Text>
                <Text style={[styles.sectionText, { color: textColor }]}>
                  Phone: {editablePhone}
                </Text>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => setIsEditing(true)}
                >
                  <Text style={styles.editButtonText}>Edit Profile</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <TouchableOpacity onPress={pickImage}>
                  <Image
                    source={{ uri: editablePhoto }}
                    style={styles.accountPhoto}
                  />
                  <Text style={{ color: "#2196F3", marginBottom: 10 }}>
                    Change Photo
                  </Text>
                </TouchableOpacity>
                <TextInput
                  placeholder="First Name"
                  placeholderTextColor={subTextColor}
                  style={[
                    styles.input,
                    { color: textColor, borderColor: subTextColor },
                  ]}
                  value={editableName}
                  onChangeText={setEditableName}
                />
                <TextInput
                  placeholder="Last Name"
                  placeholderTextColor={subTextColor}
                  style={[
                    styles.input,
                    { color: textColor, borderColor: subTextColor },
                  ]}
                  value={editableLastName}
                  onChangeText={setEditableLastName}
                />
                <TextInput
                  placeholder="Email"
                  placeholderTextColor={subTextColor}
                  style={[
                    styles.input,
                    { color: textColor, borderColor: subTextColor },
                  ]}
                  value={editableEmail}
                  onChangeText={setEditableEmail}
                />
                <TextInput
                  placeholder="Phone"
                  placeholderTextColor={subTextColor}
                  style={[
                    styles.input,
                    { color: textColor, borderColor: subTextColor },
                  ]}
                  value={editablePhone}
                  onChangeText={setEditablePhone}
                />
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSaveAccount}
                >
                  <Text style={styles.saveButtonText}>Save Changes</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        )}

        {/* Language */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardColor }]}
          onPress={() => toggleSection("Language")}
        >
          <MaterialIcons name="language" size={22} color="#2196F3" />
          <Text style={[styles.menuText, { color: textColor }]}>Language</Text>
        </TouchableOpacity>
        {expandedSection === "Language" && (
          <View style={[styles.sectionContent, { backgroundColor: cardColor }]}>
            {languages.map((lang) => (
              <TouchableOpacity key={lang} onPress={() => setLanguage(lang)}>
                <Text style={[styles.languageOption, { color: textColor }]}>
                  {language === lang ? "✅ " : ""} {lang}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Theme */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardColor }]}
          onPress={() => toggleSection("Theme")}
        >
          <MaterialIcons name="color-lens" size={22} color="#FF9800" />
          <Text style={[styles.menuText, { color: textColor }]}>Theme</Text>
        </TouchableOpacity>
        {expandedSection === "Theme" && (
          <View style={[styles.sectionContent, { backgroundColor: cardColor }]}>
            <View style={styles.row}>
              <Text style={{ color: textColor }}>Dark Mode</Text>
              <Switch
                value={theme === "dark"}
                onValueChange={handleThemeToggle}
              />
            </View>
          </View>
        )}

        {/* Help */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardColor }]}
          onPress={() => toggleSection("Help")}
        >
          <MaterialIcons name="help-outline" size={22} color="#9C27B0" />
          <Text style={[styles.menuText, { color: textColor }]}>
            Help & Contact
          </Text>
        </TouchableOpacity>
        {expandedSection === "Help" && (
          <View style={[styles.sectionContent, { backgroundColor: cardColor }]}>
            <Text style={{ color: textColor }}>Email: support@example.com</Text>
            <Text style={{ color: textColor }}>Contact: +91 1234567890</Text>
          </View>
        )}

        {/* About */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: cardColor }]}
          onPress={() => toggleSection("About")}
        >
          <MaterialIcons name="info-outline" size={22} color="#03A9F4" />
          <Text style={[styles.menuText, { color: textColor }]}>About Us</Text>
        </TouchableOpacity>
        {expandedSection === "About" && (
          <View style={[styles.sectionContent, { backgroundColor: cardColor }]}>
            <Text style={{ color: textColor }}>
              Civic Issue App v1.0 — Empowering citizens for a better city.
            </Text>
          </View>
        )}

        {/* Logout */}
        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: "#FF3B30" }]}
          onPress={() => {
            setUser(null); // existing logout logic
            router.push("/"); // navigate to index.tsx
          }}
        >
          <MaterialIcons name="logout" size={22} color="#fff" />
          <Text style={[styles.menuText, { color: "#fff" }]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    margin: 15,
    elevation: 3,
  },
  profileImage: { width: 70, height: 70, borderRadius: 35 },
  profileName: { fontSize: 20, fontWeight: "bold" },

  menuContainer: { marginHorizontal: 15 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 10,
    borderRadius: 12,
    elevation: 2,
  },
  menuText: { fontSize: 16, marginLeft: 10 },

  sectionContent: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  accountPhoto: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignSelf: "center",
    marginBottom: 10,
  },
  sectionText: { fontSize: 16, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  editButton: {
    backgroundColor: "#2196F3",
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  editButtonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  saveButton: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
  },
  saveButtonText: { color: "#fff", fontWeight: "bold", textAlign: "center" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  languageOption: { fontSize: 16, paddingVertical: 6 },
});
