import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Catégories"
      description="Référentiel unique partagé par l'onboarding, la publication d'annonce et la recherche. L'ordre défini ici est celui affiché dans l'application."
      hasAction
      rows={5}
      rowHeight={68}
    />
  );
}
