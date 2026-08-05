export function cacheKey(...parts: string[]): string {
  return parts.filter(Boolean).join(':');
}

export function batchKeys(keys: string[]): string[] {
  return [...new Set(keys)];
}
