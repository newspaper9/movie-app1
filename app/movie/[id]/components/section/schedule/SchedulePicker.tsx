// "use client";

// import { useState } from "react";

// import { TIME_ZONE } from "@/app/movie/[id]/libs/dates";

// import { StepTitle } from "../booking/StepTitle";

// type Showtime = {
//   time: string;
//   started: boolean;
// };

// const days = Array.from({ length: 7 }, (_, i) => {
//   const d = new Date();
//   d.setDate(d.getDate() + i);
//   return d;
// });

// const labelOf = (date: Date, index: number) => {
//   if (index === 0) return "Today";
//   if (index === 1) return "Tomorrow";
//   return new Intl.DateTimeFormat("en-US", {
//     weekday: "short",
//     timeZone: TIME_ZONE,
//   }).format(date);
// };

// const dateOf = (date: Date) =>
//   new Intl.DateTimeFormat("en-US", {
//     month: "short",
//     day: "numeric",
//     timeZone: TIME_ZONE,
//   }).format(date);

// export const SchedulePicker = () => {
//   const [dayIndex, setDayIndex] = useState(0);
//   const [time, setTime] = useState<string>();

//   const showtimes: Showtime[] = [{ time: "10:00", started: dayIndex === 0 }];

//   return (
//     <div className="space-y-4">
//       <StepTitle step="01" title="Pick your moment" detail={TIME_ZONE} />

//       <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
//         {days.map((day, i) => {
//           const active = i === dayIndex;
//           return (
//             <button key={day.toISOString()} type="button" onClick={() => setDayIndex(i)} className={["flex min-w-24 shrink-0 flex-col items-center rounded-2xl border px-6 py-3 transition-colors", active ? "border-transparent bg-foreground text-background" : "bg-card hover:bg-accent"].join(" ")}>
//               <span className="text-xs uppercase opacity-70">{labelOf(day, i)}</span>
//               <span className="mt-1 text-lg font-semibold">{dateOf(day)}</span>
//             </button>
//           );
//         })}
//       </div>

//       <div className="flex flex-wrap gap-3">
//         {showtimes.map((s) => {
//           const active = s.time === time;
//           return (
//             <button key={s.time} type="button" disabled={s.started} onClick={() => setTime(s.time)} className={["flex items-baseline gap-2 rounded-xl border px-4 py-3 transition-colors", s.started ? "cursor-not-allowed bg-card/50 text-muted-foreground opacity-60" : active ? "border-transparent bg-foreground text-background" : "bg-card hover:bg-accent"].join(" ")}>
//               <span className="text-2xl font-semibold">{s.time}</span>
//               {s.started && <span className="text-sm font-medium">Started</span>}
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// };
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { TIME_ZONE, formatShortDate, getDayLabel, getNextDates, isSameDay, toDateKey } from "@/app/movie/[id]/libs/dates";

import { StepTitle } from "../booking/StepTitle";

type Showtime = {
  time: string;
  started: boolean;
};

const dates = getNextDates();

export const SchedulePicker = () => {
  const [selectedDate, setSelectedDate] = useState<Date>(dates[0]);
  const [time, setTime] = useState<string>();

  const isToday = isSameDay(selectedDate, dates[0]);
  const showtimes: Showtime[] = [{ time: "10:00", started: isToday }];

  return (
    <div>
      <StepTitle step="01" title="Pick your moment" detail={TIME_ZONE} />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {dates.map((date) => (
          <Button key={toDateKey(date)} variant={isSameDay(date, selectedDate) ? "default" : "outline"} onClick={() => setSelectedDate(date)} className="h-16 w-24 gap-1.5 flex-col rounded-2xl px-0">
            <span className="text-xs font-normal opacity-70">{getDayLabel(date)}</span>
            <span className="text-sm font-semibold">{formatShortDate(date)}</span>
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {showtimes.map((s) => (
          <Button key={s.time} variant={s.time === time ? "secondary" : "outline"} disabled={s.started} onClick={() => setTime(s.time)} className="h-auto gap-2 rounded-xl px-4 py-3">
            <span className="text-sm font-medium">{s.time}</span>
            {s.started && <span className="text-xs">Started</span>}
          </Button>
        ))}
      </div>
    </div>
  );
};
