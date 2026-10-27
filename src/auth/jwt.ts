export function splitToken(token: string): string[] {
  return token.split('.');
}

export function verifyJwt(token: string): boolean {
  const [h, p, s] = splitToken(token);
  return Boolean(h && p && s);
}
