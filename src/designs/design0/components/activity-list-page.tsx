import { useState } from "react";
import type { Activity } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { DateRangePicker } from "./date-range-picker";
import type { DateRange } from "./date-range-picker";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Pencil, Trash2, Search, Download, Upload, ListChecks } from "lucide-react";
import { toast } from "sonner";
import { Textarea } from "./ui/textarea";
import { getActivityIcon, getActivityColor, intensityLabels, intensityStyles, formatDate } from "../utils/activity-helpers";

type ActivityListPageProps = {
  activities: Activity[];
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  onDeleteActivity: (id: string) => void;
  onDeleteAllActivities: () => void;
  onUpdateActivity: (id: string, updates: Partial<Activity>) => void;
};

const activityOptions = ["jogging", "swimming", "yoga", "football", "basketball", "tennis", "cycling"];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function groupByMonth(activities: Activity[]): Record<string, Activity[]> {
  const groups: Record<string, Activity[]> = {};
  for (const activity of activities) {
    const key = activity.date.substring(0, 7); // "2026-01"
    if (!groups[key]) groups[key] = [];
    groups[key].push(activity);
  }
  return groups;
}

function formatMonthKey(key: string): string {
  const [year, month] = key.split("-");
  return `${MONTH_NAMES[parseInt(month, 10) - 1]} ${year}`;
}

export function ActivityListPage({
  activities,
  dateRange,
  onDateRangeChange,
  onDeleteActivity,
  onDeleteAllActivities,
  onUpdateActivity,
}: ActivityListPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [deletingActivityId, setDeletingActivityId] = useState<string | null>(null);
  const [showDeleteAllDialog, setShowDeleteAllDialog] = useState(false);
  const [editDate, setEditDate] = useState("");
  const [editName, setEditName] = useState("");

  // Filter activities by date range and search query
  const filteredActivities = activities.filter((activity) => {
    const activityDate = new Date(activity.date);
    const fromDate = new Date(dateRange.from);
    const toDate = new Date(dateRange.to);
    const inDateRange = activityDate >= fromDate && activityDate <= toDate;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      activity.name.toLowerCase().includes(query) ||
      activity.date.includes(query);

    return inDateRange && matchesSearch;
  });

  const monthGroups = groupByMonth(filteredActivities);
  const sortedMonthKeys = Object.keys(monthGroups).sort((a, b) => b.localeCompare(a));

  const handleEditClick = (activity: Activity) => {
    setEditingActivity(activity);
    setEditDate(activity.date);
    setEditName(activity.name);
  };

  const handleSaveEdit = () => {
    if (!editingActivity || !editDate || !editName) {
      toast.error("Please fill in all fields");
      return;
    }

    onUpdateActivity(editingActivity.id, {
      date: editDate,
      name: editName,
    });

    toast.success("Activity updated successfully!");
    setEditingActivity(null);
    setEditDate("");
    setEditName("");
  };

  const handleDeleteConfirm = () => {
    if (deletingActivityId) {
      onDeleteActivity(deletingActivityId);
      toast.success("Activity deleted successfully!");
      setDeletingActivityId(null);
    }
  };

  const handleDeleteAllConfirm = () => {
    onDeleteAllActivities();
    toast.success("All activities deleted successfully!");
    setShowDeleteAllDialog(false);
  };

  const handleExport = () => {
    const csvContent = [
      ["Date", "Activity Name"],
      ...filteredActivities.map((a) => [a.date, a.name]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `activities-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success("Activities exported successfully!");
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold heading-gradient">Activity History</h1>
          <p className="text-muted-foreground mt-1">View and manage all your logged activities</p>
        </div>
        <DateRangePicker value={dateRange} onChange={onDateRangeChange} />
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            placeholder="Search activities by name or date..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExport} className="flex-1 sm:flex-none">
            <Download className="size-4 sm:mr-2" />
            <span className="hidden sm:inline">Export</span>
          </Button>
          <Button variant="outline" className="flex-1 sm:flex-none">
            <Upload className="size-4 sm:mr-2" />
            <span className="hidden sm:inline">Upload</span>
          </Button>
          <Button variant="destructive" onClick={() => setShowDeleteAllDialog(true)} className="flex-1 sm:flex-none btn-icon-shake">
            <Trash2 className="size-4 sm:mr-2" />
            <span className="hidden sm:inline">Delete All</span>
          </Button>
        </div>
      </div>

      {/* Activities */}
      <Card>
        <CardHeader>
          <CardTitle>All Activities</CardTitle>
          <CardDescription>
            {filteredActivities.length} of {activities.length} activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredActivities.length === 0 ? (
            <div className="flex flex-col items-center text-center py-16">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-secondary mb-4">
                <ListChecks className="size-7 text-primary" />
              </div>
              <p className="text-lg font-medium">No activities found</p>
              <p className="text-sm text-muted-foreground mt-1">
                {searchQuery ? "Try a different search query" : "Start logging activities to see them here"}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop: Month-grouped rows */}
              <div className="hidden md:block space-y-1">
                {sortedMonthKeys.map((monthKey) => (
                  <div key={monthKey}>
                    {/* Month header */}
                    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EDF3FA] dark:bg-[#253550] mb-1">
                      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#5085BE] dark:text-[#6b9fd4]">
                        {formatMonthKey(monthKey)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({monthGroups[monthKey].length})
                      </span>
                    </div>

                    {/* Activity rows */}
                    {monthGroups[monthKey].map((activity) => {
                      const color = getActivityColor(activity.name);
                      return (
                        <div
                          key={activity.id}
                          className="flex items-center gap-4 px-4 py-3 rounded-lg transition-colors hover:bg-secondary dark:hover:bg-[#253550]/50 group"
                        >
                          {/* Icon */}
                          <div
                            className="flex size-9 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: `${color}18`, color }}
                          >
                            {getActivityIcon(activity.name)}
                          </div>

                          {/* Name + description */}
                          <div className="flex-1 min-w-0">
                            <p className="font-medium capitalize text-sm">{activity.name}</p>
                            {activity.description && (
                              <p className="text-xs text-muted-foreground line-clamp-1">{activity.description}</p>
                            )}
                          </div>

                          {/* Date */}
                          <span className="text-sm text-muted-foreground shrink-0 hidden lg:block">{formatDate(activity.date)}</span>

                          {/* Duration */}
                          <span className="text-sm text-muted-foreground shrink-0 w-16 text-right hidden lg:block">
                            {activity.timeSpent ? `${activity.timeSpent} min` : ""}
                          </span>

                          {/* Intensity badge */}
                          <div className="w-20 shrink-0 hidden sm:flex justify-center">
                            {activity.intensity && (
                              <span
                                className="text-[10px] font-bold px-2.5 py-1 rounded-full text-center"
                                style={{
                                  backgroundColor: intensityStyles[activity.intensity].bg,
                                  color: intensityStyles[activity.intensity].text,
                                }}
                              >
                                {intensityLabels[activity.intensity]}
                              </span>
                            )}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-150">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 hover:!bg-primary/10 hover:!text-primary hover:scale-110 active:scale-95 transition-all duration-150"
                              onClick={() => handleEditClick(activity)}
                            >
                              <Pencil className="size-3.5" />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="size-8 hover:!bg-destructive/10 dark:hover:!bg-red-500/15 hover:scale-110 active:scale-95 transition-all duration-150"
                              onClick={() => setDeletingActivityId(activity.id)}
                            >
                              <Trash2 className="size-3.5 text-destructive dark:text-red-400" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-3">
                {filteredActivities.map((activity) => {
                  const color = getActivityColor(activity.name);
                  return (
                    <div key={activity.id} className="rounded-lg border p-4 space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3 flex-1">
                          <div
                            className="flex size-9 shrink-0 items-center justify-center rounded-full"
                            style={{ backgroundColor: `${color}18`, color }}
                          >
                            {getActivityIcon(activity.name)}
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold capitalize">{activity.name}</p>
                            <p className="text-sm text-muted-foreground">{formatDate(activity.date)}</p>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="hover:!bg-primary/10 hover:!text-primary hover:scale-110 active:scale-95 transition-all duration-150"
                            onClick={() => handleEditClick(activity)}
                          >
                            <Pencil className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="hover:!bg-destructive/10 dark:hover:!bg-red-500/15 hover:scale-110 active:scale-95 transition-all duration-150"
                            onClick={() => setDeletingActivityId(activity.id)}
                          >
                            <Trash2 className="size-4 text-destructive dark:text-red-400" />
                          </Button>
                        </div>
                      </div>

                      {(activity.intensity || activity.timeSpent || activity.description) && (
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            {activity.intensity && (
                              <span
                                className="text-[10px] font-bold px-2.5 py-1 rounded-full"
                                style={{
                                  backgroundColor: intensityStyles[activity.intensity].bg,
                                  color: intensityStyles[activity.intensity].text,
                                }}
                              >
                                {intensityLabels[activity.intensity]}
                              </span>
                            )}
                            {activity.timeSpent && (
                              <span className="text-xs text-muted-foreground">
                                {activity.timeSpent} min
                              </span>
                            )}
                          </div>
                          {activity.description && (
                            <p className="text-sm text-muted-foreground">
                              {activity.description}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={!!editingActivity} onOpenChange={(open) => !open && setEditingActivity(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Activity</DialogTitle>
            <DialogDescription>Make changes to your activity details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-date">Date</Label>
              <Input
                id="edit-date"
                type="date"
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-name">Activity Name</Label>
              <Select value={editName} onValueChange={setEditName}>
                <SelectTrigger id="edit-name">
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
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingActivity(null)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Single Activity Confirmation Dialog */}
      <AlertDialog open={!!deletingActivityId} onOpenChange={(open) => !open && setDeletingActivityId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this activity from your records.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete All Activities Confirmation Dialog */}
      <AlertDialog open={showDeleteAllDialog} onOpenChange={setShowDeleteAllDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete All Activities?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete all {activities.length} activities from your records.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteAllConfirm} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete All
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
