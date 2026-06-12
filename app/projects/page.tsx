'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getProjects, deleteProject } from '@/lib/storage';
import { Project } from '@/types';
import { CHANNELS } from '@/lib/channels';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setProjects(getProjects());
  }, []);

  function handleDelete(id: string, title: string) {
    if (!confirm(`Delete "${title}"?`)) return;
    deleteProject(id);
    setProjects(getProjects());
  }

  if (projects.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-5xl mb-4">📂</div>
        <h1 className="text-2xl font-bold mb-3">No projects yet</h1>
        <p className="text-neutral-400 mb-8">Create your first marketing strategy to get started.</p>
        <Link
          href="/"
          className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold px-8 py-3 rounded-xl transition-colors"
        >
          Create First Strategy →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">My Projects</h1>
        <Link
          href="/"
          className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors"
        >
          + New Strategy
        </Link>
      </div>

      <div className="space-y-4">
        {projects.map((project) => {
          const channelIcons = project.channels
            .map((id) => CHANNELS.find((c) => c.id === id)?.icon)
            .filter(Boolean);

          return (
            <div key={project.id} className="bg-neutral-900 border border-neutral-800 rounded-2xl p-5 hover:border-neutral-600 transition-colors">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <Link href={`/projects/${project.id}`} className="hover:text-purple-400 transition-colors">
                    <h2 className="text-lg font-bold truncate">{project.title}</h2>
                  </Link>
                  <p className="text-neutral-400 text-sm mt-1 line-clamp-2">{project.description}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-lg">{channelIcons.join(' ')}</span>
                    <span className="text-xs text-neutral-500">
                      {project.channels.length} channels · {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/projects/${project.id}`}
                    className="bg-purple-600 hover:bg-purple-500 text-white text-sm font-medium px-3 py-1.5 rounded-lg transition-colors"
                  >
                    Open
                  </Link>
                  <button
                    onClick={() => handleDelete(project.id, project.title)}
                    className="text-neutral-600 hover:text-red-400 text-sm px-2 py-1.5 rounded-lg transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
