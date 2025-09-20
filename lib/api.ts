// app/lib/api.ts

export interface Report {
  id: string;
  title: string;
  description: string;
  latitude: number;
  longitude: number;
}

export const getReports = async (): Promise<Report[]> => {
  // simulate delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  return [
    {
      id: "1",
      title: "Pothole on Main Street",
      description: "Large pothole near the traffic light",
      latitude: 28.6139,
      longitude: 77.209,
    },
    {
      id: "2",
      title: "Broken Street Light",
      description: "Street light not working near park",
      latitude: 28.6145,
      longitude: 77.21,
    },
    {
      id: "3",
      title: "Overflowing Trash Bin",
      description: "Garbage not collected for 3 days",
      latitude: 28.6128,
      longitude: 77.208,
    },
  ];
};
