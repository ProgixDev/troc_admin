import { StatsRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StatsRouteSkeleton
      title="Vue d'ensemble"
      description="Santé de la plateforme : acquisition, conversion Premium et volume de trocs finalisés."
      hasAction
    />
  );
}
