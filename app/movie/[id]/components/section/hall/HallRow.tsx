// import { Fragment } from "react";
// import { cn } from "@/lib/utils";
// import { SeatButton } from "./SeatButton";

// export const HallRow = (props: HallRowProps) => {
//   const label = (
//     <span className="flex w-8 shrink-0 flex-col items-center text-xs font-medium text-muted-foreground">
//       {props.row.letter}
//       {props.row.vip && <span className="text-[10px] font-bold text-amber-500">VIP</span>}
//     </span>
//   );

//   return (
//     <div className={cn("flex items-center justify-center gap-3 rounded-xl px-3 py-1", props.row.vip && "bg-amber-500/10")}>
//       {label}

//       <div className="flex gap-1.5 sm:gap-2">
//         {props.row.seats.map((seat, index) => {
//           const column = index + 1;

//           return (
//             <Fragment key={column}>
//               {seat ? <SeatButton seat={seat} chosen={props.chosenSeatIds.includes(seat.id)} sold={props.soldIds.includes(seat.id)} onPick={props.onPick} /> : <span className="size-8 sm:size-10" aria-hidden="true" />}
//               {props.aislesAfter.includes(column) && <span className="w-4 sm:w-6" aria-hidden="true" />}
//             </Fragment>
//           );
//         })}
//       </div>

//       {label}
//     </div>
//   );
// };

import { SeatButton } from "./SeatButton";

export const HallRow = ({ row, aislesAfter, chosenSeatIds, soldIds, onPick }: HallRowProps) => {
  const rowLetter = row.letter.trim().toUpperCase();
  const isVip = rowLetter === "E" || rowLetter === "F";

  return (
    <div role="group" className={`flex items-center justify-center gap-2 rounded-lg px-2 py-1 ${isVip ? "bg-amber-500/10 ring-1 ring-amber-500/25" : ""}`}>
      <span className="flex w-8 shrink-0 flex-col items-center text-xs text-muted-foreground">
        <span>{row.letter}</span>
        {isVip && <span className="text-[10px] font-semibold tracking-wider text-amber-400 uppercase">VIP</span>}
      </span>

      <div className="flex items-center gap-1.5">
        {row.seats.map((seat, columnIndex) => {
          const seatNumber = columnIndex + 1;
          const hasAisleAfter = aislesAfter.includes(seatNumber);

          return (
            <div key={`${row.letter}-${seatNumber}`} className={`flex size-8 items-center justify-center ${hasAisleAfter ? "mr-5" : ""}`}>
              {seat ? <SeatButton seat={seat} vip={isVip} chosen={chosenSeatIds.includes(seat.id)} sold={soldIds.includes(seat.id)} onPick={onPick} /> : null}
            </div>
          );
        })}
      </div>

      <span className="flex w-8 shrink-0 flex-col items-center text-xs text-muted-foreground">{row.letter}</span>
    </div>
  );
};
