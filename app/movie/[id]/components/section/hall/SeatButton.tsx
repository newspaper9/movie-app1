// export const SeatButton = ({ seat, vip = false, chosen = false, sold = false, onPick }: SeatButtonProps) => {
//   const baseClass = "h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40";

//   const stateClass = sold ? "cursor-not-allowed opacity-35" : chosen ? "border-primary/70 bg-primary text-primary-foreground" : vip ? "border-amber-600/70 bg-amber-500/20 text-amber-950" : "border-border bg-muted/70 text-foreground hover:border-foreground/50";

//   return (
//     <button type="button" disabled={sold} onClick={() => onPick(seat.id)} className={`${baseClass} ${stateClass}`}>
//       {seat.number}
//     </button>
//   );
// };
export const SeatButton = ({ seat, vip = false, chosen = false, sold = false, onPick }: SeatButtonProps) => {
  const baseClass = "h-8 w-8 shrink-0 rounded-t-lg rounded-b border-b-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

  const stateClass = sold ? "cursor-not-allowed border-zinc-500/40 bg-zinc-500/20 text-muted-foreground opacity-35" : chosen ? "border-primary/70 bg-primary text-primary-foreground shadow-md shadow-primary/20" : vip ? "border-amber-600/70 bg-amber-500/20 text-amber-950 ring-1 ring-inset ring-amber-600/70 hover:bg-amber-500/35 dark:text-amber-200" : "border-zinc-500/40 bg-zinc-500/20 text-foreground hover:bg-zinc-500/40";

  return (
    <button type="button" disabled={sold} aria-label={sold ? `Seat ${seat.id}, taken` : `Seat ${seat.id}`} onClick={() => onPick(seat.id)} className={`${baseClass} ${stateClass}`}>
      {sold ? "×" : seat.number}
    </button>
  );
};
