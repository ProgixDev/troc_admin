import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Litiges"
      description="Signalements entre membres. L'ouverture d'un litige donne accès à l'historique complet de la conversation."
      rows={4}
      rowHeight={86}
    />
  );
}
