export function cacheKey(parts: string[]): string {
  return parts.join(':');
}
