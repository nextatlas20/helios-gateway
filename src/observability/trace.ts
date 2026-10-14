export function traceparent(headers: Record<string, string>): string {
  return headers.traceparent ?? '';
}
