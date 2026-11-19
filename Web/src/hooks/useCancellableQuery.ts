'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

export interface CancellableQueryResult<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  isCancelled: boolean;
  refetch: () => void;
}

export interface CancellableQueryOptions<T> {
  enabled?: boolean;
  onSuccess?: (data: T) => void;
  onError?: (error: Error) => void;
  retryCount?: number;
  retryDelay?: number;
}

export function useCancellableQuery<T>(
  queryFn: (signal: AbortSignal) => Promise<T>,
  _deps: React.DependencyList = [],
  options: CancellableQueryOptions<T> = {}
): CancellableQueryResult<T> {
  const {
    enabled = true,
    onSuccess,
    onError,
    retryCount = 0,
    retryDelay = 1000,
  } = options;

  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const retryAttemptRef = useRef(0);
  const mountedRef = useRef(false);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const executeQueryRef = useRef<(() => Promise<void>) | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  const executeQuery = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setIsLoading(true);
    setIsCancelled(false);
    setError(null);

    try {
      const result = await queryFn(abortController.signal);

      if (!mountedRef.current) return;
      if (abortController.signal.aborted) {
        setIsCancelled(true);
        setIsLoading(false);
        return;
      }

      setData(result);
      setError(null);
      retryAttemptRef.current = 0;
      onSuccess?.(result);
    } catch (err) {
      if (!mountedRef.current) return;
      if (err instanceof Error && err.name === 'AbortError') {
        setIsCancelled(true);
        setIsLoading(false);
        return;
      }

      const error = err instanceof Error ? err : new Error(String(err));

      if (retryAttemptRef.current < retryCount) {
        retryAttemptRef.current++;
        const retryTimeout = setTimeout(() => {
          if (mountedRef.current) {
            executeQueryRef.current?.();
          }
        }, retryDelay);
        retryTimeoutRef.current = retryTimeout;
        return;
      }

      setError(error);
      onError?.(error);
    } finally {
      if (mountedRef.current) {
        setIsLoading(false);
      }
    }
  }, [retryCount, retryDelay, queryFn, onSuccess, onError]);

  useEffect(() => {
    executeQueryRef.current = executeQuery;
  }, [executeQuery]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const execute = () => executeQueryRef.current?.();
    execute();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, [enabled]);

  const refetch = useCallback(() => {
    retryAttemptRef.current = 0;
    executeQuery();
  }, [executeQuery]);

  return {
    data,
    error,
    isLoading,
    isCancelled,
    refetch,
  };
}

export function useCancellableFetch<T>(
  url: string | null,
  options: RequestInit & { enabled?: boolean; onSuccess?: (data: T) => void; onError?: (error: Error) => void } = {}
): CancellableQueryResult<T> {
  const { enabled = true, onSuccess, onError, ...fetchOptions } = options;

  const queryFn = useCallback(
    async (signal: AbortSignal): Promise<T> => {
      if (!url) {
        throw new Error('URL is required');
      }

      const response = await fetch(url, {
        ...fetchOptions,
        signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return response.json();
    },
    [url, fetchOptions]
  );

  return useCancellableQuery(queryFn, [url, fetchOptions], {
    enabled: enabled && !!url,
    onSuccess,
    onError,
  });
}

export function createCancellableRequest() {
  const abortController = new AbortController();

  return {
    signal: abortController.signal,
    abort: () => abortController.abort(),
    isAborted: () => abortController.signal.aborted,
  };
}