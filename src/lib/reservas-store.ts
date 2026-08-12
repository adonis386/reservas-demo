import { addDays, format, isBefore, isEqual, parseISO, startOfDay } from "date-fns";
import { getCortesia } from "./data";
import type { Reserva, ReservaInput } from "./types";

const globalStore = globalThis as unknown as {
  __reservasStore?: Reserva[];
};

function seed(): Reserva[] {
  const today = startOfDay(new Date());
  return [
    {
      id: "res-seed-1",
      documento_identidad: "V-12345678",
      nombre_apellido: "Ana Pérez",
      id_apartamento: "apt-01",
      fecha_llegada: format(addDays(today, 3), "yyyy-MM-dd"),
      fecha_salida: format(addDays(today, 6), "yyyy-MM-dd"),
      cantidad_huespedes: 2,
      mobiliario_adicional: ["ninguno"],
      motivo: "aniversario",
      cortesia: getCortesia("aniversario"),
      created_at: new Date().toISOString(),
    },
    {
      id: "res-seed-2",
      documento_identidad: "V-87654321",
      nombre_apellido: "Luis Mora",
      id_apartamento: "apt-01",
      fecha_llegada: format(addDays(today, 10), "yyyy-MM-dd"),
      fecha_salida: format(addDays(today, 12), "yyyy-MM-dd"),
      cantidad_huespedes: 3,
      mobiliario_adicional: ["cuna"],
      motivo: "cumpleanos",
      cortesia: getCortesia("cumpleanos"),
      created_at: new Date().toISOString(),
    },
    {
      id: "res-seed-3",
      documento_identidad: "V-11223344",
      nombre_apellido: "María Díaz",
      id_apartamento: "apt-02",
      fecha_llegada: format(addDays(today, 5), "yyyy-MM-dd"),
      fecha_salida: format(addDays(today, 8), "yyyy-MM-dd"),
      cantidad_huespedes: 4,
      mobiliario_adicional: ["sofa_cama"],
      motivo: "vacaciones",
      cortesia: null,
      created_at: new Date().toISOString(),
    },
  ];
}

function getStore(): Reserva[] {
  if (!globalStore.__reservasStore) {
    globalStore.__reservasStore = seed();
  }
  return globalStore.__reservasStore;
}

export function listReservas(apartamentoId?: string): Reserva[] {
  const all = getStore();
  if (!apartamentoId) return [...all];
  return all.filter((r) => r.id_apartamento === apartamentoId);
}

export function rangesOverlap(
  aStart: string,
  aEnd: string,
  bStart: string,
  bEnd: string,
): boolean {
  // [start, end) half-open like Airbnb nights
  const as = parseISO(aStart);
  const ae = parseISO(aEnd);
  const bs = parseISO(bStart);
  const be = parseISO(bEnd);
  return isBefore(as, be) && isBefore(bs, ae);
}

export function isDateBooked(
  dateIso: string,
  reservas: Reserva[],
): boolean {
  const d = startOfDay(parseISO(dateIso));
  return reservas.some((r) => {
    const start = startOfDay(parseISO(r.fecha_llegada));
    const end = startOfDay(parseISO(r.fecha_salida));
    return (isEqual(d, start) || isBefore(start, d)) && isBefore(d, end);
  });
}

export function createReserva(input: ReservaInput): Reserva {
  const store = getStore();

  if (!isBefore(parseISO(input.fecha_llegada), parseISO(input.fecha_salida))) {
    throw new Error("La fecha de salida debe ser posterior a la de llegada.");
  }

  const conflict = store.some(
    (r) =>
      r.id_apartamento === input.id_apartamento &&
      rangesOverlap(
        input.fecha_llegada,
        input.fecha_salida,
        r.fecha_llegada,
        r.fecha_salida,
      ),
  );

  if (conflict) {
    throw new Error("Esas fechas ya están reservadas para este apartamento.");
  }

  const reserva: Reserva = {
    id: `res-${crypto.randomUUID().slice(0, 8)}`,
    ...input,
    cortesia: getCortesia(input.motivo),
    created_at: new Date().toISOString(),
  };

  store.push(reserva);
  return reserva;
}
