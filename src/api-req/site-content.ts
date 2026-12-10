import { axiosx } from "@/lib/axiosx";
import { MAIN_API_URL } from "@/lib/config";
import type { SiteContentKey } from "@/constants/site-content";

export interface AdminSiteContent {
  key: SiteContentKey;
  content: unknown;
  updated_at: string;
  updated_by: string | null;
}

export const getAdminSiteContent = async (): Promise<AdminSiteContent[]> => {
  const res = await axiosx(true).get(`${MAIN_API_URL}/admin/site-content`);
  return res.data?.data ?? [];
};

export const updateAdminSiteContent = async ({
  key,
  content,
}: {
  key: SiteContentKey;
  content: unknown;
}): Promise<AdminSiteContent> => {
  const res = await axiosx(true).put(
    `${MAIN_API_URL}/admin/site-content/${key}`,
    { content },
  );
  return res.data?.data;
};
