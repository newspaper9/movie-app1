// // "use client";

// // import { useState } from "react";

// // type TicketCheckInProps = {
// //   ticket: StoredTicket;
// //   initialCheckedIn?: boolean;
// //   onVerifyCheckIn?: (pin: string) => Promise<boolean> | boolean;
// // };

// // export default function TicketCheckIn({ ticket, initialCheckedIn = false, onVerifyCheckIn }: TicketCheckInProps) {
// //   const [pin, setPin] = useState("");
// //   const [checkedIn, setCheckedIn] = useState(initialCheckedIn);
// //   const [error, setError] = useState("");
// //   const [submitting, setSubmitting] = useState(false);

// //   const handleCheckIn = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!pin.trim() || checkedIn) return;

// //     setError("");
// //     setSubmitting(true);

// //     try {
// //       const ok = onVerifyCheckIn ? await onVerifyCheckIn(pin.trim()) : true;
// //       if (!ok) {
// //         setError("Incorrect staff PIN.");
// //         return;
// //       }
// //       setCheckedIn(true);
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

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
// //             <div className="w-20 h-28 rounded-lg bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center text-xs text-zinc-400">{ticket.poster ? <img src={ticket.poster} alt={ticket.movieTitle} className="w-full h-full object-cover" /> : "Poster"}</div>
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
// //                 {ticket.seats.map((seat) => (
// //                   <span key={seat.id} className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">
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
// //               <span className="text-base font-bold">₮ {ticket.total.toLocaleString()}</span>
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
// //               <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} disabled={checkedIn || submitting} placeholder="••••" className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-white/40 disabled:opacity-50" />
// //               <button type="submit" disabled={!pin.trim() || checkedIn || submitting} className="shrink-0 rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 transition">
// //                 {checkedIn ? "Done" : submitting ? "Checking..." : "Check in ticket"}
// //               </button>
// //             </div>
// //             {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
// //           </div>

// //           <p className="text-xs text-zinc-500">Checking in admits everyone on this ticket.</p>
// //         </form>
// //       </div>
// //     </main>
// //   );
// // }

// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useZxing } from "react-zxing";
// import { ScanLine, Camera } from "lucide-react";
// import { ScannerMessage, ScannerState } from "./states";

// function getTicketIdFromQr(qrText: string): string | null {
//   const text = qrText.trim();
//   if (!text) return null;

//   if (text.includes("/ticket/")) {
//     const afterTicket = text.split("/ticket/")[1];
//     const id = afterTicket.split("/")[0];
//     return id || null;
//   }

//   if (!text.includes(" ")) {
//     return text;
//   }

//   return null;
// }

// export default function ScanPage() {
//   const router = useRouter();
//   const [state, setState] = useState<ScannerState>("scanning");
//   const [paused, setPaused] = useState(false);

//   const isActiveCamera = state === "scanning" || state === "invalid_qr";

//   const { ref } = useZxing({
//     paused: paused || !isActiveCamera,
//     onDecodeResult(result) {
//       if (paused) return;

//       const ticketId = getTicketIdFromQr(result.rawValue);

//       if (!ticketId) {
//         setState("invalid_qr");
//         return;
//       }

//       setPaused(true);
//       router.push(`/ticket/${ticketId}/checkin`);
//     },
//     onError(error) {
//       const msg = String(error || "").toLowerCase();

//       if (msg.includes("notallowed") || msg.includes("permission")) {
//         setState("denied");
//       } else if (msg.includes("notfound") || msg.includes("device") || msg.includes("camera")) {
//         setState("unavailable");
//       }
//     },
//   });

//   function handleEnableCamera() {
//     if (typeof window !== "undefined" && !window.isSecureContext) {
//       setState("insecure");
//       return;
//     }

//     setPaused(false);
//     setState("scanning");
//   }

//   return (
//     <div className="mx-auto max-w-lg px-5 py-14">
//       <p className="text-xs uppercase tracking-widest text-primary dark:text-stone-200">Cinema entrance</p>
//       <h1 className="mb-3 mt-2 text-4xl font-bold">Scan. Check. Enjoy.</h1>
//       <p className="mb-8 text-sm text-muted-foreground">Scan a guest’s ticket to view their booking. Staff PIN is required to check in.</p>

//       <div className="rounded-2xl border bg-card p-6">
//         <div className="relative min-h-72 overflow-hidden rounded-xl bg-black">
//           <video ref={ref} muted playsInline className={isActiveCamera ? "h-full w-full object-cover" : "hidden"} />

//           {!isActiveCamera && (
//             <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-zinc-400">
//               <ScanLine className="h-14 w-14" fill="none" strokeWidth={1} />
//               <p className="text-xs">Position the ticket QR inside the frame</p>
//               <ScannerMessage state={state} />
//             </div>
//           )}
//         </div>

//         <button type="button" onClick={handleEnableCamera} className="group/button mt-5 inline-flex h-12 w-full shrink-0 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-clip-padding px-2.5 text-sm font-medium whitespace-nowrap text-primary-foreground bg-primary transition-all outline-none select-none hover:bg-primary/90 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50">
//           <Camera className="lucide lucide-camera" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
//           Enable Camera
//         </button>

//         <p className="mt-4 text-xs leading-5 text-muted-foreground">Camera access requires HTTPS or localhost. Scan only Box Office tickets. The camera stops after a successful scan.</p>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useRef, useState } from "react";
import { useZxing } from "react-zxing";
import { Camera, Lock, ScanLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import { checkInTicket, getTicket, verifyStaffPin } from "@/lib/cloud-storage";
import { ScannerMessage, ScannerState } from "./states";

const MESSAGES: Record<CheckInResult, string> = {
  admitted: "Checked in. Enjoy the movie!",
  wrong_pin: "Incorrect staff PIN.",
  not_found: "Ticket not found.",
  already_used: "This ticket has already been checked in.",
  concurrent: "Ticket changed during check-in. Please scan again.",
  failed: "Check-in failed. Please try again.",
};

const UUID_REGEX = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;

// QR dotor "<uuid>" esvel ".../ticket/<uuid>" baij bolno
const getTicketIdFromQr = (qrText: string) => qrText.match(UUID_REGEX)?.[0].toLowerCase() ?? null;

const Header = ({ text }: { text: string }) => (
  <>
    <p className="text-xs uppercase tracking-widest text-primary dark:text-stone-200">Cinema entrance</p>
    <h1 className="mb-3 mt-2 text-4xl font-bold">Scan. Check. Enjoy.</h1>
    <p className="mb-8 text-sm text-muted-foreground">{text}</p>
  </>
);

// ---------- 1. PIN (neg udaa) ----------

const PinForm = ({ onUnlock }: { onUnlock: (pin: string) => void }) => {
  const [pin, setPin] = useState("");
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!pin.trim() || checking) return;

    setChecking(true);
    setError(null);

    try {
      if (await verifyStaffPin(pin.trim())) {
        onUnlock(pin.trim());
      } else {
        setError("Incorrect staff PIN.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <Header text="Enter the staff PIN once, then scan tickets. Each ticket is checked in automatically." />

      <form onSubmit={handleSubmit} className="rounded-2xl border bg-card p-6">
        <label htmlFor="staff-pin" className="mb-2 block text-xs font-medium text-muted-foreground">
          Staff PIN
        </label>
        <input
          id="staff-pin"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          value={pin}
          onChange={(e) => {
            setPin(e.target.value);
            setError(null);
          }}
          disabled={checking}
          placeholder="••••"
          className="h-12 w-full rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-50"
        />

        {error && (
          <p role="alert" className="mt-3 text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" className="mt-4 h-12 w-full" disabled={!pin.trim() || checking}>
          <Lock />
          {checking ? "Checking..." : "Start scanning"}
        </Button>
      </form>
    </div>
  );
};

// ---------- 2. Scanner (PIN oruulsnii daraa) ----------

type ScanResult = { code: CheckInResult; ticket: StoredTicket | null };

const Scanner = ({ pin, onLock }: { pin: string; onLock: () => void }) => {
  const [state, setState] = useState<ScannerState>("scanning");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  // Neg QR-iig davhar unshikhaas sergiilne
  const busyRef = useRef(false);

  const isActiveCamera = (state === "scanning" || state === "invalid_qr") && !checking && !result;

  const scanNext = () => {
    busyRef.current = false;
    setResult(null);
    setState("scanning");
  };

  const { ref } = useZxing({
    paused: !isActiveCamera,
    async onDecodeResult(decoded) {
      if (busyRef.current) return;

      const ticketId = getTicketIdFromQr(decoded.rawValue);

      if (!ticketId) {
        setState("invalid_qr");
        return;
      }

      busyRef.current = true;
      setChecking(true);

      try {
        const code = await checkInTicket(ticketId, pin);

        // PIN env-d oorchlogdson bol dahin PIN asuuna
        if (code === "wrong_pin") {
          onLock();
          return;
        }

        const ticket = code === "admitted" || code === "already_used" ? await getTicket(ticketId) : null;
        setResult({ code, ticket });
      } catch {
        setResult({ code: "failed", ticket: null });
      } finally {
        setChecking(false);
      }
    },
    onError(error) {
      const msg = String(error || "").toLowerCase();

      if (msg.includes("notallowed") || msg.includes("permission")) {
        setState("denied");
      } else if (msg.includes("notfound") || msg.includes("device") || msg.includes("camera")) {
        setState("unavailable");
      }
    },
  });

  // Amjilttai check-in hiisnii daraa 3 sekundiin daraa daraagiin ticket
  useEffect(() => {
    if (result?.code !== "admitted") return;
    const timer = setTimeout(scanNext, 3000);
    return () => clearTimeout(timer);
  }, [result]);

  const handleEnableCamera = () => {
    if (typeof window !== "undefined" && !window.isSecureContext) {
      setState("insecure");
      return;
    }

    setState("scanning");
  };

  const good = result?.code === "admitted";

  return (
    <div className="mx-auto max-w-lg px-5 py-14">
      <Header text="Scan a guest’s ticket. It is checked in automatically." />

      <div className="rounded-2xl border bg-card p-6">
        {/* video ni yamar ch uyd mount hiigdsen baih ystoi, tiimees hidden class ashiglana */}
        <div className={result ? "hidden" : "relative min-h-72 overflow-hidden rounded-xl bg-black"}>
          <video ref={ref} muted playsInline className={isActiveCamera ? "h-full w-full object-cover" : "hidden"} />

          {!isActiveCamera && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-zinc-400">
              <ScanLine className="h-14 w-14" fill="none" strokeWidth={1} />
              {checking ? <p className="text-sm">Checking ticket...</p> : <p className="text-xs">Position the ticket QR inside the frame</p>}
              {!checking && <ScannerMessage state={state} />}
            </div>
          )}
        </div>

        {result && (
          <div className={`rounded-xl border p-5 ${good ? "border-emerald-500/40" : "border-red-500/40"}`}>
            <p className={`text-xl font-bold ${good ? "text-emerald-400" : "text-red-400"}`}>{MESSAGES[result.code]}</p>

            {result.ticket && (
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Movie</dt>
                  <dd className="text-right font-semibold">{result.ticket.movieTitle}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Showtime</dt>
                  <dd>
                    {result.ticket.dateText} · {result.ticket.time}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Hall / Seats</dt>
                  <dd>
                    {result.ticket.hall} · {result.ticket.seats.map((seat) => seat.id).join(", ")}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Guest</dt>
                  <dd>{result.ticket.customerName}</dd>
                </div>
              </dl>
            )}

            <Button className="mt-5 h-12 w-full" onClick={scanNext}>
              Scan next ticket
            </Button>
          </div>
        )}

        {!result && (
          <Button type="button" onClick={handleEnableCamera} className="mt-5 h-12 w-full">
            <Camera />
            Enable Camera
          </Button>
        )}

        <p className="mt-4 text-xs leading-5 text-muted-foreground">Camera access requires HTTPS or localhost. Scan only Box Office tickets.</p>

        <button type="button" onClick={onLock} className="mt-3 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">
          Lock scanner
        </button>
      </div>
    </div>
  );
};

// ---------- 3. Huudas ----------

export default function ScanPage() {
  const [pin, setPin] = useState<string | null>(null);

  if (!pin) return <PinForm onUnlock={setPin} />;
  return <Scanner pin={pin} onLock={() => setPin(null)} />;
}
