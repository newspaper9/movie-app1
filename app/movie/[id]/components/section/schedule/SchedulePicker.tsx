"use client";

import { Button } from "@/components/ui/button";
import { TIME_ZONE } from "@/app/movie/[id]/libs/dates";

import { StepTitle } from "../booking/StepTitle";

export const SchedulePicker = (props: SchedulePickerProps) => {
  return (
    <div>
      <StepTitle step="01" title="Pick your moment" detail={TIME_ZONE} />

      <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
        {props.days.map((day) => (
          <Button key={day.key} variant={day.key === props.pickedDay ? "default" : "outline"} onClick={() => props.onDayChange(day.key)} className="h-16 w-24 gap-1.5 flex-col rounded-2xl px-0">
            <span className="text-xs font-normal opacity-70">{day.label}</span>
            <span className="text-sm font-semibold">{day.dateText}</span>
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {props.times.map((time) => (
          <Button key={time} variant={time === props.pickedTime ? "secondary" : "outline"} onClick={() => props.onTimeChange(time)} className="h-auto gap-2 rounded-xl px-4 py-3">
            <span className="text-sm font-medium">{time}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
