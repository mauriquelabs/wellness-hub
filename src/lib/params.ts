export type SearchValue = string | string[] | undefined;

export function firstParam(value: SearchValue): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }
  return value || undefined;
}

export function hrefWithQuery(
  path: string,
  values: Record<string, string | undefined>,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(values)) {
    if (value) {
      params.set(key, value);
    }
  }
  const query = params.toString();
  return query ? `${path}?${query}` : path;
}
