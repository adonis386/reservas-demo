import { redirect } from "next/navigation";
import { ApartmentCard } from "@/components/ApartmentCard";
import { AppHeader } from "@/components/AppHeader";
import { getSession } from "@/lib/auth";
import { APARTAMENTOS } from "@/lib/data";

export default async function ApartamentosPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return (
    <>
      <AppHeader user={session} />
      <main className="page">
        <div className="page-header">
          <h1>Apartamentos</h1>
          <p className="muted">
            Hola {session.nombre}. Selecciona un apartamento para ver el
            calendario y registrar una reserva.
          </p>
        </div>

        <div className="apt-grid">
          {APARTAMENTOS.map((apt) => (
            <ApartmentCard key={apt.id} apt={apt} />
          ))}
        </div>
      </main>
    </>
  );
}
