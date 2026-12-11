"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { HALLS } from "@/constants/hall";
import { formatFullDate, formatShortDate, getDayLabel, getNextDates, toDateKey } from "@/app/movie/[id]/libs/dates";
import { buildRows } from "@/app/movie/[id]/libs/hall-grid";
import { MAX_SEATS } from "@/app/movie/[id]/libs/pricing";
import { SHOWTIMES } from "@/constants/hall";

import { OrderCard } from "../card/OrderCard";
import { ChooseTimeNotice } from "../hall/ChooseTimeNotice";
import { SeatLoading } from "../hall/SeatLoading";
import { ShowingHallAlt } from "../hall/ShowingHallAlt";
import { SchedulePicker } from "../schedule/SchedulePicker";
import { StepTitle } from "./StepTitle";
import { ReserveDialog } from "../reserve/ReserveDialog";
import { getSoldSeatIds } from "@/lib/cloud-storage";

const days: ShowDay[] = getNextDates().map((date) => ({
  key: toDateKey(date),
  label: getDayLabel(date),
  dateText: formatShortDate(date),
  fullText: formatFullDate(date),
}));

const isShowtimeStarted = (dayKey: string, timeStr: string | null) => {
  if (!timeStr) return false;
  if (dayKey !== days[0]?.key) return false;

  const [hours, minutes] = timeStr.split(":").map(Number);
  const now = new Date();
  const showDateTime = new Date();
  showDateTime.setHours(hours, minutes, 0, 0);

  return now >= showDateTime;
};

export const BookingFlow = (props: BookingFlowProps) => {
  const router = useRouter();
  const [pickedDay, setPickedDay] = useState<string>(days[0].key);
  const [pickedTime, setPickedTime] = useState<string | null>(null);
  const [chosenSeatIds, setChosenSeatIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);
  const [soldIds, setSoldIds] = useState<string[]>([]);

  const dateText = days.find((d) => d.key === pickedDay)?.fullText ?? "";
  const isSelectedTimeStarted = isShowtimeStarted(pickedDay, pickedTime);

  const rows = buildRows(HALLS[props.hall]);
  const allSeats = rows.flatMap((row) => row.seats).filter((seat): seat is SeatInfo => seat !== null);

  const chosenSeats = allSeats.filter((seat) => chosenSeatIds.includes(seat.id));
  const total = chosenSeats.reduce((sum, seat) => sum + seat.price, 0);

  const handleDayChange = (key: string) => {
    setPickedDay(key);
    setPickedTime(null);
    setChosenSeatIds([]);
    setLoading(false);
  };

  const handleTimeChange = async (time: string) => {
    if (isShowtimeStarted(pickedDay, time)) return;

    setPickedTime(time);
    setChosenSeatIds([]);
    setLoading(true);
    setSoldIds(await getSoldSeatIds(props.movieId, dateText, time));
    setLoading(false);
    try {
      setSoldIds(await getSoldSeatIds(props.movieId, dateText, time));
    } catch {
      setPickedTime(null); // suudliin medeelel avch chadsangui, dahin sonsoh
    } finally {
      setLoading(false);
    }
  };

  const handlePick = (id: string) => {
    if (soldIds.includes(id)) return;

    setChosenSeatIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_SEATS) return prev;
      return [...prev, id];
    });
  };
  const times = Array.from(new Set([props.dailyTime, ...SHOWTIMES].filter(Boolean)));
  return (
    <div>
      <section id="booking" className="scroll-mt-24 space-y-12">
        <SchedulePicker days={days} pickedDay={pickedDay} onDayChange={handleDayChange} times={[props.dailyTime]} pickedTime={pickedTime} onTimeChange={handleTimeChange} />

        <div className="grid grid-cols-1 gap-8 lg:flex lg:items-start">
          <div className="min-w-0 lg:flex-1">
            <StepTitle step="02" title="Find your favorite seat" detail={`Hall ${props.hall}`} />
            {!pickedTime ? <ChooseTimeNotice /> : isSelectedTimeStarted ? <div className="rounded-lg border p-8 text-center text-muted-foreground">This showtime has already started.</div> : loading ? <SeatLoading /> : <ShowingHallAlt {...props} chosenSeatIds={chosenSeatIds} soldIds={soldIds} onPick={handlePick} />}
          </div>

          <OrderCard dateText={dateText} time={isSelectedTimeStarted ? null : pickedTime} hallId={props.hall} seats={chosenSeats} onProceed={() => setReserveOpen(true)} />
        </div>
      </section>

      {pickedTime && !isSelectedTimeStarted && (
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
          onConflict={(takenIds) => {
            setSoldIds((prev) => [...new Set([...prev, ...takenIds])]);
            setChosenSeatIds((prev) => prev.filter((id) => !takenIds.includes(id)));
          }}
          onConfirmed={(id) => {
            setSoldIds((prev) => [...prev, ...chosenSeatIds]);
            setChosenSeatIds([]);
            setReserveOpen(false);
            router.push(`/ticket/${id}`);
          }}
        />
      )}
    </div>
  );
};
