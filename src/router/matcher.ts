export function match(path: string): boolean {
  const normalized = decodeURI(path).replace(/\/+$/, '') || '/';
  return normalized.startsWith('/');
}
