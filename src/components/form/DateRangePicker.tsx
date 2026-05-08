"use client";
import { format, differenceInDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Props {
  dateRange: DateRange | undefined;
  onChange: (range: DateRange | undefined, derivedDays?: number) => void;
}

export default function DateRangePicker({ dateRange, onChange }: Props) {
  const label = dateRange?.from
    ? dateRange.to
      ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d")}`
      : format(dateRange.from, "MMM d, yyyy")
    : "Pick a window";

  function handleSelect(range: DateRange | undefined) {
    const days =
      range?.from && range?.to
        ? differenceInDays(range.to, range.from) + 1
        : undefined;
    onChange(range, days);
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="label-cap block">When</label>
        <span className="text-[0.7rem] italic text-ink-muted">optional</span>
      </div>
      <Popover>
        <PopoverTrigger
          className={cn(
            "w-full h-12 px-3.5 flex items-center gap-2.5 rounded-xl border border-rule bg-surface text-sm transition-colors hover:border-rule-strong outline-none focus-visible:border-accent/60 focus-visible:ring-2 focus-visible:ring-accent/15",
            dateRange?.from ? "text-ink" : "text-ink-muted"
          )}
        >
          <CalendarIcon className="w-4 h-4 text-ink-muted shrink-0" />
          <span className="font-mono tabular text-[0.85rem]">{label}</span>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-3" align="start">
          <Calendar
            mode="range"
            selected={dateRange}
            onSelect={handleSelect}
            numberOfMonths={2}
            disabled={{ before: new Date() }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
