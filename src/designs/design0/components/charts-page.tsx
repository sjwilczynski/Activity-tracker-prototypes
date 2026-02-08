import { useState } from "react";
import type { Activity } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { DateRangePicker } from "./date-range-picker";
import type { DateRange } from "./date-range-picker";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Label } from "./ui/label";
import { BarChart3 } from "lucide-react";
import { getActivityColor } from "../utils/activity-helpers";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

type ChartsPageProps = {
  activities: Activity[];
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
};

const COLORS = [
  "#D4764E", // terracotta
  "#5085BE", // blue
  "#1E7A4E", // green
  "#D4A03C", // gold
  "#CD6078", // rose
  "#5BA37C", // sage
  "#8b5cf6", // violet
  "#06b6d4", // cyan
];

const CATEGORY_COLORS = {
  active: "#1E7A4E",
  inactive: "#94a3b8",
};

export function ChartsPage({ activities, dateRange, onDateRangeChange }: ChartsPageProps) {
  // Filter activities by date range
  const filteredActivities = activities.filter((activity) => {
    const activityDate = new Date(activity.date);
    const fromDate = new Date(dateRange.from);
    const toDate = new Date(dateRange.to);
    return activityDate >= fromDate && activityDate <= toDate;
  });

  // Prepare data for activity frequency chart (by activity type)
  const activityCounts = filteredActivities.reduce((acc, activity) => {
    acc[activity.name] = (acc[activity.name] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const activityFrequencyData = Object.entries(activityCounts)
    .map(([name, count]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      count,
    }))
    .sort((a, b) => b.count - a.count);

  // Prepare nested pie chart data
  // Inner ring: active vs inactive based on category field
  const totalActivities = filteredActivities.length;
  const inactiveActivities = filteredActivities.filter((a) => a.category === "inactive");
  const activeActivities = filteredActivities.filter((a) => a.category !== "inactive");
  
  const categoryCounts = {
    active: activeActivities.length,
    inactive: inactiveActivities.length,
  };

  const innerData = [
    { name: "Active", value: categoryCounts.active, category: "active" },
    { name: "Inactive", value: categoryCounts.inactive, category: "inactive" },
  ].filter((item) => item.value > 0);

  // Outer ring: individual activities (excluding inactive ones for cleaner visualization)
  const outerData = activityFrequencyData.map((item) => ({
    name: item.name,
    value: item.count,
  }));

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold heading-gradient">Activity Analytics</h1>
          <p className="text-muted-foreground mt-1">Visualize your activity patterns</p>
        </div>

        <DateRangePicker value={dateRange} onChange={onDateRangeChange} />
      </div>

      {filteredActivities.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary mb-4">
              <BarChart3 className="size-7 text-primary" />
            </div>
            <p className="text-lg font-medium">No activities found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try selecting a different date range or log some activities first
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Activity Frequency Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Frequency</CardTitle>
              <CardDescription>Number of times each activity was logged</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={activityFrequencyData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis
                    dataKey="name"
                    className="text-xs"
                    tick={{ fill: "currentColor" }}
                    tickLine={{ stroke: "currentColor" }}
                  />
                  <YAxis
                    className="text-xs"
                    tick={{ fill: "currentColor" }}
                    tickLine={{ stroke: "currentColor" }}
                    allowDecimals={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius)",
                      borderLeft: "3px solid var(--primary)",
                    }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {activityFrequencyData.map((entry, index) => (
                      <Cell key={`bar-${index}`} fill={getActivityColor(entry.name.toLowerCase())} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Nested Pie Chart - Activity Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Distribution</CardTitle>
              <CardDescription>Breakdown of activities by type (outer ring) and category (inner ring)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={500}>
                <PieChart>
                  {/* Inner Pie - Categories (Active/Inactive) */}
                  <Pie
                    data={innerData}
                    cx="50%"
                    cy="50%"
                    innerRadius={0}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {innerData.map((entry, index) => (
                      <Cell key={`cell-inner-${index}`} fill={CATEGORY_COLORS[entry.category as keyof typeof CATEGORY_COLORS]} />
                    ))}
                  </Pie>
                  {/* Outer Pie - Individual Activities */}
                  <Pie
                    data={outerData}
                    cx="50%"
                    cy="50%"
                    innerRadius={120}
                    outerRadius={200}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {outerData.map((entry, index) => (
                      <Cell key={`cell-outer-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--background)",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius)",
                      borderLeft: "3px solid var(--primary)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card className="border-l-[3px]" style={{ borderLeftColor: "var(--chart-2)" }}>
              <CardHeader>
                <CardTitle>Total Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold tabular-nums" style={{ color: "var(--chart-2)" }}>{filteredActivities.length}</div>
                <p className="text-xs text-muted-foreground mt-1">In selected date range</p>
              </CardContent>
            </Card>

            <Card className="border-l-[3px]" style={{ borderLeftColor: "var(--chart-3)" }}>
              <CardHeader>
                <CardTitle>Unique Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold tabular-nums" style={{ color: "var(--chart-3)" }}>{activityFrequencyData.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Different activity types</p>
              </CardContent>
            </Card>

            <Card className="border-l-[3px]" style={{ borderLeftColor: "var(--chart-1)" }}>
              <CardHeader>
                <CardTitle>Most Popular</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold capitalize" style={{ color: "var(--chart-1)" }}>
                  {activityFrequencyData[0]?.name || "None"}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {activityFrequencyData[0]?.count || 0} times
                </p>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}