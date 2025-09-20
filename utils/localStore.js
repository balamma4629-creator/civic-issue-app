import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveReportLocally = async (report) => {
  const existing = await AsyncStorage.getItem("reports");
  const reports = existing ? JSON.parse(existing) : [];
  reports.unshift(report);
  await AsyncStorage.setItem("reports", JSON.stringify(reports));
};

export const getLocalReports = async () => {
  const existing = await AsyncStorage.getItem("reports");
  return existing ? JSON.parse(existing) : [];
};
