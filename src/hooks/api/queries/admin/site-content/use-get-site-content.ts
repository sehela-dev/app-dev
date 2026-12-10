import { getAdminSiteContent } from "@/api-req/site-content";
import { useQuery } from "@tanstack/react-query";

export const useGetSiteContent = () =>
  useQuery({
    queryKey: ["dashboard", "site-content"],
    queryFn: getAdminSiteContent,
    refetchOnWindowFocus: false,
  });
