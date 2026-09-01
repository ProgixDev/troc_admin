import { supabase } from "@/lib/supabase/client";
import type { Category } from "@/domain";
import type { NewCategoryInput } from "./model";

export const categoriesApi = {
  list: async (): Promise<Category[]> => {
    const { data, error } = await supabase.rpc("admin_categories");
    if (error) throw error;
    return (data as unknown as Category[]) ?? [];
  },

  rename: async (id: string, label: string): Promise<void> => {
    const { error } = await supabase.from("catalog_categories").update({ label }).eq("id", id);
    if (error) throw error;
  },

  setActive: async (id: string, active: boolean): Promise<void> => {
    const { error } = await supabase.from("catalog_categories").update({ active }).eq("id", id);
    if (error) throw error;
  },

  remove: async (id: string): Promise<void> => {
    const { error } = await supabase.from("catalog_categories").delete().eq("id", id);
    if (error) throw error;
  },

  /** Persist a new visual order — `position` follows the array index. */
  reorder: async (orderedIds: string[]): Promise<void> => {
    await Promise.all(
      orderedIds.map((id, index) =>
        supabase
          .from("catalog_categories")
          .update({ position: index })
          .eq("id", id)
          .then(({ error }) => {
            if (error) throw error;
          }),
      ),
    );
  },

  /**
   * Insert a category plus N placeholder sub-categories, then return the
   * created row so the hook can drop its optimistic stand-in.
   */
  create: async (input: NewCategoryInput): Promise<void> => {
    const slug = input.label
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const { data: maxRow } = await supabase
      .from("catalog_categories")
      .select("position")
      .eq("kind", input.kind)
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();

    const { data: category, error } = await supabase
      .from("catalog_categories")
      .insert({
        kind: input.kind,
        slug: `${slug}-${Date.now().toString(36)}`,
        label: input.label,
        position: (maxRow?.position ?? -1) + 1,
      })
      .select("id")
      .single();
    if (error) throw error;

    if (input.options > 0) {
      const rows = Array.from({ length: input.options }, (_, i) => ({
        category_id: category.id,
        slug: `${slug}-${Date.now().toString(36)}-${i}`,
        label: `Sous-catégorie ${i + 1}`,
        position: i,
      }));
      const { error: optionsError } = await supabase.from("catalog_options").insert(rows);
      if (optionsError) throw optionsError;
    }
  },
};
