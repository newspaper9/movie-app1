"use client";

import { StepTitle } from "./StepTitle";

import { TIME_ZONE } from "@/app/movie/[id]/libs/dates";

import { ShowingHallAlt } from "../hall/ShowingHallAlt";
import { SchedulePicker } from "../schedule/SchedulePicker";
import { HallFilter } from "@/components/ui/movie/hall-filter";
import { hallIds } from "@/constants/hall";

export const BookingFlow = (props: BookingFlowProps) => {
  return (
    <div>
      <section id="booking" className="scroll-mt-24 space-y-12">
        <SchedulePicker />

        <div className="min-w-0 lg:flex-1s">
          <StepTitle step="02" title="Find your favorite seat" detail={`Hall ${props.hall}`} />
          <ShowingHallAlt {...props} />
        </div>
      </section>
    </div>
  );
};
