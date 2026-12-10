"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HOME_CONTENT_DEFAULT,
  PACKAGE_TERMS_CONTENT_DEFAULT,
  SITE_CONTENT_DEFAULTS,
  SITE_CONTENT_LABELS,
  SITE_CONTENT_TERMS_KEYS,
  TNC_CONTENT_DEFAULT,
  type ParagraphsContent,
  type SiteContentKey,
} from "@/constants/site-content";
import { useGetSiteContent } from "@/hooks/api/queries/admin/site-content";
import { useUpdateSiteContent } from "@/hooks/api/mutations/admin/use-update-site-content";
import { formatSiteContentDate, mergeSiteContent } from "@/lib/site-content";
import { HomePagePreview, HomeSectionPreview } from "@/view/home/sections";
import { TermsDocument } from "@/view/terms-and-conditions/document";
import { toast } from "sonner";

import { ContentForm, type ContentValue } from "./content-form";

export const AdminContentPage = () => {
  const { data = [], isLoading, isError } = useGetSiteContent();
  const updateContent = useUpdateSiteContent();

  const rowByKey = new Map(data.map((row) => [row.key, row]));
  const packageTerms = mergeSiteContent(
    PACKAGE_TERMS_CONTENT_DEFAULT,
    rowByKey.get("package_terms")?.content,
  );

  const saveContent = (key: SiteContentKey, next: ContentValue) => {
    if (key !== "home") {
      const paragraphs = (next as { paragraphs?: unknown }).paragraphs;
      if (!Array.isArray(paragraphs) || paragraphs.length === 0) {
        toast.error("At least one paragraph is required.", {
          position: "top-center",
        });
        return;
      }
    }
    updateContent.mutate({ key, content: next });
  };

  const renderEditor = (key: SiteContentKey) => {
    const row = rowByKey.get(key);
    const fallback = SITE_CONTENT_DEFAULTS[key] as ContentValue;
    const content = mergeSiteContent(fallback, row?.content) as ContentValue;
    const isSaving = updateContent.isPending &&
      updateContent.variables?.key === key;

    return (
      <div className="flex flex-col gap-3">
        <p className="text-sm text-gray-500">
          {row?.updated_at
            ? `Last updated ${formatSiteContentDate(row.updated_at)}`
            : "Not published yet — the customer app is showing the built-in copy."}
        </p>
        <ContentForm
          key={`${key}-${row?.updated_at ?? "default"}`}
          content={content}
          fallback={fallback}
          isSaving={isSaving}
          onSave={(next) => saveContent(key, next)}
          renderSectionPreview={key === "home"
            ? (section, value) => (
              <HomeSectionPreview
                section={section}
                content={value}
                packageTerms={packageTerms}
              />
            )
            : undefined}
          renderPagePreview={key === "home"
            ? (draft, activeSection) => (
              <HomePagePreview
                content={mergeSiteContent(HOME_CONTENT_DEFAULT, draft)}
                packageTerms={packageTerms}
                activeSection={activeSection}
              />
            )
            : undefined}
          renderDocumentPreview={key === "home" ? undefined : (draft) =>
            key === "tnc"
              ? <TermsDocument content={mergeSiteContent(TNC_CONTENT_DEFAULT, draft)} />
              : (
                <ParagraphsPreview
                  content={mergeSiteContent(
                    SITE_CONTENT_DEFAULTS[key] as ParagraphsContent,
                    draft,
                  )}
                />
              )}
        />
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-2xl font-semibold">Website Content</h3>
        <p className="text-gray-400 text-sm">
          Edit the landing page and the legal copy used across the customer
          app. Saved changes reach customers within a minute.
        </p>
      </div>

      {isLoading && (
        <div className="flex flex-col gap-3">
          <div className="h-9 w-64 animate-pulse rounded-md bg-brand-100" />
          <div className="h-40 animate-pulse rounded-xl bg-brand-100" />
        </div>
      )}

      {isError && (
        <p className="text-sm text-red-500">
          Could not load the content. Check your connection and try again.
        </p>
      )}

      {!isLoading && !isError && (
        <Tabs defaultValue="home">
          <TabsList>
            <TabsTrigger value="home">Landing Page</TabsTrigger>
            <TabsTrigger value="terms">Terms</TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="pt-4">
            {renderEditor("home")}
          </TabsContent>

          <TabsContent value="terms" className="pt-4">
            <Tabs defaultValue={SITE_CONTENT_TERMS_KEYS[0]}>
              <TabsList>
                {SITE_CONTENT_TERMS_KEYS.map((key) => (
                  <TabsTrigger key={key} value={key}>
                    {SITE_CONTENT_LABELS[key]}
                  </TabsTrigger>
                ))}
              </TabsList>
              {SITE_CONTENT_TERMS_KEYS.map((key) => (
                <TabsContent key={key} value={key} className="pt-4">
                  {renderEditor(key)}
                </TabsContent>
              ))}
            </Tabs>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
};

function ParagraphsPreview({ content }: { content: ParagraphsContent }) {
  return (
    <div className="max-h-[420px] overflow-y-auto rounded-xl border border-brand-100 bg-brand-25 p-4">
      <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-brand-900">
        {content.paragraphs.map((paragraph, index) => (
          <li key={index}>{paragraph}</li>
        ))}
      </ol>
    </div>
  );
}
