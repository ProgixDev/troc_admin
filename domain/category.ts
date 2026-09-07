import type { ListingKind } from "./common";

export interface Category {
  id: string;
  label: string;
  kind: ListingKind;
  options: number;
  listings: number;
  active: boolean;
}

/** A sub-category (`catalog_options` row) nested under a `Category`. */
export interface CategoryOption {
  id: string;
  categoryId: string;
  label: string;
  active: boolean;
}
