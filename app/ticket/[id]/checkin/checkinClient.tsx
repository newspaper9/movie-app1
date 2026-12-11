"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Film } from "lucide-react";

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

  const phoneTail = String(ticket.customerPhone ?? "").slice(-2);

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
    <main className="main-content">
      <section className="mx-auto max-w-sm px-4 py-6 sm:py-8">
        <h1 className="mb-5 text-lg font-semibold tracking-tight sm:text-xl">Ticket check-in</h1>

        <div className="space-y-5">
          <div className="overflow-hidden rounded-xl h-fit w-fit border border-border bg-card shadow-sm">
            <div className="flex items-center justify-between gap-3 bg-primary px-4 py-2.5 text-sm text-primary-foreground">
              <span className="inline-flex items-center gap-2 font-semibold">
                <Film className="size-4" aria-hidden="true" />
                Box Office
              </span>
              <span className="font-mono text-xs uppercase tracking-wider">ADMIT {ticket.seats.length}</span>
            </div>

            <div className="flex items-center gap-4 p-4">
              <div className="relative aspect-[2/3] w-20 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-border">
                {posterSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={posterSrc} alt={ticket.movieTitle} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Poster</div>
                )}
              </div>
              <div className="min-w-0">
                <h2 className="break-words font-heading text-lg font-semibold leading-tight">{ticket.movieTitle}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{ticket.dateText}</p>
              </div>
            </div>

            <div className="border-t border-border px-4 py-3.5">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Showtime</p>
                  <p className="text-lg font-semibold tabular-nums">{ticket.time}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Hall</p>
                  <p className="text-lg font-semibold">{ticket.hall}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Seats</p>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {ticket.seats.map((seat, idx) => (
                      <span key={seat.id || idx} className="rounded border border-border bg-muted px-2 py-0.5 font-mono text-sm">
                        {seat.id}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 border-t border-dashed border-border bg-muted/40 p-4 text-card-foreground">
              <p className="text-xs text-muted-foreground">Ticket holder</p>
              <p className="break-words text-base font-semibold">{ticket.customerName}</p>
              {phoneTail && <p className="text-xs text-muted-foreground">•••• ••{phoneTail}</p>}

              <div className="mt-2 flex items-center justify-between border-t border-dashed border-border pt-2.5 text-sm">
                <span>Total</span>
                <span className="font-semibold tabular-nums">₮ {Number(ticket.total || 0).toLocaleString()}</span>
              </div>

              <p className="mt-1 break-all font-mono text-xs text-muted-foreground">{ticket.id}</p>
            </div>
          </div>

          <form onSubmit={handleCheckIn} className="rounded-xl border border-foreground/15 bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold">Staff admission</h2>
              <span className={`rounded-md border px-2.5 py-1 text-xs font-medium ${admitted ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-border bg-muted/60 text-muted-foreground"}`}>{label}</span>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              {done ? (
                <p className="text-sm text-muted-foreground">{admitted ? "Returning to the scanner..." : "This ticket has already been used."}</p>
              ) : (
                <>
                  <label htmlFor="staff-pin" className="mb-2 block text-xs font-medium text-muted-foreground">
                    Staff PIN
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="staff-pin"
                      type="password"
                      value={pin}
                      onChange={(e) => {
                        setPin(e.target.value);
                        if (result) setResult(null);
                      }}
                      disabled={submitting}
                      placeholder="••••"
                      className="h-10 w-36 rounded-lg border border-input bg-background px-3 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-50"
                    />
                    <button type="submit" disabled={!pin.trim() || submitting} className="h-10 shrink-0 rounded-lg border border-border bg-muted px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent disabled:opacity-50">
                      {submitting ? "Checking in…" : "Check in ticket"}
                    </button>
                  </div>
                </>
              )}

              {result && (
                <p role="status" className={`mt-3 rounded-lg border px-3 py-2 text-xs font-medium ${admitted ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400" : "border-red-500/40 bg-red-500/10 text-red-400"}`}>
                  {CHECKIN_MESSAGES[result]}
                </p>
              )}

              <p className="mt-3 text-xs text-muted-foreground">Checking in admits everyone on this ticket.</p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
