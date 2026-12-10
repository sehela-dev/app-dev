"use client";

import { TNC_CONTENT_DEFAULT } from "@/constants/site-content";
import { useSiteContent } from "@/hooks/api/queries/customer/use-site-content";

import { TermsDocument } from "./document";

export const TermsAndConditionsView = () => {
  const { content, updatedAt } = useSiteContent("tnc", TNC_CONTENT_DEFAULT);

  return <TermsDocument content={content} updatedAt={updatedAt} />;
};
