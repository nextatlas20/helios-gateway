export function cacheKey(...parts: string[]): string {
  return parts.filter(Boolean).join(':');
}
