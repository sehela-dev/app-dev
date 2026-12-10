import { axiosx } from "@/lib/axiosx";
import { MAIN_API_URL } from "@/lib/config";
import type { SiteContentKey } from "@/constants/site-content";

export interface PublicSiteContent {
  key: SiteContentKey;
  content: unknown;
  updated_at: string;
}

export const getPublicSiteContent = async (
  key: SiteContentKey,
): Promise<PublicSiteContent | null> => {
  const res = await axiosx(false).get(
    `${MAIN_API_URL}/public/site-content/${key}`,
  );
  return res.data?.data ?? null;
};
