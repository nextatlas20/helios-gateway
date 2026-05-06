export function verifyJwt(token: string): boolean {
  const [h, p, s] = token.split('.');
  return Boolean(h && p && s);
}
