import type { ListingKind } from "./common";

export interface Category {
  id: string;
  label: string;
  kind: ListingKind;
  options: number;
  listings: number;
  active: boolean;
}
