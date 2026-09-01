import { Suspense } from "react";

import { LoginView } from "@/features/auth";

export const metadata = { title: "Connexion — Troc Travail Back-office" };

export default function LoginPage() {
  return (
    <Suspense>
      <LoginView />
    </Suspense>
  );
}
