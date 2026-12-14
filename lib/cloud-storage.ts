"use server";

import { randomUUID, timingSafeEqual } from "crypto";
import { BlobNotFoundError, get, put } from "@vercel/blob";
import { HALLS } from "@/constants/hall";
import { buildRows } from "@/app/movie/[id]/libs/hall-grid";
import { MAX_SEATS } from "@/app/movie/[id]/libs/pricing";

const showingKey = (movieId: number, dateText: string, time: string) => `${movieId}_${dateText.replace(/[^a-zA-Z0-9]/g, "-")}_${time.replace(":", "-")}`;

// null = file baikhgui. Busad aldaa garval throw hiine (hooson jagsaalt bolgokhgui)
const readJson = async <T>(path: string): Promise<T | null> => {
  try {
    // useCache: false → hamgiin suuliin zahialsan suudliig unshina
    const result = await get(path, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return null;
    return JSON.parse(await new Response(result.stream).text()) as T;
  } catch (error) {
    if (error instanceof BlobNotFoundError) return null;
    throw error;
  }
};

export const getSoldSeatIds = async (movieId: number, dateText: string, time: string): Promise<string[]> => {
  const sold = await readJson<string[]>(`sold/${showingKey(movieId, dateText, time)}.json`);
  return sold ?? [];
};

type SaveResult = { ok: true; id: string } | { ok: false; error: string; takenSeatIds?: string[] };

export const saveTicket = async (values: SaveTicketInputProps): Promise<SaveResult> => {
  // 1. Suudal ni ene hall-d bgaa esekhiig shalgaad, une-g server deer avna
  const hallSeats = new Map(
    buildRows(HALLS[values.hall])
      .flatMap((row) => row.seats)
      .filter((seat): seat is SeatInfo => seat !== null)
      .map((seat) => [seat.id, seat]),
  );

  if (values.seats.length === 0 || values.seats.length > MAX_SEATS) {
    return { ok: false, error: `Choose 1 to ${MAX_SEATS} seats.` };
  }

  const seats: SeatInfo[] = [];
  for (const picked of values.seats) {
    const seat = hallSeats.get(picked.id);
    if (!seat) return { ok: false, error: `Seat ${picked.id} does not exist.` };
    seats.push(seat);
  }
  const total = seats.reduce((sum, seat) => sum + seat.price, 0);

  // 2. Zahialsan suudal baigaa esekhiig shalgana
  const alreadySold = await getSoldSeatIds(values.movieId, values.dateText, values.time);
  const taken = seats.filter((seat) => alreadySold.includes(seat.id));

  if (taken.length > 0) {
    return {
      ok: false,
      error: `Seat ${taken.map((s) => s.id).join(", ")} was just taken. Please pick another.`,
      takenSeatIds: taken.map((s) => s.id),
    };
  }

  // 3. Hadgalna
  const ticket = {
    ...values,
    seats,
    total,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    status: "valid" as const,
  };
  await put(`tickets/${ticket.id}.json`, JSON.stringify(ticket, null, 2), {
    access: "private",
    contentType: "application/json",
  });

  const merged = [...new Set([...alreadySold, ...seats.map((s) => s.id)])];

  await put(`sold/${showingKey(values.movieId, values.dateText, values.time)}.json`, JSON.stringify(merged), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: true,
  });

  return { ok: true, id: ticket.id };
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// id-g file-iin zamd oruulakhaas umnu shalgana (../ met yum oruulakhaas sergiilne)
export const getTicket = async (id: string): Promise<StoredTicket | null> => {
  if (!UUID_REGEX.test(id)) return null;
  return readJson<StoredTicket>(`tickets/${id}.json`);
};

// ---------- Check-in ----------

const isPinCorrect = (input: string, expected: string) => {
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

export const checkInTicket = async (id: string, pin: string): Promise<CheckInResult> => {
  const staffPin = process.env.STAFF_PIN;
  if (!staffPin) return "failed";
  if (!isPinCorrect(pin, staffPin)) return "wrong_pin";

  try {
    const ticket = await getTicket(id);
    if (!ticket) return "not_found";
    if (ticket.status === "checked") return "already_used";

    await put(`tickets/${ticket.id}.json`, JSON.stringify({ ...ticket, status: "checked", checkedAt: new Date().toISOString() }, null, 2), {
      access: "private",
      contentType: "application/json",
      allowOverwrite: true,
    });

    return "admitted";
  } catch (error) {
    console.error("Check-in failed:", error);
    return "failed";
  }
};

export const verifyStaffPin = async (pin: string): Promise<boolean> => {
  const staffPin = process.env.STAFF_PIN;
  return Boolean(staffPin) && isPinCorrect(pin, staffPin as string);
};
