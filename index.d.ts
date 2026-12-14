import type { z } from "zod";
import type { checkoutSchema } from "@/schemas/checkout";
import type { HALLS } from "@/constants/hall";

declare global {
  type Hall = {
    rows: number;
    columns: number;
    removed: string[];
    vipRows: string[];
    aislesAfter: number[];
  };

  type HallId = keyof typeof HALLS;

  type Movie = {
    id: number;
    title: string;
    overview: string;
    genre_ids: number[];
    vote_average: number;
    poster_path: string | null;
    backdrop_path: string | null;
  };

  type MovieListItem = Movie & {
    hall: HallId;
    time: string;
  };

  type ScheduledMovie = Movie & { hall: HallId; time: string };

  type MovieDetailsData = {
    title: string;
    overview: string;
    backdrop_path: string | null;
    poster_path: string | null;
    vote_average: number;
    genre_ids: number[];
    runtime: number;
    cast: string[];
    trailerUrl: string | null;
  };

  type SeatInfo = {
    id: string;
    number: number;
    type: "standard" | "vip";
    price: number;
  };

  type HallRowData = {
    letter: string;
    vip: boolean;
    seats: (SeatInfo | null)[];
  };

  type ShowDay = {
    key: string;
    label: string;
    dateText: string;
    fullText: string;
  };

  type CheckoutFieldsData = z.infer<typeof checkoutSchema>;

  type MovieHeroProps = {
    movie: MovieDetailsData;
    hall: HallId;
    movieId: number;
    dailyTime: string;
  };

  type BookingFlowProps = {
    movieId: number;
    title: string;
    poster: string | null;
    hall: HallId;
    dailyTime: string;
  };

  type StepTitleProps = { step: string; title: string; detail?: string };

  type SchedulePickerProps = {
    days: ShowDay[];
    pickedDay: string;
    onDayChange: (key: string) => void;
    times: string[];
    pickedTime: string | null;
    onTimeChange: (time: string) => void;
  };

  type HallLayoutProps = {
    rows: HallRowData[];
    aislesAfter: number[];
    chosenSeatIds: string[];
    soldIds: string[];
    onPick: (id: string) => void;
  };

  type ShowingHallAltProps = BookingFlowProps & Pick<HallLayoutProps, "chosenSeatIds" | "soldIds" | "onPick">;

  type HallRowProps = {
    row: HallRowData;
    aislesAfter: number[];
    chosenSeatIds: string[];
    soldIds: string[];
    onPick: (id: string) => void;
  };

  type SeatButtonProps = {
    vip?: boolean;
    seat: SeatInfo;
    chosen: boolean;
    sold: boolean;
    onPick: (id: string) => void;
  };

  type OrderCardProps = {
    dateText: string;
    time: string | null;
    hallId: HallId;
    seats: SeatInfo[];
    onProceed: () => void;
    className?: string;
  };

  type ReserveDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    movieTitle: string;
    movieId: number;
    poster?: string | null;
    hall: HallId;
    dateText: string;
    time: string;
    seats: SeatInfo[];
    total: number;
    onConflict?: (seatIds: string[]) => void;
    onConfirmed: (ticketId: string) => void;
  };

  type SaveTicketInputProps = {
    movieId: number;
    movieTitle: string;
    poster?: string | null;
    hall: HallId;
    dateText: string;
    time: string;
    seats: SeatInfo[];
    total: number;
    customerName: string;
    customerPhone: string;
  };
  type TicketStatus = "checked" | "used";

  type StoredTicket = SaveTicketInputProps & {
    id: string;
    createdAt: string;
    status: TicketStatus;
    usedAt?: string; // check-in hiisen tsag
  };

  type ScannerProps = {
    onDetected: (ticketId: string) => void;
  };
  type CheckInResult = "admitted" | "wrong_pin" | "not_found" | "already_used" | "concurrent" | "failed";

  type ScanSummary = {
    movieTitle: string;
    dateText: string;
    time: string;
    hall: HallId;
    seats: string[];
    customerName: string;
    checkedAt?: string;
  };

  type ScanCheckInResult = { state: "admitted"; ticket: ScanSummary } | { state: "already_checked"; ticket: ScanSummary } | { state: "not_found" } | { state: "unauthorized" } | { state: "failed" };
}
