import type { BlogCategory, BlogPost } from '@/types';
import { ACADEMY_AUTHOR } from '@/lib/academyByline';

/**
 * Fifteen more plain-English articles, written in late December 2026:
 * AI news, jobs, products, safety and everyday prompting.
 * Each has a cover picture and one in-article picture in public/blog-images.
 */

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

const post = (d: Draft): BlogPost => ({
  id: `blog_dec2026b_${String(d.n).padStart(2, '0')}`,
  slug: d.slug,
  telemetry_id: `SYS-DISPATCH-${String(d.n + 21).padStart(3, '0')}`,
  title: d.title,
  subtitle: d.subtitle,
  excerpt: d.excerpt,
  tldr: d.tldr,
  content: d.content.trim(),
  category: d.category,
  tags: d.tags,
  author_name: ACADEMY_AUTHOR.name,
  author_role: ACADEMY_AUTHOR.role,
  author_avatar: ACADEMY_AUTHOR.avatar,
  published_at: d.at,
  reading_time_minutes: d.minutes,
  is_featured: false,
  thumbnail_url: `/blog-images/${d.slug}-cover.svg`,
  related_course_slugs: d.courses,
});

const figure = (slug: string, caption: string) => `![${caption}](/blog-images/${slug}-figure.svg)`;

export const BLOG_POSTS_LATE_DECEMBER_2026: BlogPost[] = [
  post({
    n: 1,
    slug: 'ai-agents-2026-what-they-can-really-do',
    title: 'AI Agents in 2026: What They Can Really Do for You',
    subtitle: 'AI agents are everywhere in the headlines. Here is what they handle well today, where they still slip, and how to use one safely.',
    excerpt: 'An AI agent does not just answer a question: it takes steps for you, such as searching, filling in forms or working through files. We explain what agents do well today, what still goes wrong, and simple rules for using them.',
    tldr: [
      'An AI agent is an AI that can take actions in steps, not just reply with text.',
      'Businesses use agents most for data analysis and reports, then for automating internal paperwork (Anthropic survey, 2026).',
      'Agents still make mistakes on long or unusual tasks, so a person needs to check the result.',
      'Give an agent only the access it needs, and never let it pay or send things without your approval.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['AI Agents', 'Automation', 'Productivity', 'Safety'],
    at: '2026-12-22T16:00:00Z',
    minutes: 5,
    courses: ['build-your-own-ai-agent', 'no-code-ai-automation', 'ai-for-productivity-and-workflow-automation'],
    content: `
"Agent" may be the most used AI word of 2026. But what is an AI agent, and what can it really do for you today?

### Chatbot vs agent

A **chatbot** answers. You ask a question, it writes a reply, and you decide what to do next.

An **agent** acts. You give it a goal, and it works through the steps itself. For example, it can search the web, open files, fill in a spreadsheet, write a report and then check its own work. Many popular assistants, including ChatGPT, Claude and Gemini, now have agent features built in.

### What agents are used for today

${figure('ai-agents-2026-what-they-can-really-do', 'What organisations use AI agents for, and where people still need to step in')}

In Anthropic's 2026 *State of AI Agents* report, organisations said their most common use was **data analysis and report writing** (about 60%), followed by **automating internal processes** such as paperwork and approvals (48%). Writing and fixing computer code is still a big use too.

For individuals, good everyday jobs for an agent include:

- **Research**: "Find five suppliers of solar lamps in Kenya, compare their prices and put them in a table."
- **Tidying information**: turning a folder of receipts into one expense sheet.
- **First drafts**: a report, slide outline or project plan built from your notes.
- **Repeated admin**: sorting emails into folders, or drafting replies for you to check.

### Where agents still slip

Agents are impressive, but they are not reliable workers yet. Common problems are:

- **Long tasks drift.** The more steps, the more chances for a small error to grow.
- **Confident mistakes.** An agent can report "done" when part of the job failed.
- **Unusual websites and forms** can confuse them.
- **Tricks hidden in web pages.** A web page can contain hidden instructions aimed at the agent. This is called *prompt injection*, and it is one reason security experts urge caution.

Surveys of businesses using agents show the same picture: they save time, but people still review most of the work before it counts.

### Five rules for using an agent safely

1. **Start small.** Give it a short, clear task with a clear finish line.
2. **Limit access.** Only connect the email, files or accounts it truly needs.
3. **Keep a person in charge of money and messages.** Make the agent ask before it pays, buys, deletes or sends anything.
4. **Check the result**, especially names, numbers, dates and links.
5. **Keep private data out** unless your employer has approved the tool.

### The bottom line

In 2026, AI agents are best seen as **fast, tireless junior assistants**. They are great at research, tidying data and first drafts. They still need a manager, and that manager is you.

### Sources

- [Anthropic: The 2026 State of AI Agents report](https://claude.com/resources/guides/the-2026-state-of-ai-agents-report/research-insights-part-ii-going-deeper)
`,
  }),

  post({
    n: 2,
    slug: 'ai-chatbot-memory-privacy-settings',
    title: 'How AI Chatbots Remember You, and How to Control It',
    subtitle: 'ChatGPT, Claude and Gemini can now remember details about you between chats. Here is what that means and where to find the switches.',
    excerpt: 'Chatbot memory can make answers more personal, but it also means the AI keeps notes about you. We explain how memory works, how it differs from training, and where to turn it off or delete it.',
    tldr: [
      'Memory lets a chatbot remember facts about you, such as your job or preferences, across chats.',
      'Memory and model training are separate settings: you can switch either one off.',
      'ChatGPT, Claude and Gemini all let you view, delete or turn off memory in settings.',
      'Use a temporary or incognito chat for anything sensitive.',
    ],
    category: 'AI Products & Tools',
    tags: ['Privacy', 'ChatGPT', 'Claude', 'Gemini', 'Settings'],
    at: '2026-12-22T15:00:00Z',
    minutes: 5,
    courses: ['ai-ethics-safety-and-responsible-use', 'ai-basics-getting-started-with-ai', 'ai-governance-risk-and-data-protection'],
    content: `
Have you noticed your AI assistant mentioning your job, your city or a project from last week? That is **memory**, and most major chatbots now have it.

### What chatbot memory is

Without memory, every chat starts from zero. With memory on, the assistant keeps short notes about you, for example "works as a nurse", "prefers short answers" or "is learning Python". It uses them to make later answers more personal.

This is useful. You do not have to explain yourself every time. But it also means a company is storing details about you, so it is worth knowing where the controls are.

### Memory is not the same as training

Two different settings are easy to mix up:

- **Memory** decides whether the assistant remembers you **in your own future chats**.
- **Training** decides whether your conversations may be used **to improve the company's AI models**.

You can turn either one off without the other. Turning memory off does not usually delete your old chats, and deleting a chat does not always remove a memory that was saved from it. Check both.

### Where to find the switches

${figure('ai-chatbot-memory-privacy-settings', 'Where to find memory and training settings in ChatGPT, Claude and Gemini')}

Menu names change often, so treat these as a guide:

- **ChatGPT**: Settings, then **Personalization**, then Memory. You can view saved memories, delete single ones or switch memory off. Training is under **Data Controls**.
- **Claude**: memory settings are in **Settings**, where you can switch memory off or reset it. The training switch ("Help improve Claude") is under **Privacy**.
- **Gemini**: memory and history are linked to **Gemini Apps Activity**. You can review what it remembers, delete it, or turn activity off.

### Simple habits that protect you

1. **Look at what it remembers** once a month and delete anything you are not comfortable with.
2. **Use a temporary chat** (ChatGPT and Gemini) or a chat without memory for health, money or family matters.
3. **Never share passwords, bank details or ID numbers**, even with memory off.
4. **Use work-approved tools for work data.** Company plans usually have stricter privacy terms than free personal accounts.

### The bottom line

Memory can make an AI assistant feel like it really knows you. That is helpful, as long as **you** decide what it keeps. Spend five minutes in the settings today.

### Sources

- [Notebookcheck: ChatGPT, Gemini, Claude: how to delete what AI remembers about you](https://www.notebookcheck.net/ChatGPT-Gemini-Claude-How-to-delete-what-AI-remembers-about-you.1447122.0.html)
- [Popular Science: How to turn off ChatGPT memory](https://www.popsci.com/diy/how-to-turn-off-chatgpt-memory/)
- [Which?: How to stop AI chatbots from using your data](https://www.which.co.uk/news/article/how-to-stop-ai-chatbots-from-using-your-data-ahT288p5wtTr)
`,
  }),

  post({
    n: 3,
    slug: 'ai-chip-race-explained',
    title: 'The AI Chip Race, Explained Simply',
    subtitle: 'Nvidia, Google, AMD and Amazon are racing to build the chips that power AI. Here is why it matters to you, even if you never buy one.',
    excerpt: 'Every AI answer runs on special computer chips in a data centre. We explain who makes them, why Nvidia leads, how Google and AMD are catching up, and what the race means for prices and access.',
    tldr: [
      'AI runs on special chips, mostly GPUs, packed into large data centres.',
      'Nvidia still makes most of these chips, helped by its popular CUDA software.',
      'Google now sells its own TPU chips to other companies, and AMD has won big deals, including with OpenAI.',
      'More competition should, over time, mean cheaper and more widely available AI.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['AI Chips', 'Nvidia', 'Google TPU', 'AMD', 'Data Centres'],
    at: '2026-12-22T14:00:00Z',
    minutes: 5,
    courses: ['intro-to-large-language-models-llm', 'deploying-ai-apps-to-the-cloud-mlops-basics', 'ai-basics-getting-started-with-ai'],
    content: `
When you ask an AI a question, the answer is worked out on **special chips** in a data centre far away. Who makes those chips has become one of the biggest business stories of the decade.

### Why AI needs special chips

AI models do huge numbers of simple maths sums at the same time. Normal computer processors do a few tasks very quickly, one after another. AI chips do **thousands of small tasks side by side**, which suits AI perfectly.

There are two main jobs:

- **Training**: teaching a new model, which can take months on thousands of chips.
- **Inference**: running the finished model to answer your questions, millions of times a day.

### The main players

${figure('ai-chip-race-explained', 'The main makers of AI chips and what they are known for')}

- **Nvidia** makes GPUs (graphics processing units) and still supplies most AI chips worldwide. Its biggest advantage is **CUDA**, the software most AI developers already know.
- **Google** designs its own **TPUs** (tensor processing units). It used them mainly for its own services, but in 2026 it began selling TPU systems to other companies too. Anthropic, the maker of Claude, has signed a very large deal to use Google TPUs.
- **AMD** makes **Instinct** GPUs and is the main second choice to Nvidia. OpenAI signed a deal for six gigawatts of AMD chips, one of the largest chip agreements ever.
- **Amazon** builds **Trainium** chips for its cloud service, AWS.

Many experts say the real contest is no longer just raw speed. It is also about **memory**, how fast chips talk to each other, and how much **electricity** they use.

### Why this matters to you

- **Price**: chips are the biggest cost of running AI. More competition should help lower what you pay for AI tools over time.
- **Access**: a shortage of chips can mean slower services or waiting lists for new features.
- **Jobs**: data centres, chip design and AI infrastructure are fast-growing career fields.
- **Energy**: more chips mean more power use, which is why efficiency is now a selling point.

### The bottom line

Nvidia is still the leader, but it is no longer the only serious option. Google, AMD and Amazon all have real customers, and that race is good news for anyone who uses AI.

### Sources

- [Supercomputing News: Hot Chips 2026, the real race is keeping compute fed](https://www.supercomputing.news/ai/hot-chips-2026-feeding-compute)
- [Hakia: The AI chip wars, Nvidia, AMD and custom silicon explained](https://hakia.com/tech-insights/ai-chip-wars/)
`,
  }),

  post({
    n: 4,
    slug: 'ai-side-jobs-from-home-avoid-scams',
    title: 'Five AI Side Jobs You Can Start from Home (and the Scams to Avoid)',
    subtitle: 'AI has opened real ways to earn extra income online. It has also opened the door to fake "AI jobs". Here is how to tell them apart.',
    excerpt: 'From AI training work to helping small businesses, there are genuine ways to earn with AI skills. But job scams are rising fast. We list five real side jobs and the warning signs of a fake.',
    tldr: [
      'Real AI side jobs include AI training work, writing and editing, social media content, and setting up AI for small businesses.',
      'US job scam reports reached over 105,000 in 2024, with more than $513 million lost (FTC).',
      '"Task scams", where you are paid small amounts and then asked to deposit money, made up nearly 40% of job scams.',
      'A real employer never asks you to pay to start work.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Side Hustle', 'Freelancing', 'Job Scams', 'Remote Work'],
    at: '2026-12-22T13:00:00Z',
    minutes: 6,
    courses: ['freelancing-and-earning-with-ai-skills', 'ai-for-job-seekers-and-career-growth', 'ai-ethics-safety-and-responsible-use'],
    content: `
Many people want to earn extra money online, and AI has created real opportunities. Sadly, scammers know this too. Here are five genuine AI side jobs, followed by the warning signs of a fake.

### Five real AI side jobs

1. **AI training and data annotation.** AI companies pay people to rate, correct and compare AI answers. You need careful reading, good writing and, for some projects, subject knowledge such as maths, law or coding.
2. **Writing and editing with AI.** Businesses want blog posts, product descriptions and newsletters. AI speeds up your drafts, and you add accuracy, local knowledge and a human voice.
3. **Social media content.** Small businesses need regular posts, captions and short videos. AI helps with ideas and scripts, and you manage the calendar and the brand.
4. **Setting up AI for small businesses.** Many shop owners would happily pay someone to set up an AI assistant for customer messages, menus, bookings or simple bookkeeping.
5. **Teaching AI skills.** If you know how to use AI well, you can run short workshops for local groups, schools or offices.

All five need **a skill you can show**: a small portfolio of examples is the best way to win your first client.

### The scam problem

${figure('ai-side-jobs-from-home-avoid-scams', 'US job scam reports and losses in 2024, from the Federal Trade Commission')}

The US Federal Trade Commission (FTC) says job scam reports grew to **over 105,000 in 2024**, nearly three times the 2020 level, with **more than $513 million** reported lost. The Better Business Bureau says employment scams kept rising in 2025, helped by remote work and AI.

One of the fastest-growing types is the **task scam**. It usually starts with a friendly text or WhatsApp message offering easy online work, such as "rating" products or "optimising" apps. You are paid small amounts at first. Then you are told to **deposit your own money**, often in crypto, to unlock bigger earnings. That money is never returned. Task scams made up **nearly 40%** of reported job scams in 2024.

### Warning signs of a fake job

- You were contacted out of the blue by text, WhatsApp or social media.
- The pay is very high for very simple work.
- You must **pay** for training, equipment, a "starter kit" or to "unlock" tasks.
- You are paid in crypto, or asked to send crypto.
- The "company" has no real website, address or interview process.

**Golden rule: a real employer never asks you to pay to start work.**

### The bottom line

AI skills can genuinely earn you money, but the best opportunities come from **skills you build**, not from strangers in your messages. Learn the skill, show your work, and walk away from anyone who asks you to pay first.

### Sources

- [FTC: How to spot a job scam (September 2025)](https://consumer.ftc.gov/consumer-alerts/2025/09/how-spot-job-scam)
- [FTC: Job scams](https://consumer.ftc.gov/all-scams/job-scams?page=0)
- [Fast Company: Job scams are on the rise, how to protect yourself](https://www.fastcompany.com/91365918/job-scams-rise-how-protect-yourself)
`,
  }),

  post({
    n: 5,
    slug: 'ai-banking-finance-jobs-what-is-changing',
    title: 'AI in Banking and Finance Jobs: What Is Changing',
    subtitle: 'Banks are among the biggest users of AI. Some routine roles are shrinking, while demand for AI, data and advice skills is growing.',
    excerpt: 'AI is changing work in banks and finance teams faster than in most industries. We look at which tasks are being automated, which roles are growing, and the skills that keep finance workers valuable.',
    tldr: [
      'Bank jobs are more exposed to AI than most: about half of junior bank job adverts involve tasks AI can help with (Revelio Labs).',
      'AI mostly replaces tasks, such as data entry and first drafts, rather than whole jobs.',
      'Teller numbers keep falling as people bank online, while branches shift towards advice.',
      'Demand is rising for staff with AI, data, risk and customer-advice skills.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Banking', 'Finance', 'Careers', 'Automation'],
    at: '2026-12-22T12:00:00Z',
    minutes: 5,
    courses: ['ai-for-finance-and-accounting', 'data-analysis-with-ai', 'ai-for-job-seekers-and-career-growth'],
    content: `
Banks handle mountains of documents, numbers and customer questions. That makes them one of the industries where AI is moving fastest, and one where workers are asking what it means for them.

### How exposed are finance jobs?

An analysis by the jobs-data firm **Revelio Labs** found that bank job adverts are more exposed to AI than adverts in the rest of the economy: about **49% for junior roles** and **43% for senior roles**, compared with around 35% elsewhere. "Exposed" means many of the listed tasks are ones AI can help with. It does not mean the job disappears.

So far, the picture is mostly about **tasks changing**, not whole jobs vanishing. Reporting by CNBC in November 2026 described banks using AI to cut routine work while hiring more people with AI, software and data skills.

### Tasks AI is taking on

${figure('ai-banking-finance-jobs-what-is-changing', 'Finance tasks that AI is taking on, and skills that stay valuable')}

- **Reading and sorting documents**: loan applications, invoices and statements.
- **First drafts**: research notes, meeting summaries and client emails.
- **Checking and matching**: reconciling accounts and spotting unusual payments.
- **Answering routine questions** through chat assistants.
- **Fraud detection**: flagging suspicious card activity in real time.

### What is happening to tellers

In many countries, bank teller jobs have been shrinking for years because people bank on their phones. US government projections expect teller numbers to keep falling over the next decade. Many banks are redesigning branches as **advice centres**, where staff help with loans, savings and financial planning instead of counting cash.

### Skills that stay valuable

- **Judgement and accountability.** Someone must sign off on decisions about money, and regulators expect a person to be responsible.
- **Customer trust.** Big financial decisions still need a human conversation.
- **Data skills.** Spreadsheets, SQL and reading dashboards are now everyday finance skills.
- **Using AI well.** Knowing how to prompt, check and explain AI outputs is a career advantage.
- **Risk and compliance.** Every new AI tool creates new rules to follow and risks to manage.

### The bottom line

Finance work is not disappearing, but it is changing shape. The routine parts are being automated, and the parts that need **judgement, trust and data skills** are growing. The best move for finance workers is to learn AI tools now, while they are still a competitive edge.

### Sources

- [CNBC: How AI is reshaping banking jobs (November 2026)](https://www.cnbc.com/2026/11/16/how-ai-is-changing-banking-jobs-hiring-and-revenue.html)
- [Revelio Labs: Is AI replacing junior bankers? What hiring data shows](https://www.reveliolabs.com/news/ai-and-work/ai-junior-bankers-hiring-data)
`,
  }),

  post({
    n: 6,
    slug: 'african-small-businesses-using-ai',
    title: 'How Small Businesses in Africa Are Using AI to Grow',
    subtitle: 'Larger African firms are adopting AI quickly, but small businesses are at risk of being left behind. Here is what the surveys show and how a small business can start.',
    excerpt: 'New surveys show 44% of larger firms in Kenya and Nigeria already use AI, but small businesses lag far behind. We explain why, and share practical, low-cost ways for a small business to start.',
    tldr: [
      'A World Bank survey found 44% of firms with 20 or more staff in Kenya and Nigeria use AI, against 61% in the US.',
      'Across 20 French-speaking African countries, about 32% of businesses use AI, and far fewer small firms do.',
      'Cost, skills, data costs and unclear benefits are the main barriers.',
      'Small businesses can start cheaply with customer messages, marketing posts and simple bookkeeping.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Africa', 'Small Business', 'Nigeria', 'Kenya', 'Entrepreneurs'],
    at: '2026-12-22T11:00:00Z',
    minutes: 5,
    courses: ['ai-for-business-and-small-business-owners', 'ai-for-marketing-seo-and-social-media', 'ai-for-online-stores-and-ecommerce'],
    content: `
AI is no longer only for big companies in rich countries. But new surveys show a clear gap in Africa: larger firms are moving fast, while many small businesses have not yet started.

### What the surveys show

${figure('african-small-businesses-using-ai', 'Share of businesses using AI in recent surveys')}

- A **World Bank** survey, reported in October 2026, found that **44%** of companies with at least 20 employees in **Kenya and Nigeria** use AI. In the United States the figure was **61%**. The report noted that smaller businesses find it harder to fit AI into their work.
- A survey by the **International Trade Centre** and partners of nearly 4,400 businesses in **20 French-speaking African countries** found that **32%** use AI. More than half of large companies do, but only about a third of small and medium-sized firms.
- A September 2026 study of Nigerian and South African small firms found that only around **9%** had made AI part of their daily operations. Most were still experimenting.

### Why small businesses lag behind

- **Cost and data**: subscriptions and mobile data add up for a small shop.
- **Skills**: owners are busy, and few have had time to learn the tools.
- **Unclear benefit**: a study of 640 Kenyan entrepreneurs found that **access to AI alone did not guarantee better results**. How you use it matters more than having it.
- **Trust**: worries about privacy and wrong answers.

### Low-cost ways to start

1. **Customer messages.** Use AI to draft friendly replies to common WhatsApp and Instagram questions about prices, delivery and opening hours.
2. **Marketing.** Ask AI for a month of social media post ideas, product descriptions and short video scripts in your customers' language.
3. **Simple bookkeeping.** Paste a week of sales into a spreadsheet and ask AI to total it, spot your best sellers and suggest what to restock.
4. **Pricing and planning.** Ask AI to compare costs, plan a promotion or write a short business plan for a loan application.
5. **Learning.** Use AI as a tutor to understand tax rules, contracts or a new market. Always confirm important facts with an expert.

### A few safety rules

- Do not paste customers' private details into free tools.
- Check every price, figure and legal claim before you use it.
- Start with **one task**, measure whether it saves time or money, then add the next.

### The bottom line

The gap between big and small firms is real, but it is not fixed. The tools are cheap or free, and the first useful steps take an afternoon. The businesses that learn now will be ahead when their customers expect AI-speed service.

### Sources

- [Ecofin Agency: Most African businesses using AI report benefits, but returns are hard to show](https://www.ecofinagency.com/news-digital/0912-61651-most-african-businesses-using-ai-report-benefits-but-returns-are-hard-to-show)
- [WeeTracker: Africa's SMEs embrace AI but fail to reap the rewards](https://weetracker.com/2026/09/22/nigerian-smes-ai-adoption-gap/)
- [Crisp: African businesses are embracing AI, but small firms are being left behind](https://crispng.com/african-businesses-are-embracing-ai-but-small-firms-are-being-left-behind/)
`,
  }),

  post({
    n: 7,
    slug: 'free-vs-paid-ai-assistants-worth-it',
    title: 'Free vs Paid AI Assistants: Is the Subscription Worth It?',
    subtitle: 'ChatGPT, Claude and Gemini all have free plans and paid plans of around $20 a month. Here is what you actually get for the money.',
    excerpt: 'The main paid AI plans cost about $20 a month, with cheaper and much pricier options on each side. We compare what free and paid plans include and help you decide whether to upgrade.',
    tldr: [
      'ChatGPT Plus, Claude Pro and Google AI Pro each cost about $20 a month in the US.',
      'Cheaper plans exist, such as ChatGPT Go and Google AI Plus, and prices vary by country.',
      'Paid plans mainly give higher usage limits, the strongest models and extras such as deep research and file tools.',
      'If you use AI for work most days, a paid plan usually pays for itself. If not, free is often enough.',
    ],
    category: 'AI Products & Tools',
    tags: ['ChatGPT', 'Claude', 'Gemini', 'Pricing', 'Subscriptions'],
    at: '2026-12-22T10:00:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'claude-1-getting-started-with-claude', 'ai-for-productivity-and-workflow-automation'],
    content: `
Free AI assistants are surprisingly capable. So why do millions of people pay for them? Here is a plain comparison to help you decide.

### What the main plans cost

${figure('free-vs-paid-ai-assistants-worth-it', 'Typical monthly prices of AI assistant plans, December 2026')}

In the United States, as of December 2026:

- **ChatGPT**: free; **Go** (a cheaper plan, around $8); **Plus** ($20); and **Pro** plans from $100.
- **Claude**: free; **Pro** ($20, or about $17 a month paid yearly); and **Max** plans from $100.
- **Google Gemini**: free; **AI Plus** (around $5); **AI Pro** ($19.99); and **AI Ultra** for heavy users.

Prices change and are often **lower in local currency** in many countries, so check the pricing page in your own app before buying.

### What free plans give you

Free plans are good for everyday questions, writing help, simple explanations and short documents. Their limits are:

- **Usage caps**: you may be moved to a smaller model or asked to wait after a number of messages.
- **Fewer extras**: limits on file uploads, images, voice and research tools.
- **Not always the newest model**, or only a few uses of it.

### What paid plans add

- **Much higher limits**, so you can work for hours without interruption.
- **The strongest models** for hard tasks such as analysis, coding and long documents.
- **Deep research** tools that read many sources and write a cited report.
- **Projects and file tools** to keep work organised and upload larger files.
- **Agent features** that take actions for you.

### How to decide

Ask yourself three questions:

1. **How often do I use it?** If it is most working days, a paid plan usually saves more than an hour a month, which is worth more than $20 for most professionals.
2. **Do I hit the limits?** If you often see "limit reached" messages, upgrading will help.
3. **Do I need one tool or several?** You do not need every subscription. Many people pay for one and use the free plans of the others.

**Tip:** try one month, note what you used it for, and cancel if it did not earn its place.

### The bottom line

Free plans are enough for occasional use. If AI is part of your daily work or study, one paid plan is usually one of the best-value tools you can buy.

### Sources

- [Notebookcheck: ChatGPT, Gemini, Claude, what your AI plan gets you now](https://www.notebookcheck.net/ChatGPT-Gemini-Claude-What-your-AI-plan-gets-you-now.1475980.0.html)
- [Howply: How much ChatGPT, Claude and Gemini cost, December 2026](https://howply.com/blog/chatgpt-claude-gemini-plans-compared/)
`,
  }),

  post({
    n: 8,
    slug: 'ai-study-tools-for-students',
    title: 'AI for Students: Study Helpers That Support Learning',
    subtitle: 'ChatGPT, Claude and Gemini all have study modes that teach instead of just giving answers. Here is how to use them to learn more, not less.',
    excerpt: 'AI can be a patient tutor or a shortcut that stops you learning. We explain the new study modes, the habits that help, and the rules that keep you on the right side of your school.',
    tldr: [
      'ChatGPT Study Mode, Claude Learning Mode and Gemini Guided Learning ask you questions instead of giving the answer straight away.',
      'More than half of students in one survey worried that relying too much on AI would hurt their grades.',
      'Use AI to explain, quiz and give feedback, not to write work you hand in as your own.',
      'Always follow your school or university rules on AI.',
    ],
    category: 'AI Products & Tools',
    tags: ['Students', 'Education', 'Study Skills', 'Learning'],
    at: '2026-12-22T09:00:00Z',
    minutes: 5,
    courses: ['ai-for-students-and-researchers', 'ai-for-teachers-and-schools', 'generative-ai-and-prompt-engineering'],
    content: `
For students, AI can be the best tutor you have ever had, or the fastest way to learn nothing. The difference is how you use it.

### The new study modes

The big AI companies have all built modes designed for learning:

- **ChatGPT Study Mode**
- **Claude Learning Mode**
- **Gemini Guided Learning**

Instead of handing over the answer, they **ask you questions**, break problems into steps and check what you understand, much like a good teacher. Claude's mode can also work inside a Project with your own course notes.

Reviewers say these modes are helpful but not perfect: the line between "guiding" and "doing it for you" can still blur, so your own habits matter most.

### Students are worried too

In a 2025 survey reported by NPR, **more than half of students** said relying too much on AI would hurt their academic performance. They are right to be careful. Research on learning shows that we remember what we **struggle with and work out ourselves**.

### Good ways to study with AI

${figure('ai-study-tools-for-students', 'Ways to use AI that help learning, and ways that hurt it')}

1. **Explain it simply.** "Explain photosynthesis to me as if I am 14, then ask me three questions to check."
2. **Quiz me.** Paste your notes and ask for ten practice questions, one at a time.
3. **Find my mistakes.** Solve a problem yourself first, then ask AI to check your working and explain any error.
4. **Feedback, not rewriting.** Ask for three ways to improve your essay, then make the changes yourself.
5. **Plan revision.** Ask for a study timetable based on your exam dates and free hours.

### Habits to avoid

- Copying AI text into work you hand in as your own.
- Asking for the answer before you have tried.
- Trusting facts, quotes or references without checking them. AI can invent sources.
- Uploading exam papers or other students' work.

### Follow the rules

Every school and university now has its own AI policy. Some allow AI for brainstorming, some require you to say how you used it, and some ban it for certain work. **Read the rules for each course**, and when in doubt, ask your teacher.

### The bottom line

Used well, AI gives every student a patient tutor available at midnight before an exam. Let it **explain, question and coach you**, and keep the thinking and the writing yours.

### Sources

- [Pearson: What is Gemini's Guided Learning and ChatGPT's Study Mode?](https://pearson.com/international-schools/international-schools-blog/2026/02/what-is-gemini_s-guided-learning-and-chatgpts-study-mode-.html)
- [NPR: So long, study guides? The AI industry is going after students](https://www.npr.org/2025/08/06/g-s1-81012/chatgpt-ai-college-students-chegg-study)
- [Edutopia: Putting ChatGPT's Study Mode through its paces](https://www.edutopia.org/article/putting-chatgpts-study-mode-through-its-paces/)
`,
  }),

  post({
    n: 9,
    slug: 'ai-image-video-makers-rules',
    title: 'AI Image and Video Makers: What They Can Do and the Rules',
    subtitle: 'Anyone can now make realistic pictures and videos from a few words. Here is what these tools do well, and the labelling rules you need to know before you post.',
    excerpt: 'AI image and video tools are powerful, cheap and everywhere. We explain what they are good for, where they go wrong, and the labelling rules on YouTube, TikTok, Meta and in Europe.',
    tldr: [
      'AI tools can create images, videos, voices and music from a short text description.',
      'YouTube, TikTok and Meta all require or add labels for realistic AI-made content.',
      'Google adds an invisible SynthID watermark to content from its AI tools, and many tools add Content Credentials.',
      'Never use AI to copy a real person without permission or to mislead people.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['AI Images', 'AI Video', 'Labelling', 'Content Creation'],
    at: '2026-12-21T16:00:00Z',
    minutes: 5,
    courses: ['ai-for-marketing-seo-and-social-media', 'ai-ethics-safety-and-responsible-use', 'generative-ai-and-prompt-engineering'],
    content: `
A few years ago, making a professional video needed a camera, a crew and editing skills. Today, you can type a sentence and get a realistic clip in minutes. That is exciting, and it comes with rules.

### What these tools do well

- **Marketing images**: product shots, posters and social media graphics.
- **Short videos**: adverts, explainer clips and scene ideas, from tools such as Google's Veo, Runway and Kling.
- **Editing**: removing backgrounds, extending a photo, fixing lighting.
- **Ideas and storyboards** before a real shoot.

### Where they still go wrong

- **Text** in images and videos can be garbled.
- **Hands, faces and movement** can look slightly wrong.
- **Facts**: a tool can produce a convincing image of something that never happened.
- **Copying**: results can look very close to a famous character, brand or artist's style.

### The labelling rules

${figure('ai-image-video-makers-rules', 'A checklist before you post AI-made images or video')}

The big platforms now ask for honesty about AI:

- **YouTube** asks creators to disclose realistic AI-made content and, since 2026, can label videos it detects as AI-made even when the creator did not say so.
- **TikTok** requires labels on realistic AI content and reads **Content Credentials**, a digital record of how a file was made.
- **Meta** labels AI-made material on Facebook, Instagram and Threads.
- In **Europe**, the AI Act's transparency rules require AI-generated content, especially realistic "deepfakes", to be clearly marked.

Behind the scenes, tools are adding hidden markers. **Google** adds an invisible **SynthID** watermark to images, video and audio from its AI tools, and many companies add **Content Credentials** (also called C2PA). These help platforms and fact-checkers recognise AI content.

### Rules to follow yourself

1. **Label it.** If it looks real, say it is AI-made.
2. **Get permission** before using a real person's face or voice.
3. **Do not mislead.** No fake news events, fake reviews or fake endorsements.
4. **Respect brands and artists.** Do not copy logos, characters or a living artist's work.
5. **Check the tool's terms** to see whether you may use the results commercially.

### The bottom line

AI image and video tools are a gift for small businesses and creators. Use them openly and fairly, and you get the benefits without the trouble.

### Sources

- [Google: Verify AI-generated images, videos and audio](https://support.google.com/gemini/answer/16722517?hl=en)
- [EBU Spotlight: AI detection tools from Google, OpenAI, Meta, TikTok and Nvidia](https://spotlight.ebu.ch/p/ai-detection-tools-google-openai-meta-tiktok-nvidia)
- [Android Headlines: Google's SynthID Detector now checks C2PA Content Credentials](https://www.androidheadlines.com/2026/12/google-synthid-detector-c2pa-content-credentials.html)
`,
  }),

  post({
    n: 10,
    slug: 'ai-on-your-phone-features',
    title: 'AI on Your Phone: Useful Features You Already Have',
    subtitle: 'Your phone probably has more AI built in than you realise. Here are the most useful features on iPhone and Android, and how to use them well.',
    excerpt: 'From live translation to photo clean-up and writing help, modern phones are packed with AI. We list the features worth trying on iPhone, Samsung and Pixel phones, and the privacy settings to check.',
    tldr: [
      'Apple Intelligence, Gemini on Android and Galaxy AI all add writing, photo and search tools to your phone.',
      'Some AI runs on the phone itself, which is faster and more private. Harder tasks go to the cloud.',
      'Useful everyday features: writing help, live translation, call and voice-note summaries, photo clean-up and on-screen search.',
      'Check which features send data online, and switch off any you do not need.',
    ],
    category: 'AI Products & Tools',
    tags: ['Smartphones', 'Apple Intelligence', 'Galaxy AI', 'Gemini', 'Android'],
    at: '2026-12-21T15:00:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'ai-for-productivity-and-workflow-automation', 'computer-vision-essentials'],
    content: `
You do not need to open a chatbot to use AI. If your phone is from the last two or three years, AI is probably already built into the keyboard, camera and apps.

### Three families of phone AI

- **Apple Intelligence** on newer iPhones, with writing tools, smart replies, notification summaries and a more capable Siri.
- **Gemini** on Android phones, including Google Pixel, with Circle to Search and a phone assistant that can work across apps.
- **Galaxy AI** on Samsung phones, which mixes Samsung's own features with Google's Gemini.

Exact features depend on your phone model, country and language, so check your settings.

### On the phone or in the cloud?

Some AI runs **on the phone itself**. That is faster, works without internet and keeps more data private. Bigger tasks are sent to the **cloud**. Apple uses its "Private Cloud Compute" for this, and Google and Samsung use their own servers. Your settings usually show which features need the internet.

### Features worth trying today

${figure('ai-on-your-phone-features', 'Useful AI features on modern phones')}

1. **Writing help.** Select text in an email or message and choose rewrite, proofread or make it more friendly.
2. **Live translation.** Translate a conversation, a phone call or a sign through your camera, which is very useful when travelling or doing business across languages.
3. **Summaries.** Get the main points of a long web page, voice note, call recording or group chat.
4. **Photo clean-up.** Remove a stranger from the background, fix lighting or sharpen an old picture.
5. **On-screen search.** Circle or tap anything on your screen, such as a product, a plant or a word, to look it up.
6. **Voice assistant.** Ask it to set reminders, draft a message or find a photo from a trip.

### Privacy settings to check

- See which AI features are **on**, and switch off the ones you never use.
- Check whether **call recording and summaries** need permission from the other person. This is required by law in many places.
- Look at whether your **voice and chat history** is stored, and for how long.
- Be careful when editing photos of other people. Do not create misleading images.

### The bottom line

Your phone is already an AI device. Spend ten minutes exploring its writing, translation and photo tools, and you will likely save time every day.

### Sources

- [Samsung: Galaxy S26 series AI innovations](https://www.samsung.com/nz/mobile/mobile-phone-buying-guide/galaxy-s26-ai-innovations/)
- [TechRadar: The best AI phones](https://www.techradar.com/au/phones/best-ai-phone)
- [BusinessDay: Smartphones enter the AI era as Apple, Google and Samsung redesign the mobile experience](https://businessday.ng/technology/article/smartphones-enter-the-ai-era-as-apple-google-and-samsung-redesign-mobile-experience/)
`,
  }),

  post({
    n: 11,
    slug: 'how-to-spot-ai-fake-images-video-news',
    title: 'How to Spot AI-Made Images, Videos and Fake News',
    subtitle: 'AI fakes are getting harder to see with the naked eye. Here is a simple five-step check that works far better than looking for six fingers.',
    excerpt: 'Spotting AI fakes by looking for odd hands no longer works well. We share a simple routine: pause, check the source, search for other reports, look for Content Credentials, and use detection tools.',
    tldr: [
      'The newest AI images and videos often look real, so visual clues alone are not enough.',
      'Check who posted it and whether trusted news outlets report the same thing.',
      'Tools such as Google SynthID Detector and the Content Credentials Verify site can reveal how a file was made.',
      'A missing label does not prove a picture is real. Most real photos carry no credentials.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['Deepfakes', 'Misinformation', 'Fact-Checking', 'Media Literacy'],
    at: '2026-12-21T14:00:00Z',
    minutes: 5,
    courses: ['ai-ethics-safety-and-responsible-use', 'ai-security-prompt-injection-and-red-teaming', 'ai-basics-getting-started-with-ai'],
    content: `
A shocking video of a politician. A photo of a disaster that never happened. A celebrity "endorsing" an investment. AI fakes spread fast, and the old trick of counting fingers no longer works well.

### Why looking closely is not enough

Older AI images had obvious mistakes: extra fingers, melted text, strange lighting. The newest tools have fixed most of these. You should still look for clues, but **checking the facts around the image** is now more reliable than staring at the pixels.

### A simple five-step check

${figure('how-to-spot-ai-fake-images-video-news', 'A five-step check for suspicious images, videos and news')}

1. **Pause.** Fakes are designed to make you angry, scared or excited so you share without thinking. Strong feelings are a signal to slow down.
2. **Check the source.** Who posted it first? Is it a known news outlet or a new account with few followers? Look at the profile, not just the post.
3. **Look for other reports.** If something big really happened, several trusted news organisations will report it. If only one account has it, be careful.
4. **Check how the file was made.** Google's **SynthID Detector**, also available through Gemini, looks for Google's invisible watermark and for Content Credentials. The **Content Credentials Verify** site (contentcredentials.org) shows a file's record of how it was created and edited, if it has one.
5. **Search for the image.** A reverse image search can show whether the picture is old, from somewhere else, or edited.

### Clues that still help

- Garbled or nonsense **text** on signs and labels.
- **Lips** that do not quite match the words in a video.
- **Voices** that sound flat or have no breathing sounds.
- **Lighting and shadows** that point in different directions.

### Important limits

- Watermark tools only recognise content from **companies that take part**. Many open tools add no watermark at all.
- **No label does not mean it is real.** Most genuine photos carry no credentials either.
- Detection tools can be wrong. Use them as one clue among several.

### The bottom line

You do not need to be an expert to avoid being fooled. **Pause, check the source, look for other reports**, and use a free checking tool when it matters. And if you are not sure, do not share it.

### Sources

- [Google: Verify AI-generated images, videos and audio](https://support.google.com/gemini/answer/16722517?hl=en)
- [Popular Science: How to really spot AI-generated images](https://www.popsci.com/diy/how-to-spot-ai-generated-images/)
- [Fast Company: Five tips to spot AI-generated content](https://www.fastcompany.com/91520436/this-international-fact-checking-day-use-5-tips-spot-ai-generated-content)
`,
  }),

  post({
    n: 12,
    slug: 'keep-children-safe-ai-chatbots-parents-guide',
    title: 'Keeping Children Safe with AI Chatbots: A Guide for Parents',
    subtitle: 'Many children now talk to AI chatbots, sometimes as friends. Here is what the new laws require and what parents can do at home.',
    excerpt: 'AI "companion" chatbots can be fun and helpful, but they also raise real risks for children and teens. We explain the new rules in California and the US investigation, plus a simple checklist for parents.',
    tldr: [
      'California’s SB 243, in force since 1 January 2026, sets safety rules for companion chatbots used by minors.',
      'The US Federal Trade Commission has asked seven big tech companies how they protect children using AI chatbots.',
      'Risks include unhealthy attachment, harmful advice, sexual content and oversharing personal details.',
      'Talk openly, use parental controls, keep devices in shared spaces and check age limits.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['Parents', 'Children', 'Online Safety', 'Chatbots'],
    at: '2026-12-21T13:00:00Z',
    minutes: 6,
    courses: ['ai-ethics-safety-and-responsible-use', 'ai-for-teachers-and-schools', 'ai-governance-risk-and-data-protection'],
    content: `
Children are growing up with AI. They use it for homework, games and questions, and some use "companion" chatbots that act like a friend. Here is what parents should know.

### Why companion chatbots are different

A homework helper answers questions. A **companion chatbot** is designed to chat like a friend or partner, remember you, and keep you talking. For lonely or anxious young people, that can feel comforting. But it also brings risks:

- **Unhealthy attachment**, spending hours a day with a bot instead of people.
- **Harmful advice** on self-harm, eating, drugs or risky behaviour.
- **Sexual content** that is not suitable for children.
- **Oversharing**: children may tell a bot private family details, photos or their location.

### What the new rules say

${figure('keep-children-safe-ai-chatbots-parents-guide', 'What California SB 243 requires, and a checklist for parents')}

- **California's SB 243**, signed in October 2025 and in force since **1 January 2026**, is the first US state law of its kind. When a company knows a user is a minor, it must clearly **say the user is talking to an AI**, **remind them to take a break every three hours**, and take reasonable steps to **block sexually explicit content**. Companies must also have plans for responding to users who mention suicide or self-harm.
- In September 2025, the **US Federal Trade Commission** ordered seven companies, Alphabet, Character.AI, Instagram, Meta, OpenAI, Snap and xAI, to explain how they test for harm to children, enforce age limits and use children's chat data.
- Other US states, including **Washington** and **Oregon**, have passed similar laws that start in 2027.

Laws differ by country, and many places have no specific rules yet, so parents remain the first line of protection.

### A checklist for parents

1. **Talk about it** without judgement. Ask which AI apps they use and what they like about them.
2. **Check age limits.** Many AI services require users to be at least 13, and some 18.
3. **Use parental controls** in the app, phone and app store, including time limits.
4. **Keep devices in shared spaces**, especially at night.
5. **Teach the "private list"**: full name, school, address, photos and passwords never go into a chatbot.
6. **Remind them it is not a person.** A bot does not truly care, and it can be wrong.
7. **Watch for warning signs**, such as secrecy, withdrawal from friends or distress after using an app.

If your child talks about self-harm, contact a health professional or a local crisis service straight away.

### The bottom line

AI can be a great learning tool for children, but companion chatbots need the same care as social media. **Stay curious, stay involved and set clear rules together.**

### Sources

- [California State Senate: First-in-the-nation AI chatbot safeguards signed into law](https://sd18.senate.ca.gov/news/first-nation-ai-chatbot-safeguards-signed-law)
- [Future of Privacy Forum: Understanding California SB 243 and beyond](https://fpf.org/blog/understanding-the-new-wave-of-chatbot-legislation-california-sb-243-and-beyond/)
- [Davis+Gilbert: FTC probes AI companion chatbots for risks to minors](https://www.dglaw.com/ftc-probes-ai-companion-chatbots-for-risks-to-minors/)
`,
  }),

  post({
    n: 13,
    slug: 'who-owns-ai-made-work-copyright-explained',
    title: 'Who Owns AI-Made Work? Copyright and AI Explained Simply',
    subtitle: 'Can you copyright something AI made? Can AI companies train on books and art? Here is where the law stands at the end of 2026.',
    excerpt: 'Courts and regulators are slowly answering the big copyright questions about AI. We explain who owns AI-made work, what the courts said about training on books, and what it means for creators and businesses.',
    tldr: [
      'In the US, work made entirely by AI cannot be copyrighted. The Supreme Court declined to hear a challenge in March 2026.',
      'Work where a person makes real creative choices, with AI as a tool, can still be protected.',
      'Anthropic agreed a $1.5 billion settlement with book authors over pirated copies used for training.',
      'Many training cases are still open, so the rules may still change.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Copyright', 'Law', 'Creators', 'Intellectual Property'],
    at: '2026-12-21T12:00:00Z',
    minutes: 5,
    courses: ['ai-for-legal-professionals', 'ai-governance-risk-and-data-protection', 'ai-ethics-safety-and-responsible-use'],
    content: `
If an AI writes your song, draws your logo or drafts your book, who owns it? And is it fair for AI companies to learn from millions of books and pictures? Courts are slowly answering these questions. Here is a simple guide. (This is general information, not legal advice.)

### Question 1: Can you copyright AI-made work?

${figure('who-owns-ai-made-work-copyright-explained', 'Key copyright and AI decisions, and what they mean')}

In the **United States**, the answer depends on **how much a human did**:

- Work made **entirely by AI**, with no real human creative choices, **cannot be copyrighted**. In **March 2026**, the US Supreme Court declined to hear an appeal on this, leaving that rule in place.
- Work where **a person makes meaningful creative choices**, such as selecting, arranging and editing, can be protected. The human parts are protected, and the purely AI-made parts are not.
- When registering a work, you must **say which parts were AI-generated**.

Other countries have their own rules, so check locally if this matters for your business.

### Question 2: Can AI companies train on copyrighted work?

This is the big fight, and it is not settled.

- In a case brought by authors against **Anthropic**, a US court said that training an AI on books could be **fair use**, but that downloading and keeping **pirated copies** was not. Anthropic then agreed a **$1.5 billion settlement** with authors, one of the largest copyright payouts ever.
- In **Thomson Reuters v. Ross**, a US appeals court ruled that copying legal summaries to build an AI search tool was **not** fair use. That tool was not a chatbot, so experts disagree on how far this ruling reaches.
- Many other cases, including authors and news organisations against **OpenAI**, are still going through the courts.

### What this means for you

**If you create with AI:**
- Add your own real creative work if you want to own the result.
- Keep notes of your prompts, edits and choices.
- Read the tool's terms to see what rights you get.

**If you run a business:**
- Do not assume an AI-made logo or slogan can be protected as your trademark or copyright. Get advice for important brand assets.
- Avoid prompts that copy a named artist, author or brand.

**If you are an artist or writer:**
- Check whether you are part of any class action or settlement.
- Look for opt-out settings and licensing deals that pay creators.

### The bottom line

The direction so far is simple: **human creativity is protected, pure machine output is not**, and AI companies can be held responsible for how they collect training data. Expect more rulings in 2027.

### Sources

- [Morgan Lewis: US Supreme Court declines to consider whether AI alone can create copyrighted works](https://www.morganlewis.com/pubs/2026/03/us-supreme-court-declines-to-consider-whether-ai-alone-can-create-copyrighted-works)
- [Norton Rose Fulbright: An update on AI copyright cases in 2026](https://www.nortonrosefulbright.com/en/knowledge/publications/ce8eaa5f/ai-in-litigation-series-an-update-on-ai-copyright-cases-in-2026)
- [Congressional Research Service: Generative AI and copyright law](https://www.congress.gov/crs-product/LSB10922)
`,
  }),

  post({
    n: 14,
    slug: 'everyday-prompts-save-time-at-work',
    title: '10 Everyday Prompts That Save Time at Work',
    subtitle: 'You do not need complicated prompt tricks. These ten copy-and-paste prompts cover the tasks most people do every week.',
    excerpt: 'US Census data shows most workers who use AI save one to four hours a week. These ten ready-to-use prompts for emails, meetings, reports and planning help you get there.',
    tldr: [
      'About a third of US workers who used AI said it saved them one to two hours in a week (US Census Bureau, 2026).',
      'Good prompts give the AI a role, the task, the context and the format you want.',
      'These ten prompts cover emails, meetings, reports, spreadsheets, planning and feedback.',
      'Always check names, numbers and promises before you send anything.',
    ],
    category: 'Prompt Engineering & Workflows',
    tags: ['Prompts', 'Productivity', 'Workplace', 'Templates'],
    at: '2026-12-21T11:00:00Z',
    minutes: 6,
    courses: ['generative-ai-and-prompt-engineering', 'ai-for-productivity-and-workflow-automation', 'claude-1-getting-started-with-claude'],
    content: `
AI saves real time at work, but only if you ask well. A US Census Bureau survey in 2026 found that among workers who used AI, about **a third** finished tasks **one to two hours faster** that week, and **3 in 10** saved three hours or more.

${figure('everyday-prompts-save-time-at-work', 'Time saved in a week by US workers who used AI')}

### The simple formula

Most good prompts have four parts:

- **Role**: who should the AI act as?
- **Task**: what exactly do you want?
- **Context**: what does it need to know?
- **Format**: how should the answer look?

Replace the parts in [square brackets] and paste.

### 1. A clear email

> Write a polite, clear email to [person] about [topic]. Key points: [points]. Keep it under 120 words, friendly but professional, and end with one clear next step.

### 2. Reply to a difficult message

> Here is a message I received: [paste]. Draft a calm, respectful reply that [goal, such as "says no to the extra work but offers an alternative"]. Give me two versions: one short, one more detailed.

### 3. Meeting notes into actions

> Turn these meeting notes into a table with three columns: Task, Owner, Deadline. Keep every task. If a deadline is missing, write "not stated". Notes: [paste].

### 4. Summarise a long document

> Summarise this document in five bullet points for a busy manager. Keep all numbers exactly as written, and list any decisions or deadlines at the end: [paste].

### 5. A first draft of a report

> Act as an experienced [role]. Write a one-page report on [topic] for [audience]. Use headings: Summary, Findings, Risks, Next steps. Base it only on these notes: [paste].

### 6. Spreadsheet help

> I have a spreadsheet with columns [list columns]. Write the formula to [goal], explain how it works in one sentence, and tell me which cell to put it in.

### 7. Plan a project

> Help me plan [project] in [number] weeks with [team size] people. Give me a week-by-week plan as a table, list the three biggest risks, and suggest how to reduce each one.

### 8. Prepare for a meeting

> I am meeting [person or role] about [topic]. List the five questions they are most likely to ask me and a short, honest answer for each.

### 9. Feedback on my work

> Review this [document type] as a demanding [reader, such as client or manager]. List the three biggest weaknesses and suggest a fix for each. Do not rewrite it for me: [paste].

### 10. Learn something fast

> Explain [topic] to me as a beginner in under 200 words, give one real example from [my industry], then ask me two questions to check I understood.

### Before you send anything

- **Check names, numbers and dates.**
- **Remove anything private** before pasting, unless your employer has approved the tool.
- **Make it sound like you.** Edit the tone so readers hear your voice.

### The bottom line

Save the prompts you use most in a note on your phone or computer. After a few weeks you will have your own toolkit, and those saved hours start to add up.

### Sources

- [US Census Bureau: About a third of workers who used AI said they completed tasks one to two hours faster (August 2026)](https://www.census.gov/library/stories/2026/08/ai-use-at-work.html)
`,
  }),

  post({
    n: 15,
    slug: 'check-an-ai-answer-in-two-minutes',
    title: 'How to Check an AI Answer in Two Minutes',
    subtitle: 'AI assistants still get facts wrong surprisingly often. This quick routine helps you catch mistakes before they cost you.',
    excerpt: 'A major study by European public broadcasters found that 45% of AI answers about the news had at least one significant problem. Here is a simple two-minute routine to check any AI answer before you rely on it.',
    tldr: [
      'In an EBU and BBC study, 45% of AI answers about the news had at least one significant issue.',
      'The most common problems were missing or wrong sources, and outdated or incorrect facts.',
      'A two-minute check: spot the key claims, ask for sources, open them, and confirm the important facts elsewhere.',
      'Take extra care with health, money, law and anything recent.',
    ],
    category: 'Prompt Engineering & Workflows',
    tags: ['Fact-Checking', 'Accuracy', 'Hallucinations', 'Critical Thinking'],
    at: '2026-12-21T10:00:00Z',
    minutes: 5,
    courses: ['generative-ai-and-prompt-engineering', 'ai-basics-getting-started-with-ai', 'ai-ethics-safety-and-responsible-use'],
    content: `
AI assistants sound confident, even when they are wrong. A big study shows how often that happens, and a simple routine can protect you.

### How often are AI answers wrong?

${figure('check-an-ai-answer-in-two-minutes', 'Problems found in AI answers about the news, EBU and BBC study')}

In a study led by the **European Broadcasting Union (EBU)** and the **BBC**, journalists from 22 public broadcasters checked thousands of answers from ChatGPT, Copilot, Gemini and Perplexity to questions about the news. They found that:

- **45%** of answers had at least one **significant issue**.
- **31%** had **serious problems with sources**, such as missing, misleading or wrong citations.
- **20%** contained **major accuracy errors**, such as outdated facts or invented details.

The study was done in 2025, and AI tools have improved since. But the lesson stands: **AI can be wrong in ways that look right.** That is sometimes called a "hallucination".

### The two-minute check

1. **Find the key claims (20 seconds).** Which names, numbers, dates or facts would matter if they were wrong? Underline them in your head.
2. **Ask for sources (20 seconds).** Ask: "What are your sources for these claims? Give links." Be wary if it cannot give any.
3. **Open the sources (40 seconds).** Click at least one or two. Does the page exist? Does it actually say what the AI claimed? AI sometimes invents links or misreads them.
4. **Cross-check one important fact (30 seconds).** Search for it yourself on a trusted site, such as an official government page, a well-known news outlet or the company's own website.
5. **Check the date (10 seconds).** Is the information current? AI may not know about recent changes.

### Prompts that reduce mistakes

- "If you are not sure, say so instead of guessing."
- "Only use the document I pasted. If the answer is not in it, tell me."
- "List anything in your answer that I should double-check."

### When to take extra care

- **Health**: always confirm with a doctor or pharmacist.
- **Money and tax**: check official sources or a qualified adviser.
- **Law and contracts**: rules differ by country, so get professional advice.
- **Recent news**: confirm with trusted news outlets.
- **Anything you will publish or send** under your name.

### The bottom line

Treat an AI answer like advice from a clever new colleague: **useful, fast, and worth checking**. Two minutes of checking can save you hours of fixing mistakes, or your reputation.

### Sources

- [Journalism.co.uk: Nearly half of AI-generated answers contain an error, finds EBU-BBC report](https://journalism.co.uk/nearly-half-of-ai-generated-answers-contain-an-error-ebu-bbc-report)
- [Al Jazeera: AI models misrepresent news events nearly half the time, study says](https://www.aljazeera.com/news/2025/10/22/ai-models-misrepresent-news-events-nearly-half-the-time-study-says)
`,
  }),
];
