import { useEffect, useState } from 'react';

export interface OfficeStatus {
  isOpen: boolean;
  label: 'OPEN' | 'CLOSED';
  detail: string;
  currentDay: string;
  istTimeFormatted: string;
}

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT_TO_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

/**
 * Computes real-time office status in Hyderabad (IST / Asia/Kolkata).
 * Hours: Mon–Sat 10:00 AM – 6:00 PM IST, Sunday Closed.
 */
export function getOfficeStatus(now: Date = new Date()): OfficeStatus {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);

  const getPart = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const weekdayShort = getPart('weekday');
  const dayIndex = SHORT_TO_INDEX[weekdayShort] ?? 0;
  const hour = Number.parseInt(getPart('hour'), 10) || 0;
  const minute = Number.parseInt(getPart('minute'), 10) || 0;
  const minutesOfDay = hour * 60 + minute;

  const openMinutes = 10 * 60; // 10:00 AM
  const closeMinutes = 18 * 60; // 6:00 PM

  const istTimeFormatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const isWorkday = dayIndex >= 1 && dayIndex <= 6; // Monday..Saturday
  const isOpen = isWorkday && minutesOfDay >= openMinutes && minutesOfDay < closeMinutes;

  let detail = '';
  if (isOpen) {
    detail = `Open now · Closes 6:00 PM IST`;
  } else if (isWorkday && minutesOfDay < openMinutes) {
    detail = `Closed now · Opens today at 10:00 AM IST`;
  } else if (dayIndex >= 1 && dayIndex <= 5 && minutesOfDay >= closeMinutes) {
    detail = `Closed now · Opens tomorrow at 10:00 AM IST`;
  } else {
    // Saturday >= 6:00 PM or anytime Sunday
    detail = `Closed now · Opens Monday at 10:00 AM IST`;
  }

  return {
    isOpen,
    label: isOpen ? 'OPEN' : 'CLOSED',
    detail,
    currentDay: DAY_NAMES[dayIndex],
    istTimeFormatted,
  };
}

export function useOfficeStatus(): OfficeStatus {
  const [status, setStatus] = useState<OfficeStatus>(() => getOfficeStatus());

  useEffect(() => {
    const sync = () => setStatus(getOfficeStatus());
    sync();
    const id = window.setInterval(sync, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}
