"use client";

import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

export interface CollectionResource<T> {
  /** The working copy — seeded from the loader, then mutated locally by the feature hook. */
  items: T[];
  setItems: React.Dispatch<React.SetStateAction<T[]>>;
  loading: boolean;
  error: Error | null;
  reload: () => void;
}

/**
 * Load a collection once and expose a locally-mutable working copy. Replaces the
 * "`useAsyncData` → copy into `rows` state via `useEffect`" pattern that every
 * list page used to repeat by hand.
 */
export function useCollectionResource<T>(
  loader: () => Promise<T[]>,
): CollectionResource<T> {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const alive = useRef(true);

  const reload = useCallback(() => {
    setLoading(true);
    loader()
      .then((payload) => {
        if (!alive.current) return;
        setItems(payload);
        setError(null);
      })
      .catch((err: Error) => alive.current && setError(err))
      .finally(() => alive.current && setLoading(false));
  }, [loader]);

  useEffect(() => {
    alive.current = true;
    reload();
    return () => {
      alive.current = false;
    };
  }, [reload]);

  return { items, setItems, loading, error, reload };
}
