import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Calendar } from "lucide-react";

export type DateRange = {
  from: string;
  to: string;
};

type DateRangePickerProps = {
  value: DateRange;
  onChange: (range: DateRange) => void;
};

export function DateRangePicker({ value, onChange }: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localFrom, setLocalFrom] = useState(value.from);
  const [localTo, setLocalTo] = useState(value.to);

  const applyPreset = (preset: "week" | "month" | "year") => {
    const to = new Date().toISOString().split("T")[0];
    const from = new Date();

    switch (preset) {
      case "week":
        from.setDate(from.getDate() - 7);
        break;
      case "month":
        from.setMonth(from.getMonth() - 1);
        break;
      case "year":
        from.setFullYear(from.getFullYear() - 1);
        break;
    }

    const fromStr = from.toISOString().split("T")[0];
    onChange({ from: fromStr, to });
    setLocalFrom(fromStr);
    setLocalTo(to);
    setIsOpen(false);
  };

  const applyCustomRange = () => {
    onChange({ from: localFrom, to: localTo });
    setIsOpen(false);
  };

  const formatDateRange = () => {
    const fromDate = new Date(value.from);
    const toDate = new Date(value.to);
    return `${fromDate.toLocaleDateString()} - ${toDate.toLocaleDateString()}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="justify-start text-left font-normal">
          <Calendar className="mr-2 size-4" />
          {formatDateRange()}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Select Date Range</DialogTitle>
          <DialogDescription>Choose a preset or select custom dates</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div>
            <h4 className="font-medium mb-3">Quick Presets</h4>
            <div className="grid gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => applyPreset("week")}
                className="justify-start"
              >
                Last Week
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => applyPreset("month")}
                className="justify-start"
              >
                Last Month
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => applyPreset("year")}
                className="justify-start"
              >
                Last Year
              </Button>
            </div>
          </div>

          <div className="border-t pt-4">
            <h4 className="font-medium mb-3">Custom Range</h4>
            <div className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="from">From</Label>
                <Input
                  id="from"
                  type="date"
                  value={localFrom}
                  onChange={(e) => setLocalFrom(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="to">To</Label>
                <Input
                  id="to"
                  type="date"
                  value={localTo}
                  onChange={(e) => setLocalTo(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={applyCustomRange}>Apply Custom Range</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
