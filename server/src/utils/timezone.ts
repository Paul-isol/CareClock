export const GRACE_PERIOD_MS = 2 * 60 * 60 * 1000; // 2 hours (AGENTS.md)

export interface LocalDateParts {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  weekday: number; // 1 (Monday) - 7 (Sunday)
  hour: number; // 0-23
  minute: number; // 0-59
}

const WEEKDAY_MAP: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

export function isValidTimezone(timezone: string): boolean {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

export function getLocalDateParts(date: Date, timezone: string): LocalDateParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const lookup = (type: string): string =>
    parts.find((p) => p.type === type)?.value ?? "";

  const hourRaw = Number(lookup("hour"));
  const weekdayStr = lookup("weekday");

  return {
    year: Number(lookup("year")),
    month: Number(lookup("month")),
    day: Number(lookup("day")),
    weekday: WEEKDAY_MAP[weekdayStr] ?? 1,
    hour: hourRaw === 24 ? 0 : hourRaw,
    minute: Number(lookup("minute")),
  };
}

/**
 * Convert a wall-clock date/time in `timezone` into a UTC Date.
 */
export function localDateTimeToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timezone: string
): Date {
  // Initial guess treating the local components as UTC
  const guessUtc = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  const asLocal = getLocalDateParts(new Date(guessUtc), timezone);
  const localAsUtc = Date.UTC(
    asLocal.year,
    asLocal.month - 1,
    asLocal.day,
    asLocal.hour,
    asLocal.minute,
    0,
    0
  );
  const offsetMs = localAsUtc - guessUtc;
  return new Date(guessUtc - offsetMs);
}

/**
 * Returns the UTC [start, end) range covering a patient's local calendar day.
 */
export function getLocalDayBoundsUtc(
  date: Date,
  timezone: string
): { start: Date; end: Date; parts: LocalDateParts } {
  const parts = getLocalDateParts(date, timezone);
  const start = localDateTimeToUtc(
    parts.year,
    parts.month,
    parts.day,
    0,
    0,
    timezone
  );
  const nextDayUtc = localDateTimeToUtc(
    parts.year,
    parts.month,
    parts.day + 1,
    0,
    0,
    timezone
  );
  return { start, end: nextDayUtc, parts };
}
