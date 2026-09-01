import type { Listing, ListingStatus } from "@/domain";
import type { SelectOption } from "@/components/ui/select";

export interface ListingFilters {
  query: string;
  status: ListingStatus | "all";
  category: string;
  reportedOnly: boolean;
}

export const DEFAULT_LISTING_FILTERS: ListingFilters = {
  query: "",
  status: "all",
  category: "all",
  reportedOnly: false,
};

export const LISTING_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "Tous les statuts" },
  { value: "active", label: "En ligne" },
  { value: "pending", label: "En attente" },
  { value: "suspended", label: "Suspendues" },
  { value: "rejected", label: "Refusées" },
  { value: "traded", label: "Troquées" },
];

/** Category filter options, derived from the categories present in the data. */
export function listingCategoryOptions(listings: Listing[]): SelectOption[] {
  const labels = Array.from(new Set(listings.map((listing) => listing.category)))
    .filter(Boolean)
    .sort((a, b) => a.localeCompare(b, "fr"));
  return [
    { value: "all", label: "Toutes catégories" },
    ...labels.map((label) => ({ value: label, label })),
  ];
}

export function filterListings(listings: Listing[], filters: ListingFilters): Listing[] {
  const query = filters.query.trim().toLowerCase();
  return listings.filter((listing) => {
    const matchesQuery =
      !query ||
      listing.title.toLowerCase().includes(query) ||
      listing.author.toLowerCase().includes(query) ||
      listing.city.toLowerCase().includes(query);
    const matchesStatus = filters.status === "all" || listing.status === filters.status;
    const matchesCategory = filters.category === "all" || listing.category === filters.category;
    const matchesReports = !filters.reportedOnly || listing.reports > 0;
    return matchesQuery && matchesStatus && matchesCategory && matchesReports;
  });
}

export function countReported(listings: Listing[]): number {
  return listings.filter((listing) => listing.reports > 0).length;
}
