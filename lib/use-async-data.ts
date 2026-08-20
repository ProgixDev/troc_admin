"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Tiny fetch-state hook. Its only job is to give every data view an explicit
 * `loading` flag so the shimmer skeleton can match the final content shape and
 * crossfade out once the payload resolves.
 */
export function useAsyncData<T>(loader: () => Promise<T>, deps: unknown[] = []) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const alive = useRef(true);

  const run = useCallback(() => {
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
    run();
    return () => {
      alive.current = false;
    };
  }, [run]);

  return { data, loading, error, reload: run, setData };
}
