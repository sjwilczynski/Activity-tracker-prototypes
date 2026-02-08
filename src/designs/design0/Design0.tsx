import { useState, useEffect } from "react";
import "./styles/index.css";
import { SidebarProvider } from "./components/ui/sidebar";
import { ThemeProvider } from "./components/theme-provider";
import { AppSidebar } from "./components/app-sidebar";
import { MobileHeader } from "./components/mobile-header";
import { DashboardPage } from "./components/dashboard-page";
import { ChartsPage } from "./components/charts-page";
import { ActivityListPage } from "./components/activity-list-page";
import { SettingsPage } from "./components/settings-page";
import { ComparePage } from "./components/compare-page";
import { LoadingScreen } from "./components/loading-screen";
import { LoginPage } from "./components/login-page";
import { Toaster } from "./components/ui/sonner";
import type { DateRange } from "./components/date-range-picker";

export type Activity = {
  id: string;
  date: string;
  name: string;
  category?: string;
  description?: string;
  intensity?: "low" | "medium" | "high";
  timeSpent?: number; // in minutes
  actions?: string;
};

export type Category = {
  id: string;
  name: string;
  type: "active" | "inactive";
};

export default function Design0() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState<"dashboard" | "charts" | "activities" | "settings" | "compare">("dashboard");
  const [activities, setActivities] = useState<Activity[]>([
    { id: "1", date: "2026-01-25", name: "jogging", intensity: "medium", timeSpent: 45, description: "Morning run in the park, felt great!", actions: "EDIT | DELETE" },
    { id: "2", date: "2026-01-21", name: "swimming", actions: "EDIT | DELETE" },
    { id: "3", date: "2026-01-20", name: "jogging", actions: "EDIT | DELETE" },
    { id: "4", date: "2026-01-19", name: "yoga", intensity: "low", timeSpent: 30, actions: "EDIT | DELETE" },
    { id: "5", date: "2026-01-18", name: "jogging", actions: "EDIT | DELETE" },
    { id: "6", date: "2026-01-17", name: "football", actions: "EDIT | DELETE" },
    { id: "7", date: "2026-01-16", name: "football", actions: "EDIT | DELETE" },
    { id: "8", date: "2026-01-15", name: "sick", category: "inactive", description: "Flu symptoms, resting at home", actions: "EDIT | DELETE" },
    { id: "9", date: "2026-01-14", name: "football", actions: "EDIT | DELETE" },
    { id: "10", date: "2026-01-13", name: "jogging", actions: "EDIT | DELETE" },
    { id: "11", date: "2026-01-10", name: "sick", category: "inactive", description: "Still recovering from flu", actions: "EDIT | DELETE" },
  ]);

  const [categories, setCategories] = useState<Category[]>([
    { id: "1", name: "Sports", type: "active" },
    { id: "2", name: "Fitness", type: "active" },
    { id: "inactive", name: "Inactive", type: "inactive" },
  ]);

  // Initialize date range to last month
  const getInitialDateRange = (): DateRange => {
    const to = new Date().toISOString().split("T")[0];
    const from = new Date();
    from.setMonth(from.getMonth() - 1);
    return { from: from.toISOString().split("T")[0], to };
  };

  const [dateRange, setDateRange] = useState<DateRange>(getInitialDateRange());

  const addActivity = (activity: Omit<Activity, "id" | "actions">) => {
    const newActivity: Activity = {
      ...activity,
      id: Date.now().toString(),
      actions: "EDIT | DELETE",
    };
    setActivities([newActivity, ...activities]);
  };

  const deleteActivity = (id: string) => {
    setActivities(activities.filter((a) => a.id !== id));
  };

  const deleteAllActivities = () => {
    setActivities([]);
  };

  const updateActivity = (id: string, updates: Partial<Activity>) => {
    setActivities(activities.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  };

  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    setCategories([...categories, newCategory]);
  };

  const updateCategory = (id: string, updates: Partial<Category>) => {
    setCategories(categories.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCategory = (id: string) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  // Simulate initial loading
  useEffect(() => {
    // Check if user was previously authenticated (in real app, check token/session)
    const wasAuthenticated = localStorage.getItem("isAuthenticated") === "true";
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsAuthenticated(wasAuthenticated);
    }, 2000); // Show loading screen for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
    localStorage.setItem("isAuthenticated", "true");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("isAuthenticated");
    setCurrentPage("dashboard"); // Reset to dashboard on logout
  };

  // Show loading screen
  if (isLoading) {
    return (
      <ThemeProvider defaultTheme="system" storageKey="activity-tracker-theme">
        <LoadingScreen />
      </ThemeProvider>
    );
  }

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <ThemeProvider defaultTheme="system" storageKey="activity-tracker-theme">
        <LoginPage onLogin={handleLogin} />
      </ThemeProvider>
    );
  }

  // Show main app if authenticated
  return (
    <ThemeProvider defaultTheme="system" storageKey="activity-tracker-theme">
      <SidebarProvider>
        <div className="flex h-screen w-full relative">
          {/* Floating petal decorations */}
          <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
            <div
              className="absolute top-[10%] left-[5%] w-64 h-64 rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(80,133,190,0.12) 0%, transparent 70%)",
                animation: "petal-float-1 12s ease-in-out infinite",
              }}
            />
            <div
              className="absolute top-[60%] right-[10%] w-48 h-48 rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(212,118,78,0.1) 0%, transparent 70%)",
                animation: "petal-float-2 15s ease-in-out infinite",
              }}
            />
            <div
              className="absolute bottom-[20%] left-[40%] w-56 h-56 rounded-full blur-3xl"
              style={{
                background: "radial-gradient(circle, rgba(30,122,78,0.08) 0%, transparent 70%)",
                animation: "petal-float-3 18s ease-in-out infinite",
              }}
            />
          </div>

          {/* Desktop Sidebar - hidden on mobile */}
          <div className="hidden lg:block relative z-10">
            <AppSidebar currentPage={currentPage} onPageChange={setCurrentPage} onLogout={handleLogout} />
          </div>
          
          <div className="flex flex-1 flex-col overflow-hidden relative z-10">
            {/* Mobile Header - shown only on mobile */}
            <MobileHeader currentPage={currentPage} onPageChange={setCurrentPage} onLogout={handleLogout} />
            
            <main className="flex-1 overflow-auto">
              {currentPage === "dashboard" && <DashboardPage onAddActivity={addActivity} activities={activities} />}
              {currentPage === "charts" && (
                <ChartsPage activities={activities} dateRange={dateRange} onDateRangeChange={setDateRange} />
              )}
              {currentPage === "activities" && (
                <ActivityListPage
                  activities={activities}
                  dateRange={dateRange}
                  onDateRangeChange={setDateRange}
                  onDeleteActivity={deleteActivity}
                  onDeleteAllActivities={deleteAllActivities}
                  onUpdateActivity={updateActivity}
                />
              )}
              {currentPage === "settings" && (
                <SettingsPage
                  categories={categories}
                  activities={activities}
                  onAddCategory={addCategory}
                  onUpdateCategory={updateCategory}
                  onDeleteCategory={deleteCategory}
                  onUpdateActivity={updateActivity}
                />
              )}
              {currentPage === "compare" && (
                <ComparePage
                  activities={activities}
                />
              )}
            </main>
          </div>
        </div>
        <Toaster />
      </SidebarProvider>
    </ThemeProvider>
  );
}