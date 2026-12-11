"use client";

import { useState } from "react";
import { Armchair, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatMoney } from "../../../libs/pricing";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export const OrderCard = (props: OrderCardProps) => {
  const [sheetOpen, setSheetOpen] = useState(false);

  const count = props.seats.length;
  const total = props.seats.reduce((sum, seat) => sum + seat.price, 0);

  // Desktop card ba mobile Sheet hoyriin neg adil agaaulga
  const summary = (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <Armchair className="lucide lucide-armchair text-primary dark:text-stone-200" />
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

      <Button
        className="h-12 w-full"
        size="lg"
        disabled={count === 0 || !props.time}
        onClick={() => {
          setSheetOpen(false);
          props.onProceed();
        }}
      >
        Continue <ArrowRight />
      </Button>

      <p className="text-center text-xs text-muted-foreground">Seats are reserved when you confirm your booking.</p>
    </div>
  );

  return (
    <>
      {/* Desktop: baruun taliin card */}
      <div className="sticky top-28 hidden h-fit rounded-2xl border bg-card p-6 lg:block lg:w-80 lg:shrink-0">{summary}</div>

      {/* Mobile: dood taliin bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t bg-background/95 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
        <div>
          <p className="text-xs text-muted-foreground">{formatMoney(total)}</p>
          <p className="text-xs text-muted-foreground">{count} seats selected</p>
        </div>

        <Button className="h-11 px-5" onClick={() => setSheetOpen(true)}>
          Review seats <ArrowRight />
        </Button>
      </div>

      {/* Mobile: "Review seats" darakhad garch irekh tsonkh */}
      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl px-5 pb-8 lg:hidden">
          <SheetHeader className="flex flex-col gap-0.5 p-4">
            <SheetTitle className="font-heading text-base font-medium text-foreground">Your movie night</SheetTitle>
          </SheetHeader>
          <div className="mt-6">{summary}</div>
        </SheetContent>
      </Sheet>
    </>
  );
};
