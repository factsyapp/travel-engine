export const formatINR = (n: number): string =>
  `₹${Math.round(n).toLocaleString("en-IN")}`;

export const formatINRCompact = (n: number): string => {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(1)}Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(1)}L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
  return `₹${n}`;
};

export const formatTravelTime = (mins: number): string => {
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
};

export interface NowContext {
  isInProgress: boolean;
  currentDayNumber: number | null;
  currentActivityId: string | null;
  upcomingActivityId: string | null;
}

export function computeNowContext(itinerary: any, forcedDate?: Date): NowContext {
  const blank: NowContext = { isInProgress: false, currentDayNumber: null, currentActivityId: null, upcomingActivityId: null };
  if (!itinerary) return blank;

  const now = forcedDate ?? new Date();
  const startDate = itinerary.startDate ?? itinerary.generatedAt?.split("T")[0];
  const endDate = itinerary.endDate;

  if (!startDate || !endDate) return blank;

  const start = new Date(startDate);
  const end = new Date(endDate);
  end.setHours(23, 59, 59);

  if (now < start || now > end) return blank;

  const msPerDay = 24 * 60 * 60 * 1000;
  const dayIndex = Math.floor((now.getTime() - start.getTime()) / msPerDay);
  const currentDayNumber = dayIndex + 1;
  const currentDay = itinerary.days?.find((d: any) => d.dayNumber === currentDayNumber);
  if (!currentDay) return { isInProgress: true, currentDayNumber, currentActivityId: null, upcomingActivityId: null };

  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const nowStr = `${hh}:${mm}`;

  let current: string | null = null;
  let upcoming: string | null = null;
  for (const a of currentDay.activities) {
    if (a.startTime <= nowStr && nowStr <= a.endTime) {
      current = a.id;
      break;
    }
    if (a.startTime > nowStr && !upcoming) upcoming = a.id;
  }
  return { isInProgress: true, currentDayNumber, currentActivityId: current, upcomingActivityId: upcoming };
}
