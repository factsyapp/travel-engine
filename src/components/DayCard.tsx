"use client";
import { Day } from "@/types/itinerary";
import { useStore } from "@/lib/store";
import { dayColor } from "@/lib/constants";
import ActivityItem from "./ActivityItem";

interface Props {
  day: Day;
}

export default function DayCard({ day }: Props) {
  const { selectedDay, setSelectedDay } = useStore();
  const isSelected = selectedDay === day.dayNumber;
  const color = dayColor(day.dayNumber);

  return (
    <div
      onClick={() => setSelectedDay(day.dayNumber)}
      className={`rounded-lg bg-white cursor-pointer transition-all duration-200 overflow-hidden ${
        isSelected
          ? "shadow-md border border-slate-200"
          : "shadow-sm border border-slate-100 hover:shadow-md"
      }`}
      style={{ borderLeft: `4px solid ${color.hex}` }}
    >
      <div className="p-4">
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold text-white shrink-0"
            style={{ backgroundColor: color.hex }}
          >
            {day.dayNumber}
          </span>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-slate-900 text-sm truncate">{day.theme}</p>
            <p className="text-xs text-slate-500">${day.totalEstimatedCost.toLocaleString()} / person</p>
          </div>
          <span className="text-xs text-slate-400 shrink-0">
            {day.activities.length} stops
          </span>
        </div>

        {isSelected && (
          <div className="mt-4 space-y-2">
            {day.activities.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} dayNumber={day.dayNumber} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
