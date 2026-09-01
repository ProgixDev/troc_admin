import type { Category, ListingKind } from "@/domain";

export const DEFAULT_CATEGORY_KIND: ListingKind = "service";

export interface NewCategoryInput {
  label: string;
  kind: ListingKind;
  options: number;
}

/** Build a fresh referential entry from the modal input. */
export function createCategory(input: NewCategoryInput, siblingCount: number): Category {
  const slug = input.label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return {
    id: `${slug}-${siblingCount + 1}`,
    label: input.label,
    kind: input.kind,
    options: input.options,
    listings: 0,
    active: true,
  };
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
