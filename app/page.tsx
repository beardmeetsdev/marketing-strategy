'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveProject } from '@/lib/storage';
import { CHANNELS } from '@/lib/channels';
import { ChannelId, Project } from '@/types';

export default function Home() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedChannels, setSelectedChannels] = useState<ChannelId[]>([
    'tiktok', 'youtube', 'instagram', 'reddit', 'twitter', 'producthunt',
  ]);

  function toggleChannel(id: ChannelId) {
    setSelectedChannels((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  }

  function handleGo() {
    if (!title.trim() || !description.trim()) return;
    const project: Project = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      createdAt: new Date().toISOString(),
      channels: selectedChannels,
    };
    saveProject(project);
    router.push(`/projects/${project.id}`);
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="mb-12 text-center">
        <div className="text-5xl mb-4">📣</div>
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Organic Marketing Strategy
        </h1>
        <p className="text-neutral-400 text-lg">
          Enter your project details and get a complete, AI-powered marketing playbook — 100% organic, zero ad spend.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">
            Project / App Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. TopDraw, BookMaster..."
            className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-purple-500 transition-colors text-lg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-2">
            What does it do? (2–3 sentences)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="e.g. BookMaster helps readers track every book they've read, set reading goals and discover their next read based on their taste..."
            className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-purple-500 transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-300 mb-3">
            Marketing channels to include
          </label>
          <div className="grid grid-cols-2 gap-2">
            {CHANNELS.map((channel) => {
              const active = selectedChannels.includes(channel.id);
              return (
                <button
                  key={channel.id}
                  onClick={() => toggleChannel(channel.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all ${
                    active
                      ? 'border-purple-500 bg-purple-500/10 text-purple-300'
                      : 'border-neutral-700 bg-neutral-900 text-neutral-400 hover:border-neutral-500'
                  }`}
                >
                  <span className="text-xl">{channel.icon}</span>
                  <span className="font-medium text-sm">{channel.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <button
          onClick={handleGo}
          disabled={!title.trim() || !description.trim() || selectedChannels.length === 0}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-lg transition-all transform hover:scale-[1.01] active:scale-[0.99]"
        >
          Generate Marketing Strategy →
        </button>
      </div>
    </div>
  );
}
