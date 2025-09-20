import { Audio } from "expo-av";
import React, { useContext, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { ReportsContext } from "../context/ReportsContext";

const screenWidth = Dimensions.get("window").width;

export default function MyReportsScreen() {
  const { reports } = useContext(ReportsContext);
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [playingUri, setPlayingUri] = useState<string | null>(null);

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

  if (reports.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          You have not submitted any reports yet.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.scrollContainer}
      data={reports}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.reportCard}>
          <Text style={styles.reportTitle}>{item.title}</Text>
          {item.photo && (
            <Image
              source={{ uri: item.photo }}
              style={styles.photo}
              resizeMode="cover"
            />
          )}
          {item.location && (
            <Text style={styles.location}>
              📍 Lat: {item.location.latitude.toFixed(4)}, Lon:{" "}
              {item.location.longitude.toFixed(4)}
            </Text>
          )}
          {item.description ? (
            <Text style={styles.reportDesc}>{item.description}</Text>
          ) : null}

          {item.audio && (
            <View style={styles.audioContainer}>
              {item.audio.titleAudioUri && (
                <TouchableOpacity
                  style={styles.audioBtn}
                  onPress={() => playPauseAudio(item.audio.titleAudioUri)}
                >
                  <Text style={styles.audioText}>
                    {playingUri === item.audio.titleAudioUri
                      ? "⏸ Pause Title"
                      : "▶ Play Title Voice"}
                  </Text>
                </TouchableOpacity>
              )}
              {item.audio.descAudioUri && (
                <TouchableOpacity
                  style={styles.audioBtn}
                  onPress={() => playPauseAudio(item.audio.descAudioUri)}
                >
                  <Text style={styles.audioText}>
                    {playingUri === item.audio.descAudioUri
                      ? "⏸ Pause Desc"
                      : "▶ Play Desc Voice"}
                  </Text>
                </TouchableOpacity>
              )}
              {item.audio.mainAudioUri && (
                <TouchableOpacity
                  style={styles.audioBtn}
                  onPress={() => playPauseAudio(item.audio.mainAudioUri)}
                >
                  <Text style={styles.audioText}>
                    {playingUri === item.audio.mainAudioUri
                      ? "⏸ Pause Voice Note"
                      : "▶ Play Voice Note"}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          )}

          <Text style={styles.status}>Status: {item.status}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  scrollContainer: { paddingBottom: 40, paddingHorizontal: 15 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: { fontSize: 16, color: "gray", textAlign: "center" },
  reportCard: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 10,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  reportTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  photo: {
    width: "100%",
    height: screenWidth * 0.5, // Mobile-friendly height
    borderRadius: 10,
    marginVertical: 8,
    backgroundColor: "#f0f0f0",
  },
  location: { fontSize: 14, color: "#555", marginBottom: 5 },
  reportDesc: { fontSize: 14, color: "#555", marginBottom: 8 },
  audioContainer: { marginBottom: 5 },
  audioBtn: {
    backgroundColor: "#e6eefc",
    padding: 10,
    borderRadius: 8,
    marginTop: 5,
  },
  audioText: { color: "#4A90E2", fontWeight: "600" },
  status: { fontSize: 14, fontWeight: "600", color: "#28a745", marginTop: 5 },
});
