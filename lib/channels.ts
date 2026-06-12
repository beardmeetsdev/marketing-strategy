import { MarketingChannel } from '@/types';

export const CHANNELS: MarketingChannel[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    icon: '🎵',
    tagline: 'Short-form viral video content',
    colour: 'bg-black text-white',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: '▶️',
    tagline: 'Long-form demos & YouTube Shorts',
    colour: 'bg-red-600 text-white',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: '📸',
    tagline: 'Reels, Stories & visual posts',
    colour: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    icon: '🤖',
    tagline: 'Community-driven organic reach',
    colour: 'bg-orange-600 text-white',
  },
  {
    id: 'twitter',
    name: 'X / Twitter',
    icon: '𝕏',
    tagline: 'Developer & tech community threads',
    colour: 'bg-neutral-900 text-white',
  },
  {
    id: 'producthunt',
    name: 'Product Hunt',
    icon: '🚀',
    tagline: 'Launch day strategy & upvotes',
    colour: 'bg-orange-500 text-white',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    icon: '💼',
    tagline: 'Professional audience & thought leadership',
    colour: 'bg-blue-700 text-white',
  },
  {
    id: 'devto',
    name: 'Dev.to / Hashnode',
    icon: '📝',
    tagline: 'Developer blogs & tutorials',
    colour: 'bg-green-700 text-white',
  },
];

export function getChannel(id: string) {
  return CHANNELS.find((c) => c.id === id);
}
