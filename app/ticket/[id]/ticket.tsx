import { notFound } from "next/navigation";
import { getTicket } from "@/lib/cloud-storage";
import QRCode from "qrcode";

export default async function TicketPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ticket = await getTicket(id);
  if (!ticket) notFound();

const qrSvg = await QRCode.toString(ticket.id, {
  type: "svg",
  margin: 1,
  width: 164,
});
  const seatIds = ticket.seats.map((s: SeatInfo) => s.id);

  return (
    <main className="mx-auto max-w-sm px-4 py-10">
      <h1 className="mb-5 text-xl font-semibold tracking-tight">Booking confirmed</h1>
      {/* Box Office tolgoi, poster, Showtime / Hall / Seats, holder, total */}
      <div className="mx-auto w-fit rounded-xl bg-white p-2" dangerouslySetInnerHTML={{ __html: qrSvg }} />
      <p className="mt-2 break-all text-center font-mono text-xs text-muted-foreground">{ticket.id}</p>
    </main>
  );
}
