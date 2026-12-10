"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import { useState, type ReactNode } from "react";

export type ContentValue = string | ContentValue[] | { [key: string]: ContentValue };

const LONG_FIELD = /(body|description|address|note|lead|fine|paragraph|text|meta|strong|after|before|tail|quote|value)/i;
const ACRONYMS: Record<string, string> = {
  cta: "CTA",
  url: "URL",
  href: "URL",
  id: "ID",
  tnc: "TNC",
};

function isObject(value: unknown): value is Record<string, ContentValue> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function labelFor(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .split(/[\s_]+/)
    .filter(Boolean)
    .map((word) => ACRONYMS[word.toLowerCase()] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function cloneValue<T>(value: T): T {
  return value === undefined ? value : structuredClone(value);
}

function newArrayItem(items: ContentValue[], fallback?: ContentValue): ContentValue {
  const source = items.length > 0
    ? items[items.length - 1]
    : Array.isArray(fallback) && fallback.length > 0
    ? fallback[fallback.length - 1]
    : "";
  return cloneValue(source);
}

interface ContentFormProps {
  content: ContentValue;
  fallback: ContentValue;
  isSaving: boolean;
  onSave: (content: ContentValue) => void;
  renderSectionPreview?: (name: string, value: ContentValue) => ReactNode;
  renderDocumentPreview?: (draft: ContentValue) => ReactNode;
  renderPagePreview?: (draft: ContentValue, activeSection: string | null) => ReactNode;
}

export function ContentForm({
  content,
  fallback,
  isSaving,
  onSave,
  renderSectionPreview,
  renderDocumentPreview,
  renderPagePreview,
}: ContentFormProps) {
  const [draft, setDraft] = useState<ContentValue>(content);
  const [dirty, setDirty] = useState(false);
  const [showDocumentPreview, setShowDocumentPreview] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const update = (value: ContentValue) => {
    setDraft(value);
    setDirty(true);
  };

  if (!isObject(draft)) {
    return (
      <p className="text-sm text-red-500">
        This content is not a JSON object. Fix it through the API before editing.
      </p>
    );
  }

  const sidePreview = renderPagePreview
    ? renderPagePreview(draft, activeSection)
    : renderDocumentPreview
    ? renderDocumentPreview(draft)
    : null;

  return (
    <div className={sidePreview ? "grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]" : "flex flex-col gap-4"}>
      <div className="flex min-w-0 flex-col gap-4">
        {renderDocumentPreview && (
          <div className="flex flex-col gap-2 xl:hidden">
            <div className="flex justify-end">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setShowDocumentPreview((open) => !open)}
              >
                {showDocumentPreview ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                {showDocumentPreview ? "Hide preview" : "Preview document"}
              </Button>
            </div>
            {showDocumentPreview && (
              <div className="max-h-[520px] overflow-y-auto rounded-xl border border-brand-100">
                {renderDocumentPreview(draft)}
              </div>
            )}
          </div>
        )}

        {Object.entries(draft).map(([key, value]) => (
          <FieldEditor
            key={key}
            name={key}
            value={value}
            fallback={isObject(fallback) ? fallback[key] : undefined}
            onChange={(next) => update({ ...draft, [key]: next })}
            depth={0}
            renderSectionPreview={renderSectionPreview}
            onSectionActive={setActiveSection}
          />
        ))}

        <div className="sticky bottom-4 z-10 flex justify-end gap-2 rounded-xl border border-brand-100 bg-white/95 p-3 shadow-sm backdrop-blur">
          <Button
            type="button"
            variant="outline"
            disabled={!dirty || isSaving}
            onClick={() => {
              setDraft(content);
              setDirty(false);
            }}
          >
            <RotateCcw className="size-4" />
            Reset
          </Button>
          <Button type="button" disabled={!dirty || isSaving} onClick={() => onSave(draft)}>
            {isSaving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            Save
          </Button>
        </div>
      </div>

      {sidePreview && (
        <aside className="hidden xl:block">
          <div className="sticky top-4 flex max-h-[calc(100vh-var(--header-height)-3rem)] flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
              Live preview
            </p>
            <div className="min-h-0 flex-1 overflow-y-auto rounded-xl border border-brand-100 bg-white p-2">
              {sidePreview}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}

interface FieldEditorProps {
  name: string;
  value: ContentValue;
  fallback?: ContentValue;
  onChange: (value: ContentValue) => void;
  depth: number;
  renderSectionPreview?: (name: string, value: ContentValue) => ReactNode;
  onSectionActive?: (name: string) => void;
}

function FieldEditor({
  name,
  value,
  fallback,
  onChange,
  depth,
  renderSectionPreview,
  onSectionActive,
}: FieldEditorProps) {
  if (typeof value === "string") {
    const long = value.length > 90 || LONG_FIELD.test(name);
    return (
      <div className="flex flex-col gap-1.5">
        <Label>{labelFor(name)}</Label>
        {long ? (
          <Textarea
            value={value}
            rows={Math.min(8, Math.max(3, Math.ceil(value.length / 90)))}
            onChange={(event) => onChange(event.target.value)}
          />
        ) : (
          <Input
            value={value}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
      </div>
    );
  }

  if (Array.isArray(value)) {
    return (
      <ArrayEditor
        name={name}
        items={value}
        fallback={fallback}
        onChange={onChange}
        depth={depth}
      />
    );
  }

  if (isObject(value)) {
    const fields = Object.entries(value).map(([key, child]) => (
      <FieldEditor
        key={key}
        name={key}
        value={child}
        fallback={isObject(fallback) ? fallback[key] : undefined}
        onChange={(next) => onChange({ ...value, [key]: next })}
        depth={depth + 1}
      />
    ));

    if (!name) {
      return <div className="flex flex-col gap-4">{fields}</div>;
    }

    if (depth === 0) {
      return (
        <SectionCard
          title={labelFor(name)}
          fields={fields}
          preview={renderSectionPreview?.(name, value)}
          onActive={() => onSectionActive?.(name)}
        />
      );
    }

    return (
      <div className="flex flex-col gap-3 rounded-lg border border-brand-100 p-4">
        <p className="text-sm font-semibold text-brand-999">{labelFor(name)}</p>
        {fields}
      </div>
    );
  }

  return null;
}

function SectionCard({
  title,
  fields,
  preview,
  onActive,
}: {
  title: string;
  fields: ReactNode;
  preview?: ReactNode;
  onActive?: () => void;
}) {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <Card onFocusCapture={onActive}>
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle>{title}</CardTitle>
          {preview && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="xl:hidden"
              onClick={() => setShowPreview((open) => !open)}
            >
              {showPreview ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              {showPreview ? "Hide preview" : "Preview"}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {showPreview && preview && (
          <div className="border-b border-brand-100 pb-4 xl:hidden">{preview}</div>
        )}
        {fields}
      </CardContent>
    </Card>
  );
}

function ArrayEditor({
  name,
  items,
  fallback,
  onChange,
  depth,
}: {
  name: string;
  items: ContentValue[];
  fallback?: ContentValue;
  onChange: (value: ContentValue) => void;
  depth: number;
}) {
  const objectRows = items.length > 0 && isObject(items[0]);
  const stringRows = items.length === 0 || typeof items[0] === "string";

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const remove = (index: number) => {
    onChange(items.filter((_, itemIndex) => itemIndex !== index));
  };

  const add = () => onChange([...items, newArrayItem(items, fallback)]);

  if (objectRows) {
    return (
      <div className="flex flex-col gap-3 rounded-lg border border-brand-100 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-brand-999">{labelFor(name)}</p>
          <Button type="button" variant="outline" size="sm" onClick={add}>
            <Plus className="size-4" />
            Add
          </Button>
        </div>
        {items.map((item, index) => (
          <div key={index} className="flex flex-col gap-3 rounded-lg border border-gray-200 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase text-gray-400">
                {labelFor(name)} {index + 1}
              </p>
              <RowActions
                index={index}
                length={items.length}
                onMove={move}
                onRemove={remove}
              />
            </div>
            <FieldEditor
              name=""
              value={item}
              fallback={Array.isArray(fallback) ? fallback[index] : undefined}
              onChange={(next) => {
                const copy = [...items];
                copy[index] = next;
                onChange(copy);
              }}
              depth={depth + 1}
            />
          </div>
        ))}
      </div>
    );
  }

  if (stringRows) {
    return (
      <div className="flex flex-col gap-2 rounded-lg border border-brand-100 p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-brand-999">{labelFor(name)}</p>
          <Button type="button" variant="outline" size="sm" onClick={add}>
            <Plus className="size-4" />
            Add
          </Button>
        </div>
        {items.map((item, index) => (
          <div key={index} className="flex items-start gap-2">
            <Textarea
              value={typeof item === "string" ? item : ""}
              rows={Math.min(8, Math.max(3, Math.ceil(String(item).length / 90)))}
              onChange={(event) => {
                const copy = [...items];
                copy[index] = event.target.value;
                onChange(copy);
              }}
            />
            <RowActions
              index={index}
              length={items.length}
              onMove={move}
              onRemove={remove}
              vertical
            />
          </div>
        ))}
      </div>
    );
  }

  return null;
}

function RowActions({
  index,
  length,
  onMove,
  onRemove,
  vertical = false,
}: {
  index: number;
  length: number;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (index: number) => void;
  vertical?: boolean;
}) {
  return (
    <div className={vertical ? "flex flex-col gap-1" : "flex items-center gap-1"}>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={index === 0}
        onClick={() => onMove(index, -1)}
        aria-label="Move up"
      >
        <ArrowUp className="size-3.5" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        disabled={index === length - 1}
        onClick={() => onMove(index, 1)}
        aria-label="Move down"
      >
        <ArrowDown className="size-3.5" />
      </Button>
      <Button
        type="button"
        variant="outline"
        size="icon-sm"
        onClick={() => onRemove(index)}
        aria-label="Remove"
      >
        <Trash2 className="size-3.5 text-red-500" />
      </Button>
    </div>
  );
}
