import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getRooms, createRoom, findUserById } from '@/lib/store';
import type { Room } from '@/lib/types';

async function auth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return findUserById(payload.userId);
}

export async function GET() {
  try {
    const user = await auth();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const rooms = getRooms(user.id);
    return NextResponse.json({ rooms });
  } catch (error) {
    console.error('Get rooms error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await auth();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { name, type, width, length, height, style } = body;

    if (!name || !type || !width || !length || !height) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const room = createRoom({
      userId: user.id,
      name,
      type,
      width: Number(width),
      length: Number(length),
      height: Number(height),
      walls: [],
      furniture: [],
      style: style || 'modern'
    });

    return NextResponse.json({ room }, { status: 201 });
  } catch (error) {
    console.error('Create room error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}