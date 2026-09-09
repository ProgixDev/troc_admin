import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Badges"
      description="Distinctions attribuées par un administrateur selon les accomplissements d'un membre (ex. « Top Échangeur » après 5 échanges). Un profil n'affiche que les badges qui lui ont été attribués ici."
      hasAction
      rows={4}
      rowHeight={64}
    />
  );
}
