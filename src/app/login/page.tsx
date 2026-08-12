import { redirect } from "next/navigation";
import { loginAction } from "@/app/actions/auth";
import { getSession } from "@/lib/auth";

type Props = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: Props) {
  const session = await getSession();
  if (session) redirect("/apartamentos");

  const params = await searchParams;
  const hasError = params.error === "1";

  return (
    <main className="login-page">
      <section className="login-visual">
        <h1>Reservas</h1>
        <p>Demo de apartamentos con calendario y registro de huéspedes.</p>
      </section>

      <section className="login-panel">
        <form action={loginAction} className="login-card">
          <h2>Iniciar sesión</h2>
          <p className="muted">Accede con el perfil del cliente.</p>

          <label>
            Usuario
            <input
              name="username"
              autoComplete="username"
              defaultValue="huesped"
              required
            />
          </label>

          <label>
            Contraseña
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              defaultValue="demo123"
              required
            />
          </label>

          {hasError && (
            <p className="login-error">Usuario o contraseña incorrectos.</p>
          )}

          <button type="submit" className="btn-primary">
            Entrar
          </button>

          <div className="login-hint">
            Perfil demo: <strong>huesped</strong> / <strong>demo123</strong>
          </div>
        </form>
      </section>
    </main>
  );
}
