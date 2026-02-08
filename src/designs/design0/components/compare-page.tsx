import { useState } from "react";
import type { Activity } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { X, GitCompare } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type ComparePageProps = {
  activities: Activity[];
};

type ComparisonPeriod = {
  id: string;
  type: "month" | "year";
  year: number;
  month?: number; // Only for month type
  color: string;
};

const COLORS = ["#D4764E", "#5085BE", "#1E7A4E", "#D4A03C", "#CD6078", "#5BA37C", "#8b5cf6"];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function ComparePage({ activities }: ComparePageProps) {
  const [comparisonType, setComparisonType] = useState<"month" | "year">("month");
  const [selectedPeriods, setSelectedPeriods] = useState<ComparisonPeriod[]>([]);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());

  // Get available years from activities
  const availableYears = Array.from(
    new Set(activities.map((a) => new Date(a.date).getFullYear()))
  ).sort((a, b) => b - a);

  if (availableYears.length === 0) {
    availableYears.push(new Date().getFullYear());
  }

  const addPeriod = () => {
    if (selectedPeriods.length >= COLORS.length) {
      return; // Max 7 periods
    }

    const newPeriod: ComparisonPeriod = {
      id: Date.now().toString(),
      type: comparisonType,
      year: selectedYear,
      month: comparisonType === "month" ? selectedMonth : undefined,
      color: COLORS[selectedPeriods.length % COLORS.length],
    };

    setSelectedPeriods([...selectedPeriods, newPeriod]);
  };

  const removePeriod = (id: string) => {
    setSelectedPeriods(selectedPeriods.filter((p) => p.id !== id));
  };

  const getPeriodLabel = (period: ComparisonPeriod) => {
    if (period.type === "month") {
      return `${MONTHS[period.month!]} ${period.year}`;
    }
    return `${period.year}`;
  };

  // Prepare data for chart
  const prepareChartData = () => {
    if (selectedPeriods.length === 0) return [];

    const dataPoints: any[] = [];

    if (comparisonType === "month") {
      // Weekly data for month comparison
      for (let week = 0; week < 5; week++) {
        const dataPoint: any = { name: `Week ${week + 1}` };

        selectedPeriods.forEach((period) => {
          const weekActivities = activities.filter((activity) => {
            const date = new Date(activity.date);
            if (date.getFullYear() !== period.year || date.getMonth() !== period.month) {
              return false;
            }
            const dayOfMonth = date.getDate();
            return dayOfMonth >= week * 7 + 1 && dayOfMonth <= (week + 1) * 7;
          });

          dataPoint[period.id] = weekActivities.length;
        });

        dataPoints.push(dataPoint);
      }
    } else {
      // Monthly data for year comparison
      for (let month = 0; month < 12; month++) {
        const dataPoint: any = { name: MONTHS[month].substring(0, 3) };

        selectedPeriods.forEach((period) => {
          const monthActivities = activities.filter((activity) => {
            const date = new Date(activity.date);
            return date.getFullYear() === period.year && date.getMonth() === month;
          });

          dataPoint[period.id] = monthActivities.length;
        });

        dataPoints.push(dataPoint);
      }
    }

    return dataPoints;
  };

  // Calculate metrics for each period
  const calculateMetrics = (period: ComparisonPeriod) => {
    const periodActivities = activities.filter((activity) => {
      const date = new Date(activity.date);
      if (period.type === "month") {
        return date.getFullYear() === period.year && date.getMonth() === period.month;
      }
      return date.getFullYear() === period.year;
    });

    const activeActivities = periodActivities.filter((a) => a.category !== "inactive");
    const totalCount = periodActivities.length;
    const activePercentage = totalCount > 0 ? Math.round((activeActivities.length / totalCount) * 100) : 0;

    const activityCounts = periodActivities.reduce((acc, activity) => {
      acc[activity.name] = (acc[activity.name] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const mostPopular =
      Object.entries(activityCounts).length > 0
        ? Object.entries(activityCounts).sort((a, b) => b[1] - a[1])[0][0]
        : "None";

    return {
      totalCount,
      activePercentage,
      mostPopular,
    };
  };

  const chartData = prepareChartData();

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold heading-gradient">Compare Periods</h1>
        <p className="text-muted-foreground mt-1">Compare activity patterns across different time periods</p>
      </div>

      {/* Selection Controls */}
      <Card className="max-w-4xl">
        <CardHeader>
          <CardTitle>Select Periods to Compare</CardTitle>
          <CardDescription>Choose up to {COLORS.length} periods to analyze</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label>Comparison Type</Label>
              <Select
                value={comparisonType}
                onValueChange={(value: "month" | "year") => setComparisonType(value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">By Month</SelectItem>
                  <SelectItem value="year">By Year</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {comparisonType === "month" && (
              <div className="space-y-2">
                <Label>Month</Label>
                <Select value={selectedMonth.toString()} onValueChange={(value) => setSelectedMonth(parseInt(value))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MONTHS.map((month, index) => (
                      <SelectItem key={index} value={index.toString()}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Year</Label>
              <Select value={selectedYear.toString()} onValueChange={(value) => setSelectedYear(parseInt(value))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableYears.map((year) => (
                    <SelectItem key={year} value={year.toString()}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 sm:col-span-2 lg:col-span-1">
              <Label className="invisible">Action</Label>
              <Button onClick={addPeriod} className="w-full" disabled={selectedPeriods.length >= COLORS.length}>
                Add Period
              </Button>
            </div>
          </div>

          {/* Selected Periods */}
          {selectedPeriods.length > 0 && (
            <div className="mt-4">
              <Label className="mb-2 block">Selected Periods</Label>
              <div className="flex flex-wrap gap-2">
                {selectedPeriods.map((period) => (
                  <Badge key={period.id} variant="outline" className="gap-2 px-3 py-1">
                    <div className="size-3 rounded-full" style={{ backgroundColor: period.color }} />
                    {getPeriodLabel(period)}
                    <button
                      onClick={() => removePeriod(period.id)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="size-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Chart */}
      {selectedPeriods.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Activity Comparison</CardTitle>
              <CardDescription>
                {comparisonType === "month" ? "Weekly" : "Monthly"} activity counts for selected periods
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData}>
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
                  <Legend />
                  {selectedPeriods.map((period) => (
                    <Line
                      key={period.id}
                      type="monotone"
                      dataKey={period.id}
                      name={getPeriodLabel(period)}
                      stroke={period.color}
                      strokeWidth={2}
                      dot={{ fill: period.color }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Metrics Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {selectedPeriods.map((period) => {
              const metrics = calculateMetrics(period);
              return (
                <Card key={period.id}>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <div className="size-3 rounded-full" style={{ backgroundColor: period.color }} />
                      <CardTitle className="text-base">{getPeriodLabel(period)}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">Total Activities</p>
                      <p className="text-2xl font-bold tabular-nums">{metrics.totalCount}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Active Percentage</p>
                      <p className="text-2xl font-bold tabular-nums">{metrics.activePercentage}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Most Popular</p>
                      <p className="text-lg font-medium capitalize">{metrics.mostPopular}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {selectedPeriods.length === 0 && (
        <Card className="max-w-4xl">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary mb-4">
              <GitCompare className="size-7 text-primary" />
            </div>
            <p className="text-lg font-medium">No periods selected</p>
            <p className="text-sm text-muted-foreground mt-1">Add periods above to start comparing your activity patterns</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}