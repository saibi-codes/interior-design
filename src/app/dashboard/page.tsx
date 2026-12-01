'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { DESIGN_STYLES } from '@/lib/types';

export default function DashboardPage() {
  const [user, setUser] = useState<{ id: string; email: string; name: string; role: string } | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [rooms, setRooms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        await Promise.all([fetchProjects(), fetchRooms()]);
      } else {
        router.push('/auth/signin');
      }
    } catch {
      router.push('/auth/signin');
    } finally {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      if (data.projects) setProjects(data.projects);
    } catch (e) { console.error(e); }
  };

  const fetchRooms = async () => {
    try {
      const res = await fetch('/api/rooms');
      const data = await res.json();
      if (data.rooms) setRooms(data.rooms);
    } catch (e) { console.error(e); }
  };

  const handleCreateProject = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const style = formData.get('style');
    const budget = formData.get('budget');

    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, style, budget: Number(budget) })
      });
      const data = await res.json();
      if (data.project) {
        setProjects([data.project, ...projects]);
        document.getElementById('create-project-modal')?.classList.add('hidden');
        (e.target as HTMLFormElement).reset();
      }
    } catch (e) { console.error(e); }
  };

  const handleCreateRoom = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const type = formData.get('type');
    const width = formData.get('width');
    const length = formData.get('length');
    const height = formData.get('height');

    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, type, width: Number(width), length: Number(length), height: Number(height) })
      });
      const data = await res.json();
      if (data.room) {
        setRooms([data.room, ...rooms]);
        document.getElementById('create-room-modal')?.classList.add('hidden');
        (e.target as HTMLFormElement).reset();
      }
    } catch (e) { console.error(e); }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-900">
        <div className="w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
                </svg>
                <span className="text-xl font-bold text-zinc-900 dark:text-white">DesignSpace</span>
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-zinc-600 dark:text-zinc-300 text-sm hidden sm:block">
                {user?.name}
              </span>
              <button
                onClick={async () => {
                  await fetch('/api/auth/signout', { method: 'POST' });
                  router.push('/');
                  router.refresh();
                }}
                className="text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white text-sm font-medium"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Dashboard</h1>
            <p className="text-zinc-600 dark:text-zinc-300">Welcome back, {user?.name}! Manage your design projects.</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => document.getElementById('create-project-modal')?.classList.remove('hidden')}
              className="bg-amber-700 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Project
            </button>
            <button
              onClick={() => document.getElementById('create-room-modal')?.classList.remove('hidden')}
              className="border-2 border-zinc-300 dark:border-zinc-600 text-zinc-700 dark:text-zinc-200 px-4 py-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
              </svg>
              Add Room
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Your Projects</h2>
                <Link href="/projects" className="text-sm text-amber-600 hover:text-amber-700">View all</Link>
              </div>
              {projects.length === 0 ? (
                <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
                  <svg className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">No projects yet</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 mb-4">Create your first design project to get started</p>
                  <button
                    onClick={() => document.getElementById('create-project-modal')?.classList.remove('hidden')}
                    className="bg-amber-700 text-white px-6 py-2 rounded-lg hover:bg-amber-800 transition-colors"
                  >
                    Create Project
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {projects.slice(0, 4).map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              )}
            </section>

            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Your Rooms</h2>
                <Link href="/rooms" className="text-sm text-amber-600 hover:text-amber-700">View all</Link>
              </div>
              {rooms.length === 0 ? (
                <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-8 text-center">
                  <svg className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" />
                  </svg>
                  <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">No rooms designed yet</h3>
                  <p className="text-zinc-500 dark:text-zinc-400 mb-4">Add a room to start designing</p>
                  <button
                    onClick={() => document.getElementById('create-room-modal')?.classList.remove('hidden')}
                    className="bg-amber-700 text-white px-6 py-2 rounded-lg hover:bg-amber-800 transition-colors"
                  >
                    Add Room
                  </button>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {rooms.slice(0, 6).map((room) => (
                    <RoomCard key={room.id} room={room} />
                  ))}
                </div>
              )}
            </section>
          </div>

          <div className="space-y-6">
            <QuickStats projects={projects.length} rooms={rooms.length} />
            <AISuggestions projects={projects} />
            <QuickActions />
          </div>
        </div>
      </main>

      <CreateProjectModal onClose={fetchProjects} />
      <CreateRoomModal onClose={fetchRooms} />
    </div>
  );
}

function ProjectCard({ project }: { project: any }) {
  return (
    <Link href={`/projects/${project.id}`} className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 hover:border-amber-200 dark:hover:border-amber-800 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-zinc-900 dark:text-white">{project.name}</h3>
        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
          project.status === 'COMPLETED' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
          project.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
          project.status === 'REVIEW' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' :
          'bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300'
        }`}>
          {project.status}
        </span>
      </div>
      <p className="text-zinc-600 dark:text-zinc-300 text-sm mb-4 line-clamp-2">{project.description || 'No description'}</p>
      <div className="flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <span>{project.rooms?.length || 0} rooms</span>
        <span>${project.budget?.toLocaleString() || 0} budget</span>
      </div>
    </Link>
  );
}

function RoomCard({ room }: { room: any }) {
  return (
    <Link href={`/rooms/${room.id}`} className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-4 hover:border-amber-200 dark:hover:border-amber-800 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium text-zinc-900 dark:text-white">{room.name}</h3>
        <span className="text-xs text-zinc-500 dark:text-zinc-400 capitalize">{room.type.replace('_', ' ')}</span>
      </div>
      <p className="text-zinc-500 dark:text-zinc-400 text-sm">
        {room.width} × {room.length} ft • {room.furniture?.length || 0} items
      </p>
    </Link>
  );
}

function QuickStats({ projects, rooms }: { projects: number; rooms: number }) {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
      <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Quick Stats</h3>
      <div className="space-y-4">
        <StatRow label="Projects" value={projects} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>} />
        <StatRow label="Rooms Designed" value={rooms} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 22V12h6v10" /></svg>} />
        <StatRow label="AI Suggestions" value={projects * 2} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>} />
      </div>
    </div>
  );
}

function StatRow({ label, value, icon }: { label: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{label}</p>
        <p className="text-xl font-bold text-zinc-900 dark:text-white">{value}</p>
      </div>
    </div>
  );
}

function AISuggestions({ projects }: { projects: any[] }) {
  const suggestions = projects.flatMap(p => p.aiSuggestions || []).slice(0, 3);

  if (suggestions.length === 0) {
    return (
      <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
        <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">AI Suggestions</h3>
        <p className="text-zinc-500 dark:text-zinc-400 text-center py-4">
          Create a project to get AI-powered design suggestions
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
      <h3 className="font-semibold text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        AI Suggestions
      </h3>
      <div className="space-y-3">
        {suggestions.map((suggestion) => (
          <div key={suggestion.id} className="p-4 bg-zinc-50 dark:bg-zinc-700/50 rounded-lg border border-zinc-200 dark:border-zinc-600">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-medium text-zinc-900 dark:text-white">{suggestion.title}</p>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1">{suggestion.description}</p>
              </div>
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
                {Math.round(suggestion.confidence * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6">
      <h3 className="font-semibold text-zinc-900 dark:text-white mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        <Link href="/products" className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:border-amber-300 dark:hover:border-amber-700 transition-colors text-center">
          <svg className="w-6 h-6 text-amber-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
          <p className="font-medium text-zinc-900 dark:text-white">Browse Products</p>
        </Link>
        <Link href="/styles" className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:border-amber-300 dark:hover:border-amber-700 transition-colors text-center">
          <svg className="w-6 h-6 text-amber-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828L11 18.343" /></svg>
          <p className="font-medium text-zinc-900 dark:text-white">Explore Styles</p>
        </Link>
        <Link href="/ai-tools" className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:border-amber-300 dark:hover:border-amber-700 transition-colors text-center">
          <svg className="w-6 h-6 text-amber-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          <p className="font-medium text-zinc-900 dark:text-white">AI Tools</p>
        </Link>
        <Link href="/settings" className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-lg hover:border-amber-300 dark:hover:border-amber-700 transition-colors text-center">
          <svg className="w-6 h-6 text-amber-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          <p className="font-medium text-zinc-900 dark:text-white">Settings</p>
        </Link>
      </div>
    </div>
  );
}

function CreateProjectModal({ onClose }: { onClose: () => void }) {
  return (
    <div id="create-project-modal" className="fixed inset-0 z-50 hidden overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={() => document.getElementById('create-project-modal')?.classList.add('hidden')} />
        <div className="relative bg-white dark:bg-zinc-800 rounded-xl shadow-xl max-w-md w-full p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Create New Project</h2>
            <button onClick={() => document.getElementById('create-project-modal')?.classList.add('hidden')} className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form onSubmit={handleCreateProject} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Project Name</label>
              <input name="name" type="text" required className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="Living Room Redesign" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Design Style</label>
              <select name="style" required className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                {DESIGN_STYLES.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Budget (USD)</label>
              <input name="budget" type="number" required min="0" className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="5000" />
            </div>
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => document.getElementById('create-project-modal')?.classList.add('hidden')} className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 font-medium transition-colors">Cancel</button>
              <button type="submit" className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 font-medium transition-colors">Create Project</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function CreateRoomModal({ onClose }: { onClose: () => void }) {
  return (
    <div id="create-room-modal" className="fixed inset-0 z-50 hidden overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="fixed inset-0 bg-black/50" onClick={() => document.getElementById('create-room-modal')?.classList.add('hidden')} />
        <div className="relative bg-white dark:bg-zinc-800 rounded-xl shadow-xl max-w-md w-full p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-zinc-900 dark:text-white">Add New Room</h2>
            <button onClick={() => document.getElementById('create-room-modal')?.classList.add('hidden')} className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <form onSubmit={handleCreateRoom} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Room Name</label>
              <input name="name" type="text" required className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="Master Bedroom" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Room Type</label>
              <select name="type" required className="w-full px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                <option value="LIVING_ROOM">Living Room</option>
                <option value="BEDROOM">Bedroom</option>
                <option value="KITCHEN">Kitchen</option>
                <option value="BATHROOM">Bathroom</option>
                <option value="OFFICE">Home Office</option>
                <option value="DINING_ROOM">Dining Room</option>
                <option value="OUTDOOR">Outdoor</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Width (ft)</label>
                <input name="width" type="number" required min="1" className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="12" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Length (ft)</label>
                <input name="length" type="number" required min="1" className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="15" />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200 mb-1">Height (ft)</label>
                <input name="height" type="number" required min="1" className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-700 text-zinc-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent" placeholder="9" />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button type="button" onClick={() => document.getElementById('create-room-modal')?.classList.add('hidden')} className="flex-1 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700 font-medium transition-colors">Cancel</button>
              <button type="submit" className="flex-1 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 font-medium transition-colors">Add Room</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}