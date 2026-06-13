'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProject } from '@/lib/storage';
import { getChannel } from '@/lib/channels';
import { getStrategy } from '@/lib/strategies';
import { Project, ChannelId } from '@/types';

function CopyBlock({ label, content, mono = false }: { label: string; content: string; mono?: boolean }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }
  return (
    <div className="mt-3 bg-neutral-950 border border-neutral-700 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-neutral-700 bg-neutral-900">
        <span className="text-xs font-medium text-neutral-400 uppercase tracking-wider">{label}</span>
        <button onClick={copy} className="text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors">
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
      <pre className={`px-4 py-3 text-sm text-neutral-200 whitespace-pre-wrap leading-relaxed ${mono ? 'font-mono' : 'font-sans'}`}>
        {content}
      </pre>
    </div>
  );
}

export default function ChannelPage() {
  const { id, channel } = useParams<{ id: string; channel: string }>();
  const [project, setProject] = useState<Project | null>(null);

  useEffect(() => {
    setProject(getProject(id) ?? null);
  }, [id]);

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <div className="text-4xl mb-4">🔍</div>
        <Link href="/projects" className="text-purple-400 hover:underline">← Back to projects</Link>
      </div>
    );
  }

  const ch = getChannel(channel);
  if (!ch) return null;

  const strategy = getStrategy(channel as ChannelId, project.title, project.description);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="mb-2 flex items-center gap-2 text-sm text-neutral-500">
        <Link href="/projects" className="hover:text-neutral-300 transition-colors">Projects</Link>
        <span>/</span>
        <Link href={`/projects/${id}`} className="hover:text-neutral-300 transition-colors">{project.title}</Link>
        <span>/</span>
        <span className="text-neutral-300">{ch.name}</span>
      </div>

      {/* Header */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8">
        <div className="flex items-center gap-4 mb-4">
          <span className="text-4xl">{ch.icon}</span>
          <div>
            <h1 className="text-2xl font-bold">{ch.name} Strategy</h1>
            <p className="text-neutral-400 text-sm">for {project.title}</p>
          </div>
        </div>
        <p className="text-neutral-300 leading-relaxed" dangerouslySetInnerHTML={{ __html: strategy.overview.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
      </div>

      {/* Why this channel */}
      <Section title="💡 Why This Channel?" colour="yellow">
        <p className="text-neutral-300 leading-relaxed">{strategy.why}</p>
      </Section>

      {/* Replicate AI Tools */}
      <Section title="🤖 Replicate AI Tools" colour="purple">
        <div className="space-y-3">
          {strategy.replicateModels.map((model) => (
            <a
              key={model.name}
              href={model.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl p-4 transition-colors group"
            >
              <div className="text-purple-400 mt-0.5 text-lg shrink-0">⚡</div>
              <div>
                <div className="font-mono text-sm text-purple-300 group-hover:text-purple-200">{model.name}</div>
                <div className="text-neutral-400 text-sm mt-0.5">{model.purpose}</div>
              </div>
              <span className="ml-auto text-neutral-600 group-hover:text-neutral-400 shrink-0">↗</span>
            </a>
          ))}
        </div>
      </Section>

      {/* Step by step */}
      <Section title="📋 Step-by-Step Content Creation" colour="blue">
        <div className="space-y-4">
          {strategy.contentSteps.map((step, i) => (
            <div key={i} className="bg-neutral-800 rounded-xl p-5">
              <h3 className="font-bold text-neutral-100 mb-2">{step.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{step.detail}</p>
              {step.script && (
                <CopyBlock label="📝 Script — ready to use" content={step.script} />
              )}
              {step.prompt && (
                <CopyBlock label="⚡ Replicate Prompt — copy & paste" content={step.prompt} mono={true} />
              )}
              {step.screenshotInstructions && (
                <div className="mt-3 bg-amber-950/40 border border-amber-600/40 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2 border-b border-amber-600/30 bg-amber-900/20">
                    <span className="text-amber-400">📱</span>
                    <span className="text-xs font-medium text-amber-300 uppercase tracking-wider">Real App Screenshots</span>
                  </div>
                  <pre className="px-4 py-3 text-sm text-amber-100/80 whitespace-pre-wrap leading-relaxed font-sans">
                    {step.screenshotInstructions}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* Posting schedule */}
      <Section title="🗓️ Posting Schedule" colour="green">
        <p className="text-neutral-300 leading-relaxed">{strategy.postingSchedule}</p>
      </Section>

      {/* Hashtags */}
      <Section title="🏷️ Hashtags & Keywords" colour="pink">
        <div className="flex flex-wrap gap-2">
          {strategy.hashtagsAndKeywords.map((tag) => (
            <span key={tag} className="bg-neutral-800 text-neutral-300 text-sm px-3 py-1 rounded-full font-mono">
              {tag}
            </span>
          ))}
        </div>
      </Section>

      {/* Pro tips */}
      <Section title="🔥 Pro Tips" colour="orange">
        <ul className="space-y-3">
          {strategy.proTips.map((tip, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-orange-400 mt-0.5 shrink-0">→</span>
              <p className="text-neutral-300 text-sm leading-relaxed">{tip}</p>
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-8 text-center">
        <Link
          href={`/projects/${id}`}
          className="inline-block bg-neutral-800 hover:bg-neutral-700 text-neutral-300 font-medium px-6 py-3 rounded-xl transition-colors"
        >
          ← Back to {project.title} strategies
        </Link>
      </div>
    </div>
  );
}

function Section({ title, children, colour }: { title: string; children: React.ReactNode; colour: string }) {
  const borderMap: Record<string, string> = {
    yellow: 'border-yellow-500/30',
    purple: 'border-purple-500/30',
    blue: 'border-blue-500/30',
    green: 'border-green-500/30',
    pink: 'border-pink-500/30',
    orange: 'border-orange-500/30',
  };
  return (
    <div className={`border ${borderMap[colour] ?? 'border-neutral-700'} rounded-2xl p-6 mb-6`}>
      <h2 className="text-lg font-bold mb-4">{title}</h2>
      {children}
    </div>
  );
}


