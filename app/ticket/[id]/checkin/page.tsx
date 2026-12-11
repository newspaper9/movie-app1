// // "use client";

// // import { useEffect, useState } from "react";
// // import { useParams } from "next/navigation";
// // import { getTicket } from "@/lib/cloud-storage";

// // export default function TicketCheckInPage() {
// //   const { id } = useParams<{ id: string }>();
// //   const ticketCode = decodeURIComponent(id || "");

// //   const [ticket, setTicket] = useState<StoredTicket | null>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [pin, setPin] = useState("");
// //   const [checkedIn, setCheckedIn] = useState(false);

// //   useEffect(() => {
// //     if (!ticketCode) {
// //       setLoading(false);
// //       return;
// //     }

// //     getTicket(ticketCode)
// //       .then((data) => {
// //         setTicket(data ?? null);
// //       })
// //       .finally(() => {
// //         setLoading(false);
// //       });
// //   }, [ticketCode]);

// //   const handleCheckIn = (e: React.FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();
// //     if (!pin.trim()) return;
// //     setCheckedIn(true);
// //   };

// //   if (loading) {
// //     return (
// //       <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
// //         <p className="text-sm text-zinc-400">Loading ticket...</p>
// //       </main>
// //     );
// //   }

// //   if (!ticket) {
// //     return (
// //       <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
// //         <p className="text-sm text-zinc-400">Ticket not found.</p>
// //       </main>
// //     );
// //   }

// //   const posterSrc = ticket.poster ? (ticket.poster.startsWith("http") ? ticket.poster : `https://image.tmdb.org/t/p/w500${ticket.poster}`) : null;

// //   return (
// //     <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4 py-10">
// //       <div className="w-full max-w-md space-y-5">
// //         <h1 className="text-2xl font-bold tracking-tight">Ticket check-in</h1>

// //         <div className="rounded-2xl border border-white/15 bg-[#141414] overflow-hidden">
// //           <div className="bg-white text-black px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
// //             <span>Box Office</span>
// //             <span>ADMIT {ticket?.seats?.length ?? 0}</span>
// //           </div>

// //           <div className="p-4 flex gap-4 border-b border-white/10">
// //             <div className="w-20 h-28 rounded-lg bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center text-xs text-zinc-400">{posterSrc ? <img src={posterSrc} alt={ticket.movieTitle} className="h-full w-full object-cover" /> : "Poster"}</div>
// //             <div className="flex flex-col justify-center">
// //               <h2 className="text-lg font-semibold">{ticket.movieTitle}</h2>
// //               <p className="text-sm text-zinc-400 mt-1">{ticket.dateText}</p>
// //             </div>
// //           </div>

// //           <div className="px-4 py-3.5 grid grid-cols-3 gap-2 border-b border-white/10">
// //             <div>
// //               <p className="text-xs text-zinc-400">Showtime</p>
// //               <p className="text-base font-bold mt-0.5">{ticket.time}</p>
// //             </div>
// //             <div>
// //               <p className="text-xs text-zinc-400">Hall</p>
// //               <p className="text-base font-bold mt-0.5">{ticket.hall}</p>
// //             </div>
// //             <div>
// //               <p className="text-xs text-zinc-400">Seats</p>
// //               <div className="flex flex-wrap gap-1.5 mt-1">
// //                 {ticket.seats.map((seat, idx) => (
// //                   <span key={idx} className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">
// //                     {seat.id}
// //                   </span>
// //                 ))}
// //               </div>
// //             </div>
// //           </div>

// //           <div className="p-4 space-y-2">
// //             <div>
// //               <p className="text-xs text-zinc-400">Ticket holder</p>
// //               <p className="text-base font-semibold">{ticket.customerName}</p>
// //             </div>

// //             <div className="pt-2 border-t border-dashed border-white/15 flex items-center justify-between">
// //               <span className="text-sm text-zinc-400">Total</span>
// //               <span className="text-base font-bold">₮ {Number(ticket.total || 0).toLocaleString()}</span>
// //             </div>

// //             <p className="text-xs text-zinc-500 font-mono pt-1">{ticket.id}</p>
// //           </div>
// //         </div>

// //         <form onSubmit={handleCheckIn} className="rounded-2xl border border-white/15 bg-[#141414] p-4 space-y-3">
// //           <div className="flex items-center justify-between">
// //             <h2 className="text-sm font-semibold">Staff admission</h2>
// //             <span className={`text-xs ${checkedIn ? "text-emerald-400 font-medium" : "text-zinc-400"}`}>{checkedIn ? "Checked in" : "Awaiting check-in"}</span>
// //           </div>

// //           <div>
// //             <label className="block text-xs text-zinc-400 mb-1.5">Staff PIN</label>
// //             <div className="flex gap-2">
// //               <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} disabled={checkedIn} placeholder="••••" className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-white/40 disabled:opacity-50" />
// //               <button type="submit" disabled={!pin.trim() || checkedIn} className="shrink-0 rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 transition">
// //                 {checkedIn ? "Done" : "Check in ticket"}
// //               </button>
// //             </div>
// //           </div>

// //           <p className="text-xs text-zinc-500">Checking in admits everyone on this ticket.</p>
// //         </form>
// //       </div>
// //     </main>
// //   );
// // }
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useParams } from "next/navigation";
// // import { getTicket } from "@/lib/cloud-storage";
// // import TicketCheckIn from "./ticketcheckin";

// // export default function TicketCheckInPage() {
// //   const { id } = useParams<{ id: string }>();
// //   const ticketCode = decodeURIComponent(id || "");

// //   const [ticket, setTicket] = useState<StoredTicket | null>(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     if (!ticketCode) {
// //       setLoading(false);
// //       return;
// //     }
// //     getTicket(ticketCode)
// //       .then((data) => setTicket(data ?? null))
// //       .finally(() => setLoading(false));
// //   }, [ticketCode]);

// //   if (loading) return <p className="p-4 text-sm text-zinc-400">Loading ticket...</p>;
// //   if (!ticket) return <p className="p-4 text-sm text-zinc-400">Ticket not found.</p>;

// //   return <TicketCheckIn ticket={ticket} />;
// // }

// import { Suspense } from "react";
// import { notFound } from "next/navigation";
// import { getTicket } from "@/lib/cloud-storage";
// import CheckinClient from "./checkinClient";

// async function CheckinLoader({ params }: { params: Promise<{ id: string }> }) {
//   const { id } = await params;
//   const ticket = await getTicket(decodeURIComponent(id));
//   if (!ticket) notFound();
//   return <CheckinClient ticket={ticket} />;
// }

// export default function TicketCheckInPage({ params }: { params: Promise<{ id: string }> }) {
//   return (
//     <Suspense
//       fallback={
//         <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4">
//           <p className="text-sm text-zinc-400">Loading ticket...</p>
//         </main>
//       }
//     >
//       <CheckinLoader params={params} />
//     </Suspense>
//   );
// }

import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getTicket } from "@/lib/cloud-storage";
import CheckinClient from "./checkinClient"; // өөрийн client компонентын нэрээр

async function CheckinContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getTicket(id);

  if (!ticket) notFound();

  return <CheckinClient ticket={ticket} />;
}

export default function CheckInPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-sm px-4 py-10">
          <p className="text-sm text-muted-foreground">Loading check-in...</p>
        </main>
      }
    >
      <CheckinContent params={params} />
    </Suspense>
  );
}
