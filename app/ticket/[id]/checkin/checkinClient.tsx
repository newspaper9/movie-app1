"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type CheckInResult = "admitted" | "wrong_pin" | "not_found" | "already_used" | "concurrent" | "failed";

const CHECKIN_MESSAGES: Record<CheckInResult, string> = {
  admitted: "Ticket checked in. Returning to scanner...",
  wrong_pin: "Incorrect staff PIN.",
  not_found: "Ticket not found.",
  already_used: "This ticket has already been checked in.",
  concurrent: "Ticket changed during check-in. Please scan again.",
  failed: "Admission failed. Please try again.",
};

export default function CheckinClient({ ticket }: { ticket: StoredTicket }) {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<CheckInResult | null>(null);

  const posterSrc = ticket.poster ? (ticket.poster.startsWith("http") ? ticket.poster : `https://image.tmdb.org/t/p/w500${ticket.poster}`) : null;

  const admitted = result === "admitted";
  const alreadyUsed = result === "already_used";
  const done = admitted || alreadyUsed;

  const handleCheckIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!pin.trim() || submitting || done) return;

    setSubmitting(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 800)); // TODO: server action-аар солино

    if (pin.trim() !== "1234") {
      setResult("wrong_pin");
      setSubmitting(false);
      return;
    }

    setResult("admitted");
    setSubmitting(false);
    setTimeout(() => router.push("/scan"), 1500);
  };

  const label = admitted ? "Checked in" : alreadyUsed ? "Already checked in" : "Awaiting check-in";

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-5">
        <h1 className="text-2xl font-bold tracking-tight">Ticket check-in</h1>

        <div className="rounded-2xl border border-white/15 bg-[#141414] overflow-hidden">
          <div className="bg-white text-black px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
            <span>Box Office</span>
            <span>ADMIT {ticket.seats.length}</span>
          </div>

          <div className="p-4 flex gap-4 border-b border-white/10">
            <div className="w-20 h-28 rounded-lg bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center text-xs text-zinc-400">{posterSrc ? <img src={posterSrc} alt={ticket.movieTitle} className="h-full w-full object-cover" /> : "Poster"}</div>
            <div className="flex flex-col justify-center">
              <h2 className="text-lg font-semibold">{ticket.movieTitle}</h2>
              <p className="text-sm text-zinc-400 mt-1">{ticket.dateText}</p>
            </div>
          </div>

          <div className="px-4 py-3.5 grid grid-cols-3 gap-2 border-b border-white/10">
            <div>
              <p className="text-xs text-zinc-400">Showtime</p>
              <p className="text-base font-bold mt-0.5">{ticket.time}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Hall</p>
              <p className="text-base font-bold mt-0.5">{ticket.hall}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Seats</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {ticket.seats.map((seat, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">
                    {seat.id}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 space-y-2">
            <div>
              <p className="text-xs text-zinc-400">Ticket holder</p>
              <p className="text-base font-semibold">{ticket.customerName}</p>
            </div>

            <div className="pt-2 border-t border-dashed border-white/15 flex items-center justify-between">
              <span className="text-sm text-zinc-400">Total</span>
              <span className="text-base font-bold">₮ {Number(ticket.total || 0).toLocaleString()}</span>
            </div>

            <p className="text-xs text-zinc-500 font-mono pt-1">{ticket.id}</p>
          </div>
        </div>

        <section className="rounded-2xl border border-white/15 bg-[#141414] p-4 space-y-3">
          <h2 className="text-base font-semibold">Staff admission</h2>

          <div className="rounded-lg border border-white/15 bg-black/40 py-2.5 text-center text-sm font-medium">{label}</div>

          {done ? (
            <p className="text-sm text-zinc-400">{admitted ? "Returning to the scanner..." : "This ticket has already been used."}</p>
          ) : (
            <form onSubmit={handleCheckIn} className="space-y-3">
              <label className="block text-xs text-zinc-400">Staff PIN</label>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (result) setResult(null);
                }}
                disabled={submitting}
                placeholder="••••"
                className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm outline-none focus:border-white/40"
              />

              {result && (
                <p role="status" className="rounded-lg border border-red-500/40 px-3 py-2.5 text-sm font-medium text-red-400">
                  {CHECKIN_MESSAGES[result]}
                </p>
              )}

              <button type="submit" disabled={!pin.trim() || submitting} className="w-full rounded-lg bg-white py-2.5 text-sm font-medium text-black hover:bg-zinc-200 disabled:bg-zinc-600 disabled:text-zinc-300">
                {submitting ? "Checking in…" : "Check in ticket"}
              </button>
              <p className="text-xs text-zinc-500">Checking in admits everyone on this ticket.</p>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}
