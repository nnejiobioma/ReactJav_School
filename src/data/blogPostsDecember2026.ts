import type { BlogCategory, BlogPost } from '@/types';
import { ACADEMY_AUTHOR } from '@/lib/academyByline';

/**
 * Fifteen plain-English articles on AI news, jobs and products, written in December 2026.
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
  date: string;
  minutes: number;
  courses: string[];
};

const post = (d: Draft): BlogPost => ({
  id: `blog_dec2026_${String(d.n).padStart(2, '0')}`,
  slug: d.slug,
  telemetry_id: `SYS-DISPATCH-${String(d.n + 6).padStart(3, '0')}`,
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
  published_at: `${d.date}T08:00:00Z`,
  reading_time_minutes: d.minutes,
  is_featured: false,
  thumbnail_url: `/blog-images/${d.slug}-cover.svg`,
  related_course_slugs: d.courses,
});

const figure = (slug: string, caption: string) => `![${caption}](/blog-images/${slug}-figure.svg)`;

export const BLOG_POSTS_DECEMBER_2026: BlogPost[] = [
  post({
    n: 1,
    slug: 'how-nigerians-and-kenyans-use-ai-for-work',
    title: 'How People in Nigeria and Kenya Are Using AI to Work and Earn',
    subtitle: 'A large new survey shows AI is already part of daily life for millions of Africans. Here is what they use it for, and what still holds them back.',
    excerpt: 'Two in three connected adults in Kenya, Nigeria and South Africa now use AI every day, and most expect it to help them earn more. We look at how they use it and how you can do the same.',
    tldr: [
      'An Opera survey of about 68,000 people found 67% of connected adults in Kenya, Nigeria and South Africa use AI daily.',
      '63% expect AI to bring better pay or a better job within three years.',
      'In Nigeria about 6 in 10 AI users use it for work or business; in Kenya, more than half use it to look for jobs.',
      'The cost of mobile data is still the biggest barrier.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Africa', 'Nigeria', 'Kenya', 'Careers', 'Small Business'],
    date: '2026-12-20',
    minutes: 5,
    courses: ['freelancing-and-earning-with-ai-skills', 'ai-for-business-and-small-business-owners', 'ai-basics-getting-started-with-ai'],
    content: `
AI is often talked about as something happening in Silicon Valley. A new survey tells a different story: in parts of Africa, AI is already a daily habit.

The web browser company Opera asked about **68,000 people** across Africa how they use the mobile internet. The results for Kenya, Nigeria and South Africa stand out.

### The key numbers

${figure('how-nigerians-and-kenyans-use-ai-for-work', 'AI use among connected adults in Kenya, Nigeria and South Africa (Opera survey)')}

- **67%** of connected adults in the three countries use an AI tool every day.
- **63%** expect AI to help them earn more or find a better job within three years.
- In **Nigeria**, about **6 in 10** AI users said they use it for work or business.
- In **Kenya**, more than half of AI users use it to **search for jobs**.

"Connected" matters here: these are people who already use the internet on their phones. Many people in each country are still offline. But among those who are online, AI is not a novelty any more. It is a work tool.

### What people actually use it for

The most common uses are practical:

- **Writing**: drafting emails, proposals, CVs and social media posts, often in clear business English.
- **Learning**: getting a hard topic explained simply, or preparing for an exam.
- **Running a small business**: writing product descriptions, replying to customers, working out prices.
- **Finding work**: searching for jobs, tailoring a CV to an advert and practising interview answers.

For a trader in Lagos or a freelancer in Nairobi, saving an hour a day on writing and admin is real money.

### What holds people back

The biggest barrier in the survey was **the cost of mobile data**. AI chat apps, and especially voice and image features, can use a lot of data. Other barriers include patchy network coverage and not knowing which tools to trust.

A few habits help:

- Use AI over **Wi-Fi** where you can, and switch off auto-play video in apps.
- Prefer **text** over voice or image features when data is tight.
- Write **one clear, detailed request** instead of many short back-and-forth messages.

### How to turn AI use into income

Using AI every day is a good start. Earning from it needs one more step: **a skill people will pay for**. Some ideas that fit the survey's findings:

1. **Freelance writing and editing** with AI as your assistant, while you stay in charge of quality.
2. **Data annotation and AI training work**, where people check and improve AI answers for AI companies.
3. **Helping local businesses** set up AI for customer messages, menus, adverts and bookkeeping.
4. **Content creation** for social media, using AI for ideas, scripts and captions.

Whatever you choose, be honest with clients about how you use AI, and always check the facts it gives you.

### The bottom line

The survey shows that Africans are not waiting to be told AI is useful. Most connected adults already use it daily and expect it to improve their income. The next step is turning that habit into **skills that employers and clients recognise**.

### Sources

- [State of the Mobile Web Africa 2026 by Opera, via Techeconomy](https://techeconomy.ng/state-of-the-mobile-web-africa-2026-by-opera/)
`,
  }),

  post({
    n: 2,
    slug: 'ai-in-the-classroom-teachers-students-2026',
    title: 'AI in the Classroom: What Teachers and Students Are Really Doing',
    subtitle: 'Most teachers now use AI, but few have been shown how. Here is what the latest surveys say, and simple rules that work for schools.',
    excerpt: 'Around 6 in 10 US teachers use AI in their work, yet fewer than 1 in 5 have formal guidance. We explain what the surveys found and share practical rules for teachers, parents and students.',
    tldr: [
      'Gallup found 59% of US K-12 educators use AI, but only 18% have formal guidance on how to use it.',
      'In an NPR/Ipsos poll, 54% of teachers said AI makes it harder for students to learn critical thinking.',
      'Only about 27% of teens say a teacher has talked with them about AI.',
      'Clear rules about when AI is allowed, and showing the work, help more than bans.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Education', 'Teachers', 'Students', 'Schools'],
    date: '2026-12-19',
    minutes: 5,
    courses: ['ai-for-teachers-and-schools', 'ai-for-students-and-researchers', 'ai-ethics-safety-and-responsible-use'],
    content: `
AI has arrived in schools faster than most school rules. Teachers use it to plan lessons. Students use it for homework, sometimes openly and sometimes not. New surveys from the United States show where things stand.

### What the surveys found

${figure('ai-in-the-classroom-teachers-students-2026', 'Share of US K-12 educators who use AI, worry about critical thinking, and have guidance')}

- **59%** of US K-12 educators say they use AI in their work (Gallup).
- Only **18%** say they have received **formal guidance** on how to use it (Gallup).
- **54%** of teachers say AI makes it **harder for students to learn critical thinking** (NPR/Ipsos).
- Only about **4 in 10** teachers say their school offers AI training (NPR/Ipsos).
- Only about **27%** of teens say a teacher has talked with them about AI (Common Sense Media).

In short: teachers are using AI, they worry about what it does to learning, and most are working it out on their own.

### How teachers use AI

The most common uses save time on preparation:

- Drafting **lesson plans** and worksheets.
- Writing questions at **different difficulty levels** for the same topic.
- Giving **first-draft feedback** on writing, which the teacher then checks.
- Writing **letters to parents** and translating them.

Used like this, AI gives teachers time back for the part only they can do: working with students.

### The worry about thinking skills

The concern is simple. If a student asks AI to write the essay, they skip the thinking the essay was meant to practise. The grade looks fine, but the learning did not happen.

Many schools first reacted with bans. Bans are hard to enforce and do not teach students how to use a tool they will meet at work. A growing number of schools are moving to **clear rules** instead.

### Simple rules that work

For teachers:

- Say on every task whether AI is **not allowed**, **allowed for ideas only**, or **allowed with a note** explaining how it was used.
- Ask students to **show their process**: notes, drafts, or a short spoken explanation.
- Do more thinking work **in class**, where you can see it.

For students:

- Use AI as a **tutor, not a ghost-writer**: ask it to explain, quiz you, or check your reasoning.
- **Check facts**: AI can sound confident and still be wrong.
- Never paste in other people's **personal information**.

For parents:

- Ask your child to **show you** how they use AI for school. You will learn a lot.
- Ask the school what its AI rules are. If there are none, that is worth raising.

### The bottom line

AI is already in the classroom. The question is no longer whether students will use it but whether they learn to use it **well**. Schools that give teachers training and clear rules will get the benefits without losing the learning.

### Sources

- [Gallup: teachers and AI](https://news.gallup.com/)
- [NPR: teachers and AI poll](https://www.npr.org/)
- [Common Sense Media research](https://www.commonsensemedia.org/research)
`,
  }),

  post({
    n: 3,
    slug: 'ai-entry-level-jobs-what-the-data-shows',
    title: 'Is AI Taking Entry-Level Jobs? What the Data Actually Shows',
    subtitle: 'The picture is mixed: fewer junior roles in some offices, more in others. Here is what is really happening and how new graduates can respond.',
    excerpt: 'Headlines swing between "AI is killing junior jobs" and "AI is creating them". The surveys of late 2026 show both are partly true. We explain the numbers and what job seekers should do.',
    tldr: [
      'So far AI shows up mainly as slower hiring of junior staff, not mass layoffs.',
      'A Northeastern University survey found 26% of employers hiring fewer entry-level staff because of AI, and 7% hiring more.',
      'A Strada survey of employers already using AI found over 60% said AI had increased entry-level hiring, and 12% said it decreased it.',
      'Graduates who can show they use AI well, and check its work, have an edge.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Jobs', 'Graduates', 'Hiring', 'Careers'],
    date: '2026-12-18',
    minutes: 5,
    courses: ['ai-for-job-seekers-and-career-growth', 'ai-for-productivity-and-workflow-automation', 'ai-basics-getting-started-with-ai'],
    content: `
If you are finishing school or university, you have probably heard that AI is taking the jobs that used to be the first rung on the career ladder. Is that true? The honest answer from the latest data is: **partly, and it depends where you look**.

### Slower hiring, not mass layoffs

Most evidence so far points to one pattern. Companies are not firing large numbers of staff because of AI. Instead, some are **hiring fewer junior people**, because AI now handles some of the routine tasks that new starters used to learn on: summarising documents, first drafts, basic data entry and simple coding.

The labour-market analysts Burning Glass Institute estimated in November 2026 that the US has about **1.5 million fewer white-collar jobs** than the pre-AI trend would suggest. That is a slowdown in growth, not a collapse.

### Two surveys, two different answers

${figure('ai-entry-level-jobs-what-the-data-shows', 'Two employer surveys on whether AI changed entry-level hiring')}

- In a **Northeastern University** survey, **26%** of employers said AI had led them to hire **fewer** entry-level staff, and **7%** said **more**.
- In a **Strada** survey of employers that already use AI, **over 60%** said AI had **increased** their entry-level hiring, and **12%** said it had decreased it.

Why so different? The surveys asked different groups. Strada asked only employers already using AI, many of whom are growing and need people who can work with it. The bigger lesson is that **AI is changing what junior jobs look like**, not simply removing them.

### What has changed in junior roles

Employers increasingly expect new starters to:

- Use AI tools for **drafting, research and analysis** from day one.
- **Check** AI output for mistakes instead of trusting it.
- Take on work that used to come later, such as talking to customers or owning a small project, because the routine parts are faster.

In other words, the first rung of the ladder is still there, but it is **a bit higher**.

### What graduates can do now

1. **Learn the AI tools used in your field**, whether that is spreadsheets with AI, coding assistants or writing tools.
2. **Build proof**: a small portfolio of real work where AI helped, with notes on what you checked and fixed.
3. **Strengthen human skills**: clear writing, problem-solving and working with people. Employers still rank these highly.
4. **Look at growing sectors**: healthcare, energy, skilled trades and small businesses adopting AI are all hiring.
5. **Mention AI honestly** in applications and interviews: say what you used it for and what you did yourself.

### The bottom line

AI is not closing the door on new graduates, but it is changing what is behind it. The people who do best will treat AI as **a tool they are good at**, not a threat to hide from.

### Sources

- [Strada employer survey, via GlobeNewswire](https://www.globenewswire.com/)
- [Burning Glass Institute research](https://www.burningglassinstitute.org/)
- [Northeastern University news](https://news.northeastern.edu/)
`,
  }),

  post({
    n: 4,
    slug: 'ai-in-healthcare-2026-what-patients-should-know',
    title: 'AI in Healthcare in 2026: What Patients Should Know',
    subtitle: 'More than 1,700 AI-enabled medical devices are now approved in the US. Here is where AI is used in your care, and the questions worth asking.',
    excerpt: 'AI already helps read scans, write up notes and spot urgent cases. We explain where it is used, what the rules say, and how to use AI chatbots for health questions safely.',
    tldr: [
      'The US FDA list of AI-enabled medical devices reached 1,709 by September 2026.',
      'Most approved AI tools help read medical images such as X-rays, CT and MRI scans.',
      'AI "scribes" that write up appointment notes are spreading fast.',
      'AI chatbots can help you prepare questions, but a qualified professional should make medical decisions.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Healthcare', 'Medical AI', 'Patients', 'Regulation'],
    date: '2026-12-17',
    minutes: 5,
    courses: ['ai-for-healthcare-professionals', 'computer-vision-essentials', 'ai-ethics-safety-and-responsible-use'],
    content: `
If you have had a scan or a hospital appointment recently, there is a good chance AI played a small part in it. Here is a plain guide to where AI is used in healthcare today, and what it means for you.

### How common is it?

${figure('ai-in-healthcare-2026-what-patients-should-know', 'AI-enabled medical devices on the FDA list and common uses of AI in healthcare')}

The US Food and Drug Administration (FDA) keeps a public list of medical devices that use AI. By **September 2026** it had reached **1,709** devices, with **352** authorised in the 2026 US fiscal year alone.

Most of these tools work with **medical images**. That makes sense: AI is very good at spotting patterns in pictures.

### Where AI helps today

- **Reading scans**: AI highlights possible problems on X-rays, CT and MRI scans so a specialist can look closely. The specialist still makes the call.
- **Spotting urgent cases**: some tools flag scans that may show a stroke or bleeding, so they are read first.
- **Writing up notes**: "AI scribes" listen to an appointment (with your permission) and draft the notes. Doctors then check them. This lets the doctor look at you rather than a keyboard.
- **Admin**: booking, reminders and answering routine questions.

### What AI does not do

AI tools in hospitals are mostly **assistants**. They suggest; a qualified person decides. Approved devices are cleared for a specific job, such as finding one type of problem on one type of scan. They are not general "AI doctors".

### Using AI chatbots for health questions

Many people now ask chatbots about symptoms. Used carefully, this can help:

- **Good uses**: understanding a word in a letter from your doctor, preparing a list of questions before an appointment, learning about a condition you have been diagnosed with.
- **Risky uses**: deciding whether to take or stop a medicine, or deciding whether a symptom is serious enough to need care.

A simple rule: **if the answer would change what you do with your health, check with a professional.** In an emergency, call emergency services, not a chatbot.

Also think about **privacy**. Health information is very personal. Check what a chatbot does with your data before you share details.

### Questions worth asking your care team

- Was AI used in reading my scan or writing my notes?
- Who checked the result?
- How is my data stored and who can see it?

You have a right to ask, and good clinics will be happy to answer.

### The bottom line

AI in healthcare is mostly quiet, careful help behind the scenes, with humans still in charge. The growth is real, so it pays to understand it and to ask good questions.

### Sources

- [US FDA: AI-enabled medical devices list](https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices)
`,
  }),

  post({
    n: 5,
    slug: 'google-ftc-gemini-children-privacy-settlement',
    title: "Google Agrees to Pay $1 Billion Over Gemini and Children's Privacy",
    subtitle: "The US regulator says Google switched on its Gemini AI for children under 13 without proper parental consent. Here is what the deal means for families.",
    excerpt: "In a proposed record settlement, Google will pay $1 billion and give parents and schools new controls over its Gemini AI. We explain what happened and what parents can do now.",
    tldr: [
      "The US Federal Trade Commission (FTC) announced a proposed $1 billion settlement with Google on 16 December 2026.",
      "It is the largest penalty ever under COPPA, the US law that protects the data of children under 13.",
      "Parents and schools get an off switch, Search will work without Gemini, and children's Gemini data must be deleted unless parents agree.",
      "A judge must still approve the deal, and Google did not admit wrongdoing.",
    ],
    category: 'AI News & Frontier Models',
    tags: ['Google', 'Gemini', 'Privacy', 'Children', 'Regulation'],
    date: '2026-12-16',
    minutes: 4,
    courses: ['ai-governance-risk-and-data-protection', 'ai-ethics-safety-and-responsible-use', 'ai-for-teachers-and-schools'],
    content: `
On **16 December 2026**, the US Federal Trade Commission (FTC) announced that Google has agreed to pay **$1 billion** to settle claims that it broke a law protecting children's privacy. It is the biggest penalty of its kind ever, more than double the $400 million TikTok agreed to pay earlier in the year.

### What was the problem?

The FTC said Google turned on its **Gemini** AI assistant **by default** for children under 13 using Google accounts, including school accounts, without getting proper permission from parents first.

The law involved is **COPPA**, the Children's Online Privacy Protection Act. In simple terms, it says companies must get a parent's consent before collecting personal information from children under 13.

### What Google has agreed to do

${figure('google-ftc-gemini-children-privacy-settlement', 'What the proposed FTC order asks Google to do')}

Under the proposed order:

- Google pays **$1 billion**.
- Parents and schools get a clear **switch to turn Gemini on or off** for a child.
- Children can use **Google Search without being required to use Gemini** chat.
- Data Gemini collected from children must be **deleted** unless parents agree to keep it.

Google did **not admit** it broke the law, which is common in settlements like this. A **judge must approve** the deal before it takes effect.

### Why it matters beyond Google

This case sends a message to every company building AI into products children use: **"on by default" is risky** when the user might be a child. Expect other companies to review their own settings for young users.

It also shows that existing privacy laws already apply to AI. Regulators do not need brand-new AI laws to act.

### What parents and schools can do now

- **Check the settings** on your child's Google account (and other apps) for AI assistants, and decide whether they should be on.
- **Talk to your child** about what AI chatbots are, and that they should not share personal details with them.
- **Ask the school** which AI tools are switched on for students and what data they collect.
- Use **family controls** that let you see and manage what apps your child uses.

### The bottom line

AI assistants are being added to the apps children use every day. This settlement makes clear that companies must ask parents first. For families, it is a good moment to check what is switched on.

### Sources

- [FTC press release: Google to pay record $1 billion](https://www.ftc.gov/news-events/news/press-releases/2026/12/ftc-will-require-google-pay-record-1-billion-settle-charges-it-violated-childrens-privacy-law)
`,
  }),

  post({
    n: 6,
    slug: 'how-much-electricity-does-ai-use',
    title: 'How Much Electricity Does AI Really Use?',
    subtitle: 'Data centres could almost double their power use by 2030. We explain the numbers in plain terms, and what is being done about it.',
    excerpt: 'Every AI answer runs on a computer in a data centre somewhere. The International Energy Agency expects data centre electricity use to roughly double by 2030. Here is what that means.',
    tldr: [
      'Data centres used about 485 terawatt-hours (TWh) of electricity worldwide in 2025, according to the IEA.',
      'That could reach about 950 TWh by 2030, around 3% of all the electricity used in the world.',
      'AI-focused data centres are the fastest-growing part, up about 50% in 2025.',
      'More efficient chips and models, and cleaner power, are the main answers.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Energy', 'Data Centres', 'Climate', 'Infrastructure'],
    date: '2026-12-15',
    minutes: 4,
    courses: ['ai-basics-getting-started-with-ai', 'deploying-ai-apps-to-the-cloud-mlops-basics', 'ai-ethics-safety-and-responsible-use'],
    content: `
When you ask an AI chatbot a question, the work is done by powerful computers in a **data centre**: a large building full of servers that need electricity to run and to stay cool. As AI use grows, so does the power bill. How big is it really?

### The numbers

${figure('how-much-electricity-does-ai-use', 'Data centre electricity use worldwide in 2025 and 2030 (IEA estimate)')}

The **International Energy Agency (IEA)**, which tracks energy around the world, estimates:

- Data centres used about **485 TWh** of electricity in **2025**, up about 17% in a year.
- That could rise to about **950 TWh by 2030**.
- That would be roughly **3% of all the electricity** used worldwide.
- The part of data centres built **for AI** grew fastest, by about **50%** in 2025.

A terawatt-hour (TWh) is a billion kilowatt-hours. For a sense of scale, 950 TWh is more than many entire countries use in a year.

### Is that a lot?

It depends how you look at it.

- **Globally**, 3% is a modest share. Air conditioning, industry and electric cars are also growing fast.
- **Locally**, it can be a big deal. Data centres cluster in certain places, and one large site can use as much power as a city. That can strain local grids and raise questions about water for cooling.

### What is being done

- **Better chips**: each new generation of AI chips does more work per unit of electricity.
- **Smarter models**: smaller, efficient models can answer many everyday questions using far less computing power than the largest ones.
- **Cleaner power**: tech companies are signing deals for solar, wind, nuclear and battery storage.
- **Smarter placement**: building data centres where clean power and cooling are easier.

### What you can do

Your individual chatbot use is small. But for teams building AI products, choices add up:

- Use the **smallest model that does the job well**.
- **Cache** repeated answers instead of generating them again.
- Avoid running AI on tasks that a simple rule or search would handle.

### The bottom line

AI's electricity use is growing fast but is still a small slice of the world's total. The challenge is mostly local and about speed: building enough clean power, quickly enough, in the right places.

### Sources

- [International Energy Agency: Energy and AI](https://www.iea.org/reports/energy-and-ai)
`,
  }),

  post({
    n: 7,
    slug: 'ai-voice-clone-deepfake-scams-protect-your-family',
    title: 'AI Voice-Clone and Deepfake Scams: How to Protect Your Family',
    subtitle: 'Scammers can now copy a loved one\'s voice from a short clip. Here are the warning signs and the simple habits that stop them.',
    excerpt: 'The FBI received more than 22,000 complaints involving AI in 2025, with nearly $900 million lost. We explain the most common AI scams and the easy steps that protect you.',
    tldr: [
      'The FBI\'s 2025 crime report counted 22,364 complaints mentioning AI, with about $893 million in losses.',
      'Fake investment schemes were the biggest category, with about $632 million lost.',
      'People aged 60 and over lost about $352 million.',
      'A family safe word and a habit of hanging up and calling back stop most voice-clone scams.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['Scams', 'Deepfakes', 'Voice Cloning', 'Online Safety', 'Family'],
    date: '2026-12-14',
    minutes: 5,
    courses: ['ai-ethics-safety-and-responsible-use', 'ai-security-prompt-injection-and-red-teaming', 'ai-basics-getting-started-with-ai'],
    content: `
Imagine your phone rings. It is your son, and he sounds scared: he has been in an accident and needs money right now. The voice is exactly his. But it is not him. It is an AI copy, made from a few seconds of a video he posted online.

This is a **voice-clone scam**, and it is one of several AI-powered tricks criminals now use.

### How big is the problem?

${figure('ai-voice-clone-deepfake-scams-protect-your-family', 'AI-related fraud reported to the FBI in 2025')}

The FBI's Internet Crime Complaint Center (IC3) publishes an annual report. For **2025** it found:

- **22,364** complaints that mentioned AI.
- About **$893 million** in reported losses linked to AI.
- About **$632 million** lost to AI-linked **investment scams**, the largest category.
- People aged **60 and over** lost about **$352 million**.

And these are only the cases people reported. Many victims never do.

### The common AI scams

- **Voice clones**: a call from a "family member" in trouble who needs money urgently.
- **Deepfake videos**: a famous person or business leader appearing to promote an investment.
- **Fake investment platforms**: polished websites and chatbots that show you fake profits to get you to invest more.
- **Romance scams**: AI helps scammers write convincing messages and even make video calls with a fake face.
- **Fake boss requests**: an email or voice message from your "manager" asking for an urgent payment.

### The warning signs

- **Urgency**: you must act right now.
- **Secrecy**: do not tell anyone else.
- **Unusual payment**: gift cards, cryptocurrency, or a transfer to a new account.
- **Emotion**: fear, panic or excitement that pushes you to skip checking.

### Simple habits that protect you

1. **Agree a family safe word**: a word only your family knows. If a caller cannot say it, hang up.
2. **Hang up and call back** on a number you already have. Scammers cannot answer a call to your son's real phone.
3. **Slow down**. Real emergencies can wait five minutes for you to check.
4. **Never invest through a link** in an advert, message or video. Go to a regulated provider directly.
5. **Limit public voice and video** of yourself and your children where you can, and set social media to private.
6. **Talk to older relatives** about these scams. A two-minute chat can save their savings.

### If it happens to you

Stop sending money, contact your bank immediately, and report it to the police or your national fraud reporting service. Reporting helps others too.

### The bottom line

AI makes scams more convincing, but the defence is still simple: **pause, check, and call back**. A safe word costs nothing and works.

### Sources

- [FBI Internet Crime Complaint Center (IC3) annual reports](https://www.ic3.gov/)
`,
  }),

  post({
    n: 8,
    slug: 'new-ai-models-late-2026-explained',
    title: 'The New AI Models of Late 2026, Explained Simply',
    subtitle: 'Claude Opus 5.5, GPT-6 and the Gemini 4 family all arrived in the last few months. Here is what changed and how to choose.',
    excerpt: 'Anthropic, OpenAI and Google all released major AI models this autumn. We skip the jargon and explain what each one is good for, and how to pick the right tool.',
    tldr: [
      'Anthropic released Claude Opus 5.5 in September 2026: strong at hard work and cheaper than the model before it.',
      'OpenAI rolled out GPT-6 in ChatGPT in October 2026 with a new "Intelligent UI" that can build interactive answers.',
      'Google released its Gemini 4 family (Argon, Carbon, Neon) from September, and Gemini 4 Live for real-time voice in December.',
      'The best model is the one that does your task well: try two or three on your own real work.',
    ],
    category: 'AI Products & Tools',
    tags: ['Claude', 'ChatGPT', 'Gemini', 'AI Models', 'Comparisons'],
    date: '2026-12-13',
    minutes: 5,
    courses: ['intro-to-large-language-models-llm', 'claude-1-getting-started-with-claude', 'generative-ai-and-prompt-engineering'],
    content: `
Every few months the big AI companies release new models, each with a new name and big claims. If you find it hard to keep up, you are not alone. Here is a plain summary of the main releases of late 2026.

### First: what is a "model"?

A **model** is the AI "brain" behind a chatbot or app. The chatbot (like Claude, ChatGPT or Gemini) is the app you talk to; the model is the engine inside. Companies regularly swap in newer engines.

### Who released what

${figure('new-ai-models-late-2026-explained', 'The main AI models released by Anthropic, OpenAI and Google in late 2026')}

**Anthropic: Claude Opus 5.5 (September 2026)**

- Built for demanding everyday work: writing, analysis, coding and long tasks.
- Faster than the model it replaced and **cheaper** for developers to use.
- Anthropic's most capable model, **Claude Fable 5.2**, sits above it for the very hardest tasks.

**OpenAI: GPT-6 in ChatGPT (October 2026)**

- Rolled out to paid ChatGPT plans in October.
- Brings an **"Intelligent UI"**: instead of only text, ChatGPT can build interactive answers such as tables, charts and small tools inside the chat.

**Google: the Gemini 4 family (September to December 2026)**

- Several models with different sizes and speeds, named **Argon, Carbon and Neon**, released between September and November.
- **Gemini 4 Live** (December) focuses on real-time voice conversation and **live translation** in more than 70 languages.

### What actually changed for users

Across all three companies, the trends are similar:

- **Better at long tasks**: the models can work through bigger jobs with fewer mistakes.
- **More than text**: answers can include charts, files, apps and voice.
- **Cheaper to run**: prices for developers keep falling, so more apps add AI.
- **Agents**: models increasingly take actions, such as browsing or filling in forms, not just answering questions.

### How to choose

Benchmark scores rarely tell you which tool suits *your* work. A better test:

1. Pick **three real tasks** you do every week.
2. Try them in **two or three** chatbots.
3. Compare the results for **accuracy, clarity and time saved**.
4. Stick with the one that works, and re-test every few months.

Many people end up using more than one: for example, one for writing and coding, another for voice or translation.

### The bottom line

The names change fast, but the direction is steady: AI is getting more capable, cheaper and more practical. Learn the basics of using any good model well, and you can switch tools whenever a better one arrives.

### Sources

- [Anthropic: Claude Opus 5.5](https://www.anthropic.com/claude-opus-5-5)
- [OpenAI: GPT-6 for everyone](https://openai.com/index/gpt-6-for-everyone/)
- [Google: Gemini announcements](https://blog.google/products/gemini/)
`,
  }),

  post({
    n: 9,
    slug: 'open-weight-ai-models-explained',
    title: 'Open-Weight AI Models Explained: Free AI You Can Run Yourself',
    subtitle: 'Models such as DeepSeek, Qwen and Mistral can be downloaded and run on your own computers. Here is what that means and when it makes sense.',
    excerpt: 'Not all AI lives in a big company\'s cloud. Open-weight models can be downloaded, run privately and customised. We explain the pros, the cons and how to start.',
    tldr: [
      '"Open-weight" means the model itself can be downloaded and run on your own hardware.',
      'Popular families include DeepSeek, Qwen (from Alibaba), Mistral and Llama.',
      'Big benefits: privacy, control and no per-use fees. Big costs: setup and hardware.',
      'Many teams use both: closed models for the hardest tasks, open models for private or high-volume work.',
    ],
    category: 'AI Products & Tools',
    tags: ['Open-Weight Models', 'Open Source', 'Privacy', 'Self-Hosting'],
    date: '2026-12-12',
    minutes: 5,
    courses: ['running-and-fine-tuning-open-models', 'intro-to-large-language-models-llm', 'ai-governance-risk-and-data-protection'],
    content: `
When most people use AI, they use a chatbot run by a company in the cloud. But there is another option that has grown quickly: **open-weight models** that you can download and run yourself.

### What does "open-weight" mean?

An AI model is, at its heart, a very large file of numbers called **weights**. These numbers hold everything the model learned during training.

- With a **closed** model (like those behind Claude or ChatGPT), the weights stay with the company. You use the model through their app or service.
- With an **open-weight** model, the company **publishes the weights**. Anyone can download them and run the model on their own computer or server, subject to the licence.

Well-known open-weight families include **DeepSeek**, **Qwen** (from Alibaba), **Mistral** and **Llama** (from Meta). The best of them are now good enough for many everyday business tasks.

### Open vs closed at a glance

${figure('open-weight-ai-models-explained', 'Open-weight and closed AI models compared')}

### Why people choose open-weight models

- **Privacy**: your data never leaves your own systems. This matters for hospitals, law firms, banks and governments.
- **Control**: the model will not change or disappear because a company updated it.
- **Cost at scale**: no fee per question, which can save a lot when you run millions of requests.
- **Customising**: you can **fine-tune** the model on your own examples so it learns your style or subject.
- **Offline use**: smaller models can run on a laptop with no internet connection.

### The downsides

- **Setup**: you need some technical skill, or a partner who has it.
- **Hardware**: large models need powerful, expensive graphics chips. Small models run on ordinary laptops but are less capable.
- **Responsibility**: you are in charge of security, updates and safe use.
- **Top-end quality**: the very best closed models still tend to lead on the hardest tasks.

### How to try one

The easiest way to start is with a free desktop app that downloads and runs small open models for you. Pick a small model, ask it the same questions you ask your usual chatbot, and compare. You will quickly get a feel for what it can and cannot do.

Always **check the licence**. Some open-weight models have rules on commercial use.

### The bottom line

Open-weight models give you a private, controllable alternative to cloud AI. Many organisations now **mix both**: a closed model for the hardest problems, and an open model for private or high-volume work.

### Sources

- [Hugging Face: open model hub](https://huggingface.co/models)
`,
  }),

  post({
    n: 10,
    slug: 'ai-skills-employers-want-2026',
    title: 'The AI Skills Employers Want in 2026 (and How to Learn Them)',
    subtitle: 'You do not need to be a programmer to be valuable. Here are six AI skills, from beginner to advanced, that show up again and again in job adverts.',
    excerpt: 'AI and data skills are the fastest-growing skills in the world, according to the World Economic Forum. We list the six that matter most and a simple order to learn them in.',
    tldr: [
      'The World Economic Forum lists AI and big data as the fastest-growing skill area in the world.',
      'The most-requested skill is AI literacy: knowing what AI can do, and checking its answers.',
      'Clear prompting, data basics and simple automation are valuable in almost every job.',
      'Learn in order: use, prompt, data, automate, build, and always stay safe.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Skills', 'Careers', 'Learning', 'AI Literacy'],
    date: '2026-12-11',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'generative-ai-and-prompt-engineering', 'data-analysis-with-ai', 'no-code-ai-automation'],
    content: `
"AI skills" can sound like something only engineers need. In reality, most job adverts that mention AI are asking for something much simpler: people who can **use AI well and safely in their normal work**.

The World Economic Forum's Future of Jobs report lists **AI and big data** as the **fastest-growing skill area** in the world, and LinkedIn reports that AI literacy is one of the skills rising fastest on job profiles.

### Six skills, in the order to learn them

${figure('ai-skills-employers-want-2026', 'Six AI skills worth learning, from beginner to advanced')}

**1. AI literacy**

Knowing what AI is good at, where it makes mistakes, and how to **check its answers**. This is the foundation. Employers worry most about staff trusting AI output blindly.

**2. Clear prompting**

Asking AI for exactly what you need: giving it context, examples and the format you want. Good prompts turn a vague answer into a useful one. It is a writing skill more than a technical one.

**3. Data basics**

Many AI tasks involve data: sales figures, survey results, customer lists. Being comfortable with **spreadsheets**, then perhaps **SQL** and **Python**, lets you ask AI better questions about your data and check what it tells you.

**4. Automation**

Linking AI to the tools your team already uses, such as email, forms and spreadsheets, so routine work happens automatically. Many no-code tools make this possible without programming.

**5. Building with AI**

For more technical roles: connecting AI to company documents so it can answer questions about them (often called **RAG**), building **AI agents** that carry out tasks, and adding AI features to apps and websites.

**6. Safe and responsible use**

Protecting **private data**, spotting **bias**, and avoiding **security** risks such as tricked AI agents. This applies to every level.

### Human skills still matter

The same reports rank **analytical thinking**, **creativity**, **resilience** and **working with others** among the most important core skills. AI changes how you work; it does not replace judgement and people skills.

### How to show employers you have these skills

- Put **real examples** on your CV: "Used AI to cut weekly report time from 3 hours to 1, with manual checks."
- Keep a small **portfolio**: before-and-after examples, an automation you built, or a short project.
- Earn **certificates** from practical courses that include hands-on projects.

### The bottom line

You do not need to become an engineer. Start with AI literacy and prompting, add data and automation, and keep safety in mind. Those skills will help in almost any job.

### Sources

- [World Economic Forum: Future of Jobs Report 2025](https://www.weforum.org/publications/the-future-of-jobs-report-2025/)
`,
  }),

  post({
    n: 11,
    slug: 'ai-shopping-agents-first-holiday-season',
    title: "AI Shopping Agents Had Their First Holiday Season. Here's How It Went",
    subtitle: 'Shoppers used AI to research gifts far more than last year, but very few let an AI agent actually buy for them. Here is why.',
    excerpt: "Black Friday 2026 saw AI-driven visits to online stores roughly double, but under 0.5% of purchases were made by AI agents. We explain the gap and how to shop with AI safely.",
    tldr: [
      'Adobe saw AI-referred visits to US online stores rise 91% compared with last year; Salesforce saw AI traffic up 123%.',
      'But Adyen found under 0.5% of Black Friday to Cyber Monday transactions were made by AI agents.',
      '73% of shoppers say they are not ready to give an AI agent their card.',
      'For now, AI is a research assistant, not a personal shopper.',
    ],
    category: 'AI Products & Tools',
    tags: ['Shopping', 'AI Agents', 'E-commerce', 'Black Friday'],
    date: '2026-12-10',
    minutes: 4,
    courses: ['ai-for-online-stores-and-ecommerce', 'ai-for-marketing-seo-and-social-media', 'build-your-own-ai-agent'],
    content: `
This was meant to be the year AI **shopping agents** took off: AI assistants that not only find a product but buy it for you. So how did the 2026 holiday season go?

### The short version

${figure('ai-shopping-agents-first-holiday-season', 'AI shopping data from Black Friday to Cyber Monday 2026')}

- **Lots of AI browsing.** Adobe found that visits to US online stores coming from AI chatbots rose **91%** compared with last year. Salesforce reported AI-driven traffic up **123%**.
- **Very little AI buying.** The payments company Adyen found that **under 0.5%** of transactions from Black Friday to Cyber Monday were made by AI agents.
- **Trust is the gap.** In Salesforce's research, **73%** of shoppers said they are not ready to hand their card details to an AI agent.

Salesforce also estimated that AI influenced about **$75.8 billion** of global Cyber Week spending, mostly by helping people decide what to buy.

### How people actually used AI

Shoppers mainly used chatbots to:

- **Get gift ideas** ("a present for a 10-year-old who loves science, under $40").
- **Compare products** and read summaries of reviews.
- **Find deals** and check whether a "sale" price is really a discount.

Then they clicked through and bought the item themselves.

### Why people are not letting agents buy yet

- **Money and mistakes**: an agent ordering the wrong size or colour is annoying; ordering ten of them is worse.
- **Fraud worries**: people are cautious about sharing payment details with new tools.
- **Returns and support**: it is unclear who helps if an agent-made order goes wrong.

Payment companies are building safeguards, such as spending limits and approval steps, that may change this over the next year or two.

### Tips for shopping with AI safely

- Use AI for **research**, then **buy on the shop's own website** or app.
- **Double-check prices and stock**: AI may show out-of-date information.
- Be wary of **AI-written fake reviews** and too-good-to-be-true deals.
- If you try an agent that can buy, **set a spending limit** and require your approval for each order.

### What it means for online sellers

If you run an online store, AI chatbots are becoming a new shop window. Clear product descriptions, accurate prices and honest reviews help AI tools recommend you.

### The bottom line

AI is now a big part of how people shop, but as a **helpful researcher**, not yet as a buyer. Trust has to catch up before agents do the checkout too.

### Sources

- [CNBC: AI agents and Black Friday sales](https://www.cnbc.com/2026/12/03/black-friday-ai-agent-sales.html)
- [Salesforce holiday shopping research](https://www.salesforce.com/news/)
`,
  }),

  post({
    n: 12,
    slug: 'use-ai-in-your-job-search-the-right-way',
    title: 'How to Use AI in Your Job Search (the Right Way)',
    subtitle: 'AI can help you write a stronger CV, prepare for interviews and research employers. It can also get you rejected if you use it badly. Here is how to get it right.',
    excerpt: 'Recruiters can spot a generic AI-written application in seconds. We share practical steps and ready-to-use prompts to make AI work for your job search, not against it.',
    tldr: [
      'Use AI to tailor your CV to each job advert, not to write one generic CV.',
      'Practise interview answers out loud with AI playing the interviewer.',
      'Never let AI invent skills or experience, and check every fact it writes about you.',
      'Keep private details out of tools you do not trust.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Job Search', 'CV', 'Interviews', 'Careers', 'Prompts'],
    date: '2026-12-09',
    minutes: 5,
    courses: ['ai-for-job-seekers-and-career-growth', 'generative-ai-and-prompt-engineering', 'freelancing-and-earning-with-ai-skills'],
    content: `
Job hunting is hard work: reading adverts, rewriting your CV, writing cover letters and preparing for interviews. AI can take a lot of the load off. But used carelessly, it can make your application sound like everyone else's.

### The dos and don'ts

${figure('use-ai-in-your-job-search-the-right-way', 'Dos and don\'ts for using AI in a job search')}

### Step 1: Tailor your CV to each job

Paste the job advert and your current CV into an AI tool and ask:

"Compare my CV with this job advert. List the skills and keywords the advert asks for that my CV does not show clearly. Suggest how to reword my existing experience to highlight them. Do not invent anything."

Then **edit the suggestions yourself**. Keep your own voice, and only include things you have actually done.

### Step 2: Write a cover letter that sounds like you

Give the AI a few facts it cannot know: why you want *this* company, a specific achievement, and something you admire about their work. Ask for a short first draft, then rewrite it in your own words. A personal, specific letter beats a polished generic one every time.

### Step 3: Research the employer

Ask AI to summarise what a company does, its recent news and the challenges in its industry. Then **check the key facts** on the company's own website, because AI can be out of date or wrong.

### Step 4: Practise the interview

This is where AI really shines. Try:

"You are interviewing me for this role [paste advert]. Ask me one question at a time. After each answer, give me honest feedback and a stronger example answer."

Answer **out loud**, as you would in the real interview. Repeat until you feel confident.

### What not to do

- **Do not invent** skills, qualifications or experience. Employers check, and it can cost you the job later.
- **Do not send the same AI letter** to every employer. Recruiters notice.
- **Do not paste private details**, such as ID numbers or full addresses, into tools you do not trust.
- **Do not read AI answers during a live interview.** It is usually obvious, and many employers treat it as cheating.

### Bonus: use AI to plan your next skill

Ask AI to compare a few job adverts for the role you want and list the skills that appear most often. Pick one gap and start a short course to close it. That gives you something new and real to put on your CV.

### The bottom line

AI is a great job-search assistant: it saves time, gives feedback and helps you prepare. You still need to be the author. Honest, specific applications stand out, especially now that so many are not.
`,
  }),

  post({
    n: 13,
    slug: 'eu-ai-act-2026-changes-plain-english',
    title: 'The EU AI Act in Plain English: What Changed in 2026',
    subtitle: 'Europe delayed some of its strictest AI rules and added new bans. Here is what applies now, what comes later, and why it matters even outside Europe.',
    excerpt: "The European Union's AI law was updated in July 2026. Rules for high-risk AI were pushed back, labelling rules started in August, and new bans were added. We explain it simply.",
    tldr: [
      'The EU AI Act sorts AI by risk: banned uses, high-risk uses with strict rules, and lower-risk uses with lighter rules.',
      'A July 2026 update (the "Digital Omnibus") delayed high-risk rules to December 2027 and August 2028.',
      'Transparency rules, such as labelling AI-generated content, apply from August 2026.',
      'The update also banned AI tools for making non-consensual intimate images.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['EU AI Act', 'Regulation', 'Compliance', 'Europe'],
    date: '2026-12-08',
    minutes: 5,
    courses: ['ai-governance-risk-and-data-protection', 'ai-ethics-safety-and-responsible-use', 'ai-for-legal-professionals'],
    content: `
The **EU AI Act** is the world's first broad law on artificial intelligence. Even if you do not live in Europe, it matters: any company that offers AI to people in the EU has to follow it, so many products change worldwide.

In 2026 the law was updated. Here is what it says and what changed, without the legal language.

### The basic idea: rules based on risk

The Act sorts AI uses into groups:

- **Banned**: uses seen as too harmful, such as social scoring of citizens or AI that manipulates people in harmful ways.
- **High-risk**: AI used in important decisions about people, such as hiring, exams, credit, essential services and some products like medical devices. These face strict rules on testing, record-keeping and human oversight.
- **Transparency rules**: people must be told when they are talking to AI, and AI-generated content such as deepfakes must be labelled.
- **Everything else**: most everyday AI, such as spam filters, has few extra rules.

### What changed in 2026

In July 2026 the EU adopted an update often called the **Digital Omnibus** (Regulation (EU) 2026/1744). The main changes:

${figure('eu-ai-act-2026-changes-plain-english', 'EU AI Act timeline after the 2026 changes')}

- **High-risk rules delayed.** Stand-alone high-risk systems (like hiring tools) now apply from **2 December 2027**. High-risk AI built into regulated products applies from **2 August 2028**. The reason given: the technical standards companies need were not ready.
- **Transparency rules on time.** Labelling rules apply from **2 August 2026**.
- **A new ban.** AI tools designed to create **non-consensual intimate images**, or child sexual abuse material, are banned.

The bans on the most harmful uses (from February 2025) and the rules for large general-purpose AI models (from August 2025) were not delayed.

### What it means for you

**If you use AI tools**: expect more labels on AI-generated images and video, and more notices telling you when you are chatting with a bot.

**If you run a business that uses AI**:

- Make a **simple list** of where you use AI.
- Check whether any use is **high-risk**, for example screening job applicants.
- If so, use the extra time to prepare: document how the tool works, test it for bias and make sure a human reviews important decisions.
- **Label** AI-generated content you publish.

### The bottom line

The EU slowed down its strictest rules but did not drop them, and it added new protections. Businesses have more time, not a free pass. Starting early is the cheapest way to be ready.

### Sources

- [European Parliament: Legislative Train, AI Act](https://www.europarl.europa.eu/legislative-train/)
- [Orrick: EU AI Act Digital Omnibus explained](https://www.orrick.com/en/Insights)
`,
  }),

  post({
    n: 14,
    slug: 'fbi-cisa-warn-hackers-using-ai-agents',
    title: 'FBI and CISA Warn: Hackers Are Now Using AI Agents',
    subtitle: 'US security agencies say attackers are using AI tools that can carry out many hacking steps by themselves. Here is what that means and how organisations can defend.',
    excerpt: 'A December 2026 warning from the FBI and CISA says criminal groups are using "agentic" AI hacking tools against government and critical infrastructure. We explain it in plain terms.',
    tldr: [
      'On 5 December 2026, the FBI and CISA warned that attackers have used AI agent hacking tools since at least October 2026.',
      'The tools automate steps such as finding weak spots and moving through a network; humans still direct them.',
      'Four organisations were breached, including two critical infrastructure operators.',
      'Key defences: short-lived, limited access tokens, multi-factor sign-in, patching and automated response.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['Cybersecurity', 'AI Agents', 'FBI', 'CISA', 'Hacking'],
    date: '2026-12-07',
    minutes: 5,
    courses: ['ai-security-prompt-injection-and-red-teaming', 'ai-governance-risk-and-data-protection', 'build-your-own-ai-agent'],
    content: `
AI **agents** are AI systems that do not just answer questions but **take actions**: they run tools, read results and decide what to do next. They are useful for good work. Now, according to US security agencies, criminals are using them too.

### What the warning said

On **5 December 2026**, the **FBI** and **CISA** (the US Cybersecurity and Infrastructure Security Agency) published a public warning. They said:

- Since at least **October 2026**, attackers have used **AI agent hacking frameworks** against government agencies and critical infrastructure, such as energy and water.
- The tools named include **ARTEX, Cairn, PentAGI, HexStrike** and **Cyber Strike AI**. Some started as legitimate security-testing tools.
- **Four organisations** were breached, including **two critical infrastructure operators**.
- **Humans were still directing** the attacks. The AI did not act on its own initiative.

### How AI changes an attack

${figure('fbi-cisa-warn-hackers-using-ai-agents', 'How AI agents speed up an attack, and what defenders are advised to do')}

A typical cyber attack has several steps: find a weak spot, get in, move around the network, then steal data or cause damage. Each step used to take skilled people time.

AI agents can **automate and speed up** these steps. They can scan many systems quickly, try known weaknesses, and keep going around the clock. That means:

- Attacks can happen **faster**, leaving less time to respond.
- **Less skilled** criminals can do more.
- Defenders face **more attempts** at once.

### What defenders are advised to do

The agencies' advice focuses on making stolen access less useful and reacting at machine speed:

1. **Replace long-lived passwords and keys** used by software with **short-lived, narrowly scoped tokens**, so stolen credentials expire quickly and can do little.
2. **Automate containment**: when something suspicious happens, automatically cut off the account or isolate the system, instead of waiting for a person.
3. **Turn on multi-factor sign-in** everywhere, and keep systems **patched**.
4. **Watch for machine-speed activity**: lots of actions in seconds is a red flag.

### What it means for everyone else

For most people the advice is familiar but more important than ever:

- Use **strong, unique passwords** and a password manager.
- Turn on **two-step sign-in** for email, banking and work accounts.
- Install **updates** promptly.

For businesses building their own AI agents, it is a reminder to give agents **only the access they need**, and to log what they do.

### The bottom line

AI is speeding up both attack and defence. The basics still win: limited access, strong sign-in, quick updates and fast, automated response.

### Sources

- [The Hacker News: FBI warns hackers are using autonomous AI tools](https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html)
- [CISA news and alerts](https://www.cisa.gov/news-events/cybersecurity-advisories)
`,
  }),

  post({
    n: 15,
    slug: 'anthropic-goes-public-nasdaq-what-it-means',
    title: 'Anthropic Goes Public: What the Claude Maker\'s Stock Market Debut Means',
    subtitle: 'The company behind Claude listed its shares on Nasdaq in November, valuing it at about $1.8 trillion. Here is what happened, explained simply.',
    excerpt: "Anthropic, the maker of the Claude AI assistant, began trading on Nasdaq on 19 November 2026 under the ticker ANT. We explain what an IPO is, how the first day went and what it means for AI.",
    tldr: [
      'Anthropic listed on Nasdaq on 19 November 2026 under the ticker ANT.',
      'Shares were priced at $83, opened at $111.50 and closed the first day at $97.17, up about 17%.',
      'That valued the whole company at roughly $1.8 trillion.',
      'For users, Claude works the same; the listing mainly gives Anthropic money and public scrutiny.',
    ],
    category: 'AI News & Frontier Models',
    tags: ['Anthropic', 'Claude', 'IPO', 'Stock Market', 'AI Industry'],
    date: '2026-12-06',
    minutes: 4,
    courses: ['claude-1-getting-started-with-claude', 'ai-for-business-and-small-business-owners', 'ai-for-finance-and-accounting'],
    content: `
On **19 November 2026**, **Anthropic**, the company that makes the **Claude** AI assistant, became a public company. Its shares started trading on the **Nasdaq** stock exchange under the ticker **ANT**. It was one of the biggest stock market debuts ever.

### First: what is an IPO?

An **IPO** (initial public offering) is when a private company sells shares to the public for the first time. After that, anyone with a brokerage account can buy and sell its shares on the stock market.

Companies go public mainly to **raise money** and to let early investors and staff sell some of their shares.

### How the first day went

${figure('anthropic-goes-public-nasdaq-what-it-means', 'Anthropic first day of trading on Nasdaq in numbers')}

- Shares were sold in the offering at **$83** each.
- When trading began, the price **opened at $111.50**.
- By the end of the day it **closed at $97.17**, about **17% above** the offering price.
- At that price, the whole company was valued at roughly **$1.8 trillion** (counting all shares).

A rise on the first day usually means demand for the shares was strong.

### Why it matters

**For the AI industry**: it shows investors are willing to put huge sums into companies building advanced AI. That money pays for the computers and research needed to build new models.

**For Anthropic**: being public brings money, but also more **scrutiny**. Public companies must publish regular financial reports and answer to shareholders.

**For Claude users**: nothing changes day to day. Claude works the same way, and your plans and settings are unaffected.

### Should you buy AI shares?

We do not give investment advice, but a few general points are worth knowing:

- New listings can swing sharply in price, up and down.
- Very high valuations depend on strong growth continuing for years.
- Spreading money across many investments is usually less risky than betting on one company.
- If you are unsure, speak to a qualified, regulated financial adviser.

### The bottom line

Anthropic's listing marks a moment when AI companies moved from start-ups to some of the largest businesses in the world. For learners and workers, the bigger message is simple: AI tools are here to stay, and skills in using them will keep growing in value.

### Sources

- [CNBC: Anthropic IPO live updates](https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html)
- [CNN Business](https://www.cnn.com/business)
`,
  }),
];
