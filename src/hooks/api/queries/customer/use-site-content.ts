import { useQuery } from "@tanstack/react-query";

import { getPublicSiteContent } from "@/api-req/customer-app/site-content";
import type { SiteContentKey } from "@/constants/site-content";
import { mergeSiteContent } from "@/lib/site-content";

export const useSiteContent = <T>(key: SiteContentKey, fallback: T) => {
  const query = useQuery({
    queryKey: ["site-content", key],
    queryFn: () => getPublicSiteContent(key),
    staleTime: 5 * 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });

  return {
    content: mergeSiteContent(fallback, query.data?.content),
    updatedAt: query.data?.updated_at ?? null,
    isLoading: query.isLoading,
  };
};
