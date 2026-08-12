"use client";

import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { es } from "date-fns/locale";
import { useMemo, useState } from "react";
import type { Reserva } from "@/lib/types";

type Props = {
  reservas: Reserva[];
  checkIn: string;
  checkOut: string;
  onChange: (checkIn: string, checkOut: string) => void;
};

function toIso(d: Date) {
  return format(d, "yyyy-MM-dd");
}

function isNightBooked(day: Date, reservas: Reserva[]) {
  const iso = toIso(day);
  return reservas.some((r) => {
    const start = startOfDay(parseISO(r.fecha_llegada));
    const end = startOfDay(parseISO(r.fecha_salida));
    return (
      (isSameDay(day, start) || isBefore(start, day)) && isBefore(day, end)
    );
  });
}

function rangeHasBooking(startIso: string, endIso: string, reservas: Reserva[]) {
  const start = parseISO(startIso);
  const end = parseISO(endIso);
  if (!isBefore(start, end)) return true;
  const nights = eachDayOfInterval({ start, end: addDays(end, -1) });
  return nights.some((d) => isNightBooked(d, reservas));
}

export function BookingCalendar({
  reservas,
  checkIn,
  checkOut,
  onChange,
}: Props) {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const today = startOfDay(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(month), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(month), { weekStartsOn: 0 });
    return eachDayOfInterval({ start, end });
  }, [month]);

  function handleSelect(day: Date) {
    if (isBefore(day, today)) return;
    if (isNightBooked(day, reservas)) return;

    const iso = toIso(day);

    if (!checkIn || (checkIn && checkOut)) {
      onChange(iso, "");
      return;
    }

    if (isBefore(day, parseISO(checkIn)) || isSameDay(day, parseISO(checkIn))) {
      onChange(iso, "");
      return;
    }

    if (rangeHasBooking(checkIn, iso, reservas)) {
      onChange(iso, "");
      return;
    }

    onChange(checkIn, iso);
  }

  function inSelectedRange(day: Date) {
    if (!checkIn) return false;
    const start = parseISO(checkIn);
    if (!checkOut) return isSameDay(day, start);
    const end = parseISO(checkOut);
    return (
      (isSameDay(day, start) || isBefore(start, day)) &&
      (isSameDay(day, end) || isBefore(day, end))
    );
  }

  return (
    <div className="calendar">
      <div className="calendar-header">
        <button
          type="button"
          className="cal-nav"
          onClick={() => setMonth((m) => addMonths(m, -1))}
          aria-label="Mes anterior"
        >
          ‹
        </button>
        <h3>{format(month, "MMMM yyyy", { locale: es })}</h3>
        <button
          type="button"
          className="cal-nav"
          onClick={() => setMonth((m) => addMonths(m, 1))}
          aria-label="Mes siguiente"
        >
          ›
        </button>
      </div>

      <div className="calendar-weekdays">
        {["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>

      <div className="calendar-grid">
        {days.map((day) => {
          const booked = isNightBooked(day, reservas);
          const past = isBefore(day, today);
          const selected = inSelectedRange(day);
          const isStart = checkIn && isSameDay(day, parseISO(checkIn));
          const isEnd = checkOut && isSameDay(day, parseISO(checkOut));
          const outside = !isSameMonth(day, month);

          return (
            <button
              key={toIso(day)}
              type="button"
              disabled={past || booked}
              onClick={() => handleSelect(day)}
              className={[
                "cal-day",
                outside ? "is-outside" : "",
                past ? "is-past" : "",
                booked ? "is-booked" : "",
                selected ? "is-selected" : "",
                isStart ? "is-start" : "",
                isEnd ? "is-end" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <span>{format(day, "d")}</span>
            </button>
          );
        })}
      </div>

      <div className="calendar-legend">
        <span>
          <i className="dot available" /> Disponible
        </span>
        <span>
          <i className="dot booked" /> Reservado
        </span>
        <span>
          <i className="dot selected" /> Selección
        </span>
      </div>

      {(checkIn || checkOut) && (
        <p className="calendar-range">
          {checkIn ? format(parseISO(checkIn), "d MMM yyyy", { locale: es }) : "—"}
          {" → "}
          {checkOut
            ? format(parseISO(checkOut), "d MMM yyyy", { locale: es })
            : "elige salida"}
        </p>
      )}
    </div>
  );
}
