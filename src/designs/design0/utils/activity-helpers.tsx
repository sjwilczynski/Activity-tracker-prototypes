import { Footprints, Waves, Bike, Dribbble, Sun, Mountain, Activity } from "lucide-react";

export const activityIcons: Record<string, React.ReactNode> = {
  jogging: <Footprints className="size-4" />,
  swimming: <Waves className="size-4" />,
  cycling: <Bike className="size-4" />,
  football: <Dribbble className="size-4" />,
  yoga: <Sun className="size-4" />,
  hiking: <Mountain className="size-4" />,
  basketball: <Activity className="size-4" />,
  tennis: <Activity className="size-4" />,
};

export const activityColors: Record<string, string> = {
  jogging: "#D4764E",
  swimming: "#5085BE",
  cycling: "#1E7A4E",
  football: "#CD6078",
  yoga: "#D4A03C",
  hiking: "#5BA37C",
  basketball: "#8b5cf6",
  tennis: "#06b6d4",
};

export const intensityLabels: Record<string, string> = {
  low: "Easy",
  medium: "Moderate",
  high: "Intense",
};

export const intensityStyles: Record<string, { bg: string; text: string }> = {
  low: { bg: "#E8F5E0", text: "#1E7A4E" },
  medium: { bg: "#EDF3FA", text: "#5085BE" },
  high: { bg: "#FDE8E0", text: "#CD6078" },
};

export function getActivityIcon(name: string): React.ReactNode {
  return activityIcons[name.toLowerCase()] || <Activity className="size-4" />;
}

export function getActivityColor(name: string): string {
  return activityColors[name.toLowerCase()] || "#94a3b8";
}
