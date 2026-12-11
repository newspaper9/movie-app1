// import { Suspense } from "react";
// import { headers } from "next/headers";
// import { notFound } from "next/navigation";
// import { Film } from "lucide-react";
// import ReactDOM from "react-dom";
// import { QRCodeSVG } from "qrcode.react";
// import { TicketActions } from "./ticketActions";

// import { getTicket } from "@/lib/cloud-storage";
// import { formatMoney } from "@/app/movie/[id]/libs/pricing";

// const TicketDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
//   const { id } = await params;

//   const ticket = await getTicket(id);
//   if (!ticket) notFound();

//   // const baseUrl = "https://movie-app1-peach.vercel.app";
//   // const checkInUrl = `${baseUrl}/ticket/${encodeURIComponent(ticket.id)}/checkin`;

//   const posterSrc = ticket.poster ? (ticket.poster.startsWith("http") ? ticket.poster : `https://image.tmdb.org/t/p/w500${ticket.poster}`) : null;
//   const phoneTail = String(ticket.customerPhone ?? "").slice(-2);

//   return (
//     <div>
//       <div id="ticket-card" className="overflow-hidden rounded-2xl border bg-card shadow-sm">
//         <div className="flex items-center justify-between bg-primary px-4 py-2.5 text-sm text-primary-foreground">
//           <span className="inline-flex items-center gap-2 font-semibold">
//             <Film className="size-4" aria-hidden="true" />
//             Box Office
//           </span>
//           <span className="font-mono text-xs uppercase tracking-wider">Admit {ticket.seats.length}</span>
//         </div>

//         <div className="flex items-center gap-4 p-4">
//           <div className="relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
//             {posterSrc ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img src={posterSrc} alt={`${ticket.movieTitle} poster`} className="h-full w-full object-cover" />
//             ) : (
//               <div className="flex h-full items-center justify-center text-xs text-muted-foreground">No poster</div>
//             )}
//           </div>
//           <div className="min-w-0">
//             <p className="text-lg font-bold leading-tight">{ticket.movieTitle}</p>
//             <p className="mt-1 text-sm text-muted-foreground">{ticket.dateText}</p>
//           </div>
//         </div>

//         <div className="flex gap-6 border-t px-4 py-4">
//           <div>
//             <p className="text-xs text-muted-foreground">Showtime</p>
//             <p className="text-xl font-semibold">{ticket.time}</p>
//           </div>
//           <div>
//             <p className="text-xs text-muted-foreground">Hall</p>
//             <p className="text-xl font-semibold">{ticket.hall}</p>
//           </div>
//           <div className="min-w-0">
//             <p className="text-xs text-muted-foreground">Seats</p>
//             <div className="mt-1 flex flex-wrap gap-1.5">
//               {ticket.seats.map((seat: SeatInfo) => (
//                 <span key={seat.id} className="rounded-md border bg-muted px-2 py-0.5 font-mono text-sm">
//                   {seat.id}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="space-y-1 border-t border-dashed px-4 py-4">
//           <p className="text-xs text-muted-foreground">Ticket holder</p>
//           <p className="text-lg font-semibold">{ticket.customerName}</p>
//           <p className="text-sm text-muted-foreground">•••• ••{phoneTail}</p>
//           <p className="pt-2 text-sm">
//             Total <span className="ml-1 font-semibold">{formatMoney(ticket.total)}</span>
//           </p>
//           <p className="break-all font-mono text-xs text-muted-foreground">{ticket.id}</p>
//         </div>

//         <div className="flex flex-col items-center gap-2 border-t p-4">
//           <div className="bg-white p-3">
//             <QRCodeSVG value={`https://movie-app1-peach.vercel.app/ticket/${encodeURIComponent(ticket.id)}/checkin`} />
//           </div>
//           <p className="text-sm font-medium">Scan at the entrance</p>
//         </div>
//       </div>
//       <TicketActions ticketId={ticket.id} movieTitle={ticket.movieTitle} />
//     </div>
//   );
// };

// export default function TicketPage({ params }: { params: Promise<{ id: string }> }) {
//   return (
//     <main className="mx-auto max-w-sm px-4 py-10">
//       <h1 className="mb-5 text-xl font-semibold tracking-tight">Booking confirmed</h1>
//       <Suspense fallback={<p className="text-sm text-muted-foreground">Loading your ticket...</p>}>
//         <TicketDetails params={params} />
//       </Suspense>
//     </main>
//   );
// }
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Film } from "lucide-react";
import QRCode from "qrcode";
import { TicketActions } from "./ticketActions";

import { getTicket } from "@/lib/cloud-storage";
import { formatMoney } from "@/app/movie/[id]/libs/pricing";

const TicketDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;

  const ticket = await getTicket(id);
  if (!ticket) notFound();

  const baseUrl = "https://movie-app1-peach.vercel.app";
  const checkInUrl = `${baseUrl}/ticket/${encodeURIComponent(ticket.id)}/checkin`;

  const qrSvg = await QRCode.toString(checkInUrl, {
    type: "svg",
    margin: 2,
  });

  const posterSrc = ticket.poster ? (ticket.poster.startsWith("http") ? ticket.poster : `https://image.tmdb.org/t/p/w500${ticket.poster}`) : null;
  const phoneTail = String(ticket.customerPhone ?? "").slice(-2);

  return (
    <div>
      <div id="ticket-card" className="overflow-hidden rounded-2xl border bg-card shadow-sm">
        <div className="flex items-center justify-between bg-primary px-4 py-2.5 text-sm text-primary-foreground">
          <span className="inline-flex items-center gap-2 font-semibold">
            <Film className="size-4" aria-hidden="true" />
            Box Office
          </span>
          <span className="font-mono text-xs uppercase tracking-wider">Admit {ticket.seats.length}</span>
        </div>

        <div className="flex items-center gap-4 p-4">
          <div className="relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
            {posterSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={posterSrc} alt={`${ticket.movieTitle} poster`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-muted-foreground">No poster</div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight">{ticket.movieTitle}</p>
            <p className="mt-1 text-sm text-muted-foreground">{ticket.dateText}</p>
          </div>
        </div>

        <div className="flex gap-6 border-t px-4 py-4">
          <div>
            <p className="text-xs text-muted-foreground">Showtime</p>
            <p className="text-xl font-semibold">{ticket.time}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Hall</p>
            <p className="text-xl font-semibold">{ticket.hall}</p>
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">Seats</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {ticket.seats.map((seat: { id: string }) => (
                <span key={seat.id} className="rounded-md border bg-muted px-2 py-0.5 font-mono text-sm">
                  {seat.id}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1 border-t border-dashed px-4 py-4">
          <p className="text-xs text-muted-foreground">Ticket holder</p>
          <p className="text-lg font-semibold">{ticket.customerName}</p>
          <p className="text-sm text-muted-foreground">•••• ••{phoneTail}</p>
          <p className="pt-2 text-sm">
            Total <span className="ml-1 font-semibold">{formatMoney(ticket.total)}</span>
          </p>
          <p className="break-all font-mono text-xs text-muted-foreground">{ticket.id}</p>
        </div>

        <div className="flex flex-col items-center gap-2 border-t p-4">
          <div className="size-40 rounded-xl bg-white p-2 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: qrSvg }} />
          <p className="text-sm font-medium">Scan at the entrance</p>
        </div>
      </div>
      <TicketActions ticketId={ticket.id} movieTitle={ticket.movieTitle} />
    </div>
  );
};

export default function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-sm px-4 py-10">
      <h1 className="mb-5 text-xl font-semibold tracking-tight">Booking confirmed</h1>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading your ticket...</p>}>
        <TicketDetails params={params} />
      </Suspense>
    </main>
  );
}
