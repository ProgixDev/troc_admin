import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Validation des annonces"
      description="Chaque annonce publiée depuis l'application mobile passe ici avant d'être visible. Acceptez-la pour la mettre en ligne, ou refusez-la avec un motif transmis à son auteur."
      rows={4}
      rowHeight={92}
    />
  );
}
