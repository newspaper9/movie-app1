import { VIP_PRICE, formatMoney } from "../../../libs/pricing";
import { HallLayout } from "./HallLayout";

const ITEMS = [
  { label: "Available", className: "h-3 w-3 rounded bg-zinc-500/30" },
  { label: "Selected", className: "h-3 w-3 rounded bg-primary " },
  { label: "Taken", className: "h-3 w-3 rounded bg-zinc-800" },
  { label: `VIP · ${formatMoney(VIP_PRICE)}`, className: "h-3 w-3 rounded bg-amber-500/20 ring-1 ring-inset ring-amber-600/70" },
];

export const SeatKey = () => {
  return (
    
    <div className="mt-5 flex flex-wrap justify-center gap-5 text-xs text-muted-foreground">
      {ITEMS.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`inline-block h-3 w-3 shrink-0 rounded ${item.className}`} aria-hidden="true" />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
};
