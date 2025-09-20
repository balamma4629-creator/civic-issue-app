import { Audio } from "expo-av";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import React, { useContext, useEffect, useRef, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ReportsContext } from "../context/ReportsContext";

export default function ReportScreen() {
  const { addReport } = useContext(ReportsContext);
  const scrollRef = useRef<ScrollView>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);

  const [recordingTitle, setRecordingTitle] = useState<Audio.Recording | null>(
    null
  );
  const [recordingDesc, setRecordingDesc] = useState<Audio.Recording | null>(
    null
  );
  const [recordingMain, setRecordingMain] = useState<Audio.Recording | null>(
    null
  );

  const [titleAudioUri, setTitleAudioUri] = useState<string | null>(null);
  const [descAudioUri, setDescAudioUri] = useState<string | null>(null);
  const [mainAudioUri, setMainAudioUri] = useState<string | null>(null);

  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [playingUri, setPlayingUri] = useState<string | null>(null);
  const [cantTypeMode, setCantTypeMode] = useState(false);

  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    return () => {
      if (sound) sound.unloadAsync().catch(() => {});
    };
  }, []);

  const handleGetLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") return;
    try {
      const loc = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    } catch {}
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") return;
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.7,
      });
      if (!result.canceled) setPhoto(result.assets[0].uri);
    } catch {}
  };

  async function startRecording(
    setRecording: (r: Audio.Recording | null) => void
  ) {
    const { status } = await Audio.requestPermissionsAsync();
    if (status !== "granted") return;
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: true,
      playsInSilentModeIOS: true,
    });
    const rec = await Audio.Recording.createAsync(
      Audio.RecordingOptionsPresets.HIGH_QUALITY
    );
    setRecording(rec.recording ?? (rec as any));
  }

  async function stopRecording(
    recording: Audio.Recording | null,
    setRecording: (r: Audio.Recording | null) => void,
    setUri: (u: string | null) => void
  ) {
    if (!recording) return;
    setRecording(null);
    await recording.stopAndUnloadAsync();
    const uri = recording.getURI();
    setUri(uri || null);
  }

  const playPauseAudio = async (uri: string | null) => {
    if (!uri) return;
    if (playingUri === uri && sound) {
      await sound.stopAsync();
      await sound.unloadAsync();
      setSound(null);
      setPlayingUri(null);
      return;
    }
    if (sound) {
      await sound.stopAsync().catch(() => {});
      await sound.unloadAsync().catch(() => {});
      setSound(null);
      setPlayingUri(null);
    }
    const { sound: newSound } = await Audio.Sound.createAsync({ uri });
    setSound(newSound);
    setPlayingUri(uri);
    await newSound.playAsync();
    newSound.setOnPlaybackStatusUpdate((status) => {
      if (status.didJustFinish) {
        newSound.unloadAsync().catch(() => {});
        setSound(null);
        setPlayingUri(null);
      }
    });
  };

  const canSubmit =
    !!photo &&
    !!location &&
    (description.trim().length > 0 ||
      title.trim().length > 0 ||
      titleAudioUri ||
      descAudioUri ||
      mainAudioUri);

  const computeTitle = () => {
    if (title.trim().length > 0) return title.trim();
    if (titleAudioUri)
      return `Voice Title (${new Date().toLocaleTimeString()})`;
    if (description.trim().length > 0) {
      const words = description.trim().split(/\s+/).slice(0, 6).join(" ");
      return words.length
        ? `${words}...`
        : `Report (${new Date().toLocaleTimeString()})`;
    }
    return `Voice Report (${new Date().toLocaleTimeString()})`;
  };

  const handleSubmit = () => {
    if (!canSubmit) return;

    const newReport: any = {
      id: Date.now().toString(),
      title: computeTitle(),
      description:
        description.trim() ||
        (descAudioUri ? "Voice description attached" : ""),
      location,
      photo,
      audio: { titleAudioUri, descAudioUri, mainAudioUri },
      status: "Pending",
      createdAt: new Date().toISOString(),
    };

    addReport(newReport);

    setTitle("");
    setDescription("");
    setLocation(null);
    setPhoto(null);
    setTitleAudioUri(null);
    setDescAudioUri(null);
    setMainAudioUri(null);
    setCantTypeMode(false);

    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 5000);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} ref={scrollRef}>
      {showMessage && (
        <View style={styles.successMessage}>
          <Text style={styles.successText}>
            ✅ Report submitted successfully!
          </Text>
        </View>
      )}
      <Text style={styles.heading}>Submit a Report</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.checkbox, cantTypeMode && styles.checkboxChecked]}
          onPress={() => setCantTypeMode((s) => !s)}
        >
          <Text style={styles.checkboxText}>{cantTypeMode ? "✓" : ""}</Text>
        </TouchableOpacity>
        <Text style={styles.checkboxLabel}>
          I can't type — I will use voice input
        </Text>
      </View>

      <Text style={styles.label}>
        Title {!cantTypeMode && <Text style={styles.optional}>(optional)</Text>}
      </Text>
      <TextInput
        style={[styles.input, cantTypeMode && styles.inputDisabled]}
        placeholder="Short title (optional)"
        value={title}
        onChangeText={setTitle}
        editable={!cantTypeMode}
      />
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.smallButton,
            recordingTitle ? styles.recording : styles.smallAction,
          ]}
          onPress={() =>
            recordingTitle
              ? stopRecording(
                  recordingTitle,
                  setRecordingTitle,
                  setTitleAudioUri
                )
              : startRecording(setRecordingTitle)
          }
        >
          <Text style={styles.smallText}>
            {recordingTitle ? "⏹ Stop" : "🎤 Record Title"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.smallAction}
          onPress={() => playPauseAudio(titleAudioUri)}
          disabled={!titleAudioUri}
        >
          <Text
            style={[styles.smallText, !titleAudioUri && styles.disabledText]}
          >
            {playingUri === titleAudioUri ? "⏸ Pause" : "▶ Play Title"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>
        Description <Text style={styles.required}>*</Text>
      </Text>
      <TextInput
        style={[
          styles.input,
          styles.textArea,
          cantTypeMode && styles.inputDisabled,
        ]}
        placeholder="Describe the issue (or use voice)"
        value={description}
        onChangeText={setDescription}
        editable={!cantTypeMode}
        multiline
      />
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.smallButton,
            recordingDesc ? styles.recording : styles.smallAction,
          ]}
          onPress={() =>
            recordingDesc
              ? stopRecording(recordingDesc, setRecordingDesc, setDescAudioUri)
              : startRecording(setRecordingDesc)
          }
        >
          <Text style={styles.smallText}>
            {recordingDesc ? "⏹ Stop" : "🎤 Record Description"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.smallAction}
          onPress={() => playPauseAudio(descAudioUri)}
          disabled={!descAudioUri}
        >
          <Text
            style={[styles.smallText, !descAudioUri && styles.disabledText]}
          >
            {playingUri === descAudioUri ? "⏸ Pause" : "▶ Play Description"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Voice Note (optional)</Text>
      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.smallButton,
            recordingMain ? styles.recording : styles.smallAction,
          ]}
          onPress={() =>
            recordingMain
              ? stopRecording(recordingMain, setRecordingMain, setMainAudioUri)
              : startRecording(setRecordingMain)
          }
        >
          <Text style={styles.smallText}>
            {recordingMain ? "⏹ Stop" : "🎤 Record Voice Note"}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.smallAction}
          onPress={() => playPauseAudio(mainAudioUri)}
          disabled={!mainAudioUri}
        >
          <Text
            style={[styles.smallText, !mainAudioUri && styles.disabledText]}
          >
            {playingUri === mainAudioUri ? "⏸ Pause" : "▶ Play Voice Note"}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>
        Location <Text style={styles.required}>*</Text>
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleGetLocation}>
        <Text style={styles.buttonText}>📍 Capture Location (required)</Text>
      </TouchableOpacity>
      {location && (
        <Text style={styles.info}>
          Lat: {location.latitude.toFixed(4)}, Lon:{" "}
          {location.longitude.toFixed(4)}
        </Text>
      )}

      <Text style={styles.label}>
        Photo <Text style={styles.required}>*</Text>
      </Text>
      <TouchableOpacity style={styles.button} onPress={handleTakePhoto}>
        <Text style={styles.buttonText}>📷 Capture Photo (required)</Text>
      </TouchableOpacity>
      {photo && <Image source={{ uri: photo }} style={styles.preview} />}

      <TouchableOpacity
        style={[styles.submitButton, !canSubmit && styles.submitDisabled]}
        onPress={handleSubmit}
        disabled={!canSubmit}
      >
        <Text style={styles.submitText}>
          {canSubmit ? "✅ Submit Report" : "Fill required fields to submit"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f0f4f8" },
  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 16,
    color: "#1a202c",
  },
  label: { fontSize: 16, fontWeight: "600", marginTop: 12, color: "#2d3748" },
  required: { color: "#e53e3e", fontWeight: "700" },
  optional: { color: "#718096", fontSize: 12, fontWeight: "400" },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e0",
    borderRadius: 12,
    padding: 12,
    marginTop: 8,
    backgroundColor: "#fff",
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  inputDisabled: { backgroundColor: "#e2e8f0", color: "#a0aec0" },
  textArea: { minHeight: 100, textAlignVertical: "top" },
  button: {
    marginTop: 10,
    backgroundColor: "#4c51bf",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  buttonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  preview: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#cbd5e0",
  },
  info: { marginTop: 8, color: "#4a5568", fontSize: 14 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    flexWrap: "wrap",
  },
  smallAction: {
    backgroundColor: "#ebf4ff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 8,
    marginTop: 5,
  },
  smallButton: {
    backgroundColor: "#5a67d8",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    marginRight: 8,
    marginTop: 5,
  },
  recording: { backgroundColor: "#f56565" },
  smallText: { color: "#1a202c", fontWeight: "600" },
  disabledText: { color: "#a0aec0" },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#718096",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  checkboxChecked: { backgroundColor: "#5a67d8", borderColor: "#5a67d8" },
  checkboxText: { color: "#fff", fontWeight: "700" },
  checkboxLabel: { fontSize: 15, alignSelf: "center", color: "#2d3748" },
  submitButton: {
    marginTop: 20,
    backgroundColor: "#38a169",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  submitDisabled: { backgroundColor: "#c6f6d5" },
  submitText: { color: "#fff", fontWeight: "800", fontSize: 16 },
  successMessage: {
    backgroundColor: "#48bb78",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
  },
  successText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 15,
  },
});
