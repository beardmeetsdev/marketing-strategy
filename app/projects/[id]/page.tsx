'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProject } from '@/lib/storage';
import { CHANNELS } from '@/lib/channels';
import { Project } from '@/types';

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    const p = getProject(id);
    setProject(p ?? null);
  }, [id]);

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <h1 className="text-xl font-bold mb-4">Project not found</h1>
        <Link href="/projects" className="text-purple-400 hover:underline">← Back to projects</Link>
      </div>
    );
  }

  const channels = project.channels
    .map((id) => CHANNELS.find((c) => c.id === id))
    .filter(Boolean) as typeof CHANNELS;

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-2">
        <Link href="/projects" className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors">
          ← All Projects
        </Link>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8">
        <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
        <p className="text-neutral-400">{project.description}</p>
        <p className="text-xs text-neutral-600 mt-3">Created {new Date(project.createdAt).toLocaleDateString()}</p>
      </div>

      <h2 className="text-lg font-bold mb-4 text-neutral-300">Your Marketing Channels</h2>
      <p className="text-sm text-neutral-500 mb-6">
        Each channel below has a full guide including Replicate AI tools, step-by-step content creation, posting schedule and pro tips.
      </p>

      <div className="grid gap-4">
        {channels.map((channel) => (
          <Link
            key={channel.id}
            href={`/projects/${project.id}/${channel.id}`}
            className="group bg-neutral-900 border border-neutral-800 hover:border-purple-500 rounded-2xl p-5 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="text-3xl">{channel.icon}</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg group-hover:text-purple-400 transition-colors">{channel.name}</h3>
                <p className="text-neutral-400 text-sm">{channel.tagline}</p>
              </div>
              <span className="text-neutral-600 group-hover:text-purple-400 transition-colors text-lg">→</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
