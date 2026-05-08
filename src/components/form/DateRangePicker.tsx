"use client";
import { format, differenceInDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface Props {
  dateRange: DateRange | undefined;
  onChange: (range: DateRange | undefined, derivedDays?: number) => void;
}

export default function DateRangePicker({ dateRange, onChange }: Props) {
  const label =
    dateRange?.from
      ? dateRange.to
        ? `${format(dateRange.from, "MMM d")} – ${format(dateRange.to, "MMM d, yyyy")}`
        : format(dateRange.from, "MMM d, yyyy")
      : "When are you going?";

  function handleSelect(range: DateRange | undefined) {
    const days =
      range?.from && range?.to
        ? differenceInDays(range.to, range.from) + 1
        : undefined;
    onChange(range, days);
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">
        Dates <span className="text-slate-400 font-normal text-xs">(optional)</span>
      </label>
      <Popover>
        <PopoverTrigger
          className={cn(
            "w-full h-12 px-3.5 flex items-center gap-2 rounded-xl border border-slate-200 bg-white text-sm shadow-sm transition-all duration-200 hover:border-slate-300 outline-none",
            dateRange?.from ? "text-slate-900" : "text-slate-400"
          )}
        >
          <CalendarIcon className="w-4 h-4 text-slate-400 shrink-0" />
          <span>{label}</span>
        </PopoverTrigger>
        <PopoverContent className="w-auto" align="start">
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
