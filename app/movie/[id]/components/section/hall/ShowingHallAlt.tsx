// import { HALLS } from "@/constants/hall";

// export const ShowingHallAlt = (props: BookingFlowProps) => {
//   const hall = HALLS[props.hall];

//   return (
//     <div>
//       <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
//         {Array.from({ length: hall.rows }, (_, index) => {
//           const rowLabel = String.fromCharCode(65 + index);

//           return (
//             <div key={`row-${index}`}>
//               {rowLabel}
//               <div className="flex">
//                 {Array.from({ length: hall.columns }, (_, columnIndex) => {
//                   const seatId = `${rowLabel}${columnIndex + 1}`;

//                   return (
//                     <div className="h-8 w-8" key={`column-${index}-${columnIndex}`}>
//                       <button type="button">{seatId}</button>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// "use client";

// import { useState } from "react";
// import { HALLS } from "@/constants/hall";
// import { HallRow } from "./HallRow";

// export const ShowingHallAlt = (props: BookingFlowProps) => {
//   const hall = HALLS[props.hall];
//   const [selectedSeats, setSelectedSeats] = useState<string[]>([]);

//   const handleToggleSeat = (seatId: string) => {
//     setSelectedSeats((prev) => (prev.includes(seatId) ? prev.filter((item) => item !== seatId) : [...prev, seatId]));
//   };

//   return (
//     <div>
//       <div className="overflow-x-auto rounded-2xl border bg-card px-4 py-10">
//         <div className="mx-auto w-max min-w-100">
//           {/* Screen this way  */}
//           <div className="mx-auto mb-10 w-4/5">
//             <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-gradient-to-b from-primary/10 to-transparent" />
//             <p className="mt-2 text-center text-xs uppercase tracking-widest text-muted-foreground">Screen this way</p>
//           </div>

//           {/* egnee */}
//           <div className="space-y-3">
//             {Array.from({ length: hall.rows }, (_, index) => {
//               const rowLabel = String.fromCharCode(65 + index);

//               return <HallRow key={`row-${index}`} rowLabel={rowLabel} columns={hall.columns} selectedSeats={selectedSeats} onToggleSeat={handleToggleSeat} />;
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
"use client";

import { useState } from "react";
import { HALLS } from "@/constants/hall";
import { STANDARD_PRICE, VIP_PRICE } from "@/app/movie/[id]/libs/pricing";
import { HallLayout } from "./HallLayout";

export const ShowingHallAlt = (props: BookingFlowProps) => {
  const hall: Hall = HALLS[props.hall];
  const [chosenSeatIds, setChosenSeatIds] = useState<string[]>([]);
  const soldIds: string[] = [];

  const handlePick = (id: string) => {
    setChosenSeatIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const rows: HallRowData[] = Array.from({ length: hall.rows }, (_, index) => {
    const letter = String.fromCharCode(65 + index);
    const vip = hall.vipRows?.includes(letter) ?? false;

    const seats: (SeatInfo | null)[] = Array.from({ length: hall.columns }, (_, columnIndex) => {
      const number = columnIndex + 1;
      const id = `${letter}${number}`;

      if (hall.removed?.includes(id)) return null;

      return {
        id,
        number,
        type: vip ? "vip" : "standard",
        price: vip ? VIP_PRICE : STANDARD_PRICE,
      };
    });

    return { letter, vip, seats };
  });

  return <HallLayout rows={rows} aislesAfter={hall.aislesAfter ?? []} chosenSeatIds={chosenSeatIds} soldIds={soldIds} onPick={handlePick} />;
};
