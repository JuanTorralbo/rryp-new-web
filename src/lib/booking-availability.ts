export interface CalendarEnv {
  GONZALO_CALENDAR_ID?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  GOOGLE_REFRESH_TOKEN?: string;
}

// Published slots define working hours. Google Calendar removes busy intervals.
export async function availableSlots(env: CalendarEnv, slots: number[], duration = 1800) {
  if (!slots.length) return [];
  if (!env.GONZALO_CALENDAR_ID) return slots;
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    body: new URLSearchParams({
      grant_type: "refresh_token", refresh_token: env.GOOGLE_REFRESH_TOKEN || "",
      client_id: env.GOOGLE_CLIENT_ID || "", client_secret: env.GOOGLE_CLIENT_SECRET || "",
    }),
  });
  if (!response.ok) throw new Error("Calendar unavailable");
  const { access_token } = await response.json() as {access_token: string};
  const iso = (seconds: number) => new Date(seconds * 1000).toISOString();
  const calendar = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
    method: "POST",
    headers: { Authorization: "Bearer " + access_token, "Content-Type": "application/json" },
    body: JSON.stringify({timeMin: iso(Math.min(...slots)), timeMax: iso(Math.max(...slots) + duration), items: [{id: env.GONZALO_CALENDAR_ID}]}),
  });
  if (!calendar.ok) throw new Error("Calendar unavailable");
  const { calendars } = await calendar.json() as {calendars: Record<string,{errors?:unknown[];busy:{start:string;end:string}[]}>};
  const data = calendars[env.GONZALO_CALENDAR_ID];
  if (!data || data.errors?.length || !Array.isArray(data.busy)) throw new Error("Calendar unavailable");
  return slots.filter(t => !data.busy.some(b => Date.parse(b.start) < (t+duration)*1000 && Date.parse(b.end) > t*1000));
}
