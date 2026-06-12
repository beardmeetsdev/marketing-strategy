export type ChannelId =
  | 'tiktok'
  | 'youtube'
  | 'instagram'
  | 'reddit'
  | 'twitter'
  | 'producthunt'
  | 'linkedin'
  | 'devto';

export interface MarketingChannel {
  id: ChannelId;
  name: string;
  icon: string;
  tagline: string;
  colour: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  channels: ChannelId[];
}
