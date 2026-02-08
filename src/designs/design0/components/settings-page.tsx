import { useState } from "react";
import type { Activity, Category } from "../Design0";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Pencil, Trash2, Plus, Folder } from "lucide-react";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";

type SettingsPageProps = {
  categories: Category[];
  activities: Activity[];
  onAddCategory: (category: Omit<Category, "id">) => void;
  onUpdateCategory: (id: string, updates: Partial<Category>) => void;
  onDeleteCategory: (id: string) => void;
  onUpdateActivity: (id: string, updates: Partial<Activity>) => void;
};

export function SettingsPage({
  categories,
  activities,
  onAddCategory,
  onUpdateCategory,
  onDeleteCategory,
  onUpdateActivity,
}: SettingsPageProps) {
  // Category management state
  const [showAddCategoryDialog, setShowAddCategoryDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCategoryId, setDeletingCategoryId] = useState<string | null>(null);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [newCategoryType, setNewCategoryType] = useState<"active" | "inactive">("active");

  // Activity name management state
  const [editingActivityName, setEditingActivityName] = useState<{ oldName: string; newName: string } | null>(null);

  // Get unique activity names
  const uniqueActivityNames = Array.from(new Set(activities.map((a) => a.name))).sort();

  const handleAddCategory = () => {
    if (!newCategoryName.trim()) {
      toast.error("Please enter a category name");
      return;
    }

    onAddCategory({
      name: newCategoryName,
      type: newCategoryType,
    });

    toast.success("Category added successfully!");
    setNewCategoryName("");
    setNewCategoryType("active");
    setShowAddCategoryDialog(false);
  };

  const handleUpdateCategory = () => {
    if (!editingCategory) return;

    onUpdateCategory(editingCategory.id, {
      name: editingCategory.name,
      type: editingCategory.type,
    });

    toast.success("Category updated successfully!");
    setEditingCategory(null);
  };

  const handleDeleteCategory = () => {
    if (!deletingCategoryId) return;

    onDeleteCategory(deletingCategoryId);
    toast.success("Category deleted successfully!");
    setDeletingCategoryId(null);
  };

  const handleUpdateActivityName = () => {
    if (!editingActivityName || !editingActivityName.newName.trim()) {
      toast.error("Please enter a new activity name");
      return;
    }

    // Update all activities with the old name to the new name
    activities.forEach((activity) => {
      if (activity.name === editingActivityName.oldName) {
        onUpdateActivity(activity.id, { name: editingActivityName.newName });
      }
    });

    toast.success(`Activity name updated from "${editingActivityName.oldName}" to "${editingActivityName.newName}"`);
    setEditingActivityName(null);
  };

  const handleAssignCategory = (activityName: string, categoryId: string) => {
    // Update all activities with this name to have the category
    activities.forEach((activity) => {
      if (activity.name === activityName) {
        onUpdateActivity(activity.id, { category: categoryId });
      }
    });

    const category = categories.find((c) => c.id === categoryId);
    toast.success(`Assigned "${activityName}" to category "${category?.name}"`);
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold heading-gradient">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your categories and activity types</p>
      </div>

      <Tabs defaultValue="categories" className="space-y-4 max-w-4xl">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="activities">Activity Names</TabsTrigger>
        </TabsList>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <CardTitle>Categories</CardTitle>
                  <CardDescription>Manage activity categories (active/inactive)</CardDescription>
                </div>
                <Button onClick={() => setShowAddCategoryDialog(true)} className="w-full sm:w-auto">
                  <Plus className="size-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {categories.length === 0 ? (
                <div className="text-center py-12">
                  <Folder className="size-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium">No categories yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Create your first category to get started</p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => (
                        <TableRow key={category.id}>
                          <TableCell className="font-medium">{category.name}</TableCell>
                          <TableCell>
                            <Badge variant={category.type === "active" ? "default" : "secondary"}>
                              {category.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="hover:!bg-primary/10 hover:!text-primary hover:scale-110 active:scale-95 transition-all duration-150"
                                onClick={() => setEditingCategory(category)}
                              >
                                <Pencil className="size-4" />
                                <span className="sr-only">Edit</span>
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="hover:!bg-destructive/10 dark:hover:!bg-red-500/15 hover:scale-110 active:scale-95 transition-all duration-150"
                                onClick={() => setDeletingCategoryId(category.id)}
                              >
                                <Trash2 className="size-4 text-destructive dark:text-red-400" />
                                <span className="sr-only">Delete</span>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activity Names Tab */}
        <TabsContent value="activities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activity Names</CardTitle>
              <CardDescription>Manage activity names and assign them to categories</CardDescription>
            </CardHeader>
            <CardContent>
              {uniqueActivityNames.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-lg font-medium">No activities yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Log some activities to manage them here</p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Activity Name</TableHead>
                        <TableHead>Count</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {uniqueActivityNames.map((activityName) => {
                        const count = activities.filter((a) => a.name === activityName).length;
                        const activity = activities.find((a) => a.name === activityName);
                        const categoryId = activity?.category;
                        const category = categories.find((c) => c.id === categoryId);

                        return (
                          <TableRow key={activityName}>
                            <TableCell className="font-medium capitalize">{activityName}</TableCell>
                            <TableCell>{count}</TableCell>
                            <TableCell>
                              <Select
                                value={categoryId || "none"}
                                onValueChange={(value) => {
                                  if (value !== "none") {
                                    handleAssignCategory(activityName, value);
                                  }
                                }}
                              >
                                <SelectTrigger className="w-[180px]">
                                  <SelectValue placeholder="No category" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="none">No category</SelectItem>
                                  {categories.map((cat) => (
                                    <SelectItem key={cat.id} value={cat.id}>
                                      {cat.name} ({cat.type})
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="hover:!bg-primary/10 hover:!text-primary hover:scale-110 active:scale-95 transition-all duration-150"
                                onClick={() =>
                                  setEditingActivityName({ oldName: activityName, newName: activityName })
                                }
                              >
                                <Pencil className="size-4" />
                                <span className="sr-only">Edit</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Category Dialog */}
      <Dialog open={showAddCategoryDialog} onOpenChange={setShowAddCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Category</DialogTitle>
            <DialogDescription>Create a new category for organizing activities</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="category-name">Category Name</Label>
              <Input
                id="category-name"
                placeholder="e.g., Sports, Fitness"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category-type">Type</Label>
              <Select value={newCategoryType} onValueChange={(value: "active" | "inactive") => setNewCategoryType(value)}>
                <SelectTrigger id="category-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddCategoryDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddCategory}>Add Category</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={!!editingCategory} onOpenChange={(open) => !open && setEditingCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>Update category details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-category-name">Category Name</Label>
              <Input
                id="edit-category-name"
                value={editingCategory?.name || ""}
                onChange={(e) =>
                  setEditingCategory(editingCategory ? { ...editingCategory, name: e.target.value } : null)
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-category-type">Type</Label>
              <Select
                value={editingCategory?.type || "active"}
                onValueChange={(value: "active" | "inactive") =>
                  setEditingCategory(editingCategory ? { ...editingCategory, type: value } : null)
                }
              >
                <SelectTrigger id="edit-category-type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingCategory(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateCategory}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Category Confirmation */}
      <AlertDialog open={!!deletingCategoryId} onOpenChange={(open) => !open && setDeletingCategoryId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this category.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteCategory}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Activity Name Dialog */}
      <Dialog open={!!editingActivityName} onOpenChange={(open) => !open && setEditingActivityName(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Activity Name</DialogTitle>
            <DialogDescription>
              This will update all activities with the name "{editingActivityName?.oldName}"
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="new-activity-name">New Activity Name</Label>
              <Input
                id="new-activity-name"
                value={editingActivityName?.newName || ""}
                onChange={(e) =>
                  setEditingActivityName(
                    editingActivityName ? { ...editingActivityName, newName: e.target.value } : null
                  )
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingActivityName(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateActivityName}>Update Name</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}