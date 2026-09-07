import { supabase } from "@/lib/supabase/client";
import type { Category, CategoryOption } from "@/domain";
import { slugify, type NewCategoryInput } from "./model";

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
   * Insert a category plus its named sub-categories (e.g. "Réparation" with
   * "Téléphone" / "PC" / "PlayStation" / "Xbox"), then return so the hook can
   * drop its optimistic stand-in.
   */
  create: async (input: NewCategoryInput): Promise<void> => {
    const slug = slugify(input.label);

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

    if (input.subcategories.length > 0) {
      const rows = input.subcategories.map((label, i) => ({
        category_id: category.id,
        slug: `${slug}-${slugify(label)}-${Date.now().toString(36)}-${i}`,
        label,
        position: i,
      }));
      const { error: optionsError } = await supabase.from("catalog_options").insert(rows);
      if (optionsError) throw optionsError;
    }
  },
};

export const categoryOptionsApi = {
  list: async (categoryId: string): Promise<CategoryOption[]> => {
    const { data, error } = await supabase
      .from("catalog_options")
      .select("id, category_id, label, active")
      .eq("category_id", categoryId)
      .order("position", { ascending: true });
    if (error) throw error;
    return (data ?? []).map((row) => ({
      id: row.id,
      categoryId: row.category_id,
      label: row.label,
      active: row.active,
    }));
  },

  create: async (categoryId: string, label: string): Promise<void> => {
    const { data: maxRow } = await supabase
      .from("catalog_options")
      .select("position")
      .eq("category_id", categoryId)
      .order("position", { ascending: false })
      .limit(1)
      .maybeSingle();

    const { error } = await supabase.from("catalog_options").insert({
      category_id: categoryId,
      slug: `${slugify(label)}-${Date.now().toString(36)}`,
      label,
      position: (maxRow?.position ?? -1) + 1,
    });
    if (error) throw error;
  },

  rename: async (id: string, label: string): Promise<void> => {
    const { error } = await supabase.from("catalog_options").update({ label }).eq("id", id);
    if (error) throw error;
  },

  setActive: async (id: string, active: boolean): Promise<void> => {
    const { error } = await supabase.from("catalog_options").update({ active }).eq("id", id);
    if (error) throw error;
  },

  remove: async (id: string): Promise<void> => {
    const { error } = await supabase.from("catalog_options").delete().eq("id", id);
    if (error) throw error;
  },

  /** Persist a new visual order — `position` follows the array index. */
  reorder: async (orderedIds: string[]): Promise<void> => {
    await Promise.all(
      orderedIds.map((id, index) =>
        supabase
          .from("catalog_options")
          .update({ position: index })
          .eq("id", id)
          .then(({ error }) => {
            if (error) throw error;
          }),
      ),
    );
  },
};
