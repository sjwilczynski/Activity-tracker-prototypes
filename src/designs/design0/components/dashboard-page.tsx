import { useState } from "react";
import { motion } from "motion/react";
import type { Activity } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Calendar, TrendingUp, Clock, Plus, Activity as ActivityIcon } from "lucide-react";
import { toast } from "sonner";
import { getActivityIcon, getActivityColor, intensityLabels, intensityStyles, formatDate } from "../utils/activity-helpers";

type DashboardPageProps = {
  onAddActivity: (activity: Omit<Activity, "id" | "actions">) => void;
  activities: Activity[];
};

const activityOptions = ["jogging", "swimming", "yoga", "football", "basketball", "tennis", "cycling"];

const statCardIcons = [
  { icon: ActivityIcon, colorVar: "--chart-2" },
  { icon: TrendingUp, colorVar: "--chart-3" },
  { icon: TrendingUp, colorVar: "--chart-4" },
  { icon: Clock, colorVar: "--chart-5" },
];

export function DashboardPage({ onAddActivity, activities }: DashboardPageProps) {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [activityName, setActivityName] = useState("");

  // Detailed dialog state
  const [showDetailedDialog, setShowDetailedDialog] = useState(false);
  const [detailedDate, setDetailedDate] = useState(new Date().toISOString().split("T")[0]);
  const [detailedName, setDetailedName] = useState("");
  const [description, setDescription] = useState("");
  const [intensity, setIntensity] = useState<"low" | "medium" | "high" | undefined>(undefined);
  const [timeSpent, setTimeSpent] = useState("");

  const handleLogActivity = () => {
    if (!activityName || !date) {
      toast.error("Please select both date and activity name");
      return;
    }

    onAddActivity({
      date,
      name: activityName,
    });

    toast.success("Activity logged successfully!");
    setActivityName("");
  };

  const handleLogDetailedActivity = () => {
    if (!detailedName || !detailedDate) {
      toast.error("Please select both date and activity name");
      return;
    }

    onAddActivity({
      date: detailedDate,
      name: detailedName,
      description: description || undefined,
      intensity: intensity || undefined,
      timeSpent: timeSpent ? parseInt(timeSpent) : undefined,
    });

    toast.success("Activity logged successfully!");
    setShowDetailedDialog(false);
    setDetailedName("");
    setDescription("");
    setIntensity(undefined);
    setTimeSpent("");
  };

  // Calculate stats
  const totalActivities = activities.length;
  const lastActivity = activities.length > 0 ? activities[0] : null;
  const activitiesThisWeek = activities.filter((activity) => {
    const activityDate = new Date(activity.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return activityDate >= weekAgo;
  }).length;

  const activitiesThisMonth = activities.filter((activity) => {
    const activityDate = new Date(activity.date);
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    return activityDate >= monthAgo;
  }).length;

  // Get day of week for selected date
  const getDayOfWeek = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const selectedDate = new Date(date + "T00:00:00");
    return days[selectedDate.getDay()];
  };

  const getDetailedDayOfWeek = () => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const selectedDate = new Date(detailedDate + "T00:00:00");
    return days[selectedDate.getDay()];
  };

  const statCards = [
    { title: "Total Activities", value: totalActivities, subtitle: "All time" },
    { title: "This Week", value: activitiesThisWeek, subtitle: "Last 7 days" },
    { title: "This Month", value: activitiesThisMonth, subtitle: "Last 30 days" },
    { title: "Last Activity", value: lastActivity?.name || "None", subtitle: lastActivity ? formatDate(lastActivity.date) : "-", capitalize: true },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary tabular-nums">{new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</p>
        <h1 className="text-2xl sm:text-3xl font-bold heading-gradient">Welcome, Stanisław Wilczyński</h1>
        <p className="text-muted-foreground mt-1">Track your activities and stay healthy</p>
      </motion.div>

      {/* Stats Overview */}
      <motion.div
        className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.055 } } }}
      >
        {statCards.map((stat, i) => {
          const { icon: Icon, colorVar } = statCardIcons[i];
          const cssColor = `var(${colorVar})`;
          return (
            <motion.div
              key={stat.title}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
              }}
            >
              <Card className="bloom-hover border-l-[3px]" style={{ borderLeftColor: cssColor }}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <div
                    className="flex size-8 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `color-mix(in srgb, ${cssColor} 12%, transparent)`, color: cssColor }}
                  >
                    <Icon className="size-4" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className={`text-2xl font-bold tabular-nums ${stat.capitalize ? "capitalize" : ""}`} style={{ color: cssColor }}>{stat.value}</div>
                  <p className="text-xs text-muted-foreground">{stat.subtitle}</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Log Activity */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <CardTitle>Log Activity</CardTitle>
              <CardDescription>Quickly log your latest activity</CardDescription>
            </div>
            <Button variant="outline" onClick={() => setShowDetailedDialog(true)} className="w-full sm:w-auto">
              <Plus className="size-4 mr-2" />
              Add with Details
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <p className="text-xs text-muted-foreground">{getDayOfWeek()}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activity">Activity Name</Label>
                <Select value={activityName} onValueChange={setActivityName}>
                  <SelectTrigger id="activity">
                    <SelectValue placeholder="Select activity" />
                  </SelectTrigger>
                  <SelectContent>
                    {activityOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        <span className="capitalize">{option}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end">
              <Button variant="gradient" onClick={handleLogActivity} className="w-full sm:w-auto px-8">
                Log Activity
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
          <CardDescription>Your last 5 logged activities</CardDescription>
        </CardHeader>
        <CardContent>
          {activities.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              No activities logged yet. Start tracking your activities above!
            </p>
          ) : (
            <div className="space-y-2">
              {activities.slice(0, 5).map((activity) => {
                const color = getActivityColor(activity.name);
                return (
                  <div key={activity.id} className="flex items-center justify-between p-3 rounded-lg border">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className="flex size-10 items-center justify-center rounded-full"
                        style={{ backgroundColor: `${color}18`, color }}
                      >
                        {getActivityIcon(activity.name)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium capitalize">{activity.name}</p>
                          {activity.intensity && (
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                              style={{
                                backgroundColor: intensityStyles[activity.intensity].bg,
                                color: intensityStyles[activity.intensity].text,
                              }}
                            >
                              {intensityLabels[activity.intensity]}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{formatDate(activity.date)}</span>
                          {activity.timeSpent && <span>• {activity.timeSpent} min</span>}
                        </div>
                        {activity.description && (
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{activity.description}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detailed Activity Dialog */}
      <Dialog open={showDetailedDialog} onOpenChange={setShowDetailedDialog}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Log Activity with Details</DialogTitle>
            <DialogDescription>Add more information about your activity</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="detailed-date">Date</Label>
              <Input
                id="detailed-date"
                type="date"
                value={detailedDate}
                onChange={(e) => setDetailedDate(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">{getDetailedDayOfWeek()}</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="detailed-name">Activity Name</Label>
              <Select value={detailedName} onValueChange={setDetailedName}>
                <SelectTrigger id="detailed-name">
                  <SelectValue placeholder="Select activity" />
                </SelectTrigger>
                <SelectContent>
                  {activityOptions.map((option) => (
                    <SelectItem key={option} value={option}>
                      <span className="capitalize">{option}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="intensity">Intensity (Optional)</Label>
              <Select value={intensity || "none"} onValueChange={(value) => setIntensity(value === "none" ? undefined : value as "low" | "medium" | "high")}>
                <SelectTrigger id="intensity">
                  <SelectValue placeholder="Select intensity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time-spent">Time Spent (Optional, in minutes)</Label>
              <Input
                id="time-spent"
                type="number"
                placeholder="e.g., 30"
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                min="0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Add notes about your activity..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDetailedDialog(false)}>
              Cancel
            </Button>
            <Button variant="gradient" onClick={handleLogDetailedActivity}>Log Activity</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
