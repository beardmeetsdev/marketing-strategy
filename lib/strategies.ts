import { ChannelId } from '@/types';

interface StrategyStep {
  title: string;
  detail: string;
}

interface ChannelStrategy {
  overview: string;
  why: string;
  replicateModels: { name: string; purpose: string; url: string }[];
  contentSteps: StrategyStep[];
  postingSchedule: string;
  hashtagsAndKeywords: string[];
  proTips: string[];
}

export function getStrategy(channelId: ChannelId, projectTitle: string, projectDesc: string): ChannelStrategy {
  const strategies: Record<ChannelId, ChannelStrategy> = {
    tiktok: {
      overview: `Use TikTok's algorithm to get **${projectTitle}** in front of thousands of relevant users for free. TikTok rewards consistent posting and high watch-time — not follower count.`,
      why: 'TikTok is the single most powerful free discovery engine in 2024. A single video from a zero-follower account can reach 100k+ views if it hooks viewers in the first 3 seconds.',
      replicateModels: [
        { name: 'minimax/video-01', purpose: 'Generate AI demo clips of your app in action', url: 'https://replicate.com/minimax/video-01' },
        { name: 'black-forest-labs/flux-schnell', purpose: 'Create eye-catching thumbnail frames & UI mockups', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'cjwbw/rembg', purpose: 'Remove backgrounds for clean product overlays', url: 'https://replicate.com/cjwbw/rembg' },
        { name: 'suno-ai/bark', purpose: 'Generate voiceover narration for your video', url: 'https://replicate.com/suno-ai/bark' },
      ],
      contentSteps: [
        {
          title: '1. Write a 3-second hook script',
          detail: `Open with a pain point or surprising claim. Example: "I built an app that ${projectDesc.slice(0, 60)}... and it took me 2 weeks." Never start with "Hi guys" — start mid-action.`,
        },
        {
          title: '2. Generate your visuals with Replicate',
          detail: `Go to replicate.com/minimax/video-01. Enter a prompt like: "screen recording of a clean mobile app called ${projectTitle}, smooth UI, dark mode, modern design". Download the MP4. Alternatively use flux-schnell to generate 4-5 still frames and stitch them in CapCut (free).`,
        },
        {
          title: '3. Add voiceover',
          detail: `Use replicate.com/suno-ai/bark. Paste your script (keep it under 60 words). Select a confident English voice. Download the audio file. In CapCut: import your visuals → add audio → auto-caption.`,
        },
        {
          title: '4. Structure the video (30–45 seconds)',
          detail: `0–3s: Hook. 3–15s: Show the problem. 15–35s: Show ${projectTitle} solving it (screen recording or AI video). 35–45s: Clear CTA — "Link in bio to try it free". Use CapCut templates to add text overlays and transitions.`,
        },
        {
          title: '5. Export and post natively',
          detail: `Export at 1080x1920 (9:16). Post directly in the TikTok app — never re-upload from another platform as TikTok penalises watermarks. Write a 1-line caption ending with a question to drive comments.`,
        },
      ],
      postingSchedule: '3–5 times per week. Best times: 7–9am or 7–9pm in your target timezone. Post consistently for 4 weeks before judging results.',
      hashtagsAndKeywords: ['#buildinpublic', '#indiedev', '#appdev', '#solofounder', '#productivityapp', '#techTikTok', '#softwaredev', '#startuplife'],
      proTips: [
        'Reply to every comment in the first hour — TikTok boosts videos with comment engagement.',
        'Stitch or duet popular tech/dev creators to borrow their audience.',
        'Post the same video 3 times over 2 weeks — TikTok serves it to different audiences each time.',
        'Use trending audio (even quietly in the background) to get extra algorithmic push.',
      ],
    },

    youtube: {
      overview: `Build a YouTube presence around **${projectTitle}** that compounds over time. YouTube videos rank on Google and drive evergreen traffic — a video you post today can bring users 2 years from now.`,
      why: 'YouTube is the world\'s second-largest search engine. Developer/tool tutorials rank in Google search results, meaning one good video can bring passive signups indefinitely.',
      replicateModels: [
        { name: 'minimax/video-01', purpose: 'Generate B-roll and product demo clips', url: 'https://replicate.com/minimax/video-01' },
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate YouTube thumbnail backgrounds', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'suno-ai/bark', purpose: 'Voiceover for screen-recorded walkthroughs', url: 'https://replicate.com/suno-ai/bark' },
        { name: 'adirik/t2v-turbo', purpose: 'Fast text-to-video for short explainer segments', url: 'https://replicate.com/adirik/t2v-turbo' },
      ],
      contentSteps: [
        {
          title: '1. Plan two video formats',
          detail: `Long-form (8–15 min): "I built ${projectTitle} from scratch — here's everything I learned". Short (under 60s, posted as YouTube Shorts): "The #1 problem ${projectTitle} solves in 30 seconds". Start with Shorts to build momentum without needing high production.`,
        },
        {
          title: '2. Record your screen with OBS (free)',
          detail: `Download OBS Studio (free). Set resolution to 1920x1080. Record yourself demoing ${projectTitle} live. Speak naturally — don't script everything, just demo the key flows. Aim for 8-12 minutes for the main video.`,
        },
        {
          title: '3. Create your thumbnail with Replicate + Canva',
          detail: `Go to flux-schnell on Replicate. Prompt: "bold tech youtube thumbnail, bright colours, clean UI screenshot, dramatic lighting, no text". Download. Open Canva (free) → YouTube Thumbnail template → drop in the image → add large bold text like "I Built This In 2 Weeks" → add a shocked/excited face photo of yourself (optional but increases CTR by ~30%).`,
        },
        {
          title: '4. Edit in DaVinci Resolve (free)',
          detail: `Import your screen recording. Cut all pauses longer than 1 second. Add captions (DaVinci has auto-caption). Add an intro card (5 seconds max). Add chapter markers in the description. Export H.264 at 1080p.`,
        },
        {
          title: '5. Optimise for search (SEO)',
          detail: `Title formula: "[Number/Hook] + [Keyword] + [Benefit]". Example: "I Built a ${projectTitle} App in 14 Days (Full Process)". In description: first 2 lines must contain your main keyword. Add 3 chapters. Link to your app/site. Tags: use TubeBuddy (free tier) to find low-competition tags.`,
        },
      ],
      postingSchedule: 'Long-form: 1 per week minimum. Shorts: 3–5 per week. Publish on Tuesday, Wednesday or Thursday between 12pm–4pm for best initial performance.',
      hashtagsAndKeywords: ['#buildinpublic', '#indiedev', '#solofounder', '#appbuild', '#webdev', '#saas', '#makingaapp'],
      proTips: [
        'Post your long-form video first, then cut 3 Shorts from it — one video becomes four pieces of content.',
        'Always add an end screen linking to your app and your next video.',
        'Reply to every comment — YouTube pushes videos with active comment sections.',
        'Use your video title as the first line of the description for extra SEO weight.',
      ],
    },

    instagram: {
      overview: `Use Instagram Reels to get **${projectTitle}** discovered by new audiences, and Stories to keep existing followers warm and drive link clicks.`,
      why: 'Instagram Reels get the widest organic reach of any IG content type. The algorithm actively pushes Reels to non-followers, making it one of the best free discovery tools for visual products.',
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate UI mockups and product visuals', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'minimax/video-01', purpose: 'Create short demo video clips for Reels', url: 'https://replicate.com/minimax/video-01' },
        { name: 'cjwbw/rembg', purpose: 'Remove backgrounds for clean product shots', url: 'https://replicate.com/cjwbw/rembg' },
        { name: 'tencentarc/photomaker', purpose: 'Generate lifestyle shots featuring your app', url: 'https://replicate.com/tencentarc/photomaker' },
      ],
      contentSteps: [
        {
          title: '1. Create 3 Reel formats',
          detail: `Format A — Problem/Solution (30s): "Struggling with X? I built ${projectTitle} to fix it" + quick demo. Format B — Build in public (60s): time-lapse of you building a feature. Format C — Tutorial (45s): "How to do X with ${projectTitle} in under 1 minute".`,
        },
        {
          title: '2. Generate visuals with Replicate',
          detail: `On flux-schnell, prompt: "clean minimal mobile app UI, ${projectTitle}, modern design, soft gradient background, product mockup, professional". Generate 5 variants. Use the best 3 as carousel posts. For video, use minimax/video-01 with a screen capture style prompt.`,
        },
        {
          title: '3. Design carousel posts in Canva',
          detail: `Carousels get 3x more engagement than single images. Template: Slide 1 = bold hook ("5 things ${projectTitle} does that you didn't know"). Slides 2–5 = one tip per slide. Slide 6 = CTA ("Follow for more" + link in bio). Use consistent brand colours throughout.`,
        },
        {
          title: '4. Assemble Reels in CapCut',
          detail: `Import AI video clips or screen recordings. Keep each clip under 3 seconds for fast-paced feel. Add text overlays on every scene. Use a trending audio track (search "viral" in CapCut audio). Export 1080x1920. Do NOT add a TikTok watermark if cross-posting — IG penalises this.`,
        },
        {
          title: '5. Post with a keyword-rich caption',
          detail: `First line = hook (shows in feed before "more"). Then 3–4 sentences about the value. Then a question. Then hashtags (mix of large, medium and niche). Tag relevant accounts. Use location if applicable.`,
        },
      ],
      postingSchedule: 'Reels: 4–5 per week. Carousels: 2–3 per week. Stories: daily (use polls, questions to drive engagement). Best times: 6–9am, 12–2pm, 7–9pm.',
      hashtagsAndKeywords: ['#indiedev', '#buildinpublic', '#appdev', '#productdesign', '#ux', '#saasfounder', '#makingapps', '#techfounder', '#softwaredevelopment'],
      proTips: [
        'Save every post to a relevant Highlight — it adds permanent discoverability to your profile.',
        'Use "Close Friends" Stories for early access teasers to your most engaged followers.',
        'Collab posts (using the Collab feature) appear on two profiles simultaneously — perfect for cross-promotions with other indie devs.',
        'Pin your 3 best-performing posts to the top of your grid.',
      ],
    },

    reddit: {
      overview: `Tap into Reddit's massive niche communities to drive highly targeted, high-intent traffic to **${projectTitle}** — completely free and with zero advertising spend.`,
      why: "Reddit users are sceptical of marketing but will enthusiastically champion tools they find genuinely useful. One well-timed post in the right subreddit can send thousands of engaged visitors to your app.",
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate clean screenshots and demo images to attach to posts', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'meta/llama-3-70b-instruct', purpose: 'Draft authentic Reddit post copy that doesn\'t read as spam', url: 'https://replicate.com/meta/llama-3-70b-instruct' },
      ],
      contentSteps: [
        {
          title: '1. Identify your target subreddits',
          detail: `Search Reddit for communities related to your app's problem space. For ${projectTitle}: look for subreddits about the problem it solves, plus r/SideProject, r/Entrepreneur, r/indiehackers (website), r/webdev, r/SaaS. Check each subreddit's rules about self-promotion before posting.`,
        },
        {
          title: '2. Build karma first (1–2 weeks)',
          detail: `Don't post your app immediately on a fresh account — you'll get shadowbanned. Spend 1–2 weeks genuinely commenting and helping in your target subreddits. Answer questions, give advice, share knowledge. Aim for 100+ comment karma before any promotional post.`,
        },
        {
          title: '3. Write a "Show HN / Show Reddit" post',
          detail: `Title formula: "I built [app] to solve [specific problem] — [impressive stat or story]". Example: "I built ${projectTitle} after spending 40 hours doing X manually. Here's what I learned." Body: tell the story of why you built it. Include 2–3 screenshots (generate clean ones with flux-schnell). End with an invitation to try it, not a hard sell.`,
        },
        {
          title: '4. Post on r/SideProject launch day',
          detail: `r/SideProject is the most welcoming community for launches. Post: "Launching ${projectTitle} today — [one sentence on what it does and who it's for]". Add a screenshot. Be present in comments for the first 2 hours to reply to every response.`,
        },
        {
          title: '5. Create value-first posts in niche subs',
          detail: `In your niche subreddits, post genuinely helpful content that doesn't mention your app at all. Then, in a follow-up comment or separate post 1 week later, mention you built ${projectTitle} as a tool to solve the exact problem discussed. This gets far more upvotes than direct promotion.`,
        },
      ],
      postingSchedule: 'Launch post: once on r/SideProject and once on your main niche subreddit. Ongoing: 2–3 value posts per week. Best times: Tuesday–Thursday, 9am–12pm EST.',
      hashtagsAndKeywords: ['r/SideProject', 'r/Entrepreneur', 'r/SaaS', 'r/webdev', 'r/indiehackers', 'r/smallbusiness'],
      proTips: [
        'Never cross-post the same promotional content to multiple subreddits on the same day — it reads as spam.',
        'AMA (Ask Me Anything) posts perform extremely well — "AMA: I spent 6 months building [app] and launched last week".',
        'Save the best comments from your posts and turn them into Twitter/LinkedIn content.',
        'Use Pushshift or Reddit search to find old threads where your app would have been helpful — comment with your solution.',
      ],
    },

    twitter: {
      overview: `Build in public on X/Twitter to attract developers, early adopters and potential collaborators who will champion **${projectTitle}** to their own audiences.`,
      why: "The #buildinpublic community on Twitter is the most active and supportive indie dev community online. Consistent transparency about your journey attracts followers, early users, and press — all for free.",
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate shareable UI screenshots and announcement images', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'meta/llama-3-70b-instruct', purpose: 'Draft tweet threads and announcement copy', url: 'https://replicate.com/meta/llama-3-70b-instruct' },
      ],
      contentSteps: [
        {
          title: '1. Set up a #buildinpublic posting rhythm',
          detail: `Tweet 5 types of content on rotation: (A) Milestone posts — "Just hit 100 users on ${projectTitle}!". (B) Behind the scenes — "Here's the biggest technical challenge I faced this week". (C) Stats/screenshots — actual numbers, even when small. (D) Questions — ask your followers what features they want. (E) Lessons learned — "What I'd do differently if I were starting ${projectTitle} again."`,
        },
        {
          title: '2. Write a launch thread',
          detail: `Thread format (8–12 tweets): Tweet 1 = hook + result. Tweet 2 = "Here's the story". Tweets 3–8 = the journey (problem, building, failures, breakthrough). Tweet 9 = what you built and for whom. Tweet 10 = where to find it. Tweet 11 = ask for RTs. Keep each tweet under 200 characters and end tweet 1 with "(thread 🧵)".`,
        },
        {
          title: '3. Create visual assets with Replicate',
          detail: `Use flux-schnell on Replicate. Prompt: "clean product announcement image, ${projectTitle} app screenshot, minimal design, dark background, glowing UI elements, tech aesthetic". Use as the image on your launch tweet. Images get 2x more engagement than text-only tweets.`,
        },
        {
          title: '4. Engage with the #buildinpublic community daily',
          detail: `Every morning, spend 10 minutes replying to the top 5 #buildinpublic tweets. Leave genuinely helpful comments — not "great post!" Add your perspective. Tag @levelsio, @marc_louvion and other prolific build-in-public creators when your content is relevant. This gets you noticed by their large audiences.`,
        },
        {
          title: '5. Pin and convert',
          detail: `Pin your best-performing tweet (usually the launch thread). Add your app link to your bio with a one-line CTA. Use Twitter/X analytics to see which tweet types get the most link clicks — double down on those.`,
        },
      ],
      postingSchedule: '2–4 tweets per day. Threads once per week. Best times: 8–10am, 12–1pm, 5–7pm in your target timezone (usually EST or GMT).',
      hashtagsAndKeywords: ['#buildinpublic', '#indiehackers', '#indiedev', '#saas', '#solofounder', '#makerlog', '#100daysofcode'],
      proTips: [
        'Controversial or counterintuitive takes get 10x more engagement than straightforward announcements — use them wisely.',
        'Tag 1–2 relevant accounts in your most important posts but never more — it looks spammy.',
        'Convert your best-performing threads into blog posts and LinkedIn articles for 3x the reach.',
        'Reply to @levelsio and @marc_louvion regularly — they often RT smaller devs with interesting projects.',
      ],
    },

    producthunt: {
      overview: `Launch **${projectTitle}** on Product Hunt to get in front of thousands of early adopters, tech enthusiasts and journalists on a single day — driving a concentrated burst of users and feedback.`,
      why: "A successful Product Hunt launch (top 5 of the day) can bring 500–2,000 signups in 24 hours, press mentions, and long-tail traffic from the PH directory for months after.",
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate product thumbnails and gallery screenshots', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'minimax/video-01', purpose: 'Create a 30-second product demo video', url: 'https://replicate.com/minimax/video-01' },
        { name: 'cjwbw/rembg', purpose: 'Remove backgrounds for clean product logo/icon', url: 'https://replicate.com/cjwbw/rembg' },
      ],
      contentSteps: [
        {
          title: '1. Prepare your PH listing assets (2 weeks before)',
          detail: `You need: a 240x240 logo (clean, transparent background — use rembg on Replicate to strip background), a tagline (under 60 chars: what it does + for whom), a 1280x800 gallery image (generate with flux-schnell), and a 30-second demo video (use minimax/video-01 to create a screen-demo-style clip). Write your "About" copy: 3 paragraphs — the problem, your solution, and a personal note about why you built it.`,
        },
        {
          title: '2. Build your hunter network (1–2 weeks before)',
          detail: `Post in r/SideProject, #buildinpublic on Twitter, and your email list (if you have one): "Launching ${projectTitle} on Product Hunt next [weekday]. Would love your support!" Ask 20–30 people to be notified. Find a Hunter with 500+ followers to hunt your product — post in the "Looking for a Hunter" PH discussion thread.`,
        },
        {
          title: '3. Choose your launch day and time',
          detail: `Best day: Tuesday or Wednesday. Worst day: Monday or Friday. Launch at exactly 00:01 PST (Product Hunt resets at midnight PST). This gives you the full 24-hour cycle. Set a phone alarm. Do NOT launch on the same day as a major Apple/Google event.`,
        },
        {
          title: '4. Launch day execution',
          detail: `At 00:01 PST: post your listing. Immediately post in all your communities (Twitter, Reddit, Discord, email list). Message your personal network directly — even just "hey, I launched today, would mean a lot if you checked it out: [link]". Be online all day replying to every PH comment within minutes. Comment quality matters for ranking.`,
        },
        {
          title: '5. Post-launch follow-up',
          detail: `Within 24 hours: post a "thank you" tweet tagging everyone who upvoted. Write a "what I learned from my PH launch" blog post — these get re-shared heavily. Update your README and website with the "Featured on Product Hunt" badge. Follow up with every commenter who asked a question.`,
        },
      ],
      postingSchedule: 'One concentrated launch day. Prep 2 weeks ahead. Post-launch follow-up content for 1 week after.',
      hashtagsAndKeywords: ['#ProductHunt', '#Launch', '#buildinpublic', '#indiedev'],
      proTips: [
        'Never ask for upvotes directly — PH can penalise this. Ask people to "check it out" instead.',
        'Offer PH-exclusive discounts or early access to drive more signups on launch day.',
        'A "Maker" comment (your own comment explaining your story) pinned at the top is the most-read text on your listing — make it personal.',
        'You can re-launch after 6 months if your first launch didn\'t do well — many products succeed on the second attempt.',
      ],
    },

    linkedin: {
      overview: `Use LinkedIn to position yourself as a credible builder behind **${projectTitle}**, attracting professional users, B2B customers, and press who prefer LinkedIn over other platforms.`,
      why: "LinkedIn's algorithm heavily promotes personal posts about building and entrepreneurship. A single genuine post about your journey can reach 10,000+ professionals without any paid promotion.",
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate professional product visuals and announcement images', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'meta/llama-3-70b-instruct', purpose: 'Draft LinkedIn post copy in the right professional tone', url: 'https://replicate.com/meta/llama-3-70b-instruct' },
      ],
      contentSteps: [
        {
          title: '1. Write a personal launch story post',
          detail: `LinkedIn rewards personal, vulnerable posts. Format: Line 1 = surprising statement or result ("I quit my job and spent 3 months building ${projectTitle}."). Line 2 = blank line. Lines 3–8 = the honest story — the problem you faced, the struggles, the breakthrough. Line 9 = what you built. Line 10 = link and CTA. End with a question. Do NOT use hashtags in the body — add 3–5 at the very end only.`,
        },
        {
          title: '2. Create a product announcement carousel',
          detail: `LinkedIn PDF carousels get 3–5x more reach than regular posts. Use Canva: create a 10-slide PDF. Slide 1 = bold hook. Slides 2–8 = one insight or feature per slide (big text, minimal words). Slide 9 = your story. Slide 10 = CTA with QR code linking to ${projectTitle}. Upload as a PDF, not images.`,
        },
        {
          title: '3. Generate professional visuals',
          detail: `Use flux-schnell on Replicate. Prompt: "professional SaaS product announcement image, clean minimal UI, blue and white colour scheme, corporate tech aesthetic, ${projectTitle} dashboard mockup". Use this as your post header image for 2–3x engagement vs text-only posts.`,
        },
        {
          title: '4. Post a "What I learned building X" article',
          detail: `LinkedIn articles rank on Google. Write a 1,000-word article: "5 Things I Learned Building ${projectTitle} as a Solo Developer". Include real numbers, specific challenges, and genuine lessons. Publish via LinkedIn Articles (not a regular post). Share the article as a post with a 3-sentence teaser.`,
        },
        {
          title: '5. Engage with relevant communities',
          detail: `Search LinkedIn for posts about the problem ${projectTitle} solves. Leave detailed, helpful comments (not just "great post"). Connect with the post authors. In your connection request, reference their specific post. Over 4 weeks, this builds a warm audience before your next promotional post.`,
        },
      ],
      postingSchedule: '3–4 posts per week. Best days: Tuesday, Wednesday, Thursday. Best times: 8–10am or 5–6pm. Never post on weekends — LinkedIn engagement drops 60%.',
      hashtagsAndKeywords: ['#entrepreneurship', '#buildinpublic', '#solofounder', '#saas', '#softwaredevelopment', '#productivity', '#startup'],
      proTips: [
        'The first 60–90 minutes after posting are critical — reply to every comment to signal to the algorithm this is engaging content.',
        'Tag your connections (sparingly, max 3) in relevant posts to expand reach.',
        'Creator Mode on LinkedIn gives you a Follow button and access to analytics — turn it on.',
        'Cross-post your best Twitter threads as LinkedIn posts — the audiences rarely overlap.',
      ],
    },

    devto: {
      overview: `Publish tutorials and technical deep-dives about **${projectTitle}** on Dev.to and Hashnode to reach developers directly, build SEO authority, and generate inbound links to your app.`,
      why: "Dev.to has 1M+ monthly developer readers. Articles on Dev.to rank on Google for technical search terms. A well-written tutorial can drive consistent developer traffic for years at zero cost.",
      replicateModels: [
        { name: 'black-forest-labs/flux-schnell', purpose: 'Generate article header images and code diagram visuals', url: 'https://replicate.com/black-forest-labs/flux-schnell' },
        { name: 'meta/llama-3-70b-instruct', purpose: 'Generate article outlines and first drafts', url: 'https://replicate.com/meta/llama-3-70b-instruct' },
      ],
      contentSteps: [
        {
          title: '1. Plan 5 article types',
          detail: `(A) "I built ${projectTitle} — here's the full technical stack and why I chose each piece". (B) "How to [do something] with ${projectTitle} — a complete guide". (C) "The biggest mistake I made building ${projectTitle}". (D) "Building ${projectTitle}: week 1 to week 12 — what changed". (E) "Why I chose [tech] over [tech alternative] for ${projectTitle}".`,
        },
        {
          title: '2. Generate your article header image',
          detail: `Every Dev.to article needs a header image to stand out in the feed. Use flux-schnell on Replicate. Prompt: "developer blog header image, dark code editor background, glowing text, tech abstract, professional, wide format 1000x420". Download and use as your cover image.`,
        },
        {
          title: '3. Write the article (aim for 800–1500 words)',
          detail: `Structure: H1 = article title (include your main keyword). Introduction (2 para): state the problem and what the reader will learn. Main body: numbered sections or H2 headings every 200 words. Include real code snippets — Dev.to readers trust articles with actual code. Conclusion: summarise + CTA to try ${projectTitle} with your link. Add 4 tags in Dev.to's tag system.`,
        },
        {
          title: '4. Cross-post to Hashnode',
          detail: `Hashnode lets you set a canonical URL pointing back to Dev.to (or your own blog). This means you get Hashnode's distribution without SEO penalty. Sign up for Hashnode, create your personal blog, and re-publish each article there. Set the canonical URL to the Dev.to version. This doubles your distribution effort for zero extra writing time.`,
        },
        {
          title: '5. Promote each article',
          detail: `When you publish: (1) Post the link to Twitter with a 2-sentence teaser. (2) Share in the #buildinpublic Discord. (3) Post to the relevant subreddit (e.g. r/webdev, r/javascript). (4) Add to your LinkedIn newsletter if you have one. Spread these over 48 hours to maximise reach from each channel.`,
        },
      ],
      postingSchedule: '1–2 articles per week. Best day to publish: Monday or Tuesday morning. Quality over quantity — a thorough 1,200-word post beats three shallow 400-word posts.',
      hashtagsAndKeywords: ['#webdev', '#javascript', '#typescript', '#react', '#buildinpublic', '#indiehacker', '#showdev', '#discuss'],
      proTips: [
        'Dev.to\'s "listing" feature lets you post job listings, events and collabs for free — use it to find beta testers.',
        'Articles with real screenshots and code blocks get 2x more bookmarks than text-only posts.',
        'Respond to every comment on your articles — Dev.to surfaces active discussions.',
        'Add a newsletter signup or "follow me" CTA at the end of every article to convert readers to followers.',
      ],
    },
  };

  return strategies[channelId];
}
