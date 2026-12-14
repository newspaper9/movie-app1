// "use server";

// import { cookies } from "next/headers";
// import { put } from "@vercel/blob";

// import { getTicket } from "@/lib/cloud-storage";
// import { STAFF_COOKIE, STAFF_SESSION_SECONDS, createStaffToken, isPinCorrect, isStaffToken } from "@/lib/staff-auth";

// const toSummary = (ticket: StoredTicket): ScanSummary => ({
//   movieTitle: ticket.movieTitle,
//   dateText: ticket.dateText,
//   time: ticket.time,
//   hall: ticket.hall,
//   seats: ticket.seats.map((seat) => seat.id),
//   customerName: ticket.customerName,
//   checkedAt: ticket.checkedAt,
// });

// export const staffLogin = async (pin: string): Promise<boolean> => {
//   if (!isPinCorrect(pin)) return false;

//   const token = createStaffToken();
//   if (!token) return false;

//   (await cookies()).set(STAFF_COOKIE, token, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     path: "/",
//     maxAge: STAFF_SESSION_SECONDS,
//   });

//   return true;
// };

// export const staffLogout = async () => {
//   (await cookies()).delete(STAFF_COOKIE);
// };

// export const scanCheckIn = async (ticketId: string): Promise<ScanCheckInResult> => {
//   // 1. Staff cookie shalgana
//   const token = (await cookies()).get(STAFF_COOKIE)?.value;
//   if (!isStaffToken(token)) return { state: "unauthorized" };

//   try {
//     // 2. Ticket haij olno (id UUID bish bol getTicket nullbutsaana)
//     const ticket = await getTicket(ticketId);
//     if (!ticket) return { state: "not_found" };

//     // 3. Ali hediin check-in hiisen bol dahin bichihgui
//     if (ticket.status === "checked") {
//       return { state: "already_checked", ticket: toSummary(ticket) };
//     }

//     // 4. Blob dotor "checked" bolgono
//     const updated: StoredTicket = { ...ticket, status: "checked", checkedAt: new Date().toISOString() };

//     await put(`tickets/${ticket.id}.json`, JSON.stringify(updated, null, 2), {
//       access: "private",
//       contentType: "application/json",
//       allowOverwrite: true,
//     });

//     return { state: "admitted", ticket: toSummary(updated) };
//   } catch (error) {
//     console.error("Scan check-in failed:", error);
//     return { state: "failed" };
//   }
// };
