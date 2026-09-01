"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface AsyncResource<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  reload: () => void;
}

/**
 * Read-only fetch state. Its job is to give every data view an explicit
 * `loading` flag so the shimmer skeleton can match the final content shape and
 * crossfade out once the payload resolves. Pass `deps` to re-run the loader
 * (e.g. when a period filter changes).
 */
export function useAsyncResource<T>(
  loader: () => Promise<T>,
  deps: unknown[] = [],
): AsyncResource<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const alive = useRef(true);

  const reload = useCallback(() => {
    setLoading(true);
    loader()
      .then((payload) => {
        if (!alive.current) return;
        setData(payload);
        setError(null);
      })
      .catch((err: Error) => alive.current && setError(err))
      .finally(() => alive.current && setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    alive.current = true;
    reload();
    return () => {
      alive.current = false;
    };
  }, [reload]);

  return { data, loading, error, reload };
}
