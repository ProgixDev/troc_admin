import { StackRouteSkeleton } from "@/components/layout/route-skeleton";

export default function Loading() {
  return (
    <StackRouteSkeleton
      title="Réglages"
      description="Profil administrateur, alertes et règles de modération automatique."
      hasAction
      rows={3}
      rowHeight={120}
    />
  );
}
