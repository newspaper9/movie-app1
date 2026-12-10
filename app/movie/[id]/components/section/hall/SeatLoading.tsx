import { HallFrame } from "./HallFrame";

export const SeatLoading = () => {
  return (
    <HallFrame>
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 text-muted-foreground" aria-busy="true">
        <p className="text-sm">Finding the best seats...</p>
      </div>
    </HallFrame>
  );
};
