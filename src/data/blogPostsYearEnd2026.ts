import type { BlogCategory, BlogPost } from '@/types';
import { ACADEMY_AUTHOR } from '@/lib/academyByline';

/**
 * Twelve plain-English articles written on 23 December 2026: this week's AI
 * news, the year in review, 2027, jobs and everyday skills.
 * Each has a cover photo and one in-article photo in public/blog-images.
 * The photos are openly licensed stock pictures; their credits are in PHOTOS.
 */

type Credit = {
  /** Who took the photo, as the source lists them */
  by: string;
  /** Licence name, such as "CC BY-SA 2.0" or "Public domain" */
  licence: string;
  /** Page where the photo and its licence can be checked */
  page: string;
  /** Where the photo came from, such as "Flickr" or "Wikimedia Commons" */
  from: string;
};

type Draft = {
  n: number;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  tldr: string[];
  content: string;
  category: BlogCategory;
  tags: string[];
  /** ISO time, so articles on the same day keep their order */
  at: string;
  minutes: number;
  courses: string[];
};

/** Photo credits for each article's cover and in-article picture */
const PHOTOS: Record<string, { cover: Credit; figure: Credit }> = {
  'meta-muse-network-ai-agents-talk-to-each-other': {
    cover: { by: 'mikecogh', licence: 'CC BY-SA 2.0', page: 'https://www.flickr.com/photos/89165847@N00/11150984725', from: 'Flickr' },
    figure: { by: 'joaquinuy', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/81989974@N00/3189330445', from: 'Flickr' },
  },
  'new-york-ai-image-labels-training-data-laws': {
    cover: { by: 'Tyler A. McNeil', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/w/index.php?curid=106583223', from: 'Wikimedia Commons' },
    figure: { by: 'Matthew Paul Argall', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/79157069@N03/18791920619', from: 'Flickr' },
  },
  'us-ai-chip-export-controls-explained': {
    cover: { by: 'FritzchensFritz', licence: 'CC0', page: 'http://www.flickr.com/photos/130561288@N04/16205191643', from: 'Flickr' },
    figure: { by: 'Ken Lund', licence: 'CC BY-SA 2.0', page: 'https://www.flickr.com/photos/75683070@N00/2743651364', from: 'Flickr' },
  },
  'free-ai-assistants-got-smarter-december-2026': {
    cover: { by: 'Rawpixel Ltd', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/147875007@N03/40640189245', from: 'Flickr' },
    figure: { by: 'Artem Beliaikin', licence: 'CC0', page: 'https://www.flickr.com/photos/157635012@N07/40851099253', from: 'Flickr' },
  },
  '2026-in-ai-moments-that-mattered': {
    cover: { by: 'Ondrejk', licence: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Bratislava_New_Year_Fireworks.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Rawpixel Ltd', licence: 'CC0', page: 'https://www.flickr.com/photos/147875007@N03/33725913300', from: 'Flickr' },
  },
  'ai-predictions-2027-plain-english': {
    cover: { by: 'Patrickroque01', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Bacolod_City_skyline_strait_view_sunrise_(Bacolod,_Negros_Occidental;_11-28-2024).jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Klean Denmark', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Daily_sprint_meeting.jpg', from: 'Wikimedia Commons' },
  },
  'new-year-ai-learning-plan-2027': {
    cover: { by: 'सुबोध कुलकर्णी', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Active_editors.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Rawpixel Ltd', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/147875007@N03/43972158560', from: 'Flickr' },
  },
  'ai-changing-jobs-more-than-ending-them': {
    cover: { by: 'Ziko van Dijk', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:201608_WikiConvention_Paris_10.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Amtec Photos', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Young_Man_on_a_Job_Interview_(26931177139).jpg', from: 'Wikimedia Commons' },
  },
  'ai-data-centre-jobs-boom': {
    cover: { by: 'Robert.Harker', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Cabinet_Asile.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Charanjitmannu', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:ELEC_Practical_Bays_Level_2_Wiring_Hands_On_Wolverhampton.jpg', from: 'Wikimedia Commons' },
  },
  'ai-skills-on-your-cv-and-in-interviews': {
    cover: { by: 'Satsuma100', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:KYT_esite_kansikuva.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'amtecphotos', licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Woman_on_a_Job_Interview_-_38826218972.jpg', from: 'Wikimedia Commons' },
  },
  'ai-quick-wins-small-business-holidays': {
    cover: { by: 'HarunaSylvester', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:A_view_of_a_vegetable_section_of_a_market_in_North_Central_Nigeria.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Oreoluwa Adetimehin', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:An_electrical-electronic_materials_and_other_accessories_seller.jpg', from: 'Wikimedia Commons' },
  },
  'check-what-ai-apps-know-about-you': {
    cover: { by: 'Togaboy', licence: 'Public domain', page: 'https://commons.wikimedia.org/wiki/File:Bilock.JPG', from: 'Wikimedia Commons' },
    figure: { by: 'SOZIALHELDEN', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/44580714@N03/9400289014', from: 'Flickr' },
  },
};

const post = (d: Draft): BlogPost => ({
  id: `blog_dec2026c_${String(d.n).padStart(2, '0')}`,
  slug: d.slug,
  telemetry_id: `SYS-DISPATCH-${String(d.n + 36).padStart(3, '0')}`,
  title: d.title,
  subtitle: d.subtitle,
  excerpt: d.excerpt,
  tldr: d.tldr,
  content: `${d.content.trim()}\n\n${credits(d.slug)}`.trim(),
  category: d.category,
  tags: d.tags,
  author_name: ACADEMY_AUTHOR.name,
  author_role: ACADEMY_AUTHOR.role,
  author_avatar: ACADEMY_AUTHOR.avatar,
  published_at: d.at,
  reading_time_minutes: d.minutes,
  is_featured: false,
  thumbnail_url: `/blog-images/${d.slug}-cover.jpg`,
  related_course_slugs: d.courses,
});

const short = (c: Credit) => `Photo: ${c.by}, ${c.licence}, via ${c.from}.`;

/** The in-article photo, with its caption and credit underneath */
const figure = (slug: string, caption: string) => {
  const c = PHOTOS[slug]?.figure;
  return `![${caption}${c ? ` ${short(c)}` : ''}](/blog-images/${slug}-figure.jpg)`;
};

/** A "Picture credits" list at the end of each article */
function credits(slug: string): string {
  const p = PHOTOS[slug];
  if (!p) return '';
  const line = (label: string, c: Credit) => `- ${label}: ${c.by}, [${c.licence}](${c.page}), via ${c.from}`;
  return ['### Picture credits', '', line('Cover photo', p.cover), line('Photo in the article', p.figure)].join('\n');
}

export const BLOG_POSTS_YEAR_END_2026: BlogPost[] = [
  post({
    n: 1,
    slug: 'meta-muse-network-ai-agents-talk-to-each-other',
    title: "AI Agents That Talk to Each Other: Meta's Muse Network Explained",
    subtitle: 'Your AI assistant can now plan a dinner or a school pickup with your friends’ assistants. Here is how it works and what to watch.',
    excerpt: "On 21 December, Meta launched Muse Network, which lets people's Muse AI agents work together to arrange plans. We explain what it does, what you have to approve, and simple rules for staying in control.",
    tldr: [
      'Muse is Meta’s personal AI agent. Muse Network, launched on 21 December 2026, lets your Muse work with the Muses of people you trust.',
      'Meta’s examples: friends planning a dinner and parents arranging school pickups.',
      'Both people must use Muse, be connected on Facebook or Instagram, and approve the link.',
      'Meta says agent chats are encrypted and you can watch them live. Those are Meta’s own claims, not an independent check.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['AI Agents', 'Meta', 'Muse', 'Privacy'],
    at: '2026-12-23T08:50:00Z',
    minutes: 5,
    courses: ['build-your-own-ai-agent', 'ai-ethics-safety-and-responsible-use', 'ai-basics-getting-started-with-ai'],
    content: `
Planning a dinner with five friends usually means a long group chat: who is free, which restaurant, what time. Meta wants your AI assistant to do that for you, by talking to your friends' assistants.

### What is Muse?

**Muse** is Meta's personal AI agent. It is not just a chatbot: it can take steps for you, such as keeping track of plans, booking things and following up. In December 2026, Meta brought Muse to the European Union and to India.

### What Muse Network adds

On **21 December 2026**, Meta launched **Muse Network**. It lets your Muse work with the Muses of the people closest to you to:

- **coordinate plans**, such as finding a time that suits everyone;
- **work on shared projects**, such as a trip; and
- **handle follow-ups**, such as reminding people of what was agreed.

Meta's own examples are friends planning a dinner and parents organising **school pickups**. Meta also added shared **Muse Spaces**, so you can share a project, trip or plan with people you choose.

${figure('meta-muse-network-ai-agents-talk-to-each-other', 'Agent networks aim to take the back-and-forth out of planning a meal or a trip with friends.')}

### Who can connect

You cannot connect with strangers. According to Meta and launch coverage:

- both people must use Muse;
- you must be **Facebook friends or follow each other on Instagram**; and
- **both people must approve** the connection.

### What Meta says about privacy

Meta says each Muse runs in its own separate space, that agent-to-agent messages are **end-to-end encrypted**, and that you can **watch your agents' conversation in real time**. Meta also says you control what each Muse may share.

These are Meta's own descriptions. At launch, no independent security audit had been published, so treat them as promises to watch rather than proven facts.

### Why this matters beyond Meta

This is one of the first big consumer examples of **agents talking to agents**. Until now, most AI assistants worked alone for one person. Agent networks raise new questions:

- **What does my agent share?** It may know your calendar, location and habits.
- **Who is responsible if it agrees to something wrong?** You are, so check plans before they become final.
- **Can someone trick an agent?** A message from another agent could try to get yours to reveal information. Security experts call this *prompt injection*.

### Five rules if you try it

1. **Start with low-stakes plans**, such as a coffee, not money or travel bookings.
2. **Connect only with people you know well.**
3. **Check what your Muse is allowed to share**, and turn off anything you would not tell that person yourself.
4. **Watch the first few agent chats** to see how it behaves.
5. **Confirm important plans yourself** before you rely on them.

### The bottom line

Muse Network shows where AI is heading in 2027: assistants that do not just answer you, but **work with other people's assistants**. It could save time on everyday planning. Like any agent, it needs clear limits, and you stay in charge.

### Sources

- [Meta: Muse Network, connect your Muses and get more done together](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)
- [Meta: Meet Muse, your personal AI agent, now in the EU](https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/)
- [TechCrunch: Have your Muse talk to my Muse](https://techcrunch.com/2026/12/22/have-your-muse-talk-to-my-muse-and-well-get-something-on-the-calendar/)
- [9to5Mac: Meta launches Muse Network so AI agents can make plans](https://9to5mac.com/2026/12/21/meta-muse-network-dinner-plans/)
`,
  }),

  post({
    n: 2,
    slug: 'new-york-ai-image-labels-training-data-laws',
    title: "New Laws on AI Images: What New York's Rules Mean for Everyone",
    subtitle: 'New York will require hidden labels on AI-made content and a summary of the data used to train AI. Here is why it matters outside the US too.',
    excerpt: 'Governor Kathy Hochul has signed two New York laws: one makes AI tools mark the content they create, the other makes AI developers publish a summary of their training data. We explain both in plain English.',
    tldr: [
      'New York has signed two AI laws, announced by the Governor’s office on 20 December 2026.',
      'The Digital Content Provenance Act makes AI tools attach hidden "made by AI" information to the content they create.',
      'The AI Training Data Transparency Act makes developers publish a high-level summary of the data used to train their models.',
      'Similar rules are spreading: the EU already requires AI-generated content to be labelled.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['AI Law', 'Deepfakes', 'Transparency', 'New York'],
    at: '2026-12-23T08:40:00Z',
    minutes: 5,
    courses: ['ai-governance-risk-and-data-protection', 'ai-ethics-safety-and-responsible-use', 'generative-ai-and-prompt-engineering'],
    content: `
Can you tell whether a photo is real or made by AI? It is getting harder every month. The US state of New York has just passed two laws to help.

### Law 1: a hidden "made by AI" tag

The **Digital Content Provenance Act** requires companies that make AI tools to attach **provenance information** to content their tools create. "Provenance" simply means *where something came from*.

In practice, this is a hidden digital tag stored inside the file, known as **metadata**. It is not a big visible stamp on the picture. Software, such as a social media app or a fact-checking tool, can read the tag and show you that the image was made or changed by AI. News reports say the law also covers AI-made audio and video, and that the duties apply to tools made or updated from mid-2027.

${figure('new-york-ai-image-labels-training-data-laws', 'Hidden provenance tags travel inside a picture file, so apps can tell people when an image was made by AI.')}

### Law 2: a "nutrition label" for AI models

The **AI Training Data Transparency Act** requires AI developers to publish a **high-level summary of the datasets** used to train their models. The bill's sponsor, Assemblymember Alex Bores, compared it to a **nutrition label** for AI: you cannot see every ingredient, but you can see what kind of data went in.

That matters for:

- **writers, artists and photographers**, who want to know whether their work was used;
- **businesses**, who need to judge whether an AI tool is safe to use; and
- **researchers and journalists**, who check AI systems for bias.

### What these laws do not do

- They do **not** ban AI images.
- Hidden tags can be **removed**, for example by taking a screenshot. A missing tag does not prove a picture is real.
- Some details, such as how the rules will be enforced, are still being worked out.

### Why this matters if you do not live in New York

Big AI companies usually build **one version of their tools for every country**. When a large market such as New York or the European Union requires labels, the change often reaches users everywhere. The EU's AI Act already requires AI-generated content to be labelled from August 2026.

So, wherever you live, expect to see more "AI-generated" notes on social media in 2027.

### What you can do today

1. **Look for labels** such as "AI info" or "Made with AI" on social media posts.
2. **Check the source.** Who posted it first? Do trusted news sites show the same picture?
3. **Be extra careful with pictures that make you angry or scared.** Fake images are designed to spread fast.
4. **If you create with AI, label your work.** It builds trust with your audience.

### Sources

- [Office of the Governor of New York: Governor Hochul signs legislation to help identify deepfakes and increase transparency in AI models](https://www.governor.ny.gov/news/ai-safety-governor-hochul-signs-legislation-help-identify-deepfakes-and-increase-transparency)
- [New York State Senate: Bill S6954B (Digital Content Provenance Act)](https://www.nysenate.gov/legislation/bills/2025/S6954)
- [New York State Senate: Bill A6578B (AI Training Data Transparency Act)](https://www.nysenate.gov/legislation/bills/2025/A6578)
`,
  }),

  post({
    n: 3,
    slug: 'us-ai-chip-export-controls-explained',
    title: 'Why Countries Are Fighting Over AI Chips: The New US Export Bill',
    subtitle: 'The US Congress has passed a bill to control where the most powerful AI chips can go. Here is what it says and what it could mean for you.',
    excerpt: 'The US House voted 331 to 0 for a bill that tightens controls on exporting advanced AI chips. We explain what it does, why chips matter so much, and what it may mean for AI prices and access around the world.',
    tldr: [
      'On 21 December 2026 the US House passed the Export Controls Modernization Act by 331 votes to 0, after the Senate passed it without objection.',
      'It requires licences to send the most advanced AI chips to companies in "countries of concern", and raises the fines for breaking the rules.',
      'It is not yet law: asked whether he would sign it, President Trump said "we\'ll see".',
      'For most people, little changes straight away, but chips decide how fast and how cheaply AI can grow.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['AI Chips', 'Nvidia', 'Policy', 'Trade'],
    at: '2026-12-23T08:30:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'intro-to-large-language-models-llm', 'ai-governance-risk-and-data-protection'],
    content: `
Every AI chatbot, image maker and agent runs on special computer chips. These chips are so important that governments now treat them a little like oil or weapons. This week, the United States took a big step to control where they go.

### What happened

- Just before, the US Senate passed the **Export Controls Modernization Act of 2026** without any objection.
- On **21 December 2026**, the House of Representatives passed it by **331 votes to 0**.
- The bill now goes to **President Trump**. Asked on 22 December whether he would sign it, he said **"we'll see"**, and he has raised concerns that it could hurt chip companies. A president normally has 10 days, not counting Sundays, to sign or reject a bill.

### What the bill does

The bill combines several earlier proposals. In simple terms, it:

- **requires a licence** to send advanced AI chips to companies in "countries of concern", which mainly means China;
- covers chips sent on from one country to another, not just direct sales;
- **raises the maximum fine** for breaking export rules from $300,000 to $1.2 million, according to TechTarget; and
- according to some reports, adds rules on **tracking where chips end up** and on renting chips through the cloud.

The vote followed hearings about **AI chips being smuggled** to places they were not allowed to go.

${figure('us-ai-chip-export-controls-explained', 'Both houses of the US Congress passed the chip export bill without a single vote against it.')}

### How markets reacted

Chip company shares fell after the vote. Nvidia, the biggest maker of AI chips, dropped about **5%** in early trading on 22 December, according to CNBC. China said it could respond with its own measures.

### Why chips matter so much

Training and running big AI models needs huge numbers of powerful chips, mostly made by a few companies. Whoever has the most chips can build the most capable AI. That is why governments care about chips as a matter of **national security**, not just business.

### What it could mean for you

If you live outside the US and China, little changes straight away. But over time:

- **Prices:** limits on chips can slow the fall in AI prices, or push companies to build their own chips.
- **Access:** some countries may find it harder or slower to get the newest chips for local data centres.
- **Competition:** China is investing heavily in its own chips, which could create two separate AI "worlds" with different tools.

### The bottom line

Chips are the engines of AI. This bill, if signed, would make the US rules on who gets those engines stricter and harder to dodge. Watch whether it becomes law in the new year.

### Sources

- [ABC News: House unanimously passes chip export control package](https://abcnews.com/Politics/house-vote-senate-passed-chip-export-control-package/story?id=139093252)
- [TechTarget: Congress passes sweeping expansion of AI chip export controls](https://www.techtarget.com/news/senate-passes-sweeping-expansion-of-ai-chip-export-controls/886481/)
- [CNBC: Chip stocks fall after House passes bill tightening AI export controls](https://www.cnbc.com/2026/12/22/asml-us-export-chip-rules-match-act-china.html)
- [Quartz: House passes AI chip export bill 331-0](https://qz.com/house-passes-ai-chip-export-controls-bill-trump-122126)
- [CNBC: Trump leaves open whether he'll sign AI chip export control bill](https://www.cnbc.com/2026/12/22/trump-ai-chip-export-controls-bill-china-nvidia.html)
`,
  }),

  post({
    n: 4,
    slug: 'free-ai-assistants-got-smarter-december-2026',
    title: 'The Free AI Assistants Just Got Smarter: What Changed This Week',
    subtitle: 'New models from Anthropic and Moonshot landed just before Christmas. Here is what free users can now do, and the limits to know.',
    excerpt: "Anthropic made its new Claude Sonnet 5.6 the default on Claude's free plan, and Moonshot launched Kimi K3.2 Flash. We explain what changed for people who do not pay for AI, and how to get the most from a free plan.",
    tldr: [
      'On 21 December 2026 Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6, at the same prices as before.',
      'Sonnet 5.6 is now the default model on Claude’s free plan; Opus 5.6 needs a paid plan.',
      'Moonshot launched Kimi K3.2 Flash in its Kimi apps, with a very long memory for documents (a 1-million-token context).',
      'Free plans still have daily limits, so save them for the tasks that matter most.',
    ],
    category: 'AI Products & Tools',
    tags: ['Claude', 'Kimi', 'Free AI', 'AI Models'],
    at: '2026-12-23T08:20:00Z',
    minutes: 4,
    courses: ['claude-1-getting-started-with-claude', 'ai-basics-getting-started-with-ai', 'generative-ai-and-prompt-engineering'],
    content: `
Good news if you use AI without paying: two companies upgraded their free assistants this week.

### Claude: a new default model for free users

On **21 December 2026**, Anthropic released two new models: **Claude Opus 5.6** and **Claude Sonnet 5.6**.

- **Sonnet 5.6** is now the **default model on Claude's free plan**. Anthropic describes it as a clear step up from Sonnet 5.5.
- **Opus 5.6**, the more powerful model, is for **paid plans**. Anthropic says its biggest gains are in understanding images, spatial reasoning and complex coding.
- Prices for businesses using the models stayed the same.

Anthropic also said that, for safety, some requests in sensitive areas, such as dangerous biology or cyber attacks, may be **answered by an earlier model** instead.

### Kimi: a fast model with a huge memory

Moonshot, a Chinese AI company, launched **Kimi K3.2 Flash**, its first "Flash" model built for speed. It is available in the Kimi app and website, and can work with up to **1 million tokens** at once. That is roughly enough to read several long books in one go. Moonshot says it plans to open access for developers in the coming weeks.

${figure('free-ai-assistants-got-smarter-december-2026', 'Free AI plans now include stronger models, but they still come with daily usage limits.')}

### What "free" really means

Free plans are generous, but not unlimited:

- **Daily or hourly limits.** After a number of messages, you may need to wait.
- **Fewer extras.** Some tools, the strongest models or long tasks may be paid-only.
- **Your data.** Check the privacy settings to see whether your chats can be used to improve the AI.

### Five tips to get more from a free plan

1. **Write one clear, complete request** instead of many short ones. You use fewer messages.
2. **Give the context up front**: who it is for, how long, and what format.
3. **Start a new chat for a new topic.** Long chats use more of your limit.
4. **Try two assistants** on the same task. Different models are good at different things.
5. **Check important facts**, especially numbers, names and dates.

### The bottom line

Free AI keeps getting better. Before paying for a subscription, try the new free models on your real tasks. You may find the free plan is all you need.

### Sources

- [Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude changelog: Claude Opus 5.6 and Claude Sonnet 5.6](https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6)
- [CCTest: Moonshot launches Kimi K3.2 Flash](https://cctest.ai/en/articles/moonshot-launches-kimi-k3-2-flash-plans-to-open-api-and-weights)
`,
  }),

  post({
    n: 5,
    slug: '2026-in-ai-moments-that-mattered',
    title: '2026 in AI: The 10 Moments That Mattered Most',
    subtitle: 'New models, AI agents, a record stock market debut, new rules and new scams. Here is the year in AI, explained simply.',
    excerpt: 'From GPT-6 and Gemini 4 to Anthropic’s stock market debut, AI shopping agents and new laws, 2026 was a huge year for artificial intelligence. Here are the ten moments that mattered most, and what they mean for you.',
    tldr: [
      'New models from OpenAI, Google, Anthropic and others made AI faster, cheaper and better at long tasks.',
      'AI agents moved from demos to everyday products, from shopping to planning with friends.',
      'Governments acted: the EU updated its AI Act, the US FTC fined Google, and New York passed labelling laws.',
      'AI brought new jobs and new risks: data centre jobs boomed, while AI-powered scams and hacking grew.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Year in Review', '2026', 'AI News'],
    at: '2026-12-23T08:10:00Z',
    minutes: 6,
    courses: ['ai-basics-getting-started-with-ai', 'ai-ethics-safety-and-responsible-use', 'ai-for-job-seekers-and-career-growth'],
    content: `
2026 was the year AI stopped being something you *try* and became something many people *use every day*. Here are the ten moments that mattered most.

### 1. A wave of new models

In September, **Anthropic** released **Claude Opus 5.5**. In October, **OpenAI** rolled out **GPT-6** in ChatGPT. **Google** launched its **Gemini 4** family from September. Just before Christmas, Anthropic followed with **Claude Opus 5.6 and Sonnet 5.6**. Each new model was better at long, complicated work, and often cheaper. ([Our guide to the new models](/blog/new-ai-models-late-2026-explained))

### 2. AI agents went mainstream

"Agent" was the word of the year. AI moved from answering questions to **taking actions**: researching, filling in forms and working through files. In December, Meta's **Muse Network** even let people's agents plan things with each other. ([What agents can really do](/blog/ai-agents-2026-what-they-can-really-do))

### 3. Anthropic went public

On **19 November**, Anthropic, the maker of Claude, listed on the Nasdaq stock market. On its first day, the company was valued at roughly **$1.8 trillion**. ([What the listing means](/blog/anthropic-goes-public-nasdaq-what-it-means))

### 4. AI shopping had its first big holiday season

Visits to online shops from AI assistants rose sharply. Adobe counted a **91% rise** in the US. But very few purchases were actually made by AI agents, and most shoppers were not ready to hand over their card. ([How it went](/blog/ai-shopping-agents-first-holiday-season))

${figure('2026-in-ai-moments-that-mattered', 'From new models to new laws, 2026 was the year AI became part of everyday life.')}

### 5. Europe updated its AI rules

In July, the EU changed its **AI Act**. Some strict rules for "high-risk" AI were delayed to 2027 and 2028, while labels for AI-generated content started in **August 2026**. ([The EU AI Act in plain English](/blog/eu-ai-act-2026-changes-plain-english))

### 6. A record fine over children's privacy

On **16 December**, the US Federal Trade Commission announced a proposed **$1 billion** settlement with Google over Gemini and children's data, the largest ever under the US children's privacy law. ([The details](/blog/google-ftc-gemini-children-privacy-settlement))

### 7. Hackers started using AI agents

On **5 December**, the FBI and CISA warned that attackers had been using **AI agent hacking tools** since at least October. ([The warning explained](/blog/fbi-cisa-warn-hackers-using-ai-agents))

### 8. Deepfake scams kept growing

Voice-clone calls and fake videos became cheaper and more convincing. A simple **family safe word** became one of the best protections. ([How to protect your family](/blog/ai-voice-clone-deepfake-scams-protect-your-family))

### 9. The AI job market split in two

Companies in the US blamed AI for about **142,000 announced job cuts** in 2026, according to Challenger, Gray & Christmas. At the same time, **data centre jobs boomed** and employers kept asking for AI skills. ([AI is changing jobs more than ending them](/blog/ai-changing-jobs-more-than-ending-them))

### 10. New laws and new limits at year end

In the final weeks of the year, **New York** signed laws on AI image labels and training data, and the **US Congress** passed a bill to tighten exports of AI chips. ([New York's new laws](/blog/new-york-ai-image-labels-training-data-laws))

### What it all means for you

The big lesson of 2026: **AI skills became everyday skills**. People who learned to use AI well, and to check its work, saved time and found new opportunities. 2027 looks set to move even faster.

### Sources

- [HCAMag: AI job cuts near 21,000, the highest monthly total since May (Challenger, Gray & Christmas figures)](https://www.hcamag.com/us/specialization/recruitment/ai-job-cuts-near-21000-the-highest-monthly-total-since-may/600171)
- [Meta: Muse Network](https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/)
- [Anthropic: Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- More sources are listed in each of our linked articles.
`,
  }),

  post({
    n: 6,
    slug: 'ai-predictions-2027-plain-english',
    title: 'What 2027 Will Bring in AI: 8 Predictions in Plain English',
    subtitle: 'Agents that act, smaller models, new rules and new jobs. Here is what experts expect next year, and how sure anyone can be.',
    excerpt: 'Experts expect 2027 to be the year AI moves from chatting to doing. We explain eight of the most common predictions, from AI agents and smaller models to new laws and the economy, and what each could mean for you.',
    tldr: [
      'Most forecasters expect AI agents that carry out tasks to become normal in 2027.',
      'Gartner predicts organisations will use small, task-specific AI models three times more than big general models by 2027.',
      'Goldman Sachs Research expects AI to start giving a measurable boost to US economic growth in 2027.',
      'Predictions are often wrong on timing: learn the skills, but do not bet everything on one forecast.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Predictions', '2027', 'AI Trends'],
    at: '2026-12-23T08:00:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'build-your-own-ai-agent', 'ai-for-business-and-small-business-owners'],
    content: `
Every December, experts try to guess what AI will do next year. Here are eight predictions for 2027 that come up again and again, explained simply, with a note on how confident you should be.

### 1. AI that does, not just chats

The biggest theme: AI **agents** that complete tasks for you, such as booking, organising, researching and filling in forms. Products like Meta's Muse Network show this is already starting. *Confidence: high.*

### 2. Smaller, cheaper, specialised models

Not every job needs the biggest AI. Research firm **Gartner** predicts that by 2027, organisations will use **small, task-specific AI models three times more** than large general-purpose ones, because they are faster and cheaper to run. *Confidence: medium to high.*

### 3. AI starts to show up in economic growth

**Goldman Sachs Research** expects AI to start giving a **measurable boost to US GDP in 2027**, with other countries following later. *Confidence: medium. Economists disagree on the size and timing.*

${figure('ai-predictions-2027-plain-english', 'Forecasters expect 2027 to be the year AI agents move from experiments into everyday work.')}

### 4. More labels on AI content

Laws in the EU and New York require AI-made content to be marked. Expect to see more **"AI-generated" labels** on social media and in photo apps. *Confidence: high.*

### 5. Security becomes the big worry

As agents get access to email, files and money, attackers will target them. Expect more news about **AI-on-AI attacks**, and more businesses limiting what agents can do. *Confidence: high.*

### 6. The job market keeps shifting

Expect fewer traditional junior roles in some office jobs, and more demand for people who can **use AI well and check its work**, plus hands-on jobs building and powering data centres. *Confidence: medium to high.*

### 7. Businesses cut back on "AI sprawl"

Many companies signed up for dozens of AI tools in 2026. In 2027, many will **cut down to fewer tools** that clearly pay for themselves. *Confidence: medium.*

### 8. Open models get stronger

Free "open-weight" models that anyone can download keep improving. That could make good AI cheaper for schools, start-ups and governments in Africa and beyond. *Confidence: medium.*

### A word of caution

AI forecasts have a history of being **too early**. Big changes often take longer than expected, then arrive faster than expected. The safe plan for 2027 is simple: **keep learning, try new tools on real tasks, and keep a person in charge.**

### Sources

- [Gartner: By 2027, organisations will use small, task-specific AI models three times more than general-purpose LLMs](https://www.gartner.com/en/newsroom/press-releases/2025-04-09-gartner-predicts-by-2027-organizations-will-use-small-task-specific-ai-models-three-times-more-than-general-purpose-large-language-models)
- [Goldman Sachs: AI may start to boost US GDP in 2027](https://www.goldmansachs.com/insights/articles/ai-may-start-to-boost-us-gdp-in-2027)
- [PwC: AI predictions](https://www.pwc.com/us/en/services/ai/ai-predictions.html)
`,
  }),

  post({
    n: 7,
    slug: 'new-year-ai-learning-plan-2027',
    title: 'Your 2027 New Year AI Learning Plan: One Skill a Month',
    subtitle: 'Want to get good at AI next year? Here is a simple, month-by-month plan that fits around work or school.',
    excerpt: 'New Year resolutions are easier with a plan. Here is a 12-month AI learning plan, one practical skill each month, that takes about two hours a week and ends with real projects you can show.',
    tldr: [
      'Learn one AI skill a month, for about two hours a week.',
      'Start with the basics and prompting, then move to real work: documents, data, automation and agents.',
      'Build one small project each month so you have proof of your skills.',
      'Finish the year with a portfolio you can show employers or clients.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Learning', 'New Year', 'AI Skills', 'Career'],
    at: '2026-12-23T07:50:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'generative-ai-and-prompt-engineering', 'ai-for-productivity-and-workflow-automation'],
    content: `
"Learn AI" is a great New Year resolution, but it is too big to act on. A plan works better. Here is one skill a month for 2027, at about **two hours a week**.

### The plan

${figure('new-year-ai-learning-plan-2027', 'A little time each week adds up: one AI skill a month gives you twelve by the end of 2027.')}

**January: AI basics.** What AI can and cannot do, and how chatbots work. *Project: ask three AI assistants the same question and compare their answers.* Course: [AI Basics](/courses/ai-basics-getting-started-with-ai)

**February: Prompting.** Give clear goals, context and examples. *Project: build a list of ten prompts you use every week.* Course: [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering)

**March: Checking AI answers.** Spot made-up facts and check sources. *Project: fact-check five AI answers on topics you know well.*

**April: Writing and documents.** Use AI for emails, reports and summaries, in your own voice. *Project: turn a long document into a one-page summary.*

**May: Productivity.** Plan your week, organise notes and save time on routine work. *Project: write down three tasks AI saves you time on.* Course: [AI for Productivity](/courses/ai-for-productivity-and-workflow-automation)

**June: Data and spreadsheets.** Ask AI to explain, clean and chart data. *Project: analyse a small spreadsheet and present three findings.* Course: [Data Analysis with AI](/courses/data-analysis-with-ai)

**July: Images and design.** Make simple graphics and understand the rules on using them. *Project: design a poster or social media post.*

**August: Automation.** Connect apps so repeated tasks run by themselves. *Project: automate one weekly task.* Course: [No-Code AI Automation](/courses/no-code-ai-automation)

**September: AI agents.** Give an agent a goal and check its steps. *Project: let an agent research a topic and review its work.* Course: [Build Your Own AI Agent](/courses/build-your-own-ai-agent)

**October: Safety and privacy.** Know what not to share, and how to spot AI scams. *Project: review the privacy settings of every AI app you use.* Course: [AI Ethics and Safety](/courses/ai-ethics-safety-and-responsible-use)

**November: AI for your field.** Apply what you have learned to your job, studies or business. *Project: solve one real problem at work or school with AI.*

**December: Show your work.** Collect your best projects into a portfolio. *Project: a short online page or document with three projects.* Course: [AI for Job Seekers](/courses/ai-for-job-seekers-and-career-growth)

### Tips to keep going

- **Book the time.** Two fixed hours a week beat "when I have time".
- **Learn with a friend** and share your projects.
- **Use your real work.** Practising on real tasks makes skills stick.
- **Do not chase every new tool.** The skills in this plan work with any assistant.

### Start for free

You can begin today. Our [free one-month pass](/free-pass) gives you every course while you get started.
`,
  }),

  post({
    n: 8,
    slug: 'ai-changing-jobs-more-than-ending-them',
    title: 'AI Is Changing Jobs More Than Ending Them: What the Year-End Reports Say',
    subtitle: 'Headlines about AI layoffs are everywhere. Here is what the latest figures actually show, and what they mean for your career.',
    excerpt: 'US companies blamed AI for about 21,000 announced job cuts in November 2026. But new government research has not found widespread AI-driven job losses. We explain the latest figures in plain English.',
    tldr: [
      'US employers blamed AI for 20,992 announced job cuts in November 2026, and about 142,000 so far in 2026 (Challenger, Gray & Christmas).',
      'Those are reasons companies give, not proof that AI did the work.',
      'The US Labor Department’s new AI workforce hub says it has not found evidence of widespread AI-driven job losses.',
      'AI is changing what jobs involve, and some new jobs, such as data centre work, are growing fast.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['AI Jobs', 'Layoffs', 'Labour Market', 'Careers'],
    at: '2026-12-23T07:40:00Z',
    minutes: 5,
    courses: ['ai-for-job-seekers-and-career-growth', 'ai-basics-getting-started-with-ai', 'freelancing-and-earning-with-ai-skills'],
    content: `
"AI is taking our jobs" is one of the most common headlines of 2026. The real picture, according to the latest reports, is more mixed, and more useful to understand.

### The layoff numbers

Challenger, Gray & Christmas, a US firm that tracks announced job cuts, reported that in **November 2026**:

- US employers announced **75,321 job cuts** in total;
- **20,992** of them, about **28%**, were blamed on **artificial intelligence**, the highest monthly figure since May; and
- across 2026 so far, AI was cited for about **142,000 cuts**, around **21%** of the total.

Even so, the top reason in November was still **market and economic conditions**, not AI.

### An important warning about these figures

These numbers are the **reasons companies give** when they announce cuts. They do not prove that AI actually did the work of those people. Some companies may mention AI because it sounds modern, or to explain cost cuts they would have made anyway.

${figure('ai-changing-jobs-more-than-ending-them', 'Many jobs are changing as AI takes over routine tasks, which puts more weight on skills people can show in an interview.')}

### What the government research says

On **16 December 2026**, the US Department of Labor launched a new **AI workforce hub** to track how AI affects work, together with more than 40 private partners. Its first findings say it has **not found evidence of widespread AI-driven job losses**. AI seems to be **changing jobs more than removing them**.

### Where jobs are growing

Some jobs are growing because of AI:

- **Data centre jobs.** Revelio Labs found US job postings with "data center" in the title rose about **65%** in a year, while postings overall fell about 4%. ([Read more](/blog/ai-data-centre-jobs-boom))
- **Jobs that use AI well**, in marketing, finance, healthcare, education and customer service.
- **AI safety, checking and training work**, such as reviewing AI output.

### Where the pressure is

- **Entry-level office jobs**, where routine tasks such as drafting, summarising and data entry are easiest to automate. ([Is AI taking entry-level jobs?](/blog/ai-entry-level-jobs-what-the-data-shows))
- **Information and tech jobs**, where companies are re-organising around AI.

### What this means for you

1. **Learn to use AI in your current job.** People who do routine work faster and better are harder to replace.
2. **Show it.** Keep examples of work you improved with AI. ([How to put AI skills on your CV](/blog/ai-skills-on-your-cv-and-in-interviews))
3. **Build the human skills** AI is weak at: judgement, trust, care, and handling unusual problems.
4. **Look at growing fields**, including the hands-on jobs around AI.

### Sources

- [HCAMag: AI job cuts near 21,000, the highest monthly total since May (Challenger, Gray & Christmas figures)](https://www.hcamag.com/us/specialization/recruitment/ai-job-cuts-near-21000-the-highest-monthly-total-since-may/600171)
- [CFO Dive: AI-related job cuts resurge in November](https://www.cfodive.com/news/ai-related-job-cuts-resurge-november-layoffs/876337/)
- [Nextgov: Trump admin launches AI workforce hub to track impacts on the labor market](https://www.nextgov.com/artificial-intelligence/2026/12/trump-admin-launches-ai-workforce-hub-track-impacts-labor-market/417845/)
- [Revelio Labs: 2026 year in review, layoffs and the AI job market](https://reveliolabs.com/blog/2026-year-in-review-layoffs-ai-job-market)
`,
  }),

  post({
    n: 9,
    slug: 'ai-data-centre-jobs-boom',
    title: 'The Surprise AI Job Boom: Data Centres, Electricians and Builders',
    subtitle: 'AI needs giant buildings full of computers, and people to build, power and run them. These jobs are growing fast and pay well.',
    excerpt: 'Job postings for data centre work in the US have risen about 65% in a year and now outnumber AI job postings. We explain what these jobs are, why they pay well, and the skills you need.',
    tldr: [
      'US job postings with "data center" in the title rose from 12,035 to 19,824 in a year, about 65% (Revelio Labs).',
      'Those postings now outnumber postings for AI jobs.',
      'The average advertised salary was about $116,800, well above the US average of $78,700.',
      'Many of these jobs are hands-on: electricians, cooling technicians, builders and security staff.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Data Centres', 'Skilled Trades', 'AI Jobs', 'Careers'],
    at: '2026-12-23T07:30:00Z',
    minutes: 5,
    courses: ['ai-for-job-seekers-and-career-growth', 'deploying-ai-apps-to-the-cloud-mlops-basics', 'ai-basics-getting-started-with-ai'],
    content: `
When people think of AI jobs, they usually picture programmers. But one of the fastest-growing groups of AI-related jobs is much more hands-on.

### What the numbers show

Revelio Labs, a company that studies the job market, looked at US job postings in **December 2026**. It found:

- postings with **"data center"** in the job title rose from **12,035 to 19,824** between autumn 2025 and autumn 2026, about **65%** more;
- over the same time, postings with **AI or machine learning** in the title rose only about **3%**, and all US postings **fell about 4%**;
- data centre postings now **outnumber** AI job postings; and
- the average advertised salary was about **$116,800**, compared with **$78,700** across all US postings.

A separate study by Indeed found that about **6 in every 1,000** US job postings are now related to data centres, up from 2 in 1,000 in May 2023.

### Why this is happening

AI runs in **data centres**: huge buildings packed with computers, which need enormous amounts of electricity and cooling. Tech companies are building them as fast as they can. Each one needs people to build it, wire it, cool it, guard it and keep it running.

${figure('ai-data-centre-jobs-boom', 'Electricians are among the most wanted workers as new data centres are built and powered.')}

### The jobs involved

- **Electricians and electrical engineers**: power supply, backup generators and wiring.
- **Cooling and HVAC technicians**: keeping thousands of computers from overheating.
- **Construction workers and site managers**: building the halls.
- **Data centre technicians**: installing and fixing servers and network cables.
- **Security staff**: protecting the buildings and equipment.
- **Network and cloud engineers**: connecting it all.

Revelio notes that its count probably **misses many jobs**, because a maintenance technician at a data centre may not have "data center" in the job title.

### Is this only in the US?

No. New data centres are being built around the world, including in African cities such as **Lagos, Nairobi and Johannesburg**, as companies bring cloud and AI services closer to local users. Skilled electricians, technicians and network engineers are needed everywhere.

### How to get started

1. **Trade qualifications count.** Electrical, cooling and building certificates are the entry ticket for many of these jobs.
2. **Add IT basics**: networking, servers and cloud services.
3. **Learn safety rules** for working with high-voltage power.
4. **Show you understand AI.** Knowing why the computers are there helps in interviews and with promotion.

### The bottom line

The AI boom is not just for coders. It is also building a **new wave of skilled, well-paid, hands-on jobs**.

### Sources

- [Revelio Labs: Data center jobs and the AI skills shortage](https://www.reveliolabs.com/blog/data-center-jobs-ai-skills-shortage)
- [Revelio Labs: Data centers are spreading the AI boom beyond tech hubs](https://reveliolabs.com/news/tech/data-centers-are-spreading-the-ai-boom-beyond-tech-hubs/)
- [Indeed Hiring Lab: Hiring for the data center build-out](https://www.hiringlab.org/2026/07/14/hiring-for-the-data-center-build-out/)
`,
  }),

  post({
    n: 10,
    slug: 'ai-skills-on-your-cv-and-in-interviews',
    title: 'How to Show Your AI Skills on Your CV and in Interviews',
    subtitle: 'Employers want AI skills, but "I use ChatGPT" is not enough. Here is how to describe what you can really do, with examples.',
    excerpt: 'Saying you know AI is easy. Proving it is what gets you hired. Here is how to write AI skills on your CV, what to show in a portfolio, and how to answer common interview questions about AI.',
    tldr: [
      'Describe what you achieved with AI, not just which tools you used.',
      'Use numbers where you can: time saved, errors cut, more work done.',
      'Show that you check AI’s work and protect private data. Employers care about that.',
      'Prepare short, real stories for interview questions about AI.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['CV', 'Job Search', 'Interviews', 'AI Skills'],
    at: '2026-12-23T07:20:00Z',
    minutes: 5,
    courses: ['ai-for-job-seekers-and-career-growth', 'generative-ai-and-prompt-engineering', 'ai-for-productivity-and-workflow-automation'],
    content: `
More and more job adverts ask for AI skills. But almost everyone now writes "ChatGPT" on their CV. Here is how to stand out.

### Rule 1: show results, not tool names

A tool name alone says little. Compare:

- **Weak:** "Skilled in ChatGPT, Claude and Gemini."
- **Strong:** "Used AI to draft weekly customer reports, cutting preparation time from 4 hours to 1 hour, with all figures checked by hand."

The strong version shows **what you did**, **the result** and **that you checked the work**.

### Rule 2: use numbers

Numbers make claims believable. Think about:

- **time saved** ("from 3 days to 1 day");
- **more output** ("answered 40% more customer emails");
- **fewer errors** ("cut data-entry mistakes by half").

Only use numbers you can explain if asked.

### Example CV lines

- "Built an AI-assisted process to summarise 200 survey responses into five clear themes for management."
- "Automated weekly sales reports using a spreadsheet and an AI assistant, saving the team 3 hours a week."
- "Created first drafts of social media posts with AI, edited them for our brand voice, and grew engagement by 25% in three months."
- "Trained five colleagues to use AI safely, including what data must never be shared."

${figure('ai-skills-on-your-cv-and-in-interviews', 'In an interview, a short, true story about how you used AI says more than a list of tool names.')}

### Rule 3: show you are careful

Employers worry about AI mistakes and data leaks. Mention that you:

- **check facts and figures** before using AI output;
- **keep private and customer data out** of public AI tools; and
- **follow your employer's AI rules**.

### Build a small portfolio

Two or three short examples are enough: a before-and-after document, a small automation, or a summary you made from messy data. Remove any private information first. Link to them from your CV or LinkedIn profile.

### Interview questions to prepare for

> How do you use AI in your work today?

Give one real example, with the result.

> How do you know the AI's answer is right?

Explain how you check facts, numbers and sources.

> Tell me about a time AI got something wrong.

Employers like honesty. Explain what went wrong, how you noticed and what you changed.

> What would you never put into an AI tool?

Mention passwords, customer details, health information and company secrets.

### Do not overclaim

Never say you are an "AI expert" unless you are. Saying you are **"confident using AI for writing, research and data tasks, and careful to check its work"** is honest and appealing.

### Learn more

Our [AI for Job Seekers and Career Growth](/courses/ai-for-job-seekers-and-career-growth) course includes CV templates and practice interview questions.
`,
  }),

  post({
    n: 11,
    slug: 'ai-quick-wins-small-business-holidays',
    title: 'AI for Your Small Business Over the Holidays: Five Quick Wins',
    subtitle: 'The festive season is busy. Here are five simple ways AI can save a small business owner time this week, with prompts to copy.',
    excerpt: 'December is the busiest month for many small businesses. Here are five quick ways to use a free AI assistant for sales messages, price lists, customer replies, social media posts and planning for January.',
    tldr: [
      'A free AI assistant can draft holiday sales messages, price lists and replies in minutes.',
      'Always add your real prices, dates and contact details yourself.',
      'Keep customer details private: do not paste phone numbers or addresses into public AI tools.',
      'Use a quiet day to ask AI to help plan January.',
    ],
    category: 'Prompt Engineering & Workflows',
    tags: ['Small Business', 'Prompts', 'Holidays', 'Marketing'],
    at: '2026-12-23T07:10:00Z',
    minutes: 5,
    courses: ['ai-for-business-and-small-business-owners', 'ai-for-marketing-seo-and-social-media', 'ai-for-online-stores-and-ecommerce'],
    content: `
For a tailor, a caterer, a hair salon or a shop, December can be the busiest month of the year. AI will not serve your customers, but it can take some of the writing and planning off your plate. Here are five quick wins, with prompts you can copy.

### 1. A holiday sales message

> Write a short, friendly WhatsApp message for my customers. I run a bakery in Ibadan. We have Christmas cakes and small chops for parties. Orders close on 30 December. Keep it under 60 words and add one emoji.

**Tip:** ask for three versions and pick the best one.

### 2. A clear price list

> Turn this list into a neat holiday price list with headings, for a printed sheet and a WhatsApp status: [paste your items and prices].

Always **check every price** before you share it.

${figure('ai-quick-wins-small-business-holidays', 'A few minutes with an AI assistant can free up time for the customers in front of you.')}

### 3. Polite replies to common questions

> Write short, polite replies to these customer questions for my catering business: "Do you deliver?", "Can I pay on delivery?", "Is the price negotiable?". Our answers: we deliver within Lagos Island for 2,000 naira, payment by transfer before delivery, prices are fixed during December.

Save the replies as **quick replies** in WhatsApp Business so you can send them in one tap.

### 4. A week of social media posts

> Plan seven short Instagram posts for my hair salon for 24 to 31 December. Include holiday styles, a reminder to book early, and our New Year opening hours. Suggest a picture idea for each post.

Use **your own photos** of your work wherever you can. Customers trust real pictures.

### 5. A plan for January

> My business is a small clothing shop. Sales are usually slow in January. Suggest five low-cost ideas to bring customers back in January, and a simple weekly plan to try them.

### Three rules to stay safe

1. **Keep customer details private.** Do not paste names, phone numbers or addresses into public AI tools.
2. **Check every fact**: prices, dates, addresses and opening hours.
3. **Sound like you.** Edit AI drafts so they match how you really talk to customers.

### Learn more

Our [AI for Business and Small Business Owners](/courses/ai-for-business-and-small-business-owners) course shows many more ways to save time, find customers and grow.
`,
  }),

  post({
    n: 12,
    slug: 'check-what-ai-apps-know-about-you',
    title: 'Your Data and AI: How to Check What an AI App Knows About You',
    subtitle: 'AI assistants can remember things about you and keep your chats. Here is a simple checklist to see what they store, and how to clean it up.',
    excerpt: 'Most AI apps keep your chats, and many now remember facts about you. Here is a simple checklist to see what an AI app knows about you, download a copy, delete what you do not want, and use your data rights.',
    tldr: [
      'AI apps can store three things: your chat history, saved "memories" about you, and files you upload.',
      'Look in Settings for Memory, Personalisation, Data controls or Activity.',
      'Most big AI apps let you download a copy of your data and delete chats.',
      'Data protection laws, such as those in Nigeria, Kenya and the EU, give you the right to ask what is held about you.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['Privacy', 'Data Protection', 'Settings', 'Safety'],
    at: '2026-12-23T07:00:00Z',
    minutes: 5,
    courses: ['ai-governance-risk-and-data-protection', 'ai-ethics-safety-and-responsible-use', 'ai-basics-getting-started-with-ai'],
    content: `
You have probably told an AI assistant a lot: your job, your plans, maybe your health worries. Where does all that go? Here is a simple checklist to find out, and to take back control.

### What an AI app may store about you

1. **Chat history**: everything you typed and the answers you got.
2. **Memories**: short notes the AI saves about you, such as "is a teacher" or "lives in Nairobi", to make later answers more personal.
3. **Uploaded files**: documents, photos and voice recordings.
4. **Account and usage details**: your email, device, and when you use the app.

### The 15-minute checklist

${figure('check-what-ai-apps-know-about-you', 'Most AI apps keep their privacy controls in Settings, under names like Memory, Data controls or Activity.')}

**Step 1: Open Settings.** In each AI app you use, look for sections called **Memory**, **Personalisation**, **Data controls**, **Privacy** or **Activity**.

**Step 2: Read your memories.** If the app has memory, it usually shows a list of what it remembers. Delete anything wrong, out of date or too personal.

**Step 3: Check training.** Look for a setting about using your chats to **improve the model**. Turn it off if you prefer your chats not to be used.

**Step 4: Download your data.** Many big AI apps have an **export** option that emails you a copy of your chats and account data. It is a good way to see everything in one place.

**Step 5: Delete old chats.** Remove conversations you no longer need, especially any with private details.

**Step 6: Check connected apps.** If the AI is connected to your email, calendar or files, make sure you still want that, and remove what you do not use.

### Your legal rights

Many countries give you the right to know what personal data a company holds about you, and to ask for it to be corrected or deleted. For example:

- **Nigeria**: the Nigeria Data Protection Act 2023;
- **Kenya**: the Data Protection Act 2019;
- **South Africa**: the Protection of Personal Information Act (POPIA);
- **European Union**: the General Data Protection Regulation (GDPR).

If you cannot find what you need in the settings, look for a **privacy contact** or **data request** form in the app's privacy policy.

### Good habits for the future

- **Do not share** passwords, bank details, ID numbers or other people's private information with AI.
- **Use a temporary or incognito chat** for sensitive questions, if your app offers one.
- **Check your settings every few months.** Apps add new features, and the defaults can change.

### Learn more

Our [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) course explains data rights and safe AI use in more detail.
`,
  }),
];
