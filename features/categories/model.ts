import type { Category, ListingKind } from "@/domain";

export const DEFAULT_CATEGORY_KIND: ListingKind = "service";

export interface NewCategoryInput {
  label: string;
  kind: ListingKind;
  subcategories: string[];
}

/** Shared referential slug: lowercase, accent-stripped, dash-separated. */
export function slugify(label: string): string {
  return label
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function categoriesOfKind(categories: Category[], kind: ListingKind): Category[] {
  return categories.filter((category) => category.kind === kind);
}

export function maxListingsIn(categories: Category[]): number {
  return Math.max(1, ...categories.map((category) => category.listings));
}

export function totalIndexedListings(categories: Category[]): number {
  return categories.reduce((sum, category) => sum + category.listings, 0);
}
