import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "../../../libs/pricing";

export const OrderCard = (props: OrderCardProps) => {
  const count = props.seats.length;
  const total = props.seats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="sticky top-28 h-fit rounded-2xl border bg-card p-6 lg:w-80 lg:shrink-0">
      <div className="space-y-5">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Armchair className="animate-pulse text-muted-foreground" />
          <p>Your selection</p>
        </div>

        <div className="text-sm text-muted-foreground">
          {props.dateText} · {props.time ?? "Choose a showtime"} · Hall {props.hallId}
        </div>

        {count === 0 ? (
          <p className="text-muted-foreground">Your perfect seats are waiting.</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {props.seats.map((seat) => (
              <li key={seat.id} className="rounded-xl border px-3 py-1.5 text-sm">
                {seat.id} · {formatMoney(seat.price)}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between border-t pt-4">
          <span className="text-sm text-muted-foreground">
            {count} {count === 1 ? "seat" : "seats"}
          </span>
          <span className="text-3xl font-bold">{formatMoney(total)}</span>
        </div>

        <Button className="h-12 w-full" size="lg" disabled={count === 0 || !props.time} onClick={props.onProceed}>
          Continue <ArrowRight />
        </Button>

        <p className="text-center text-xs text-muted-foreground">Seats are reserved when you confirm your booking.</p>
      </div>
    </div>
  );
};
