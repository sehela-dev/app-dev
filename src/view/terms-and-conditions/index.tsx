"use client";

import { TNC_CONTENT_DEFAULT } from "@/constants/site-content";
import { useSiteContent } from "@/hooks/api/queries/customer/use-site-content";
import { formatSiteContentDate } from "@/lib/site-content";

export const TermsAndConditionsView = () => {
  const { content, updatedAt } = useSiteContent("tnc", TNC_CONTENT_DEFAULT);

  return (
    <div className="flex flex-col w-full font-serif">
      <div className="bg-brand-500 px-4 py-8 text-gray-50">
        <h1 className="text-2xl font-extrabold leading-tight">
          Terms and Conditions
        </h1>
        <p className="mt-1 text-sm text-brand-50/90">
          Syarat dan Ketentuan Sehela Space — PT Ruang Bugar Sehela
        </p>
        {updatedAt && (
          <p className="mt-1 text-xs text-brand-100">
            Last updated {formatSiteContentDate(updatedAt)}
          </p>
        )}
      </div>

      <div className="px-4 py-6 flex flex-col gap-4">
        {content.intro && (
          <div className="rounded-xl border border-brand-100 bg-brand-25 p-4">
            <p className="text-sm leading-relaxed text-brand-700">
              {content.intro}
            </p>
          </div>
        )}

        <ol className="list-decimal space-y-4 pl-5 text-sm leading-relaxed text-brand-900">
          {content.paragraphs.map((paragraph, index) => (
            <li key={index} className="pl-1">
              {paragraph}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};
