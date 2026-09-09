import { TableRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <TableRouteSkeleton
      title="Annonces"
      description="Services et objets publiés par la communauté, avec les signalements en attente de décision."
      hasAction
    />
  );
}
