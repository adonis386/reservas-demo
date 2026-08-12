import { NextResponse } from "next/server";
import { z } from "zod";
import { getSession } from "@/lib/auth";
import { createReserva, listReservas } from "@/lib/reservas-store";

const schema = z.object({
  documento_identidad: z.string().min(5, "Documento requerido"),
  nombre_apellido: z.string().min(3, "Nombre requerido"),
  id_apartamento: z.string().min(1),
  fecha_llegada: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  fecha_salida: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  cantidad_huespedes: z.number().int().min(1).max(20),
  mobiliario_adicional: z
    .array(
      z.enum([
        "cuna",
        "silla_bebe",
        "escritorio_extra",
        "sofa_cama",
        "ninguno",
      ]),
    )
    .min(1),
  motivo: z.enum([
    "aniversario",
    "cumpleanos",
    "negocios",
    "vacaciones",
    "otro",
  ]),
});

export async function GET(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const apt = searchParams.get("apartamento") ?? undefined;
  return NextResponse.json({ reservas: listReservas(apt) });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = schema.parse(body);
    const reserva = createReserva(parsed);
    return NextResponse.json({ reserva }, { status: 201 });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: err.issues[0]?.message ?? "Datos inválidos" },
        { status: 400 },
      );
    }
    const message =
      err instanceof Error ? err.message : "No se pudo crear la reserva";
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
