"use client";
import { format, differenceInDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Props { dateRange: DateRange | undefined; onChange: (range: DateRange | undefined, derivedDays?: number) => void; }

export default function DateRangePicker({ dateRange, onChange }: Props) {
  const label = dateRange?.from
    ? dateRange.to ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d")}` : format(dateRange.from, "MMM d, yyyy")
    : "Pick dates";

  function handleSelect(range: DateRange | undefined) {
    const days = range?.from && range?.to ? differenceInDays(range.to, range.from) + 1 : undefined;
    onChange(range, days);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="label-cap block">When</label>
        <span className="text-xs text-ink-muted">optional</span>
      </div>
      <Popover>
        <PopoverTrigger className={cn(
          "w-full h-11 px-4 flex items-center gap-2.5 rounded-xl border border-rule bg-surface text-sm transition-all hover:border-rule-strong outline-none focus-visible:border-ink focus-visible:shadow-[0_0_0_2px_rgba(34,34,34,0.1)]",
          dateRange?.from ? "text-ink" : "text-ink-muted"
        )}>
          <CalendarIcon className="w-4 h-4 text-ink-muted shrink-0" />
          <span className="text-sm">{label}</span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="start">
          <Calendar mode="range" selected={dateRange} onSelect={handleSelect} numberOfMonths={2} disabled={{ before: new Date() }} />
        </PopoverContent>
      </Popover>
    </div>
  );
}
