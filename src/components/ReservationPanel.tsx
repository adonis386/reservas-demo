"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { BookingCalendar } from "@/components/BookingCalendar";
import { MOBILIARIO_OPTIONS, MOTIVO_OPTIONS } from "@/lib/data";
import type {
  Apartamento,
  MobiliarioAdicional,
  MotivoReserva,
  Reserva,
} from "@/lib/types";

type Props = {
  apartamento: Apartamento;
  reservas: Reserva[];
};

export function ReservationPanel({ apartamento, reservas }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [documento, setDocumento] = useState("");
  const [nombre, setNombre] = useState("");
  const [huespedes, setHuespedes] = useState(1);
  const [mobiliario, setMobiliario] = useState<MobiliarioAdicional[]>([
    "ninguno",
  ]);
  const [motivo, setMotivo] = useState<MotivoReserva>("vacaciones");
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  const cortesia = useMemo(
    () => MOTIVO_OPTIONS.find((m) => m.value === motivo)?.cortesia ?? null,
    [motivo],
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const a = new Date(checkIn + "T00:00:00");
    const b = new Date(checkOut + "T00:00:00");
    return Math.max(0, Math.round((b.getTime() - a.getTime()) / 86400000));
  }, [checkIn, checkOut]);

  function toggleMobiliario(value: MobiliarioAdicional) {
    if (value === "ninguno") {
      setMobiliario(["ninguno"]);
      return;
    }
    setMobiliario((prev) => {
      const withoutNone = prev.filter((p) => p !== "ninguno");
      if (withoutNone.includes(value)) {
        const next = withoutNone.filter((p) => p !== value);
        return next.length ? next : ["ninguno"];
      }
      return [...withoutNone, value];
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setOk(null);

    if (!checkIn || !checkOut) {
      setError("Selecciona fechas de llegada y salida en el calendario.");
      return;
    }

    const res = await fetch("/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        documento_identidad: documento,
        nombre_apellido: nombre,
        id_apartamento: apartamento.id,
        fecha_llegada: checkIn,
        fecha_salida: checkOut,
        cantidad_huespedes: huespedes,
        mobiliario_adicional: mobiliario,
        motivo,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "No se pudo registrar la reserva");
      return;
    }

    setOk(
      data.reserva.cortesia
        ? `Reserva creada. Cortesía: ${data.reserva.cortesia}`
        : "Reserva creada correctamente.",
    );
    setCheckIn("");
    setCheckOut("");
    setDocumento("");
    setNombre("");
    setHuespedes(1);
    setMobiliario(["ninguno"]);
    setMotivo("vacaciones");
    startTransition(() => router.refresh());
  }

  return (
    <div className="reservation-layout">
      <section className="calendar-panel">
        <h2>Disponibilidad</h2>
        <p className="muted">
          Calendario al estilo Airbnb: toca llegada y luego salida. Las noches
          ocupadas aparecen bloqueadas.
        </p>
        <BookingCalendar
          reservas={reservas}
          checkIn={checkIn}
          checkOut={checkOut}
          onChange={(a, b) => {
            setCheckIn(a);
            setCheckOut(b);
            setError(null);
            setOk(null);
          }}
        />

        {reservas.length > 0 && (
          <div className="booked-list">
            <h3>Reservas existentes</h3>
            <ul>
              {reservas.map((r) => (
                <li key={r.id}>
                  <strong>{r.nombre_apellido}</strong>
                  <span>
                    {r.fecha_llegada} → {r.fecha_salida}
                  </span>
                  <span className="badge">{r.motivo}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="form-panel">
        <div className="price-row">
          <span className="price">${apartamento.precio_noche}</span>
          <span className="muted"> / noche</span>
        </div>

        <form onSubmit={onSubmit} className="reserva-form">
          <label>
            Documento de identidad
            <input
              required
              value={documento}
              onChange={(e) => setDocumento(e.target.value)}
              placeholder="V-12345678"
            />
          </label>

          <label>
            Nombre y apellido
            <input
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Nombre completo"
            />
          </label>

          <div className="field-row">
            <label>
              ID apartamento
              <input readOnly value={apartamento.id} />
            </label>
            <label>
              Huéspedes
              <input
                type="number"
                min={1}
                max={apartamento.capacidad}
                required
                value={huespedes}
                onChange={(e) => setHuespedes(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="field-row">
            <label>
              Fecha llegada
              <input readOnly value={checkIn || "—"} />
            </label>
            <label>
              Fecha salida
              <input readOnly value={checkOut || "—"} />
            </label>
          </div>

          <fieldset>
            <legend>Mobiliario adicional</legend>
            <div className="chip-group">
              {MOBILIARIO_OPTIONS.map((opt) => {
                const active = mobiliario.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    className={`chip ${active ? "active" : ""}`}
                    onClick={() => toggleMobiliario(opt.value)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <label>
            Motivo de la reserva
            <select
              value={motivo}
              onChange={(e) => setMotivo(e.target.value as MotivoReserva)}
            >
              {MOTIVO_OPTIONS.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </label>

          {cortesia && (
            <div className="cortesia" role="status">
              Cortesía incluida: <strong>{cortesia}</strong>
            </div>
          )}

          {nights > 0 && (
            <p className="total">
              {nights} noche{nights === 1 ? "" : "s"} × $
              {apartamento.precio_noche} ={" "}
              <strong>${nights * apartamento.precio_noche}</strong>
            </p>
          )}

          {error && <p className="form-error">{error}</p>}
          {ok && <p className="form-ok">{ok}</p>}

          <button type="submit" className="btn-primary" disabled={pending}>
            {pending ? "Guardando…" : "Registrar reserva"}
          </button>
        </form>
      </section>
    </div>
  );
}
