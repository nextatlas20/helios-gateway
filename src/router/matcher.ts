export function match(path: string): boolean {
  const normalized = path.replace(/\/+$/, '') || '/';
  return normalized.startsWith('/');
}
