"use client";

import * as React from "react";

import type { Listing } from "@/domain";
import { useCollectionResource } from "@/lib/hooks/use-collection-resource";
import { useToast } from "@/components/ui/toast";
import { listingsApi } from "./api";
import {
  countReported,
  DEFAULT_LISTING_FILTERS,
  filterListings,
  listingCategoryOptions,
  type ListingFilters,
} from "./model";

export function useListings() {
  const { items, setItems, loading } = useCollectionResource<Listing>(listingsApi.list);
  const { toast } = useToast();

  const [filters, setFilters] = React.useState<ListingFilters>(DEFAULT_LISTING_FILTERS);
  const [selected, setSelected] = React.useState<Listing | null>(null);
  const [pendingDelete, setPendingDelete] = React.useState<Listing | null>(null);

  const patchFilters = React.useCallback(
    (patch: Partial<ListingFilters>) => setFilters((prev) => ({ ...prev, ...patch })),
    [],
  );

  const toggleReportedOnly = React.useCallback(
    () => setFilters((prev) => ({ ...prev, reportedOnly: !prev.reportedOnly })),
    [],
  );

  const visibleListings = React.useMemo(
    () => filterListings(items, filters),
    [items, filters],
  );

  const reportedCount = React.useMemo(() => countReported(items), [items]);
  const categoryOptions = React.useMemo(() => listingCategoryOptions(items), [items]);

  const setListingStatus = React.useCallback(
    async (listing: Listing, next: Listing["status"]) => {
      setItems((prev) =>
        prev.map((row) => (row.id === listing.id ? { ...row, status: next } : row)),
      );
      setSelected((prev) => (prev && prev.id === listing.id ? { ...prev, status: next } : prev));
      try {
        await listingsApi.setStatus(listing.id, next);
        toast({
          title: next === "suspended" ? "Annonce suspendue" : "Annonce republiée",
          description: listing.title,
          tone: next === "suspended" ? "warning" : "success",
        });
      } catch {
        setItems((prev) =>
          prev.map((row) => (row.id === listing.id ? { ...row, status: listing.status } : row)),
        );
        setSelected((prev) =>
          prev && prev.id === listing.id ? { ...prev, status: listing.status } : prev,
        );
        toast({ title: "Action impossible", description: listing.title, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  const deleteListing = React.useCallback(
    async (listing: Listing) => {
      setItems((prev) => prev.filter((row) => row.id !== listing.id));
      setSelected(null);
      try {
        await listingsApi.remove(listing.id);
        toast({ title: "Annonce supprimée", description: listing.title, tone: "warning" });
      } catch {
        setItems((prev) => [listing, ...prev]);
        toast({ title: "Suppression impossible", description: listing.title, tone: "warning" });
      }
    },
    [setItems, toast],
  );

  return {
    loading,
    listings: visibleListings,
    reportedCount,
    categoryOptions,
    filters,
    patchFilters,
    toggleReportedOnly,
    selected,
    setSelected,
    pendingDelete,
    setPendingDelete,
    setListingStatus,
    deleteListing,
  };
}
