import { supabase } from "@/lib/supabase/client";
import type { RejectionReason, Submission } from "@/domain";

/** Motifs proposés au modérateur. `hint` is what the member receives, verbatim. */
export const rejectionReasons: RejectionReason[] = [
  {
    id: "misleading",
    label: "Description trompeuse ou incomplète",
    hint: "La description ne permet pas de comprendre la prestation ou l'objet proposé.",
  },
  {
    id: "photos",
    label: "Photos non conformes",
    hint: "Les photos ne sont pas les vôtres, sont illisibles ou ne correspondent pas à l'annonce.",
  },
  {
    id: "payment",
    label: "Demande de paiement hors troc",
    hint: "Troc Travail est un service d'échange : aucune contrepartie en argent n'est autorisée.",
  },
  {
    id: "category",
    label: "Catégorie incorrecte",
    hint: "L'annonce n'est pas publiée dans la bonne catégorie du référentiel.",
  },
  {
    id: "duplicate",
    label: "Annonce en doublon",
    hint: "Une annonce identique est déjà en ligne sur votre compte.",
  },
  {
    id: "regulated",
    label: "Activité réglementée ou interdite",
    hint: "Cette prestation exige une qualification professionnelle ou n'est pas autorisée sur la plateforme.",
  },
  {
    id: "contact",
    label: "Coordonnées dans l'annonce",
    hint: "Les numéros de téléphone et adresses e-mail doivent rester dans la messagerie.",
  },
  {
    id: "other",
    label: "Autre motif",
    hint: "Précisez le motif ci-dessous, il sera envoyé tel quel au membre.",
  },
];

async function currentAdminId(): Promise<string | null> {
  const { data } = await supabase.auth.getUser();
  return data.user?.id ?? null;
}

export const moderationApi = {
  list: async (): Promise<Submission[]> => {
    const { data, error } = await supabase.rpc("admin_submissions");
    if (error) throw error;
    return (data as unknown as Submission[]) ?? [];
  },

  approve: async (id: string): Promise<void> => {
    const now = new Date().toISOString();
    const { error } = await supabase
      .from("listings")
      .update({
        status: "active",
        published_at: now,
        moderated_at: now,
        moderated_by: await currentAdminId(),
        rejection_reason: null,
        rejection_detail: null,
      })
      .eq("id", id);
    if (error) throw error;
  },

  reject: async (id: string, reason: string, detail: string): Promise<void> => {
    const { error } = await supabase
      .from("listings")
      .update({
        status: "rejected",
        moderated_at: new Date().toISOString(),
        moderated_by: await currentAdminId(),
        rejection_reason: reason,
        rejection_detail: detail || null,
      })
      .eq("id", id);
    if (error) throw error;
  },
};

export { rejectionReasons as REJECTION_REASONS };
