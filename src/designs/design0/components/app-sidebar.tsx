import { Home, BarChart3, ListChecks, Settings, User, LogOut, Sun, Moon, GitCompare } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./ui/sidebar";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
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
    <Sidebar className="border-r">
      <SidebarHeader className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BarChart3 className="size-4" />
            </div>
            <div>
              <h2 className="font-semibold">Activity Tracker</h2>
              <p className="text-xs text-muted-foreground">Track your progress</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </Button>
        </div>
      </SidebarHeader>
      <Separator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onPageChange(item.id)}
                    isActive={currentPage === item.id}
                  >
                    <item.icon className="size-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <Separator />
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-muted">
            <User className="size-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Stanisław Wilczyński</p>
            <p className="text-xs text-muted-foreground">Active user</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full justify-start" onClick={onLogout}>
          <LogOut className="size-4 mr-2" />
          Sign Out
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}