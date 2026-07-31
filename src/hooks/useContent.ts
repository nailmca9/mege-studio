import { useEffect, useState, useCallback } from 'react';
import { queries } from '@/lib/queries';
import type {
  ServiceRow,
  PortfolioRow,
  PricingRow,
  TestimonialRow,
  FaqRow,
} from '@/lib/db-types';

function useAsync<T>(fetcher: () => Promise<T[]>, deps: unknown[] = []) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load');
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading, error, reload: load };
}

export function useServices() {
  return useAsync<ServiceRow>(() => queries.listServices());
}

export function usePortfolio() {
  return useAsync<PortfolioRow>(() => queries.listPortfolio());
}

export function usePricing() {
  return useAsync<PricingRow>(() => queries.listPricing());
}

export function useTestimonials() {
  return useAsync<TestimonialRow>(() => queries.listTestimonials());
}

export function useFaqs() {
  return useAsync<FaqRow>(() => queries.listFaqs());
}
