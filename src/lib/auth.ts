import { createHash, randomBytes } from 'crypto';

const SECRET = process.env.NEXTAUTH_SECRET || 'interior-design-secret-change-in-production';
const TOKEN_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = createHash('sha256').update(password + salt).digest('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, hash] = stored.split(':');
  const computed = createHash('sha256').update(password + salt).digest('hex');
  return computed === hash;
}

export function signToken(userId: string, email: string, role: string): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ sub: userId, email, role, iat: Date.now(), exp: Date.now() + TOKEN_EXPIRY_MS })).toString('base64url');
  const signature = createHash('sha256').update(`${header}.${payload}.${SECRET}`).digest('base64url');
  return `${header}.${payload}.${signature}`;
}

export function verifyToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    const [headerB64, payloadB64, sigB64] = token.split('.');
    const expected = createHash('sha256').update(`${headerB64}.${payloadB64}.${SECRET}`).digest('base64url');
    if (sigB64 !== expected) return null;
    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf-8'));
    if (payload.exp < Date.now()) return null;
    return { userId: payload.sub, email: payload.email, role: payload.role };
  } catch {
    return null;
  }
}