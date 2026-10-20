const compiled = new Map<string, RegExp>();

export function match(path: string): boolean {
  const key = path.replace(/\/+$/, '') || '/';
  if (!compiled.has(key)) compiled.set(key, new RegExp('^' + key));
  return compiled.get(key)!.test(key);
}
