import { Home, BarChart3, ListChecks, Settings, LogOut, Sun, Moon, GitCompare } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import { useTheme } from "./theme-provider";

type AppSidebarProps = {
  currentPage: "dashboard" | "charts" | "activities" | "settings" | "compare";
  onPageChange: (page: "dashboard" | "charts" | "activities" | "settings" | "compare") => void;
  onLogout?: () => void;
};

export function AppSidebar({ currentPage, onPageChange, onLogout }: AppSidebarProps) {
  const { theme, setTheme } = useTheme();

  const menuItems = [
    { id: "dashboard" as const, label: "Dashboard", icon: Home },
    { id: "charts" as const, label: "Charts", icon: BarChart3 },
    { id: "activities" as const, label: "Activity List", icon: ListChecks },
    { id: "compare" as const, label: "Compare", icon: GitCompare },
    { id: "settings" as const, label: "Settings", icon: Settings },
  ];

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <Sidebar className="backdrop-blur-sm">
      <SidebarHeader className="p-6 pb-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="flex size-10 items-center justify-center rounded-2xl text-white"
              style={{ background: "linear-gradient(135deg, #5085BE, #4272A8)" }}
            >
              <BarChart3 className="size-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-tight">Activity Tracker</h2>
              <p className="text-[10px] font-medium tracking-widest uppercase" style={{ color: "#5085BE" }}>
                Track your progress
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="size-8">
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-4 pt-8">
        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "text-white shadow-[0_2px_12px_rgba(80,133,190,0.35)]"
                    : "text-muted-foreground hover:bg-[#EDF3FA] hover:text-foreground dark:hover:bg-accent"
                }`}
                style={isActive ? { background: "linear-gradient(135deg, #5085BE, #4272A8)" } : undefined}
              >
                <item.icon className="size-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </SidebarContent>

      <SidebarFooter className="p-6 pt-4">
        <div className="border-t border-sidebar-border pt-4">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="flex size-9 items-center justify-center rounded-full text-white text-xs font-bold"
              style={{ background: "linear-gradient(135deg, #5085BE, #4272A8)" }}
            >
              SW
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Stanisław Wilczyński</p>
              <p className="text-[11px] text-muted-foreground">Active user</p>
            </div>
          </div>
          <Button variant="outline" size="sm" className="w-full justify-start" onClick={onLogout}>
            <LogOut className="size-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
