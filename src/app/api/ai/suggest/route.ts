import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { verifyToken } from '@/lib/auth';
import { getProjects, getRooms, updateProject, findUserById } from '@/lib/store';
import { generateDesignSuggestions } from '@/lib/ai';

async function auth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth_token')?.value;
  if (!token) return null;
  const payload = verifyToken(token);
  if (!payload) return null;
  return findUserById(payload.userId);
}

export async function POST(request: Request) {
  try {
    const user = await auth();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { projectId } = body;

    if (!projectId) {
      return NextResponse.json({ error: 'Project ID required' }, { status: 400 });
    }

    const projects = getProjects(user.id);
    const project = projects.find(p => p.id === projectId);
    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    const rooms = getRooms(user.id).filter(r => project.rooms.includes(r.id));
    const suggestions = await generateDesignSuggestions(project, rooms);

    const updatedProject = updateProject(projectId, { aiSuggestions: suggestions });
    return NextResponse.json({ suggestions, project: updatedProject });
  } catch (error) {
    console.error('AI suggest error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}