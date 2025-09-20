// app/dashboard.tsx
import { Link } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Dashboard() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 12 }}>Dashboard</Text>
      <Link href="/dashboard/report" asChild>
        <TouchableOpacity
          style={{
            padding: 12,
            backgroundColor: "#ff9500",
            borderRadius: 8,
            marginBottom: 8,
          }}
        >
          <Text style={{ color: "#fff" }}>Report an issue</Text>
        </TouchableOpacity>
      </Link>
      <Link href="/dashboard/myreports" asChild>
        <TouchableOpacity
          style={{
            padding: 12,
            backgroundColor: "#007AFF",
            borderRadius: 8,
            marginBottom: 8,
          }}
        >
          <Text style={{ color: "#fff" }}>My reports</Text>
        </TouchableOpacity>
      </Link>
      <Link href="/dashboard/map" asChild>
        <TouchableOpacity
          style={{
            padding: 12,
            backgroundColor: "#34C759",
            borderRadius: 8,
            marginBottom: 8,
          }}
        >
          <Text style={{ color: "#fff" }}>Map</Text>
        </TouchableOpacity>
      </Link>
      <Link href="/dashboard/settings" asChild>
        <TouchableOpacity
          style={{ padding: 12, backgroundColor: "#8e8e93", borderRadius: 8 }}
        >
          <Text style={{ color: "#fff" }}>Settings</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
