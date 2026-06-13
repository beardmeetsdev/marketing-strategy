import { ChannelId } from '@/types';

interface StrategyStep {
  title: string;
  detail: string;
  script?: string;
  prompt?: string;
  screenshotInstructions?: string;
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
          title: '1. Write your hook script',
          detail: 'Record yourself saying this directly to camera. Keep it under 8 seconds. No intro — start mid-sentence.',
          script: `Nobody talks about how hard it is to deal with the problem ${projectTitle} solves. I spent way too long dealing with it before I just built my own solution. Here's what changed.`,
        },
        {
          title: '2. Generate your thumbnail frame with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste the prompt below. Download the image. Use it as your video cover frame in TikTok Studio under "Choose cover".`,
          prompt: `Clean minimal app store screenshot mockup, smartphone showing a dark mode mobile app called "${projectTitle}", glowing UI elements, gradient background purple to black, professional product photo, no people, 9:16 vertical`,
        },
        {
          title: '3. Capture your real app screenshots',
          detail: 'Record short screen clips from your actual app — do NOT use AI for these. Use your phone or simulator screen recording.',
          screenshotInstructions: `Record short screen clips (3–5 seconds each) of:\n1. Opening ${projectTitle} — the splash or home screen\n2. The main feature of ${projectTitle} in action (the moment it solves the problem)\n3. A before/after or "problem solved" moment\n4. Any settings, profile, or detail screen that shows polish and care`,
        },
        {
          title: '4. Record your voiceover',
          detail: 'Go to replicate.com/suno-ai/bark. Select the "announcer" voice. Paste the script below. Download the MP3 and import into CapCut.',
          script: `I was fed up with the same problem every single day. So I built ${projectTitle}. ${projectDesc.slice(0, 80)}. And now? It just works. Try it free — link in bio.`,
        },
        {
          title: '5. Write your caption',
          detail: 'Paste this as your TikTok caption. The question at the end drives comments which boost the algorithm.',
          script: `Built ${projectTitle} to solve a problem nobody else was fixing 🔧\n\n${projectDesc.slice(0, 100)}\n\nLink in bio to try it free ⬆️\n\nHave you ever had to build your own tool because nothing else existed? 👇`,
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
          title: '1. Plan your two launch videos',
          detail: 'Start with the Short (under 60s) to build momentum fast. Script it below — record to camera or do a screen recording with voiceover.',
          script: `Long-form title: "I built ${projectTitle} from scratch — here's everything I learned"\n\nShorts script (under 60s):\n"The biggest problem I kept running into was [problem]. I tried everything. Nothing worked. So I built ${projectTitle}. ${projectDesc.slice(0, 80)}. Here's a 30-second demo." [show screen recording] "Link in the description."`,
        },
        {
          title: '2. Generate your thumbnail background with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste the prompt. Download. Open Canva → YouTube Thumbnail (1280×720) → drop in the image → add bold text like "I Built This In 2 Weeks".`,
          prompt: `Bold tech YouTube thumbnail background, dramatic lighting, dark gradient, glowing neon accents, clean minimal UI elements floating in space, no text, no people, cinematic, 16:9`,
        },
        {
          title: '3. Capture your real app for the video',
          detail: 'Use OBS Studio (free) to record your screen at 1920×1080. These clips are the core of your video — do not use AI-generated app footage.',
          screenshotInstructions: `Screen record these flows in ${projectTitle}:\n1. The complete onboarding or first-run experience\n2. The main feature being used from start to finish\n3. Any "aha moment" — where the app delivers its core value\n4. Settings or customisation screen showing depth\n5. Any data, stats, or output screen showing a result`,
        },
        {
          title: '4. Write your video title and description',
          detail: 'Paste this title and description into YouTube. The first two lines of the description are shown before "Show more" — make them count.',
          script: `Title: I Built ${projectTitle} in [X] Weeks — Full Build & Launch Story\n\nDescription line 1: I built ${projectTitle} to solve a problem I was tired of ignoring — ${projectDesc.slice(0, 80)}.\nDescription line 2: In this video I walk through the full process: the idea, the build, the launch, and what happened.\n\nChapters:\n0:00 The problem I was solving\n1:30 Why I decided to build ${projectTitle}\n3:00 The tech stack I chose\n6:00 Building the core feature\n9:00 Launch day results\n\n🔗 Try ${projectTitle}: [your link here]`,
        },
        {
          title: '5. Optimise title, tags and end screen',
          detail: 'Add this exact end screen script to your last 20 seconds. Use TubeBuddy (free tier) for tag suggestions.',
          script: `End screen voiceover: "If you found this useful, subscribe — I post weekly build updates on ${projectTitle}. And if you want to try it yourself, the link is in the description. See you in the next one."`,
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
          title: '1. Script your Reel hook',
          detail: 'Record this to camera or as a voiceover over your screen recording. The first 2 seconds determine if people keep watching.',
          script: `"Struggling with [problem your app solves]? I built ${projectTitle} to fix it — here's a 30-second demo." [cut to screen recording of the key feature]`,
        },
        {
          title: '2. Capture your real app for the Reel',
          detail: 'Do NOT use AI for the app footage. Record your actual screen on your phone or simulator.',
          screenshotInstructions: `Record these clips from ${projectTitle} (3–5 seconds each, portrait/vertical 9:16):\n1. Opening the app for the first time — home or dashboard screen\n2. The key feature working in real-time\n3. The "result" moment — what the user gets out of it\n4. Any visual that shows the app is polished (animations, transitions, clean UI)`,
        },
        {
          title: '3. Generate Reel background / overlay with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste the prompt. Use the output as a background card or intro frame in CapCut.`,
          prompt: `Clean minimal mobile app promotional graphic, smartphone floating, dark gradient background, soft purple and blue glow, app called "${projectTitle}", modern product aesthetic, 9:16 vertical, no text overlay`,
        },
        {
          title: '4. Write your carousel post',
          detail: 'Create this as a 6-slide carousel in Canva. Big text, one idea per slide. Upload each slide as an image in the Instagram carousel post.',
          script: `Slide 1: "5 things ${projectTitle} does that will save you hours 🧵"\nSlide 2: "1. [Core feature] — no more doing [tedious thing] manually"\nSlide 3: "2. [Feature 2] — [one-line benefit]"\nSlide 4: "3. [Feature 3] — [one-line benefit]"\nSlide 5: "4. [Feature 4] — [one-line benefit]"\nSlide 6: "5. It's free to try → link in bio 🔗"\n\nCaption: "${projectTitle} exists because I was tired of [problem]. What feature surprised you most? 👇"`,
        },
        {
          title: '5. Write your Reel caption',
          detail: 'Paste this as your Reel caption. First line shows in the feed without tapping "more" — make it the hook.',
          script: `Built ${projectTitle} because [problem] was costing me hours every week 😤\n\n${projectDesc.slice(0, 100)}\n\nFull demo in the video 👆 | Try it free — link in bio 🔗\n\nWhat would you use ${projectTitle} for? Drop it below 👇`,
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
          detail: `Search Reddit for communities related to your app's problem space. Start with r/SideProject, r/Entrepreneur, r/SaaS, r/webdev, r/indiehackers. Spend 1–2 weeks genuinely helping people before any promotion post.`,
        },
        {
          title: '2. Write your "Show Reddit" launch post',
          detail: 'Post this on r/SideProject. Be present in comments for the first 2 hours and reply to everything.',
          script: `Title: I built ${projectTitle} after [time] of dealing with [problem] — here's what I learned\n\nBody:\nHey r/SideProject 👋\n\nI've been dealing with [problem] for [time]. Tried the existing tools, none of them quite did what I needed. So I built ${projectTitle}.\n\n${projectDesc}\n\nThe toughest part was [honest challenge you faced]. Here's what the app looks like: [attach your screenshots]\n\nI'd love feedback from this community — especially on [specific question, e.g. pricing/onboarding/feature set].\n\nYou can try it at [your link] — it's free to start. No card required.\n\nHappy to answer any questions in the comments!`,
        },
        {
          title: '3. Write a value-first niche post',
          detail: 'Post this in the subreddit most closely related to the problem your app solves. Do NOT mention the app in the post — only in a comment if asked.',
          script: `Title: I spent [X hours/weeks] figuring out how to [solve the problem ${projectTitle} solves] — here's the full breakdown\n\nBody:\nThis took me way longer than it should have, so I'm sharing everything so you don't have to go through the same pain.\n\n[Share 3–5 genuinely useful tips about the problem space, without referencing your app at all]\n\nHope this saves someone some time. Happy to answer questions.`,
        },
        {
          title: '4. Write your r/SideProject launch day post',
          detail: 'Post this on launch day alongside your main post. Shorter and more casual — this community appreciates directness.',
          script: `Title: Launching ${projectTitle} today — ${projectDesc.slice(0, 80)}\n\nBody:\nHey! After [time] of building, I'm finally launching ${projectTitle} today.\n\nIt solves [one-sentence problem statement]. The core feature is [main feature].\n\n[Attach 2–3 screenshots of your real app]\n\nFree to try, no sign-up friction. Would love your honest feedback: [your link]`,
        },
        {
          title: '5. Generate a clean screenshot for your posts',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste this prompt to generate a hero image for your post if you don't have clean screenshots ready yet.`,
          prompt: `Clean product screenshot mockup, mobile app called "${projectTitle}", minimal dark UI, floating smartphone, soft gradient background, professional SaaS aesthetic, no people, no watermarks`,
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
          title: '1. Write your launch thread',
          detail: 'Post this as a thread on X/Twitter. Each line break = new tweet. End tweet 1 with "(thread 🧵)" to signal there\'s more.',
          script: `Tweet 1: I spent [X months] building ${projectTitle}. Here's the full story — what worked, what failed, and what I'd do differently. (thread 🧵)\n\nTweet 2: The problem: [describe the specific pain point]. I kept running into it. Existing tools didn't cut it.\n\nTweet 3: So I decided to build my own. ${projectDesc.slice(0, 100)}\n\nTweet 4: The first version was terrible. [honest failure or setback]. I almost gave up.\n\nTweet 5: Then I figured out [key insight or breakthrough]. That changed everything.\n\nTweet 6: Here's what ${projectTitle} does today: [feature 1], [feature 2], [feature 3].\n\nTweet 7: [Attach your best app screenshot here]\n\nTweet 8: It's live now. Free to try — no card required. [your link]\n\nTweet 9: If you found this useful, an RT would genuinely help a solo dev trying to find their first 100 users. 🙏`,
        },
        {
          title: '2. Generate your announcement image with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste this prompt. Download the image and attach it to your launch tweet for 2x engagement.`,
          prompt: `Clean product announcement image, dark background with purple gradient, smartphone showing a minimal dark app UI, app called "${projectTitle}", glowing interface elements, soft lens flare, professional tech aesthetic, no text, no people`,
        },
        {
          title: '3. Capture your real app for Twitter',
          detail: 'Take these specific screenshots from your actual app to use in tweets — real UI builds far more trust than AI-generated screens.',
          screenshotInstructions: `Take these screenshots from ${projectTitle} (ideal size: 1200×675 for landscape or 1080×1350 for portrait):\n1. The main dashboard or home screen — shows what users see first\n2. The key feature in action — the most impressive thing ${projectTitle} does\n3. A before/after or "result" state — shows the value delivered\n4. Any graph, data, or stat screen if applicable — numbers = credibility`,
        },
        {
          title: '4. Write your daily #buildinpublic tweets',
          detail: 'Use these 5 tweet templates on rotation. Personalise the brackets. These perform best posted between 8–10am.',
          script: `Option A (milestone): "Just hit [metric] on ${projectTitle}. Small number, but real. 📈 Building in public because the journey matters as much as the destination. #buildinpublic"\n\nOption B (behind the scenes): "The hardest part of building ${projectTitle} wasn't the code. It was [non-technical challenge]. Here's what I learned 🧵"\n\nOption C (stats): "Week [X] of building ${projectTitle}: [specific metric up], [specific metric down], [lesson learned]. Raw numbers below 👇"\n\nOption D (question): "Hey devs — what's the biggest friction you hit when [problem your app solves]? Trying to make ${projectTitle} actually solve this properly."\n\nOption E (lesson): "What I'd do differently if I started ${projectTitle} from scratch: [specific honest lesson]. The obvious thing nobody tells you."`,
        },
        {
          title: '5. Set up your pinned tweet and bio',
          detail: 'Update your Twitter bio and pin your launch thread. Copy this bio template.',
          script: `Bio: Building ${projectTitle} in public 🛠️ | ${projectDesc.slice(0, 60)} | Sharing the real numbers every week\n\nPinned tweet CTA (add to the last tweet in your thread): "Following along makes a huge difference for an indie dev. Hit follow if you want to see where this goes 👆"`,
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
          title: '1. Write your PH tagline and "About" copy',
          detail: 'Log into producthunt.com and start your listing. Paste the tagline (under 60 chars) and About copy below directly into the fields.',
          script: `Tagline (pick one, under 60 chars):\n"${projectDesc.slice(0, 55)}"\nOR: "${projectTitle} — [what it does] for [who it's for]"\n\nAbout copy:\nParagraph 1 (the problem): I kept running into [problem]. Every existing tool was either too complex, too expensive, or just didn't do the one thing I actually needed.\n\nParagraph 2 (the solution): So I built ${projectTitle}. ${projectDesc} It's designed to be the simplest possible way to [core outcome].\n\nParagraph 3 (personal note): I'm a solo developer and this has been [X] months of evenings and weekends. I'd genuinely love your feedback — especially on [specific area]. Try it free at [your link].`,
        },
        {
          title: '2. Generate your PH gallery image with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste this prompt. Download the 1280×800 image and use it as your first gallery image in your PH listing.`,
          prompt: `Professional SaaS product gallery image, 1280x800, clean dark background, smartphone and desktop mockups side by side showing a minimal app UI, app called "${projectTitle}", gradient from deep purple to black, glowing interface, no text overlay, product hunt style`,
        },
        {
          title: '3. Capture real app screens for your PH gallery',
          detail: 'Product Hunt allows up to 5 gallery images. Use your real app screenshots — they convert far better than AI mockups because PH users are sophisticated.',
          screenshotInstructions: `Take these screenshots from ${projectTitle} at exactly 1280×800 (use browser zoom + screenshot tool or a tool like CleanShot):\n1. Main dashboard / home screen — first thing a new user sees\n2. Core feature in action — the thing that makes ${projectTitle} worth using\n3. A result or output screen — what did using the app produce?\n4. Any secondary feature that shows depth\n5. Mobile view if applicable — shows you thought about all platforms`,
        },
        {
          title: '4. Write your outreach messages',
          detail: 'Send these messages to your network in the 48 hours before launch. Personalise the name. Do NOT ask for upvotes — PH can penalise this.',
          script: `DM template for friends/network:\n"Hey [name] — I'm launching ${projectTitle} on Product Hunt on [day]. It's [one sentence on what it does]. Would mean a lot if you checked it out and left a comment with your thoughts: [PH link]. No pressure at all!"\n\nTwitter/community post (24h before launch):\n"Launching ${projectTitle} on Product Hunt tomorrow at midnight PST 🚀 It [one sentence value prop]. Would love for you to check it out when it goes live — I'll post the link tomorrow morning."`,
        },
        {
          title: '5. Write your Maker comment',
          detail: 'This is the most-read text on your PH listing. Post it as a comment immediately after launch. It appears pinned at the top.',
          script: `Hi Product Hunt! 👋 I'm [your name], the solo developer behind ${projectTitle}.\n\nI built this because [personal story — 2–3 sentences about the problem you personally faced].\n\n${projectDesc}\n\nThe core features that took the longest to get right:\n• [Feature 1] — [why it matters]\n• [Feature 2] — [why it matters]\n• [Feature 3] — [why it matters]\n\nIt's completely free to try — no credit card, no annoying onboarding. I'd genuinely love to hear what you think, especially [specific feedback you want]. Drop a comment or DM me directly — I read everything.\n\nThank you for being here 🙏`,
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
          title: '1. Write your personal launch story post',
          detail: 'Paste this directly into LinkedIn as a new post. The blank line after the first sentence is intentional — LinkedIn truncates after the first line, so the hook must stand alone.',
          script: `I spent [X months] building ${projectTitle}. Here's what nobody told me.\n\n[blank line]\n\n[Sentence 2: the specific problem] I kept running into [problem]. It was costing me [time/money/frustration].\n\nI looked for existing tools. Nothing quite worked. So I built my own.\n\n${projectDesc}\n\nThe hardest part wasn't the code. It was [honest non-technical challenge — shipping, finding users, self-doubt].\n\nBut here's what I learned: [genuine insight in one sentence].\n\nIf you deal with [problem], I'd love for you to try ${projectTitle}. It's free to start.\n\n[your link]\n\nWhat's the hardest part of [problem space] for you? Drop it in the comments — I read every reply.`,
        },
        {
          title: '2. Write your "What I Learned" article intro',
          detail: 'Publish this as a LinkedIn Article (not a post — click "Write article" from the home feed). Articles rank on Google and build authority over time.',
          script: `Article title: 5 Things I Learned Building ${projectTitle} as a Solo Developer\n\nIntro paragraph:\nBuilding ${projectTitle} took [X months]. Most of what I learned wasn't about code — it was about [broader lesson: shipping, users, prioritisation]. Here are the five things I wish I'd known before I started, and what I'd do differently.\n\nH2: 1. [Lesson title]\n[2–3 sentences with the real lesson, specific to ${projectTitle}]\n\nH2: 2. [Lesson title]\n[Continue for 5 lessons...]\n\nConclusion:\n${projectTitle} is live now. ${projectDesc.slice(0, 80)} If any of this resonates, I'd love for you to try it: [your link]. And if you've built something yourself, I'd genuinely like to hear what you learned.`,
        },
        {
          title: '3. Generate a professional announcement image with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste this prompt. Download and attach to your launch post as the featured image.`,
          prompt: `Professional SaaS product announcement image, clean blue and white corporate tech aesthetic, minimal UI dashboard mockup, app called "${projectTitle}", soft shadows, white background with subtle gradient, no people, no text overlay, LinkedIn post style`,
        },
        {
          title: '4. Capture real app screens for LinkedIn',
          detail: 'LinkedIn users are professional and sceptical — real screenshots build far more credibility than polished AI mockups.',
          screenshotInstructions: `Take these screenshots from ${projectTitle} at 1200×627 (ideal LinkedIn image ratio):\n1. The main screen — what a logged-in user sees first\n2. The feature that delivers the most professional value\n3. Any reporting, analytics, or output screen (professionals love data)\n4. A settings or account screen showing it's a real, polished product`,
        },
        {
          title: '5. Write a carousel PDF post',
          detail: 'Create a 10-slide PDF in Canva and upload it as a document post. Use this slide structure — big text, minimal words per slide.',
          script: `Slide 1: "The [problem] is costing you more than you think. Here's how to fix it with ${projectTitle} 👇"\nSlide 2: "The problem: [pain point in 1 sentence]"\nSlide 3: "What most people try: [common but inadequate solution]"\nSlide 4: "Why that doesn't work: [honest reason]"\nSlide 5: "What actually works: [your approach]"\nSlide 6: "Introducing ${projectTitle}: [tagline]"\nSlide 7: "Feature 1: [feature] → [benefit]"\nSlide 8: "Feature 2: [feature] → [benefit]"\nSlide 9: "Feature 3: [feature] → [benefit]"\nSlide 10: "Try it free → [your URL] | Questions? Comment below 👇"`,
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
          title: '1. Write your article titles and intro',
          detail: 'Publish these as Dev.to articles one at a time. Paste the intro directly — it\'s ready to expand into the full article.',
          script: `Article 1 title: "I Built ${projectTitle} — Full Technical Stack and Why I Chose Each Piece"\nIntro: "Last [month/week], I launched ${projectTitle}. ${projectDesc.slice(0, 80)}. In this post I'm going to break down every technical decision I made and, more importantly, why — including the mistakes I'd fix if I started over."\n\nArticle 2 title: "The Biggest Mistake I Made Building ${projectTitle} (And How to Avoid It)"\nIntro: "I spent [X weeks] on the wrong thing entirely. I built [feature/infrastructure] that I thought was essential and turned out to be completely irrelevant to what users actually needed from ${projectTitle}. Here's the full story."\n\nArticle 3 title: "How to [Solve the Core Problem] With ${projectTitle} — A Complete Guide"\nIntro: "This is the guide I wish had existed when I first ran into [problem]. By the end of this post you'll know exactly how to [outcome]. We'll use ${projectTitle} to do it, but the principles apply more broadly."\n\nArticle 4 title: "Building ${projectTitle}: Week 1 to Week [X] — What Actually Changed"\nIntro: "I kept a weekly log while building ${projectTitle}. Not the polished highlights — the real one. Here's what I thought I was building, what I actually built, and where the pivot happened."`,
        },
        {
          title: '2. Generate your article header image with Replicate',
          detail: `Go to replicate.com/black-forest-labs/flux-schnell. Paste this prompt. Download at 1000×420. Upload as your Dev.to article cover image.`,
          prompt: `Developer blog header image, 1000x420, dark code editor background with subtle glow, abstract tech elements, purple and blue accent colours, clean and minimal, professional, no text, no people, wide banner format`,
        },
        {
          title: '3. Capture real app screens for your articles',
          detail: 'Dev.to readers are developers — they want to see real UIs, not marketing mockups. Take these screenshots from your actual running app.',
          screenshotInstructions: `Take these screenshots from ${projectTitle} to embed in your Dev.to articles:\n1. The main screen — annotated with numbered callouts if possible\n2. A code snippet or config screen if relevant to the technical audience\n3. Before/after comparison showing what the app changes\n4. Any error state or edge case screen — developers appreciate you showing the hard parts\n5. A terminal/log output or build process if applicable to your stack`,
        },
        {
          title: '4. Write your article promotion tweets',
          detail: 'Post each of these when you publish a new article. The first drives clicks; the second drives saves.',
          script: `Tweet on publish day:\n"New post: I built ${projectTitle} and here's everything I learned the hard way 🧵\n\n[First 2 sentences of the article as a teaser]\n\nFull article: [Dev.to link]\n\n#buildinpublic #webdev #indiedev"\n\nTweet 3 days later:\n"Still getting good responses on my post about building ${projectTitle}. If you missed it — the bit about [specific insight] is the part people are quoting most: [link]"`,
        },
        {
          title: '5. Cross-post to Hashnode with canonical URL',
          detail: 'After publishing on Dev.to, re-publish each article on Hashnode. Set the canonical URL to the Dev.to link — this doubles distribution with zero SEO penalty.',
          script: `Hashnode "Originally published at" field: paste your Dev.to article URL here.\n\nHashnode intro paragraph to add at the top:\n"This article was originally published on Dev.to. I'm cross-posting it here to reach the Hashnode community. ${projectTitle} is [one sentence]. Follow me here or on Twitter [@yourhandle] for weekly build updates."`,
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
