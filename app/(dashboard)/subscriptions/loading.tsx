import { StatsRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StatsRouteSkeleton
      title="Abonnements"
      description="Tarification Freemium → Premium. Toute modification est appliquée côté application sans nouvelle mise en production."
    />
  );
}
