import { addDays, format, isToday, isTomorrow } from "date-fns";

export const TIME_ZONE = "Asia/Ulaanbaatar";
export const DAYS_AHEAD = 7;
export const toDateKey = (date: Date) => format(date, "yyyy-MM-dd");
export const isSameDay = (a: Date, b: Date) => toDateKey(a) === toDateKey(b);
export const getNextDates = (from: Date = new Date(), count: number = DAYS_AHEAD) => Array.from({ length: count }, (_, index) => addDays(from, index));

export const getDayLabel = (date: Date) => (isToday(date) ? "TODAY" : isTomorrow(date) ? "TOMORROW" : format(date, "EEE").toUpperCase());
export const formatShortDate = (date: Date) => format(date, "MMM dd"); // Dec 07
export const formatFullDate = (date: Date) => format(date, "EEE, MMM d, yyyy"); // Mon, Dec 7, 2026
