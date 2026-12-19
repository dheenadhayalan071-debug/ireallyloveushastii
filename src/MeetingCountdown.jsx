import { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";

export const MEETING_DATE_ISO = "2026-12-21T09:15:00+05:30";
const MEETING_TIMESTAMP = Date.parse(MEETING_DATE_ISO);

function getUnitLabel(value, unit) {
  return value === 1 ? unit : `${unit}s`;
}

function getCountdownParts() {
  const distance = Math.max(0, MEETING_TIMESTAMP - Date.now());

  return {
    days: Math.floor(distance / 86_400_000),
    hours: Math.floor(distance / 3_600_000) % 24,
    minutes: Math.floor(distance / 60_000) % 60,
    seconds: Math.floor(distance / 1_000) % 60,
    complete: distance === 0,
  };
}

export default function MeetingCountdown() {
  const [parts, setParts] = useState(getCountdownParts);

  useEffect(() => {
    if (parts.complete) return undefined;

    const timer = window.setInterval(() => {
      setParts(getCountdownParts());
    }, 1000);

    return () => window.clearInterval(timer);
  }, [parts.complete]);

  const label =
    [
      `${parts.days} ${getUnitLabel(parts.days, "day")}`,
      `${parts.hours} ${getUnitLabel(parts.hours, "hour")}`,
      `${parts.minutes} ${getUnitLabel(parts.minutes, "minute")}`,
      `${parts.seconds} ${getUnitLabel(parts.seconds, "second")}`,
    ].join(", ") + " remaining";

  return (
    <div className="countdown-card meeting-countdown">
      <span className="countdown-icon" aria-hidden="true">
        <CalendarClock size={22} />
      </span>
      <div className="countdown-copy">
        <strong>NEXT MEETING · MONDAY, 21 DECEMBER 2026</strong>
        <small>
          <time dateTime={MEETING_DATE_ISO}>9:15 AM IST (UTC+05:30)</time>
        </small>
        {parts.complete ? (
          <p className="countdown-complete" role="status">
            The meeting time has arrived. See you there! 🦇
          </p>
        ) : (
          <div
            className="countdown-timer"
            role="timer"
            aria-label={label}
            aria-live="off"
          >
            <span aria-hidden="true">
              <b>{parts.days}</b> {getUnitLabel(parts.days, "day")}
            </span>
            <span aria-hidden="true">
              <b>{parts.hours}</b> {getUnitLabel(parts.hours, "hour")}
            </span>
            <span aria-hidden="true">
              <b>{parts.minutes}</b> {getUnitLabel(parts.minutes, "minute")}
            </span>
            <span aria-hidden="true">
              <b>{parts.seconds}</b> {getUnitLabel(parts.seconds, "second")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
