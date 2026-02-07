import { useState } from "react";
import type { Activity } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { DateRangePicker } from "./date-range-picker";
import type { DateRange } from "./date-range-picker";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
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
import { Pencil, Trash2, Search, Download, Upload } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";

type ActivityListPageProps = {
  activities: Activity[];
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  onDeleteActivity: (id: string) => void;
  onDeleteAllActivities: () => void;
  onUpdateActivity: (id: string, updates: Partial<Activity>) => void;
};

const activityOptions = ["jogging", "swimming", "yoga", "football", "basketball", "tennis", "cycling"];

export function ActivityListPage({ 
  activities, 
  dateRange,
  onDateRangeChange,
  onDeleteActivity, 
  onDeleteAllActivities,
  onUpdateActivity 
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
          <h1 className="text-2xl sm:text-3xl font-bold">Activity History</h1>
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
          <Button variant="destructive" onClick={() => setShowDeleteAllDialog(true)} className="flex-1 sm:flex-none">
            <Trash2 className="size-4 sm:mr-2" />
            <span className="hidden sm:inline">Delete All</span>
          </Button>
        </div>
      </div>

      {/* Activities Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Activities</CardTitle>
          <CardDescription>
            {filteredActivities.length} of {activities.length} activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredActivities.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg font-medium">No activities found</p>
              <p className="text-sm text-muted-foreground mt-1">
                {searchQuery ? "Try a different search query" : "Start logging activities to see them here"}
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Activity Name</TableHead>
                      <TableHead>Details</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredActivities.map((activity) => (
                      <TableRow key={activity.id}>
                        <TableCell className="font-medium">{activity.date}</TableCell>
                        <TableCell>
                          <span className="capitalize">{activity.name}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              {activity.intensity && (
                                <Badge variant="outline" className="text-xs">
                                  {activity.intensity}
                                </Badge>
                              )}
                              {activity.timeSpent && (
                                <span className="text-xs text-muted-foreground">
                                  {activity.timeSpent} min
                                </span>
                              )}
                            </div>
                            {activity.description && (
                              <p className="text-xs text-muted-foreground line-clamp-1">
                                {activity.description}
                              </p>
                            )}
                            {!activity.intensity && !activity.timeSpent && !activity.description && (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEditClick(activity)}
                            >
                              <Pencil className="size-4" />
                              <span className="sr-only">Edit</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setDeletingActivityId(activity.id)}
                            >
                              <Trash2 className="size-4 text-destructive" />
                              <span className="sr-only">Delete</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden space-y-3">
                {filteredActivities.map((activity) => (
                  <div key={activity.id} className="rounded-lg border p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold capitalize">{activity.name}</p>
                        <p className="text-sm text-muted-foreground">{activity.date}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditClick(activity)}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeletingActivityId(activity.id)}
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                    
                    {(activity.intensity || activity.timeSpent || activity.description) && (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          {activity.intensity && (
                            <Badge variant="outline" className="text-xs">
                              {activity.intensity}
                            </Badge>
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
                ))}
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