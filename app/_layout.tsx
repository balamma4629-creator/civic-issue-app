import { Stack } from "expo-router";
import React from "react";
import { ReportsProvider } from "./context/ReportsContext";
import { UserProvider } from "./context/UserContext";

export default function RootLayout() {
  return (
    <UserProvider>
      <ReportsProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </ReportsProvider>
    </UserProvider>
  );
}
