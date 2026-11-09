const inflight = new Map<string, Promise<string[]>>();

export function invalidateTag(tag: string): Promise<string[]> {
  if (!inflight.has(tag)) inflight.set(tag, Promise.resolve([tag]));
  return inflight.get(tag)!;
}
