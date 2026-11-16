const inflight = new Map<string, Promise<string[]>>();

export function invalidateTags(tags: string[]): Promise<string[]> {
  return Promise.all(tags.map((t) => invalidateTag(t))).then((r) => r.flat());
}

export function invalidateTag(tag: string): Promise<string[]> {
  if (!inflight.has(tag)) inflight.set(tag, Promise.resolve([tag]));
  return inflight.get(tag)!;
}
