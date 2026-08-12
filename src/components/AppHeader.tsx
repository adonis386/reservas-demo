import Link from "next/link";
import { logoutAction } from "@/app/actions/auth";
import type { SessionUser } from "@/lib/types";

export function AppHeader({ user }: { user: SessionUser }) {
  return (
    <header className="app-header">
      <Link href="/apartamentos" className="brand">
        Reservas
      </Link>
      <div className="header-right">
        <span className="user-chip">
          {user.nombre} · <strong>{user.perfil}</strong>
        </span>
        <form action={logoutAction}>
          <button type="submit" className="btn-ghost">
            Salir
          </button>
        </form>
      </div>
    </header>
  );
}
