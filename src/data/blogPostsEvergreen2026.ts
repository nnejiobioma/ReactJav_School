import type { BlogCategory, BlogPost } from '@/types';
import { ACADEMY_AUTHOR } from '@/lib/academyByline';

/**
 * Twelve evergreen, plain-English articles written on 24 December 2026:
 * learning paths, tech careers, practical skills and how AI works.
 * Each has a cover photo and one in-article photo in public/blog-images.
 * The photos are openly licensed stock pictures; their credits are in PHOTOS.
 */

type Credit = {
  /** Who took the photo, as the source lists them */
  by: string;
  /** Licence name, such as "CC BY 2.0" or "CC0" */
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

const PHOTOS: Record<string, { cover: Credit; figure: Credit }> = {
  'learn-python-from-zero-12-week-plan': {
    cover: { by: 'qubodup', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/21051491@N02/15390909095', from: 'Flickr' },
    figure: { by: 'qubodup', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/21051491@N02/15390902985', from: 'Flickr' },
  },
  'coding-for-kids-by-age': {
    cover: { by: 'San José Public Library', licence: 'CC BY-SA 2.0', page: 'https://www.flickr.com/photos/26204872@N08/39842649851', from: 'Flickr' },
    figure: { by: 'espws', licence: 'CC BY-SA 2.0', page: 'https://www.flickr.com/photos/132330882@N04/22110805045', from: 'Flickr' },
  },
  'what-does-a-data-analyst-do': {
    cover: { by: 'Marc Chouinard', licence: 'CC0', page: 'https://stocksnap.io/photo/business-working-PHE63L27S6', from: 'StockSnap' },
    figure: { by: 'r h', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/26596250@N00/63359584', from: 'Flickr' },
  },
  'which-tech-career-fits-you': {
    cover: { by: '@boetter', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/47854931@N00/972528670', from: 'Flickr' },
    figure: { by: 'wocintechchat.com', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/136629440@N06/22344153910', from: 'Flickr (WOCinTech Chat)' },
  },
  'self-paced-course-or-personal-tutor': {
    cover: { by: 'Monrovia Public Library - Monrovia, California', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/8314140@N05/3743778495', from: 'Flickr' },
    figure: { by: 'wocintechchat.com', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/136629440@N06/21910907593', from: 'Flickr (WOCinTech Chat)' },
  },
  'become-a-tutor-teaching-makes-you-better': {
    cover: { by: 'wocintechchat.com', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/136629440@N06/22543241611', from: 'Flickr (WOCinTech Chat)' },
    figure: { by: 'USACE Europe District', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/34728058@N08/8737017241', from: 'Flickr' },
  },
  'git-and-github-for-beginners': {
    cover: { by: 'Homedust', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/159630537@N08/41063797710', from: 'Flickr' },
    figure: { by: 'qubodup', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/21051491@N02/15204215650', from: 'Flickr' },
  },
  'build-your-first-website-in-a-weekend': {
    cover: { by: 'University of Salford', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/32104790@N02/9718507502', from: 'Flickr' },
    figure: { by: 'adactio', licence: 'CC BY 2.0', page: 'https://www.flickr.com/photos/74105777@N00/4764451727', from: 'Flickr' },
  },
  'spreadsheet-formulas-everyone-should-know': {
    cover: { by: 'Wilfred Iven', licence: 'CC0', page: 'https://stocksnap.io/photo/accounting-finance-JONMP7TPGK', from: 'StockSnap' },
    figure: { by: 'kenteegardin', licence: 'CC BY-SA 2.0', page: 'https://www.flickr.com/photos/26373139@N08/5537894072', from: 'Flickr' },
  },
  'no-code-automation-zapier-make-n8n': {
    cover: { by: 'सुबोध कुलकर्णी', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Active_editors.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'Ziko van Dijk', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:201608_WikiConvention_Paris_10.jpg', from: 'Wikimedia Commons' },
  },
  'how-ai-learns-training-data-and-bias': {
    cover: { by: 'Manfred Werner - Tsui', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Ars_Electronica_2008_Kotaro.jpg', from: 'Wikimedia Commons' },
    figure: { by: 'DLR German Aerospace Center', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Deutsches_Zentrum_f%C3%BCr_Luft-_und_Raumfahrt_(8115845714).jpg', from: 'Wikimedia Commons' },
  },
  'prompting-101-four-part-formula': {
    cover: { by: 'www.Pixel.la Free Stock Photos', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Hand-laptop-notebook-technology_(24326528895).jpg', from: 'Wikimedia Commons' },
    figure: { by: 'IM3847', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Lenovo_Ideapad_520_key_board.jpg', from: 'Wikimedia Commons' },
  },
};

const post = (d: Draft): BlogPost => ({
  id: `blog_dec2026d_${String(d.n).padStart(2, '0')}`,
  slug: d.slug,
  telemetry_id: `SYS-DISPATCH-${String(d.n + 48).padStart(3, '0')}`,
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

export const BLOG_POSTS_EVERGREEN_2026: BlogPost[] = [
  post({
    n: 1,
    slug: 'learn-python-from-zero-12-week-plan',
    title: 'How to Learn Python From Zero: A 12-Week Plan for Busy People',
    subtitle: 'About five hours a week, one small win at a time. Here is what to learn each week, and how to know you are ready to move on.',
    excerpt: 'Python is the most popular first programming language, and you can learn the basics alongside a job or school. This 12-week plan breaks it into small weekly goals, ending with a project you can show.',
    tldr: [
      'Plan on about five hours a week: three short practice sessions and one longer one.',
      'Weeks 1–4 cover the basics: printing, variables, decisions and loops.',
      'Weeks 5–8 cover lists, dictionaries, functions, files and finding bugs.',
      'Weeks 9–12 are for using libraries and building one project you can show.',
      'Type every example yourself, and write small programs about things you care about.',
    ],
    category: 'AI Coding & Web Dev',
    tags: ['Python', 'Learning Plan', 'Beginners', 'Coding'],
    at: '2026-12-24T09:00:00Z',
    minutes: 7,
    courses: ['python-1-beginner', 'python-2-intermediate', 'coding-with-ai'],
    content: `
Python is a programming language that reads almost like English. It is used to build websites, analyse data, automate boring tasks and work with AI. It is also the language most people learn first.

The good news: you do not need a computer science degree or long free days. You need a plan, a little time most days, and patience with yourself when things break, because they will.

### What you need before week 1

- **A computer.** Windows, Mac or Linux all work. A phone is not enough for real practice.
- **Python itself.** It is free from python.org. On Windows, tick the box that says "Add python.exe to PATH" when you install it.
- **A code editor.** Visual Studio Code (VS Code) is free and popular. Add its Python extension.
- **About five hours a week.** For example, three 45-minute sessions on weekdays and one two-hour session at the weekend.

### Weeks 1–4: the basics

| Week | Learn | You are ready to move on when you can… |
|---|---|---|
| 1 | Running a file, print(), errors | run a program and read an error message without panic |
| 2 | Variables, input(), f-strings | write a program that asks your name and greets you |
| 3 | Numbers and decisions (if, elif, else) | build a simple calculator or grade checker |
| 4 | Loops (for and while) | make a number-guessing game |

The single best habit: **type every example yourself** instead of copying and pasting. Your fingers learn the patterns.

### Weeks 5–8: organising your code

| Week | Learn | Practice idea |
|---|---|---|
| 5 | Lists | a shopping list you can add to and remove from |
| 6 | Dictionaries | a phone book or a word counter |
| 7 | Functions | split your guessing game into small named pieces |
| 8 | Files and debugging | save your shopping list to a file and load it again |

${figure('learn-python-from-zero-12-week-plan', 'A code editor shows your files on one side and your code on the other. Learning to move around it comfortably is part of week 1.')}

Bugs are not a sign you are bad at this. Every programmer spends a large part of the day finding and fixing them. In week 8, practise a simple method: say what *should* happen, find where it goes wrong, change one thing, and test again.

### Weeks 9–12: building something real

- **Week 9:** install your first library with pip, such as requests to fetch data from the internet.
- **Week 10:** choose a project small enough to finish, such as a budget tracker, a quiz, a weather checker or a tool that renames files.
- **Week 11:** build it, a little each session.
- **Week 12:** tidy it up, write a short README that explains what it does, and show it to someone.

### Using AI while you learn

AI assistants can explain an error message, suggest why your code fails or quiz you on a topic. That is useful. But if the AI writes all your code, you will not learn to think like a programmer. A good rule: **ask AI to explain, not to do**. Try first, then ask.

### When you get stuck

- Paste your code into **Python Tutor** to watch it run line by line.
- Read the **last line** of the error message first: it usually names the problem.
- Take a break. Many bugs become obvious after a walk.

### Where to go after 12 weeks

You will have the foundations. From there, people often specialise: data analysis, websites, automation or AI applications. Our [Python courses](/courses) follow the same order as this plan, and if you would like a person to guide you, our [Python Programming tutoring track](/academy#tracks) covers it one-to-one.

### Sources

- [The Python Tutorial (official documentation)](https://docs.python.org/3/tutorial/index.html)
- [Python for beginners (python.org)](https://www.python.org/about/gettingstarted/)
- [Getting started with Python in VS Code (Microsoft)](https://code.visualstudio.com/docs/python/python-tutorial)
- [Python Tutor: see your code run step by step](https://pythontutor.com/)
`,
  }),
  post({
    n: 2,
    slug: 'coding-for-kids-by-age',
    title: 'Coding for Kids: How to Choose the Right Starting Point by Age',
    subtitle: 'From picture blocks at five to real Python at ten and up. A simple guide for parents who are not programmers themselves.',
    excerpt: 'Children can start learning to code long before they can type well. Here is what suits each age, which free tools to try first, and how to keep it fun and safe.',
    tldr: [
      'Ages 5–7: picture-based tools like ScratchJr and games without a computer.',
      'Ages 7–10: Scratch, where children snap blocks together to make games and stories.',
      'Ages 10–13: more logic, first AI projects, and a gentle start with typed code.',
      'Ages 13+: Python, web design, game engines and electronics.',
      'Follow the child’s interests, keep sessions short, and stay involved.',
    ],
    category: 'AI Coding & Web Dev',
    tags: ['Kids', 'Scratch', 'Parents', 'Coding'],
    at: '2026-12-24T09:10:00Z',
    minutes: 6,
    courses: ['ai-basics-getting-started-with-ai', 'python-1-beginner'],
    content: `
Many parents want their children to learn coding but are not sure where to begin. Should a seven-year-old learn Python? Is Scratch "real" coding? Here is a simple guide by age.

The most important idea first: **coding at a young age is about thinking, not typing**. Children learn to break problems into steps, spot patterns and fix mistakes. Those skills help in maths, science and everyday life, whatever job they do later.

### Ages 5–7: pictures and play

- **ScratchJr** is a free tablet app. Children snap picture blocks together to make characters move, talk and dance. No reading is needed.
- **Unplugged activities** teach coding ideas without a screen: giving a parent step-by-step "robot" instructions to cross the room is a classic.
- Keep sessions to **20–30 minutes**, and let the child hold the tablet or mouse.

### Ages 7–10: Scratch

**Scratch**, from the MIT Media Lab and the Scratch Foundation, is free and used in schools around the world. Children drag coloured blocks to build animations, stories and games. It teaches real programming ideas:

- **events** ("when the green flag is clicked");
- **loops** (repeat this 10 times);
- **decisions** (if the cat touches the ball, add a point); and
- **variables** (a score that goes up).

Yes, it is real coding. The ideas are exactly the same as in typed languages; only the typing is removed.

${figure('coding-for-kids-by-age', 'Coding clubs and libraries often run Scratch sessions where children build games side by side.')}

### Ages 10–13: logic, AI and first typed code

At this age, many children are ready for:

- **harder logic puzzles**, such as searching and sorting challenges;
- **simple AI projects**, such as training a computer to recognise pictures or sounds with free tools like Google's Teachable Machine; and
- **a first typed language**, usually Python, once Scratch feels easy.

### Ages 13 and up: choose a direction

Teenagers can follow their interests: Python, building websites, making games in a game engine, electronics and robots, or app design. A real project they care about, such as a game for friends or a website for a club, keeps motivation high.

### Five tips for parents

1. **Follow their interests.** A child who loves football can code a penalty game.
2. **Praise effort, not just results.** Fixing a bug is a win.
3. **Do not take the mouse.** Point at the screen and ask questions instead.
4. **Stay involved online.** Use the tools' parent settings, and agree rules about sharing projects.
5. **Short and often beats long and rare.** Two 30-minute sessions a week work better than one long one.

### Staying safe

Scratch has an online community where children can share projects. Talk with your child about not sharing personal information, such as their full name, school or photos. Childnet's guides for 4–11 year olds are a good, friendly starting point.

### Where ReactJav can help

Our 1-on-1 [tutoring tracks](/academy#tracks) follow this order: **Junior Dev** (ages 5–10, Scratch), **Logic & Problem Solving**, and **AI for Young Creators** (ages 10–15). Each child gets a tutor and lessons at their pace.

### Sources

- [Scratch for parents (official)](https://scratch.mit.edu/parents/)
- [ScratchJr (official)](https://www.scratchjr.org/)
- [Code.org unplugged activities for ages 5–11](https://studio.code.org/courses/k5-unplugged/units/1)
- [BBC Bitesize KS2 Computing](https://www.bbc.co.uk/bitesize/topics/zs7s4wx)
- [Childnet: help for 4–11 year olds](https://www.childnet.com/young-people/4-11-year-olds/)
`,
  }),
  post({
    n: 3,
    slug: 'what-does-a-data-analyst-do',
    title: 'What Does a Data Analyst Actually Do? A Day in the Life',
    subtitle: 'Less maths genius, more detective. Here is what the job involves hour by hour, and the four skills it needs.',
    excerpt: 'Data analysts turn messy information into clear answers that help people decide. We follow a typical day, explain the tools they use, and show how to start learning them.',
    tldr: [
      'A data analyst answers questions with data, such as “Which products are selling best, and why?”',
      'A typical day: understand the question, get and clean the data, analyse it, then explain the answer.',
      'Cleaning messy data often takes more time than the analysis itself.',
      'The core tools are spreadsheets, SQL, a little Python, and charts.',
      'Clear communication matters as much as technical skill.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Data Analysis', 'Careers', 'SQL', 'Spreadsheets'],
    at: '2026-12-24T09:20:00Z',
    minutes: 6,
    courses: ['ai-for-productivity-and-workflow-automation', 'python-1-beginner', 'machine-learning-essentials'],
    content: `
"Data analyst" sounds like a job for maths geniuses. In reality, it is closer to being a detective: someone asks a question, and you find the answer hidden in the numbers, then explain it clearly.

Almost every kind of organisation needs this: shops, banks, hospitals, schools, charities and governments.

### A typical day

**9:00 — Understand the question.** A manager asks: "Why did sales in the north drop last month?" Before touching any data, a good analyst asks follow-up questions. Which products? Compared with what? What decision will this help with?

**10:00 — Get the data.** The analyst pulls sales records from a database using **SQL**, a language for asking questions of databases. For example: "give me every order from the northern region since September."

**10:30 — Clean the data.** This is where much of the time goes. The same city is spelled three ways, some prices are missing, a few orders appear twice, and dates are in different formats. Every problem left in the data can quietly give a wrong answer.

**12:00 — Analyse.** Using a spreadsheet's pivot tables, or Python with a library called pandas, the analyst breaks sales down by month, product and shop. A pattern appears: one large shop was closed for two weeks for repairs.

${figure('what-does-a-data-analyst-do', 'Dashboards like this one help teams see their key numbers at a glance. Building them is a common data analyst task.')}

**14:00 — Check the answer.** Good analysts are sceptical of their own results. Does the pattern hold if we leave that shop out? Could something else explain it?

**15:00 — Make it clear.** A chart and three sentences: "Sales fell 12% in the north, but nearly all of the fall came from the Ikeja shop's two-week closure. Other shops were steady." (That example is invented for illustration.)

**16:00 — Share and discuss.** The analyst presents the finding and answers questions. The manager decides not to change prices after all.

### The four core skills

1. **Spreadsheets.** Formulas such as SUMIFS and XLOOKUP, pivot tables and charts. Many analysts use them every day.
2. **SQL.** Getting exactly the data you need from a database.
3. **Python (or R).** For bigger data, repeated tasks and more advanced analysis.
4. **Communication.** Turning numbers into a clear story for people who are busy and not technical.

### Myths about the job

- **"You need to be brilliant at maths."** Basic statistics helps (averages, percentages, spotting unusual values), but curiosity and care matter more.
- **"It is all about tools."** Tools change. Asking good questions and checking your work do not.
- **"AI will do it all."** AI can now write formulas and SQL quickly, which makes analysts faster. Someone still has to ask the right question, check the answer and explain what it means.

### How to start

Pick a topic you care about, such as football results, your household budget or public data from Our World in Data, and answer one question with a spreadsheet. Then learn SQL and a little Python. Our **Data Analysis** [tutoring track](/academy#tracks) follows exactly this path, from spreadsheets to SQL, Python and a final written report.

### Sources

- [XLOOKUP function (Microsoft)](https://support.microsoft.com/en-us/excel/functions/xlookup-function)
- [SQLBolt: interactive SQL lessons](https://sqlbolt.com/)
- [10 minutes to pandas (official)](https://pandas.pydata.org/docs/user_guide/10min.html)
- [Our World in Data](https://ourworldindata.org/)
- [Storytelling with Data](https://www.storytellingwithdata.com/)
`,
  }),
  post({
    n: 4,
    slug: 'which-tech-career-fits-you',
    title: 'UX Designer, Prompt Engineer, AI Engineer: Which Tech Career Fits You?',
    subtitle: 'Six popular paths, what each one is really like, and a quick self-check to find your starting point.',
    excerpt: 'Tech has many jobs, and not all of them involve heavy coding. Answer a few simple questions to see which path suits how you like to work, then see where to begin.',
    tldr: [
      'Love people and visuals? Look at UX/UI design.',
      'Love words and clear thinking? AI prompting and AI operations roles may suit you.',
      'Love building things? Web or app development.',
      'Love puzzles and numbers? Data analysis.',
      'Love building and AI? AI engineering, which usually comes after learning to code.',
      'You can change direction later: the basics overlap a lot.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Careers', 'UX Design', 'AI Engineering', 'Web Development'],
    at: '2026-12-24T09:30:00Z',
    minutes: 6,
    courses: ['ai-basics-getting-started-with-ai', 'generative-ai-and-prompt-engineering', 'web-design-with-ai'],
    content: `
"Get into tech" is common advice, but tech is not one job. A designer, a data analyst and an AI engineer spend their days very differently. Choosing a path that fits how you like to work makes learning much easier to stick with.

### A quick self-check

Read each statement and note the ones that sound like you.

1. I notice when apps are confusing, and I like making things look and feel right.
2. I enjoy writing clearly and explaining ideas.
3. I like making things that work, and I do not mind fiddly details.
4. I like puzzles, patterns and finding out *why* something happened.
5. I want to build products that use AI, and I enjoy problem-solving.
6. I like organising work and helping teams use tools well.

Now find your matches below.

### 1. UX/UI designer

**What they do:** research what users need, sketch and test ideas, and design screens that are easy to use. Tools include Figma and simple user interviews.
**Suits you if:** you chose statement 1 and like people as much as pixels.
**Coding needed:** little or none, though knowing basic HTML and CSS helps.

### 2. AI prompting and AI operations roles

**What they do:** write and test instructions for AI systems, check AI output quality, and help teams use AI safely. Related work includes AI data annotation and evaluation.
**Suits you if:** you chose statements 2 or 6.
**Coding needed:** often none at first; more advanced roles involve some scripting.

### 3. Web or app developer

**What they do:** build websites and phone apps, from layout to logins and databases.
**Suits you if:** you chose statement 3.
**Coding needed:** yes: HTML, CSS and JavaScript, then a framework such as React.

${figure('which-tech-career-fits-you', 'Most tech roles are team jobs: designers, developers and analysts work together on the same product.')}

### 4. Data analyst

**What they do:** answer questions with data using spreadsheets, SQL and charts.
**Suits you if:** you chose statement 4.
**Coding needed:** some, mainly SQL and a little Python.

### 5. AI engineer

**What they do:** build software that uses AI models, such as chat assistants, document search and agents that complete tasks, and test that it is safe and reliable.
**Suits you if:** you chose statement 5.
**Coding needed:** yes. Most people learn Python or web development first.

### 6. Professional developer skills

Whichever technical path you take, employers look for the same team skills: Git and GitHub, testing, clear documentation and good communication. These are worth learning alongside your main path.

### Three things to know before you choose

- **You can switch later.** A developer who learns design, or a designer who learns code, is valuable.
- **Start small and finish things.** One finished project teaches more than five half-done courses.
- **Show your work.** A portfolio of real projects matters more than certificates alone.

### Next step

Pick the path with the most ticks and spend two weeks on its basics. If it feels right, keep going. Our [tutoring tracks](/academy#tracks) cover each of these paths with a personal tutor, and our [courses](/courses) let you try them at your own pace.

### Sources

- [The definition of user experience (Nielsen Norman Group)](https://www.nngroup.com/articles/definition-user-experience/)
- [Developer roadmaps (roadmap.sh)](https://roadmap.sh/)
- [Learn web development (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)
- [Prompt engineering overview (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
`,
  }),
  post({
    n: 5,
    slug: 'self-paced-course-or-personal-tutor',
    title: 'Self-Paced Course or Personal Tutor? How to Decide',
    subtitle: 'Both work, for different people and different goals. An honest comparison, with a simple way to choose.',
    excerpt: 'Online courses are flexible and affordable; a personal tutor gives feedback and keeps you on track. Here is how they compare, what research says about one-to-one teaching, and how to pick.',
    tldr: [
      'Self-paced courses: flexible, affordable, good if you are self-motivated.',
      'A personal tutor: tailored feedback, accountability and faster help when stuck.',
      'Research finds one-to-one tuition helps learners make about five extra months of progress on average.',
      'Many people do best combining both: courses for practice, a tutor for guidance.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Learning', 'Tutoring', 'Online Courses', 'Study Tips'],
    at: '2026-12-24T09:40:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'python-1-beginner', 'website-development-with-ai'],
    content: `
When you decide to learn a new skill, such as coding, AI or design, you face a choice: learn on your own with an online course, or work with a personal tutor. Both can work well. The right choice depends on you, your goal and your budget.

### Self-paced courses

**Good for:**

- learning **when it suits you**, at night or on weekends;
- going **faster or slower** than a class would;
- **lower cost**; and
- trying a subject before committing.

**Watch out for:**

- **motivation:** many people start online courses and do not finish them;
- **getting stuck** with no one to ask; and
- **no feedback** on whether your work is good, beyond quizzes.

### A personal tutor

**Good for:**

- **feedback on your work**, not just right or wrong answers;
- **a plan built around your goal**, such as an exam, a job or a project;
- **accountability:** a booked lesson keeps you going; and
- **help at the exact moment you are stuck.**

**Watch out for:**

- **higher cost** per hour; and
- **fixed lesson times**, though online tutoring is flexible.

${figure('self-paced-course-or-personal-tutor', 'Online tutoring brings one-to-one teaching to learners wherever they live.')}

### What research says

The Education Endowment Foundation, a UK charity that reviews education research, finds that **one-to-one tuition helps learners make about five additional months of progress on average**, compared with similar learners who did not have it. The benefits are greatest when tutoring is linked to what the learner is studying and given by well-supported tutors.

That does not mean courses do not work. It means feedback and personal attention are powerful, which is why the best courses also include practice, quizzes and ways to ask questions.

### A simple way to choose

Answer honestly:

1. **Have you finished a self-paced course before?** If yes, a course may be enough. If not, a tutor's structure may help.
2. **Is there a deadline,** such as an exam, a job application or a competition? Tutors are good at planning toward dates.
3. **Do you need feedback on projects,** such as code, designs or writing? Tutors give it; courses mostly cannot.
4. **What is your budget?** Courses cost less. A few tutoring sessions at key moments can also work.

### The best of both

Many learners combine the two: a self-paced course for daily practice, plus a tutor every week or two for feedback, questions and keeping on track. This keeps costs down while still giving you the benefits of personal guidance.

### At ReactJav

You can try our self-paced [courses](/courses) with the [free one-month pass](/free-pass), and our [1-on-1 tutoring tracks](/academy) give you a personal tutor and a plan built around your goal.

### Sources

- [One to one tuition (Education Endowment Foundation)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/one-to-one-tuition)
- [Feedback (Education Endowment Foundation)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback)
- [The Learning Scientists: study strategies](https://www.learningscientists.org/downloadable-materials)
`,
  }),
  post({
    n: 6,
    slug: 'become-a-tutor-teaching-makes-you-better',
    title: 'Become a Tutor: Why Teaching Others Makes You Better at Tech',
    subtitle: 'Explaining an idea is one of the best ways to understand it deeply. Here is why, and what makes a good tech tutor.',
    excerpt: 'Teaching forces you to organise what you know, find the gaps and explain it simply. We look at why tutoring strengthens your own skills, what good tutors do, and how to start.',
    tldr: [
      'Explaining something to someone else shows you exactly what you do and do not understand.',
      'Tutors practise recall, clear communication and patience, which are valued in any tech job.',
      'Good tutors ask questions, let learners make mistakes and give specific feedback.',
      'You do not need to be an expert in everything, just ahead and willing to keep learning.',
    ],
    category: 'AI Jobs & Careers',
    tags: ['Tutoring', 'Careers', 'Teaching', 'Communication'],
    at: '2026-12-24T09:50:00Z',
    minutes: 5,
    courses: ['ai-basics-getting-started-with-ai', 'python-1-beginner'],
    content: `
There is an old saying: "To teach is to learn twice." Anyone who has explained a tricky idea to a friend knows the feeling. Halfway through, you realise the part you thought you understood is fuzzy, and you have to think it through properly.

That is one of the best reasons to become a tutor in tech: it makes **you** better at what you teach.

### Why teaching strengthens your own skills

**1. It reveals your gaps.** You can follow a tutorial without fully understanding it. You cannot explain a loop, a database join or a design choice clearly unless you really get it.

**2. It is constant recall practice.** Learning researchers find that pulling information out of memory, rather than re-reading it, is one of the most effective ways to remember it. Every lesson you teach is recall practice.

**3. It builds communication skills.** Explaining technical ideas in plain words is what senior developers, analysts and designers do every day with colleagues and clients.

**4. It builds patience and debugging skills.** Helping a learner find a bug, without just fixing it for them, trains you to ask good questions, which is the heart of debugging.

${figure('become-a-tutor-teaching-makes-you-better', 'Good teachers ask questions and let learners think, rather than giving every answer.')}

### What good tech tutors do

- **Ask before telling.** "What do you think will happen if we run this?" makes the learner think.
- **Let learners hold the keyboard.** People learn by doing, not by watching.
- **Treat mistakes as normal.** Bugs are part of every programmer's day.
- **Give specific feedback.** "Your function names make this easy to read" is more useful than "good job".
- **Check understanding properly.** Instead of "Do you understand?", ask the learner to explain it back or solve a new example.
- **Adapt.** A ten-year-old learning Scratch and an adult learning data analysis need very different lessons.

### Do I need to be an expert?

No. You need to be **solidly ahead** of your learners in your subject, honest when you do not know something ("Good question, let's find out together"), and committed to preparing. Good preparation matters more than knowing everything.

### What tutoring adds to your career

- Evidence of communication and leadership skills for your CV.
- A deeper understanding of your subject.
- Flexible, part-time work you can do online.
- The satisfaction of watching someone's confidence grow.

### Tutoring with ReactJav

We are looking for **1-on-1 tutors** and **course instructors** in coding, AI, data and design. Every tutoring track comes with a lesson plan and an instructor guide, including study notes and sources for each lesson, so you can focus on teaching. See the roles and apply on our [Careers page](/careers).

### Sources

- [Retrieval practice (Cult of Pedagogy)](https://www.cultofpedagogy.com/retrieval-practice/)
- [The Learning Scientists: six strategies for effective learning](https://www.learningscientists.org/downloadable-materials)
- [Feedback (Education Endowment Foundation)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/feedback)
- [Metacognition and self-regulation (Education Endowment Foundation)](https://educationendowmentfoundation.org.uk/education-evidence/teaching-learning-toolkit/metacognition-and-self-regulation)
`,
  }),
  post({
    n: 7,
    slug: 'git-and-github-for-beginners',
    title: 'Git and GitHub Explained for Complete Beginners',
    subtitle: 'A save button with a memory, plus a place to share it. The five commands you will use every day, in plain words.',
    excerpt: 'Git keeps a history of every change to your project, so you can undo mistakes and work with others. GitHub stores that history online. Here is what they are, why every developer uses them, and how to start.',
    tldr: [
      'Git is a tool on your computer that records snapshots (“commits”) of your project.',
      'GitHub is a website that stores your projects online and helps people work together.',
      'The everyday loop is: change files, git add, git commit, git push.',
      'Branches let you try ideas without breaking the working version.',
      'A GitHub profile with real projects works like a portfolio for employers.',
    ],
    category: 'AI Coding & Web Dev',
    tags: ['Git', 'GitHub', 'Beginners', 'Developer Tools'],
    at: '2026-12-24T10:00:00Z',
    minutes: 7,
    courses: ['coding-with-ai', 'website-development-with-ai', 'python-1-beginner'],
    content: `
Have you ever saved files called *essay_final.docx*, *essay_final2.docx* and *essay_REALLY_final.docx*? Programmers had the same problem, only with hundreds of files and whole teams editing them. **Git** solves it.

### Git and GitHub are not the same thing

- **Git** is a free program on your computer. It records the history of a project: every change, who made it, when and why.
- **GitHub** is a website owned by Microsoft. It stores copies of Git projects online so you can back them up, share them and work with other people. (GitLab and Bitbucket are similar sites.)

Think of Git as a camera that takes snapshots of your project, and GitHub as the photo album online.

### Five words to know

- **Repository (repo):** a project folder that Git is tracking.
- **Commit:** a snapshot of your project at one moment, with a short message describing what changed.
- **Branch:** a separate line of work, so you can try something without touching the working version.
- **Push:** send your commits from your computer up to GitHub.
- **Pull:** bring the latest commits from GitHub down to your computer.

### The everyday loop

Once a project is set up, most days look like this:

1. **Change some files** in your editor.
2. \`git status\` — see what changed.
3. \`git add .\` — choose the changes to include in the next snapshot.
4. \`git commit -m "Add contact form"\` — take the snapshot, with a clear message.
5. \`git push\` — send it to GitHub.

That is genuinely most of what beginners need.

${figure('git-and-github-for-beginners', 'Git works alongside your code editor. Many editors, including VS Code, show your changes and let you commit with a click.')}

### Branches: try ideas safely

Imagine your website works, and you want to try a new menu design. Instead of editing the working version, you create a branch:

- \`git switch -c new-menu\` creates a branch called *new-menu* and moves you onto it.
- You make and commit changes there.
- If the idea works, you **merge** it back into the main branch. If not, you simply delete the branch. The working version was never at risk.

On GitHub, teams use **pull requests** to propose merging a branch. Teammates can read the changes, comment and approve before anything goes live. It is how most professional software is built.

### Good commit messages

A commit message is a note to your future self. Compare:

- "stuff" — useless in three months.
- "Fix login button not working on phones" — instantly clear.

A common style: start with a verb, keep the first line short, and describe *what* changed and *why*.

### Mistakes beginners make (and how to avoid them)

- **Committing secrets.** Never commit passwords or API keys. Use a file called \`.gitignore\` to tell Git which files to leave out, such as \`.env\`.
- **Huge commits.** Commit small, related changes often. Smaller snapshots are easier to understand and undo.
- **Fear of breaking things.** Git exists so you can undo. Experiment on a branch.

### How to start this week

1. Install Git and create a free GitHub account.
2. Do GitHub's own "Hello World" exercise, which walks you through a repo, a branch and a pull request in the browser.
3. Try **Learn Git Branching**, an interactive game that shows branches visually.
4. Put your next small project on GitHub, even if it is not perfect.

Employers often look at GitHub profiles, so real projects there work like a portfolio. Our **Web Architecture** and **Digital Professional** [tutoring tracks](/academy#tracks) teach Git and GitHub as part of everyday developer work.

### Sources

- [Pro Git book (free, official)](https://git-scm.com/book/en/v2)
- [Hello World tutorial (GitHub Docs)](https://docs.github.com/en/get-started/using-github/hello-world)
- [Learn Git Branching (interactive)](https://learngitbranching.js.org/)
- [How to write a Git commit message (Chris Beams)](https://cbea.ms/git-commit/)
`,
  }),
  post({
    n: 8,
    slug: 'build-your-first-website-in-a-weekend',
    title: 'Build Your First Website in a Weekend (No Experience Needed)',
    subtitle: 'Saturday for structure and style, Sunday for polish and publishing. A real page online, for free, by Sunday evening.',
    excerpt: 'You can build and publish a simple personal website in two days with just HTML, CSS and a free host. Here is a step-by-step weekend plan, from a blank file to a live link you can share.',
    tldr: [
      'HTML gives a page its structure; CSS makes it look good.',
      'Saturday: build the page and style it. Sunday: make it work on phones and publish it.',
      'GitHub Pages can host a simple site for free.',
      'Keep it to one page first: about you, your projects and how to contact you.',
      'Use AI to explain code, but type and understand it yourself.',
    ],
    category: 'AI Coding & Web Dev',
    tags: ['Web Development', 'HTML', 'CSS', 'Beginners'],
    at: '2026-12-24T10:10:00Z',
    minutes: 7,
    courses: ['website-development-with-ai', 'web-design-with-ai', 'coding-with-ai'],
    content: `
A personal website is one of the best first coding projects. It is useful (a place to show who you are and what you can do), you can see your progress instantly in the browser, and you can share the link with friends and employers.

You need: a computer, a free code editor such as VS Code, a web browser, and a free GitHub account for publishing.

### The two languages you need

- **HTML** describes the *content and structure*: headings, paragraphs, images, links and lists.
- **CSS** describes the *look*: colours, fonts, spacing and layout.

(JavaScript adds interaction, such as menus that open. You do not need it for your first site.)

### Saturday morning: plan and structure

1. **Sketch it on paper.** One page with four sections: a header with your name, "About me", "My projects" and "Contact".
2. **Create a folder** called *my-website* and inside it a file called *index.html*.
3. **Write the structure.** Start with the basic page skeleton, then add a heading (\`<h1>\`), short paragraphs (\`<p>\`), a list of projects (\`<ul>\` and \`<li>\`) and a link to your email or LinkedIn (\`<a>\`).
4. **Open the file in your browser** and refresh after each change. Seeing your words appear is very motivating.

### Saturday afternoon: style

1. Create a file called *style.css* and link it in your HTML.
2. **Choose two or three colours and one or two fonts.** Fewer choices look more professional.
3. **Add space.** Generous padding and margins make a page feel calm and readable.
4. **Limit the line length** so paragraphs are not too wide to read comfortably.

${figure('build-your-first-website-in-a-weekend', 'Books and free online guides cover HTML and CSS in friendly detail. You only need the basics for a first site.')}

### Sunday morning: make it work on phones

Most visitors will use a phone. Two simple steps help a lot:

- Make sure your page includes the **viewport meta tag**, which tells phones to show the page at the right size.
- Use **flexible widths** (percentages or max-width) instead of fixed pixel widths, so content shrinks to fit.

Test it by making your browser window narrow, or use the browser's device preview in its developer tools.

### Sunday afternoon: publish it for free

**GitHub Pages** can host a simple website at no cost:

1. Create a new repository on GitHub.
2. Upload your *index.html* and *style.css* (or push them with Git).
3. In the repository's **Settings → Pages**, choose your main branch and save.
4. After a minute or two, your site is live at an address like *yourname.github.io/my-website*.

Share the link. You built a website.

### Checklist before you share

- Every image has **alt text** describing it, for people using screen readers.
- Links work and open the right pages.
- Text is easy to read against the background colour.
- Spelling is checked.

### Using AI on the way

AI assistants are good at explaining what a piece of HTML or CSS does, or suggesting why a layout looks wrong. Ask them to *explain*, then make the change yourself, so you actually learn. Our [Website Development with AI](/courses/website-development-with-ai) course shows how to use AI well at each step, and the **Web Architecture** [tutoring track](/academy#tracks) takes you from first page to full web apps with a tutor.

### Sources

- [Structuring content with HTML (MDN)](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content)
- [Learn HTML (web.dev, Google)](https://web.dev/learn/html)
- [GitHub Pages](https://pages.github.com/)
- [Creating a GitHub Pages site (GitHub Docs)](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
`,
  }),
  post({
    n: 9,
    slug: 'spreadsheet-formulas-everyone-should-know',
    title: 'Excel and Google Sheets Formulas Everyone Should Know: SUMIFS, XLOOKUP and Pivot Tables',
    subtitle: 'Five tools that turn a spreadsheet from a list into an answer machine, with examples you can copy.',
    excerpt: 'Most people use a fraction of what spreadsheets can do. These five tools — SUMIFS, COUNTIFS, XLOOKUP, IF and pivot tables — handle most everyday questions at work, in a small business or at home.',
    tldr: [
      'SUMIFS adds up numbers that match your conditions, such as sales in one region.',
      'COUNTIFS counts rows that match your conditions.',
      'XLOOKUP finds a value in one column and returns the matching value from another.',
      'IF makes a decision, such as “Paid” or “Overdue”.',
      'Pivot tables summarise thousands of rows in a few clicks, with no formulas.',
    ],
    category: 'AI Products & Tools',
    tags: ['Spreadsheets', 'Excel', 'Google Sheets', 'Productivity'],
    at: '2026-12-24T10:20:00Z',
    minutes: 7,
    courses: ['ai-for-productivity-and-workflow-automation', 'ai-basics-getting-started-with-ai'],
    content: `
Spreadsheets are the most widely used data tool in the world. Most people use them as lists, but a few formulas turn them into something much more powerful: a tool that *answers questions*.

All examples below work in both **Microsoft Excel** (Microsoft 365 and recent versions) and **Google Sheets**. Imagine a simple sales sheet:

| | A: Date | B: Region | C: Product | D: Amount |
|---|---|---|---|---|
| 2 | 02/12 | North | Bread | 1,500 |
| 3 | 02/12 | South | Cake | 4,000 |
| 4 | 03/12 | North | Cake | 3,500 |

### 1. SUMIFS: add up what matches

"How much did we sell in the North?"

\`=SUMIFS(D:D, B:B, "North")\`

Read it as: *add up column D, where column B is "North"*. You can add more conditions:

\`=SUMIFS(D:D, B:B, "North", C:C, "Cake")\`

That adds up only cake sales in the North.

### 2. COUNTIFS: count what matches

"How many cake orders did we have?"

\`=COUNTIFS(C:C, "Cake")\`

It works just like SUMIFS, but counts rows instead of adding values.

### 3. XLOOKUP: find and fetch

Suppose a second sheet called *Prices* lists products in column A and prices in column B. To find the price of whatever product is in cell C2:

\`=XLOOKUP(C2, Prices!A:A, Prices!B:B, "Not found")\`

Read it as: *look for C2 in the Prices product list, and return the matching price; if it is not there, say "Not found"*.

XLOOKUP replaces the older VLOOKUP in Microsoft 365 and Google Sheets. It is easier to read and does not break when you add columns.

${figure('spreadsheet-formulas-everyone-should-know', 'Many people still print and check figures by hand. A few formulas can do that checking for you.')}

### 4. IF: make a decision

In an invoice sheet with the due date in column E:

\`=IF(E2 < TODAY(), "Overdue", "On time")\`

Read it as: *if the due date is before today, show "Overdue", otherwise show "On time"*. Combine it with conditional formatting to colour overdue rows red.

### 5. Pivot tables: answers without formulas

A pivot table summarises a whole table in a few clicks:

1. Click anywhere inside your data.
2. Choose **Insert → PivotTable** (Excel) or **Insert → Pivot table** (Google Sheets).
3. Drag *Region* into **Rows**, *Product* into **Columns** and *Amount* into **Values**.

You now have total sales for every region and product, which updates when you refresh it. Pivot tables are often the fastest way to spot patterns in large lists.

### Habits that prevent mistakes

- **Keep data tidy:** one header row, one type of information per column, no merged cells in the data.
- **Use real dates and numbers,** not text that looks like them.
- **Check results by hand** on a small sample the first time you use a formula.
- **Turn your data into a table** (Ctrl+T in Excel) so formulas grow automatically with new rows.

### Let AI help — and check it

AI assistants, including those built into Excel and Google Sheets, can now write formulas from a plain description such as "add up cake sales in the North". That saves time, but always check the result on a few rows you can verify yourself.

Spreadsheets are also the first step in data analysis. Our **Data Analysis** [tutoring track](/academy#tracks) starts here and goes on to SQL and Python, and the [AI for Productivity course](/courses/ai-for-productivity-and-workflow-automation) shows how AI speeds up everyday spreadsheet work.

### Sources

- [SUMIFS function (Microsoft)](https://support.microsoft.com/en-us/excel/functions/sumifs-function)
- [COUNTIFS function (Microsoft)](https://support.microsoft.com/en-us/excel/functions/countifs-function)
- [XLOOKUP function (Microsoft)](https://support.microsoft.com/en-us/excel/functions/xlookup-function)
- [Create a PivotTable (Microsoft)](https://support.microsoft.com/en-us/excel/get-started/create-a-pivottable-to-analyze-worksheet-data)
- [Create and use pivot tables (Google Sheets Help)](https://support.google.com/docs/answer/1272900)
`,
  }),
  post({
    n: 10,
    slug: 'no-code-automation-zapier-make-n8n',
    title: 'No-Code Automation: Save Hours a Week With Zapier, Make or n8n',
    subtitle: 'When this happens, do that. How to spot boring, repeated tasks and hand them to software, without writing code.',
    excerpt: 'Automation tools connect the apps you already use, so routine tasks happen by themselves. We explain how they work, compare three popular tools, and walk through a first automation you can build in an afternoon.',
    tldr: [
      'Every automation has a trigger (“when this happens”) and actions (“do this”).',
      'Zapier is the easiest to start; Make is visual and flexible; n8n can be self-hosted and is popular for AI workflows.',
      'Good first automations: saving form entries to a sheet, sending reminders, sorting emails.',
      'Start with one small, frequent task and test it carefully.',
      'Keep personal data safe and check what each tool can access.',
    ],
    category: 'Prompt Engineering & Workflows',
    tags: ['Automation', 'No-Code', 'Productivity', 'Workflows'],
    at: '2026-12-24T10:30:00Z',
    minutes: 6,
    courses: ['ai-for-productivity-and-workflow-automation', 'build-your-own-ai-agent', 'ai-basics-getting-started-with-ai'],
    content: `
How much of your week goes on copying information from one place to another? Forwarding emails, updating spreadsheets, sending the same reminder, saving attachments to a folder. Automation tools can do much of this for you, and you do not need to write code.

### How automation works: trigger and action

Every automation follows the same simple pattern:

- **Trigger:** "When this happens…" — a new form entry, a new email, a new row in a sheet, a set time every Monday.
- **Action(s):** "…do this." — add a row, send a message, create a task, save a file.

For example: *When someone fills in my website contact form → add their details to a Google Sheet → send me a WhatsApp or Slack message.*

### Three popular tools

| Tool | Best for | Things to know |
|---|---|---|
| **Zapier** | Beginners; thousands of app connections | Very easy; free plan is limited, costs rise with use |
| **Make** | Visual, multi-step workflows | Drag-and-drop map of your workflow; more flexible, slightly more to learn |
| **n8n** | Technical users, AI workflows, data control | Can run on your own server; strong AI features; more setup |

All three offer free plans or trials. Prices and limits change, so check each tool's own pricing page.

${figure('no-code-automation-zapier-make-n8n', 'Automation tools work with the apps a team already uses, so less time goes on copying and pasting between screens.')}

### Your first automation: form entries to a spreadsheet

1. **Choose the trigger:** your form tool (for example Google Forms or Typeform) — "New response".
2. **Connect your account** when the tool asks. Give it only the access it needs.
3. **Choose the action:** Google Sheets — "Add row". Match each form question to a column.
4. **Test it** by submitting the form yourself and checking that the row appears correctly.
5. **Turn it on,** then check it again after a few real entries.

### Adding AI

Most automation tools now include AI steps. For example: *new customer email → AI sorts it as "question", "complaint" or "order" and drafts a reply → the draft waits for a person to approve it.* This saves time while keeping a human in charge of what is sent.

### Which tasks to automate first

Look for tasks that are:

- **frequent** (daily or weekly);
- **rule-based** (the same steps each time); and
- **boring** (no judgement needed).

Avoid automating tasks that need careful judgement or that could cause harm if they go wrong, such as payments or messages to many customers, until you have tested them thoroughly.

### Staying safe

- **Check permissions.** An automation tool may be able to read your email or files. Only connect what is needed.
- **Protect personal data.** If you handle customers' details, follow your country's data protection law, such as the NDPA in Nigeria or the GDPR in Europe.
- **Name and document automations** so you or a colleague can fix them later.

Our [AI for Productivity and Workflow Automation](/courses/ai-for-productivity-and-workflow-automation) course shows step by step how to design reliable automations with AI, and the **AI for Your Job** [tutoring track](/academy#tracks) helps you apply them to your own work.

### Sources

- [What is a Zap? (Zapier Help)](https://help.zapier.com/hc/en-us/articles/8496309697421-What-is-a-Classic-Zap)
- [Make Help Center](https://help.make.com/)
- [Build your first workflow (n8n Docs)](https://docs.n8n.io/build-your-first-workflow)
- [Building AI workflows (n8n Docs)](https://docs.n8n.io/build/integrate-ai)
`,
  }),
  post({
    n: 11,
    slug: 'how-ai-learns-training-data-and-bias',
    title: 'How AI Learns From Examples: Training Data and Bias, Explained Simply',
    subtitle: 'AI is only as fair as the examples it learns from. What “training” means, how bias creeps in, and what people do about it.',
    excerpt: 'AI systems learn patterns from huge numbers of examples. When those examples are unbalanced, the AI can be unfair to some people. We explain training data in plain words, look at a famous study, and show how bias can be reduced.',
    tldr: [
      'AI learns by finding patterns in examples, called training data.',
      'If the examples are unbalanced or reflect unfair history, the AI can learn unfair patterns.',
      'A 2018 MIT study found face-analysis systems made far more errors for darker-skinned women than lighter-skinned men.',
      'Bias is reduced with better data, testing across groups, and human oversight.',
      'You can try training a simple AI yourself with free tools.',
    ],
    category: 'AI Ethics, Safety & RLHF',
    tags: ['AI Basics', 'Bias', 'Training Data', 'Ethics'],
    at: '2026-12-24T10:40:00Z',
    minutes: 6,
    courses: ['ai-ethics-safety-and-responsible-use', 'machine-learning-essentials', 'ai-basics-getting-started-with-ai'],
    content: `
How does a computer learn to recognise a cat, translate a sentence or suggest the next word in a message? Not by being given a list of rules, but by studying a huge number of examples. Understanding this simple idea explains both why AI is powerful and why it can sometimes be unfair.

### Learning from examples

Imagine teaching a child what a mango is. You do not give them a definition; you show them many mangoes: green, yellow, big, small, whole and sliced. Soon they can recognise one they have never seen before.

Machine learning works in a similar way:

1. **Collect examples** — for instance, thousands of photos, each labelled "cat" or "not cat". This is the **training data**.
2. **Train the model** — the computer adjusts millions of internal numbers until it gets the labels right as often as possible.
3. **Test it** on new examples it has never seen, to check it really learned the pattern.
4. **Use it** in the real world.

Large language models, such as the AI chat assistants, learn from enormous amounts of text in a similar way, then receive extra training from human feedback to be more helpful and safe.

${figure('how-ai-learns-training-data-and-bias', 'Researchers test AI and robots carefully before they are used in the real world, including how well they work for different people.')}

### How bias creeps in

The AI only knows what is in its examples. Problems appear when the examples are:

- **Unbalanced:** if most face photos show lighter-skinned men, the system gets less practice with everyone else.
- **Shaped by unfair history:** if a company hired mostly men in the past, an AI trained on old hiring decisions may learn to prefer men.
- **Labelled carelessly:** people label training data, and their mistakes or assumptions become part of the AI.

### A famous example

In 2018, researchers at the MIT Media Lab, led by Joy Buolamwini, tested commercial face-analysis systems that guessed whether a face was male or female. The error rate was **0.8% for lighter-skinned men** but **up to 34.7% for darker-skinned women**. The systems had simply seen far fewer examples of darker-skinned women. The study, called *Gender Shades*, led several companies to improve their systems.

The lesson: an AI can look very accurate *on average* while performing badly for particular groups.

### How people reduce bias

- **Better, more representative data:** making sure training examples include the full range of people who will use the system.
- **Testing by group:** checking accuracy separately for different groups, not just overall.
- **Human oversight:** keeping people in charge of important decisions, such as hiring, loans or medical care.
- **Transparency:** explaining what data a system was trained on and where it may be weaker.

AI data annotators and evaluators — a growing type of job — play a direct part in this work by labelling data carefully and spotting problems in AI answers.

### Try it yourself

**Google's Teachable Machine** is a free website where you can train a simple image or sound model in minutes, using your webcam. Try training it with photos taken only in bright light, then test it in a dim room. You will see bias appear in front of you, and understand why balanced data matters.

To learn more, our free [AI Ethics, Safety and Responsible Use](/courses/ai-ethics-safety-and-responsible-use) course covers bias in depth, and [Machine Learning Essentials](/courses/machine-learning-essentials) explains how training works.

### Sources

- [Study finds gender and skin-type bias in commercial AI systems (MIT News, 2018)](https://news.mit.edu/2018/study-finds-gender-skin-type-bias-artificial-intelligence-systems-0212)
- [Gender Shades project](http://gendershades.org/)
- [Teachable Machine (Google)](https://teachablemachine.withgoogle.com/)
- [How AI works (Code.org)](https://code.org/en-US/curriculum/how-artificial-intelligence-works)
- [Experience AI lessons (Raspberry Pi Foundation and Google DeepMind)](https://experience-ai.org/en/units)
`,
  }),
  post({
    n: 12,
    slug: 'prompting-101-four-part-formula',
    title: 'Prompting 101: The Four-Part Formula for Better AI Answers',
    subtitle: 'Role, context, task and format. A simple recipe that turns vague AI replies into useful ones, with before-and-after examples.',
    excerpt: 'The quality of an AI answer depends heavily on the question. This four-part formula — role, context, task and format — works with any AI assistant and takes seconds to use. Here is how, with examples.',
    tldr: [
      'Role: tell the AI who to act as, or who the answer is for.',
      'Context: give the background it cannot guess.',
      'Task: say exactly what you want, with a clear verb.',
      'Format: describe the shape of the answer — length, structure, tone.',
      'Then review, ask follow-up questions and check facts.',
    ],
    category: 'Prompt Engineering & Workflows',
    tags: ['Prompting', 'AI Assistants', 'Productivity', 'Beginners'],
    at: '2026-12-24T10:50:00Z',
    minutes: 6,
    courses: ['generative-ai-and-prompt-engineering', 'ai-prompting-and-data-annotation', 'ai-basics-getting-started-with-ai'],
    content: `
Ask an AI assistant "write an email" and you will get something generic. Ask it well, and you get something you can almost send. The difference is the prompt — the instruction you type.

You do not need special tricks. A simple four-part formula works with any assistant, including Claude, ChatGPT, Gemini and Microsoft Copilot.

### The formula: Role + Context + Task + Format

**1. Role** — who should the AI act as, or who is the answer for?
*"You are an experienced primary school teacher."* or *"Explain this for a 12-year-old."*

**2. Context** — what background does it need? The AI does not know your situation unless you tell it.
*"I run a small bakery in Enugu. A customer complained their birthday cake arrived late."*

**3. Task** — what exactly do you want? Use a clear verb: write, summarise, compare, list, explain, check.
*"Write a reply apologising and offering a discount on their next order."*

**4. Format** — what shape should the answer take?
*"Keep it under 100 words, warm but professional, and end with my name, Ada."*

### Before and after

**Before:** *"Write an apology email."*
Result: a long, generic letter that could be from anyone.

**After:** *"You are a friendly small-business owner. I run a bakery in Enugu, and a customer's birthday cake arrived two hours late yesterday because our van broke down. Write a short apology email offering 15% off their next order. Under 100 words, warm and professional, signed 'Ada'."*
Result: a specific, believable message that needs only light editing.

${figure('prompting-101-four-part-formula', 'A few extra words in your prompt often save several rounds of back-and-forth.')}

### More examples

**Studying:** *"You are a patient maths tutor. I am a secondary school student preparing for exams and I find fractions confusing. Explain how to add fractions with different denominators, with two worked examples. Use simple language and short steps."*

**Work:** *"You are an experienced HR manager. Our team of 12 is moving to a four-day office week. Draft an announcement email to staff explaining the change and the reasons. Use a positive tone, three short paragraphs, and finish with who to contact for questions."*

**Planning:** *"Act as a travel planner. My family of four (two children aged 6 and 10) is visiting Lagos for three days in April on a moderate budget. Suggest a day-by-day plan. Present it as a table with morning, afternoon and evening."*

### Four habits that make it work even better

1. **Give examples.** If you want a particular style, paste a short example of it.
2. **Ask for questions first.** "Before you answer, ask me any questions you need." This often improves the result a lot.
3. **Refine in conversation.** "Make it shorter", "more formal", "add a call to action" — you do not need to start again.
4. **Check facts.** AI can state wrong information confidently. Verify names, numbers, dates and anything important.

### What not to share

Do not paste passwords, bank details, other people's private information or confidential work documents into AI tools unless your organisation has approved the tool for that use.

### Practise

Try the formula on something you need this week: an email, a lesson plan, a social media post. Our [Generative AI and Prompt Engineering](/courses/generative-ai-and-prompt-engineering) course goes much deeper, and the [AI Prompting & Data Annotation](/courses/ai-prompting-and-data-annotation) course shows how prompting skills connect to real AI jobs. Both are included in the [free one-month pass](/free-pass).

### Sources

- [Prompting best practices (Anthropic, Claude Docs)](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
- [Gemini prompting guide (Google Workspace)](https://workspace.google.com/learning/content/gemini-prompt-guide)
- [Get started writing prompts in Microsoft 365 Copilot (Microsoft)](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-writing-prompts-in-microsoft-365-copilot)
`,
  }),
];
