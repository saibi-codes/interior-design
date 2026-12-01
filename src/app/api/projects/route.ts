import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getProjects, createProject, findUserById } from '@/lib/store';
import type { DesignProject } from '@/lib/types';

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

    const projects = getProjects(user.id);
    return NextResponse.json({ projects });
  } catch (error) {
    console.error('Get projects error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await auth();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { name, description, style, budget, rooms } = body;

    if (!name || !style || budget === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const project = createProject({
      userId: user.id,
      name,
      description: description || '',
      style,
      budget: Number(budget),
      status: 'DRAFT',
      rooms: rooms || [],
      aiSuggestions: []
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (error) {
    console.error('Create project error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}