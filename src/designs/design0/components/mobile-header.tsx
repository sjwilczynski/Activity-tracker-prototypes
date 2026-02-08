import { Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { AppSidebar } from "./app-sidebar";

type MobileHeaderProps = {
  currentPage: "dashboard" | "charts" | "activities" | "settings" | "compare";
  onPageChange: (page: "dashboard" | "charts" | "activities" | "settings" | "compare") => void;
  onLogout?: () => void;
};

export function MobileHeader({ currentPage, onPageChange, onLogout }: MobileHeaderProps) {
  const pageTitle = {
    dashboard: "Dashboard",
    charts: "Charts",
    activities: "Activity List",
    settings: "Settings",
    compare: "Compare",
  };

  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="size-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[280px] p-0">
          <AppSidebar currentPage={currentPage} onPageChange={onPageChange} onLogout={onLogout} />
        </SheetContent>
      </Sheet>
      <h1 className="text-lg font-semibold">{pageTitle[currentPage]}</h1>
    </header>
  );
}
