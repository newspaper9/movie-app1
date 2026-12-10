import { HallRow } from "./HallRow";
import { SeatKey } from "./SeatKey";
import { HallFrame } from "./HallFrame";

export const HallLayout = ({ rows, aislesAfter, chosenSeatIds, soldIds, onPick }: HallLayoutProps) => {
  return (
    <div>
      <HallFrame>
        <div className="mx-auto w-max min-w-120">
          <div className="mx-auto mb-10 w-4/5">
            <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 to-transparent" />
            <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">Screen this way</p>
          </div>

          <div className="space-y-3">
            {rows.map((row) => (
              <HallRow key={row.letter} row={row} aislesAfter={aislesAfter} chosenSeatIds={chosenSeatIds} soldIds={soldIds} onPick={onPick} />
            ))}
          </div>
        </div>
      </HallFrame>
      <SeatKey />
    </div>
  );
};
