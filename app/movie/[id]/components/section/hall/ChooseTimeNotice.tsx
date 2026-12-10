// export const ChooseTimeNotice = () => {
//   return (
//     <div className="flex min-h-72 items-center justify-center rounded-2xl border border-dashed text-center">
//       <p className="text-sm text-muted-foreground">Choose a showtime to see available seats</p>
//     </div>
//   );
// };
import { Armchair } from "lucide-react";

export const ChooseTimeNotice = () => {
  return (
    <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed text-center">
      <div>
        <Armchair className="lucide lucide-armchair mx-auto mb-4 text-muted-foreground" width="40" height="40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <p className="text-xl font-semibold">First, choose your showtime.</p>
        <p className="text-muted-foreground">Then make yourself comfortable.</p>
      </div>
    </div>
  );
};
