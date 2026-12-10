export function mergeSiteContent<T>(fallback: T, remote: unknown): T {
  if (remote === null || remote === undefined) return fallback;

  if (Array.isArray(fallback)) {
    return (Array.isArray(remote) ? remote : fallback) as T;
  }

  if (isPlainObject(fallback) && isPlainObject(remote)) {
    const merged: Record<string, unknown> = { ...fallback };
    for (const key of Object.keys(fallback)) {
      if (key in remote) {
        merged[key] = mergeSiteContent(
          (fallback as Record<string, unknown>)[key],
          remote[key],
        );
      }
    }
    return merged as T;
  }

  return (typeof remote === typeof fallback ? remote : fallback) as T;
}

export function formatSiteContentDate(value?: string | null): string {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
