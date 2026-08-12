"use server";

import { redirect } from "next/navigation";
import { authenticate, clearSession, setSession } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const user = authenticate(username, password);

  if (!user) {
    redirect("/login?error=1");
  }

  await setSession(user);
  redirect("/apartamentos");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
