// "use client";

// import { useState } from "react";

// type TicketCheckInProps = {
//   ticket: StoredTicket;
//   initialCheckedIn?: boolean;
//   onVerifyCheckIn?: (pin: string) => Promise<boolean> | boolean;
// };

// export default function TicketCheckIn({ ticket, initialCheckedIn = false, onVerifyCheckIn }: TicketCheckInProps) {
//   const [pin, setPin] = useState("");
//   const [checkedIn, setCheckedIn] = useState(initialCheckedIn);
//   const [error, setError] = useState("");
//   const [submitting, setSubmitting] = useState(false);

//   const handleCheckIn = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!pin.trim() || checkedIn) return;

//     setError("");
//     setSubmitting(true);

//     try {
//       const ok = onVerifyCheckIn ? await onVerifyCheckIn(pin.trim()) : true;
//       if (!ok) {
//         setError("Incorrect staff PIN.");
//         return;
//       }
//       setCheckedIn(true);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   return (
//     <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4 py-10">
//       <div className="w-full max-w-md space-y-5">
//         <h1 className="text-2xl font-bold tracking-tight">Ticket check-in</h1>

//         <div className="rounded-2xl border border-white/15 bg-[#141414] overflow-hidden">
//           <div className="bg-white text-black px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
//             <span>Box Office</span>
//             <span>ADMIT {ticket?.seats?.length ?? 0}</span>
//           </div>

//           <div className="p-4 flex gap-4 border-b border-white/10">
//             <div className="w-20 h-28 rounded-lg bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center text-xs text-zinc-400">{ticket.poster ? <img src={ticket.poster} alt={ticket.movieTitle} className="w-full h-full object-cover" /> : "Poster"}</div>
//             <div className="flex flex-col justify-center">
//               <h2 className="text-lg font-semibold">{ticket.movieTitle}</h2>
//               <p className="text-sm text-zinc-400 mt-1">{ticket.dateText}</p>
//             </div>
//           </div>

//           <div className="px-4 py-3.5 grid grid-cols-3 gap-2 border-b border-white/10">
//             <div>
//               <p className="text-xs text-zinc-400">Showtime</p>
//               <p className="text-base font-bold mt-0.5">{ticket.time}</p>
//             </div>
//             <div>
//               <p className="text-xs text-zinc-400">Hall</p>
//               <p className="text-base font-bold mt-0.5">{ticket.hall}</p>
//             </div>
//             <div>
//               <p className="text-xs text-zinc-400">Seats</p>
//               <div className="flex flex-wrap gap-1.5 mt-1">
//                 {ticket.seats.map((seat) => (
//                   <span key={seat.id} className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">
//                     {seat.id}
//                   </span>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="p-4 space-y-2">
//             <div>
//               <p className="text-xs text-zinc-400">Ticket holder</p>
//               <p className="text-base font-semibold">{ticket.customerName}</p>
//             </div>

//             <div className="pt-2 border-t border-dashed border-white/15 flex items-center justify-between">
//               <span className="text-sm text-zinc-400">Total</span>
//               <span className="text-base font-bold">₮ {ticket.total.toLocaleString()}</span>
//             </div>

//             <p className="text-xs text-zinc-500 font-mono pt-1">{ticket.id}</p>
//           </div>
//         </div>

//         <form onSubmit={handleCheckIn} className="rounded-2xl border border-white/15 bg-[#141414] p-4 space-y-3">
//           <div className="flex items-center justify-between">
//             <h2 className="text-sm font-semibold">Staff admission</h2>
//             <span className={`text-xs ${checkedIn ? "text-emerald-400 font-medium" : "text-zinc-400"}`}>{checkedIn ? "Checked in" : "Awaiting check-in"}</span>
//           </div>

//           <div>
//             <label className="block text-xs text-zinc-400 mb-1.5">Staff PIN</label>
//             <div className="flex gap-2">
//               <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} disabled={checkedIn || submitting} placeholder="••••" className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-white/40 disabled:opacity-50" />
//               <button type="submit" disabled={!pin.trim() || checkedIn || submitting} className="shrink-0 rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 transition">
//                 {checkedIn ? "Done" : submitting ? "Checking..." : "Check in ticket"}
//               </button>
//             </div>
//             {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
//           </div>

//           <p className="text-xs text-zinc-500">Checking in admits everyone on this ticket.</p>
//         </form>
//       </div>
//     </main>
//   );
// }

import { ScanLine, Camera } from "lucide-react";
export default function Scanner() {
  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <p className="text-xs uppercase tracking-widest text-primary dark:text-stone-200">Cinema entrance</p>
      <h1 className="mb-3 mt-2 text-4xl font-bold">Scan. Check. Enjoy.</h1>
      <p className="mb-8 text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>
      <div className="rounded-2xl border bg-card p-6">
        <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
          {/* <video src=""></video> */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-zinc-500">
            <ScanLine className="w-15 h-15  " viewBox="0 0 24 24" fill="none" strokeWidth={1} />
            <p className="text-xs">Position the ticket QR inside the frame</p>
          </div>
        </div>
        <button className="group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 mt-5 h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90">
          <Camera className="lucide  justify-end lucide-camera" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /> Enable Camera{" "}
        </button>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</p>
      </div>
    </div>
  );
};
