// "use server";

// import { randomUUID } from "crypto";
// import { put } from "@vercel/blob";

// export const saveTicket = async (values: SaveTicketInputProps): Promise<string> => {
//   const ticket = {
//     ...values,
//     id: randomUUID(),
//     createdAt: new Date().toISOString(),
//   };

//   const safeDate = values.dateText.replace(/[^a-zA-Z0-9-]/g, "-");
//   const safeTime = values.time.replace(/[^a-zA-Z0-9-]/g, "-");

//   await put(`tickets/${values.movieId}-${safeDate}-${safeTime}.json`, JSON.stringify(ticket, null, 2), {
//     access: "private",
//     contentType: "application/json",
//     allowOverwrite: true,
//   });

//   return ticket.id;
// };

"use server";

import { randomUUID } from "crypto";
import { get, put } from "@vercel/blob";

export const saveTicket = async (values: SaveTicketInputProps): Promise<string> => {
  const ticket = {
    ...values,
    id: randomUUID(),
    createdAt: new Date().toISOString(),
  };

  await put(`tickets/${ticket.id}.json`, JSON.stringify(ticket, null, 2), {
    access: "private",
    contentType: "application/json",
  });

  return ticket.id;
};

export const getTicket = async (id: string) => {
  try {
    const result = await get(`tickets/${id}.json`, { access: "private" });
    if (!result || result.statusCode !== 200) return null;

    const text = await new Response(result.stream).text();
    return JSON.parse(text);
  } catch (err) {
    console.error("Failed to read ticket:", err);
    return null;
  }
};
