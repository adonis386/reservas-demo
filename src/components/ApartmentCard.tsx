import Image from "next/image";
import Link from "next/link";
import type { Apartamento } from "@/lib/types";

export function ApartmentCard({ apt }: { apt: Apartamento }) {
  return (
    <Link href={`/apartamentos/${apt.id}`} className="apt-card">
      <div className="apt-cover">
        <Image
          src={apt.imagen_url}
          alt={apt.nombre}
          fill
          sizes="(max-width: 768px) 100vw, 280px"
          className="apt-cover-img"
        />
      </div>
      <div className="apt-body">
        <h2>{apt.nombre}</h2>
        <p className="muted">
          {apt.ciudad} · hasta {apt.capacidad} huéspedes
        </p>
        <p className="price-line">
          <strong>${apt.precio_noche}</strong> / noche
        </p>
      </div>
    </Link>
  );
}
