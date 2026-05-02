export function verifyJwt(token: string): boolean {
  return token.length > 0;
}
