// import { createHmac, timingSafeEqual } from "crypto";

// export const STAFF_COOKIE = "staff_session";
// export const STAFF_SESSION_SECONDS = 60 * 60 * 8; // 8 tsag

// const sign = (secret: string) => createHmac("sha256", secret).update("box-office-staff-session").digest("hex");

// const safeEqual = (a: string, b: string) => {
//   const x = Buffer.from(a);
//   const y = Buffer.from(b);
//   return x.length === y.length && timingSafeEqual(x, y);
// };

// export const isPinCorrect = (input: string) => {
//   const pin = process.env.STAFF_PIN;
//   return Boolean(pin) && safeEqual(input, pin as string);
// };

// export const createStaffToken = () => {
//   const pin = process.env.STAFF_PIN;
//   return pin ? sign(pin) : null;
// };

// export const isStaffToken = (token?: string) => {
//   const pin = process.env.STAFF_PIN;
//   if (!pin || !token) return false;
//   return safeEqual(token, sign(pin));
// };
