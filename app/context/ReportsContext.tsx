import React, { createContext, ReactNode, useState } from "react";

export type Report = {
  id: string;
  title: string;
  description: string;
  photo?: string;
  status: "Pending" | "In Progress" | "Resolved";
};

type ReportsContextType = {
  reports: Report[];
  addReport: (report: Report) => void;
  updateReportStatus: (id: string, status: Report["status"]) => void;
};

export const ReportsContext = createContext<ReportsContextType>({
  reports: [],
  addReport: () => {},
  updateReportStatus: () => {},
});

export const ReportsProvider = ({ children }: { children: ReactNode }) => {
  const [reports, setReports] = useState<Report[]>([]);

  const addReport = (report: Report) => {
    setReports((prev) => [...prev, report]);
  };

  const updateReportStatus = (id: string, status: Report["status"]) => {
    setReports((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  return (
    <ReportsContext.Provider value={{ reports, addReport, updateReportStatus }}>
      {children}
    </ReportsContext.Provider>
  );
};
