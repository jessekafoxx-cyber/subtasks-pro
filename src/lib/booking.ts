/**
 * Booking helpers for the post-purchase customization workshop call.
 * Availability comes from the connected calendar; the booking endpoint creates
 * the contact and the appointment in one request.
 */

export const BOOKING_API_URL = "https://backend.leadconnectorhq.com";
const VIBE_API_URL = "https://backend.leadconnectorhq.com/vibe-ai";

export const WORKSHOP_CALENDAR_ID = "gXs3HFWKKrPjJsdYibPH";
export const WORKSHOP_CALENDAR_NAME = "Website Custom Design Call";

export type FreeSlotsResponse = Record<string, { slots: string[] }>;

export type BookingPayload = {
  locationId: string;
  calendarId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  selectedSlot: string;
  selectedTimezone?: string | undefined;
  sessionId?: string | undefined;
  notes?: string | undefined;
  companyName?: string | undefined;
};

export const getBrowserTimezone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

const clampAvailabilityRange = (startMs: number, endMs: number) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const startDate = Math.max(startMs, today.getTime());
  const maxEndDate = startDate + 31 * 24 * 60 * 60 * 1000;
  const endDate = Math.min(Math.max(endMs, startDate), maxEndDate);

  return { startDate, endDate };
};

export async function fetchCalendarFreeSlots(
  calendarId: string,
  startMs: number,
  endMs: number,
): Promise<FreeSlotsResponse> {
  const { startDate, endDate } = clampAvailabilityRange(startMs, endMs);
  const params = new URLSearchParams({
    startDate: String(startDate),
    endDate: String(endDate),
    timezone: getBrowserTimezone(),
  });

  const response = await fetch(`${BOOKING_API_URL}/calendars/${calendarId}/free-slots?${params}`);
  if (!response.ok) throw new Error("Failed to fetch calendar availability");
  return (await response.json()) as FreeSlotsResponse;
}

export async function submitCalendarBooking(payload: BookingPayload) {
  const response = await fetch(`${VIBE_API_URL}/booking/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      selectedTimezone: payload.selectedTimezone ?? getBrowserTimezone(),
      sessionId: payload.sessionId ?? crypto.randomUUID(),
    }),
  });

  if (!response.ok) throw new Error("Booking submission failed");
  return response.json();
}

/** "2026-03-02" → "Mon 2 Mar" */
export function formatSlotDay(day: string) {
  const date = new Date(`${day}T12:00:00`);
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

/** ISO slot → "2:30 PM" in the visitor's timezone */
export function formatSlotTime(slot: string) {
  return new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(slot));
}
