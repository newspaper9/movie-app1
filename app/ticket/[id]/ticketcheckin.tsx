"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

export default function TicketCheckInPage() {
  const { id } = useParams<{ id: string }>();
  const ticketCode = decodeURIComponent(id || "SAMPLE_TICKET_PREVIEW1");

  const [pin, setPin] = useState("");
  const [checkedIn, setCheckedIn] = useState(false);

  const handleCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) return;
    setCheckedIn(true);
  };

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-5">
        <h1 className="text-2xl font-bold tracking-tight">Ticket check-in</h1>

        {/* Тасалбарын карт */}
        <div className="rounded-2xl border border-white/15 bg-[#141414] overflow-hidden">
          {/* Дээд цагаан хэсэг */}
          <div className="bg-white text-black px-4 py-2.5 flex items-center justify-between text-xs font-semibold">
            <span>Box Office</span>
            <span>ADMIT 2</span>
          </div>

          {/* Киноны мэдээлэл */}
          <div className="p-4 flex gap-4 border-b border-white/10">
            <div className="w-20 h-28 rounded-lg bg-zinc-800 shrink-0 overflow-hidden flex items-center justify-center text-xs text-zinc-400">Poster</div>
            <div className="flex flex-col justify-center">
              <h2 className="text-lg font-semibold">Resident Evil</h2>
              <p className="text-sm text-zinc-400 mt-1">Friday, November 13, 2026</p>
            </div>
          </div>

          {/* Цаг, Танхим, Суудал */}
          <div className="px-4 py-3.5 grid grid-cols-3 gap-2 border-b border-white/10">
            <div>
              <p className="text-xs text-zinc-400">Showtime</p>
              <p className="text-base font-bold mt-0.5">10:00</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Hall</p>
              <p className="text-base font-bold mt-0.5">A</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Seats</p>
              <div className="flex gap-1.5 mt-1">
                <span className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">D5</span>
                <span className="px-2 py-0.5 text-xs rounded border border-white/20 bg-white/5">D6</span>
              </div>
            </div>
          </div>

          {/* Эзэмшигч болон Үнэ */}
          <div className="p-4 space-y-2">
            <div>
              <p className="text-xs text-zinc-400">Ticket holder</p>
              <p className="text-base font-semibold">Sample Guest</p>
            </div>

            <div className="pt-2 border-t border-dashed border-white/15 flex items-center justify-between">
              <span className="text-sm text-zinc-400">Total</span>
              <span className="text-base font-bold">₮ 40,000</span>
            </div>

            <p className="text-xs text-zinc-500 font-mono pt-1">{ticketCode}</p>
          </div>
        </div>

        {/* Staff admission хэсэг */}
        <form onSubmit={handleCheckIn} className="rounded-2xl border border-white/15 bg-[#141414] p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Staff admission</h2>
            <span className={`text-xs ${checkedIn ? "text-emerald-400 font-medium" : "text-zinc-400"}`}>{checkedIn ? "Checked in" : "Awaiting check-in"}</span>
          </div>

          <div>
            <label className="block text-xs text-zinc-400 mb-1.5">Staff PIN</label>
            <div className="flex gap-2">
              <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} disabled={checkedIn} placeholder="••••" className="w-full rounded-lg border border-white/15 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-white/40 disabled:opacity-50" />
              <button type="submit" disabled={!pin.trim() || checkedIn} className="shrink-0 rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-zinc-200 disabled:bg-zinc-700 disabled:text-zinc-400 transition">
                {checkedIn ? "Done" : "Check in ticket"}
              </button>
            </div>
          </div>

          <p className="text-xs text-zinc-500">Checking in admits everyone on this ticket.</p>
        </form>
      </div>
    </main>
  );
}
