import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Paiements"
      description="Transactions d'abonnement enregistrées par l'application. Aucune donnée fictive : chaque ligne correspond à un abonnement réellement souscrit."
      rows={4}
      rowHeight={92}
    />
  );
}
