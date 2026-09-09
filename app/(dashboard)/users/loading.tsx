import { TableRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <TableRouteSkeleton
      title="Utilisateurs"
      description="Comptes inscrits, plan d'abonnement et modération des profils signalés."
      hasAction
    />
  );
}
