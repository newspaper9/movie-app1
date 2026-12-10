"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { HALLS } from "@/constants/hall";
import { formatFullDate, formatShortDate, getDayLabel, getNextDates, toDateKey } from "@/app/movie/[id]/libs/dates";
import { buildRows } from "@/app/movie/[id]/libs/hall-grid";
import { MAX_SEATS, SOLD_SEATS } from "@/app/movie/[id]/libs/pricing";

import { OrderCard } from "../card/OrderCard";
import { ChooseTimeNotice } from "../hall/ChooseTimeNotice";
import { SeatLoading } from "../hall/SeatLoading";
import { ShowingHallAlt } from "../hall/ShowingHallAlt";
import { SchedulePicker } from "../schedule/SchedulePicker";
import { StepTitle } from "./StepTitle";
import { ReserveDialog } from "../reserve/ReserveDialog";

const days: ShowDay[] = getNextDates().map((date) => ({
  key: toDateKey(date),
  label: getDayLabel(date),
  dateText: formatShortDate(date),
  fullText: formatFullDate(date),
}));
// statenud
export const BookingFlow = (props: BookingFlowProps) => {
  const router = useRouter();
  const [pickedDay, setPickedDay] = useState<string>(days[0].key);
  const [pickedTime, setPickedTime] = useState<string | null>(null);
  const [chosenSeatIds, setChosenSeatIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  // )
  const rows = buildRows(HALLS[props.hall]);
  const allSeats = rows.flatMap((row) => row.seats).filter((seat): seat is SeatInfo => seat !== null);

  const chosenSeats = allSeats.filter((seat) => chosenSeatIds.includes(seat.id));
  const total = chosenSeats.reduce((sum, seat) => sum + seat.price, 0);

  //
  const handleDayChange = (key: string) => {
    setPickedDay(key);
    setPickedTime(null);
    setChosenSeatIds([]);
    setLoading(false);
  };

  const handleTimeChange = (time: string) => {
    setPickedTime(time);
    setChosenSeatIds([]);
    setLoading(true);
    setTimeout(() => setLoading(false), 700);
  };

  const handlePick = (id: string) => {
    setChosenSeatIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SEATS) return prev;
      return [...prev, id];
    });
  };

  const dateText = days.find((d) => d.key === pickedDay)?.fullText ?? "";

  return (
    <div>
      <section id="booking" className="scroll-mt-24 space-y-12">
        <SchedulePicker days={days} pickedDay={pickedDay} onDayChange={handleDayChange} times={[props.dailyTime]} pickedTime={pickedTime} onTimeChange={handleTimeChange} />

        <div className="grid grid-cols-1 gap-8 lg:flex lg:items-start">
          <div className="min-w-0 lg:flex-1">
            <StepTitle step="02" title="Find your favorite seat" detail={`Hall ${props.hall}`} />
            {!pickedTime ? <ChooseTimeNotice /> : loading ? <SeatLoading /> : <ShowingHallAlt {...props} chosenSeatIds={chosenSeatIds} soldIds={SOLD_SEATS} onPick={handlePick} />}
          </div>

          <OrderCard dateText={dateText} time={pickedTime} hallId={props.hall} seats={chosenSeats} onProceed={() => setReserveOpen(true)} />
        </div>
      </section>
      {pickedTime && (
        <ReserveDialog
          open={reserveOpen}
          onOpenChange={setReserveOpen}
          movieTitle={props.title}
          dateText={dateText}
          movieId={props.movieId}
          poster={props.poster}
          hall={props.hall}
          time={pickedTime}
          seats={chosenSeats}
          total={total}
          onConfirmed={(ticketId) => router.push(`/ticket/${ticketId}`)}
        />
      )}
    </div>
  );
};
