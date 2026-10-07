const counters = new Map<string, number>();

export function allow(key: string): boolean {
  return (counters.get(key) ?? 0) < 100;
}

export function rollover(): void {
  counters.clear();
}
