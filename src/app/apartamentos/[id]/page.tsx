import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { ReservationPanel } from "@/components/ReservationPanel";
import { getSession } from "@/lib/auth";
import { getApartamento } from "@/lib/data";
import { listReservas } from "@/lib/reservas-store";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function ApartamentoDetailPage({ params }: Props) {
  const session = await getSession();
  if (!session) redirect("/login");

  const { id } = await params;
  const apt = getApartamento(id);
  if (!apt) notFound();

  const reservas = listReservas(apt.id);

  return (
    <>
      <AppHeader user={session} />
      <main className="page">
        <Link href="/apartamentos" className="back-link">
          ← Volver a apartamentos
        </Link>

        <div className="detail-hero">
          <Image
            src={apt.imagen_url}
            alt={apt.nombre}
            fill
            priority
            sizes="(max-width: 1120px) 100vw, 1120px"
            className="detail-hero-img"
          />
        </div>

        <h1>{apt.nombre}</h1>
        <p className="muted">
          {apt.ciudad} · capacidad {apt.capacidad} · ID {apt.id}
        </p>
        <p>{apt.descripcion}</p>

        <div className="detail-meta">
          {apt.amenities.map((a) => (
            <span key={a} className="pill">
              {a}
            </span>
          ))}
        </div>

        <ReservationPanel apartamento={apt} reservas={reservas} />
      </main>
    </>
  );
}
