import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI for Marketing, SEO and Social Media. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_MARKETING_COURSE: Course = {
  id: 'crs_ai_marketing_32',
  instructor_id: 'usr_instructor_001',
  title: 'AI for Marketing, SEO and Social Media',
  slug: 'ai-for-marketing-seo-and-social-media',
  description: 'Use AI to understand your customers, plan content, write copy that sells, get found in search and AI answers, grow on social media, run email campaigns and measure what works, while staying truthful, legal and on-brand. For marketers, small-business owners, freelancers and anyone who promotes a product, service or cause, in any country. No technical background needed; every activity has a free route. Ends with a 30-day AI-assisted marketing plan and a 30-question final test.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Plan, create and measure marketing that works, with AI doing the heavy lifting and you in charge.',
  duration_weeks: 4,
  weekly_hours: '2–3 hrs/week',
  skills: [
    'Customer Research with AI',
    'Content Strategy',
    'Copywriting',
    'SEO and AI Search Visibility',
    'Social Media Marketing',
    'Email Marketing',
    'Marketing Analytics',
    'Responsible Advertising',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-for-marketing-seo-and-social-media.svg',
  is_published: true,
  created_at: '2026-12-21T10:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_marketing_32',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_mkm_00',
      course_id: 'crs_ai_marketing_32',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_mkm_00_00',
          section_id: 'sec_mkm_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Choose what you’ll market during the course before Module 1.',
          content: `### Welcome to AI for Marketing, SEO and Social Media

Marketing has always been about three things: understanding people, giving them a reason to care, and showing up where they are. AI hasn't changed that. What it has changed is the **speed and cost** of the work: research that took a week now takes an afternoon, and a single idea can become a blog post, five social posts, an email and an ad in an hour.

It has also changed **where people find you**. Search results now include AI-written answers, and many people ask AI assistants for recommendations directly. And it has created new risks: floods of bland content, fake reviews, misleading claims and privacy mistakes, all of which can damage a brand quickly and break the law.

This course teaches you to use AI to do better marketing, not just more of it. It's for marketers, small-business owners, freelancers, non-profit teams and anyone who promotes a product, service or cause, **in any country**. Examples come from businesses around the world, and laws are explained as patterns you can match to your own country.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

#### 1. What you'll be able to do by the end

- Decide where AI helps in marketing and which decisions stay with people.
- Research customers and competitors with AI, without inventing "insights".
- Build a content strategy and calendar, and write copy in a consistent brand voice.
- Improve how you appear in search engines and AI-generated answers, following official guidance.
- Plan and create social media content, manage communities, and use AI features in ads responsibly.
- Run permission-based email campaigns and measure results with clear goals and simple analytics.
- Keep your marketing truthful, properly disclosed, privacy-respecting and inclusive.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No technical background needed |
| **Length** | About 10 hours: 4 weeks at about 2 to 3 hours a week |
| **Start date** | Rolling admissions: start whenever you like and go at your own pace |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including a capstone) and 6 module quizzes |
| **Final test** | 30 questions, 45 minutes, 70% to pass (at least 21 correct) |

#### How this course stays up to date

AI tools change every few weeks: new apps launch, features are renamed, prices move and some tools disappear. So this course is written in two layers:

- **Skills that last.** How to plan the work, give clear instructions, check the results, protect people's privacy and stay honest with the people you work for. These don't change when an app does, and they are what the quizzes and the final test are about.
- **Details that change.** Tool names, features, plan limits and rules. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When a tool or rule and a lesson disagree, the official page wins.**

The course never quotes prices for tools: they change too often. Follow the official link when you need one.

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**A running example.** You'll follow *Amara*, who does all the marketing for *Raíces*, a made-up small coffee roaster in Medellín, Colombia. Raíces sells beans to cafés in Colombia and ships online orders to customers in the United States, Spain and Germany. Amara has a small budget, a busy owner, an online shop, an email list of 2,000 people and social accounts that "post when someone remembers". Along the way you'll also meet *Kenji*, a freelance social media manager in Osaka who looks after five small clients.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Marketing foundations** | Where AI fits in marketing; customer and competitor research | About 1 hour 15 minutes |
| **2. Content and copy** | Content strategy and calendars; writing copy that converts | About 1 hour 30 minutes |
| **3. Search** | SEO fundamentals; visibility in AI answers and local search | About 1 hour 30 minutes |
| **4. Social media** | Social strategy and content; communities, ads and influencers | About 1 hour 30 minutes |
| **5. Email and measurement** | Email marketing and automation; measuring results | About 1 hour 15 minutes |
| **6. Responsible marketing** | Truthful advertising and disclosure; privacy and brand safety | About 1 hour 15 minutes |
| **7. Capstone and final test** | A 30-day marketing plan, then revision | About 2 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours |
| **Week 3** | Modules 5 and 6 | 2 to 3 hours |
| **Week 4** | The capstone, revision and the final test | 2 hours |

#### Quizzes and the final test

**The starting quiz** is not graded. It shows you what you already know. Choose "I'm not sure" whenever you don't know an answer, rather than guessing.

**Module quizzes** come at the end of Modules 1 to 6. Each has **5 questions**, and you need **4 out of 5 (70%)** to pass. You'll see an explanation after each answer, and you can retake a quiz as often as you like.

**The final test** comes after Module 7: **30 questions in 45 minutes**, with a timer that submits automatically when time runs out. You can move between questions and flag any to come back to. You need **70%, which is at least 21 out of 30**, to pass. The test is about the lasting skills in the course, not about where a button is in one app.

#### What you need to do to pass

1. **Complete every lesson**, marking each reading lesson complete.
2. **Pass all six module quizzes** with at least 70%.
3. **Pass the final test** with at least 70%.

When every lesson is complete, your **certificate of completion** appears on your dashboard.

#### 5. What you'll need

- **A computer** with internet access.
- **A free AI assistant account.** Any general AI chat assistant works. Some activities also use free tools such as a search engine's webmaster tools or a free analytics account.
- **Something to market.** Your own business, an employer or client (with permission), a cause you care about, or Raíces.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rule for this whole course:** never paste customers' personal data (names, emails, order histories) into an AI tool unless your organisation has approved that tool for it. Every activity works with anonymised or invented data.

#### 6. Related ReactJav courses

- [AI Video and Content Creation](/courses/ai-video-and-content-creation): make videos, images and audio for your campaigns.
- [AI-Assisted Graphic Design and Branding](/courses/ai-assisted-graphic-design-and-branding): build the brand identity your marketing uses.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): the wider business picture.
- [Data Analysis with AI](/courses/data-analysis-with-ai): go deeper into analysing your marketing data.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- For marketers, business owners, freelancers and non-profit teams in any country.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 10 hours in total.
- Skills that last are tested; tool details sit in dated "Changes often" boxes with official links.
- Golden rule: no customer personal data in AI tools that aren't approved for it.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Choose what you'll market during the course.
- Open a free AI assistant account.
- Work through Modules 1 to 6, then build your 30-day plan in the capstone and pass the final test.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mkm_00_01',
          section_id: 'sec_mkm_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_pre_1',
              lesson_id: 'les_mkm_00_01',
              question: 'Which marketing decision should stay with a person rather than an AI tool?',
              options: [
                'Choosing the brand’s positioning and what it promises customers',
                'Summarising a set of anonymised customer reviews',
                'Generating ten draft headlines to choose from',
                'Suggesting times to schedule social posts',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_pre_2',
              lesson_id: 'les_mkm_00_01',
              question: 'An AI tool writes “92% of customers prefer our beans”. What should you do?',
              options: [
                'Remove it unless you have real evidence for the number',
                'Publish it, because AI tools check their facts',
                'Round it to 90% to make it sound more natural',
                'Add “approximately” in front and publish it',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_pre_3',
              lesson_id: 'les_mkm_00_01',
              question: 'What does search engine guidance say about AI-generated content?',
              options: [
                'All AI-generated content is banned from search results',
                'You must hide that AI was used',
                'AI content always ranks higher than human writing',
                'Helpful, people-first content is fine however it’s made; mass-produced low-value pages are not',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_pre_4',
              lesson_id: 'les_mkm_00_01',
              question: 'What is “search intent”?',
              options: [
                'The number of times a keyword is repeated on a page',
                'The price of an advert',
                'What the person searching is actually trying to achieve',
                'How fast a website loads',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_pre_5',
              lesson_id: 'les_mkm_00_01',
              question: 'An influencer is paid to post about your product. What is generally required?',
              options: [
                'Nothing, if the influencer genuinely likes the product',
                'A disclosure hidden in a long list of hashtags',
                'A disclosure only if the post is a video',
                'A clear disclosure that the post is an advertisement or paid partnership',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_mkm_pre_6',
              lesson_id: 'les_mkm_00_01',
              question: 'Which is the best basis for a marketing email list?',
              options: [
                'Every address found on competitors’ websites',
                'People who chose to subscribe and can easily unsubscribe',
                'Addresses copied from business cards at an event',
                'Email addresses bought from a list seller',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_mkm_pre_7',
              lesson_id: 'les_mkm_00_01',
              question: 'What is the purpose of a UTM tag on a link?',
              options: [
                'To stop the link being shared',
                'To show in analytics which campaign brought a visitor',
                'To make the link shorter',
                'To improve the page’s search ranking',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_mkm_pre_8',
              lesson_id: 'les_mkm_00_01',
              question: 'Which practice breaks consumer protection rules in many countries?',
              options: [
                'Replying politely to a negative review',
                'Showing a genuine review with the customer’s permission',
                'Posting fake customer reviews written by AI',
                'Asking real customers to leave honest reviews',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_01',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 1: Marketing foundations',
      position: 2,
      lessons: [
        {
          id: 'les_mkm_01_01',
          section_id: 'sec_mkm_01',
          title: '1.1 Where AI fits in marketing',
          type: 'article',
          summary: 'The customer journey, what AI does well, what stays human, three common mistakes and a reusable marketing brief.',
          implementation_tip: 'Write your marketing brief once and paste it into every AI task.',
          content: `### Where AI fits in marketing

AI can draft, summarise, brainstorm, translate, analyse and personalise at a speed no team can match. But marketing that works still depends on choices AI can't make for you. This lesson maps where AI helps and where you stay in charge.

#### 1. The marketing journey

A simple way to think about marketing is the journey a customer takes:

| Stage | The customer... | Typical marketing work |
|---|---|---|
| **Awareness** | discovers you exist | Social posts, search, PR, ads, partnerships |
| **Consideration** | compares options | Website content, reviews, comparisons, emails |
| **Purchase** | decides and buys | Product pages, offers, checkout, sales conversations |
| **Retention** | comes back, or doesn't | Onboarding emails, support, loyalty, community |
| **Advocacy** | recommends you | Reviews, referrals, user content |

![The customer journey: awareness, consideration, purchase, retention and advocacy, from many people to a loyal few.](/lesson-images/ai-marketing/customer-journey.svg)

AI can help at every stage. The question is always: **which tasks, and with what checks?**

#### 2. What AI does well, and what stays human

| AI does well | You stay in charge of |
|---|---|
| First drafts of posts, emails, ads and articles | **Strategy:** who you serve, what you stand for, where you compete |
| Variations to test (headlines, hooks, calls to action) | **Brand voice and judgment:** what feels right for your brand |
| Summarising research, reviews and survey answers | **Truth:** every claim, number and promise you publish |
| Repurposing one piece into many formats | **Relationships:** customers, partners, journalists, creators |
| Translating and adapting for other markets | **Ethics and law:** disclosure, privacy, fairness |
| Spotting patterns in performance data | **Final decisions** about budget and what to publish |

#### 3. Three ways AI marketing goes wrong

1. **Sameness.** Many brands now ask the same tools for the same things and get the same bland results. Your distinctive knowledge, stories and opinions are what make content worth reading. Feed them in.
2. **Invented facts.** AI tools can produce confident but false statistics, quotes, product features or customer "insights". Every fact needs a source.
3. **Volume over value.** Publishing far more content doesn't help if no one wants it. Search engines and social platforms increasingly reward usefulness and engagement, not quantity.

#### 4. Giving AI the context it needs

Generic prompts produce generic marketing. Create a **marketing brief** you can paste in at the start of any task:

\`\`\`text
Business: Raíces, small specialty coffee roaster in Medellín, Colombia.
Customers: home coffee lovers (25-45) in Colombia, the US, Spain and Germany; independent cafés in Colombia.
What makes us different: we buy directly from 14 named farms within 200 km and print the farm and harvest date on every bag.
Brand voice: warm, knowledgeable, never snobby; short sentences; a little humour.
Avoid: health claims, "best in the world", criticising other brands.
Goal this quarter: grow repeat online orders by 20%.
\`\`\`

Save it as a document or as custom instructions in your AI tool, and update it as you learn.

> **Changes often (last checked December 2026).** AI assistants add marketing features (brand voice settings, built-in image generation, analytics connections) frequently. For the current details, see [your AI tool’s official help pages and the Google Search Central documentation](https://developers.google.com/search/docs).

#### 5. Amara's starting point

Amara lists her weekly tasks and marks each one: **AI drafts, I check** (product descriptions, social captions, email drafts), **AI helps me think** (campaign ideas, research summaries), and **people only** (supplier stories, café partnerships, replying to unhappy customers, budget). She writes the Raíces brief above and finds that drafts using it need far less editing.

#### Your turn

1. Map your marketing work onto the five journey stages. Where are the biggest gaps?
2. List ten marketing tasks you do (or will do) and label each: AI drafts, AI helps me think, or people only.
3. Write a marketing brief for your business using the six headings in section 4.
4. Ask an AI assistant for three social posts with and without the brief. Compare the results.

> **Free route:** use any free AI assistant; keep your brief in a free document.

#### Official pages to bookmark

- [Google Search Central documentation](https://developers.google.com/search/docs): how search works and official guidance
- [UNESCO: Recommendation on the Ethics of AI](https://www.unesco.org/en/artificial-intelligence/recommendation-ethics)`,
          lecture_notes: `#### Key points
- Think in journey stages: awareness, consideration, purchase, retention, advocacy.
- AI drafts, varies, summarises, repurposes, translates and spots patterns.
- People own strategy, brand voice, truth, relationships, ethics and final decisions.
- Watch for sameness, invented facts and volume over value.
- A reusable marketing brief gives AI the context it needs.

#### Words to know
- **Customer journey:** the stages people go through from discovering you to recommending you.
- **Brand voice:** the consistent personality in how a brand writes and speaks.
- **Repurposing:** turning one piece of content into several formats.
- **Marketing brief:** a short summary of business, customers, difference, voice, limits and goals.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mkm_01_02',
          section_id: 'sec_mkm_01',
          title: '1.2 Know your customer: research with AI',
          type: 'article',
          summary: 'Sources of real insight, review analysis, personas and jobs to be done, competitor research and research ethics.',
          implementation_tip: 'Ask for exact quotes so you can check every theme.',
          content: `### Know your customer: research with AI

Good marketing starts with understanding people: what they need, what they worry about, what words they use and where they spend time. AI can speed up research enormously, as long as you feed it **real evidence** and treat its suggestions as hypotheses to check.

#### 1. Sources of real customer insight

| Source | What it tells you | How AI helps |
|---|---|---|
| **Reviews** (yours and competitors') | What people love, hate and expect | Group comments into themes; pull out exact phrases |
| **Customer emails and support chats** | Questions, problems, objections | Summarise frequent questions (anonymise first) |
| **Surveys** | Preferences, reasons for buying | Draft unbiased questions; analyse open answers |
| **Interviews** | Deep motivations and stories | Draft interview guides; summarise transcripts (with consent) |
| **Search data** | What people are looking for | Group keyword ideas by intent |
| **Social conversations and forums** | Language, trends, frustrations | Summarise public discussions you've collected |
| **Sales and website data** | What people actually do | Spot patterns and questions to investigate |

![Research with AI: collect real evidence, anonymise it, let AI find themes, spot-check them yourself, then turn them into personas and ideas.](/lesson-images/ai-marketing/research-flow.svg)

#### 2. Analysing reviews: a worked prompt

\`\`\`text
Below are 120 anonymised customer reviews of specialty coffee subscriptions (ours and two competitors).
1. Group them into 6-8 themes. For each theme give: a name, how many reviews mention it, and 2 short exact quotes.
2. Separate praise from complaints.
3. List the exact words customers use to describe what they want.
Only use what's in the reviews. If something is unclear, say so.
[reviews]
\`\`\`

The instruction to **use only the reviews** and give **exact quotes** keeps the analysis grounded. Spot-check counts and quotes yourself.

#### 3. Personas: useful, but don't let AI invent your customers

A **persona** is a short profile of a typical customer group: their goals, problems, objections and where they find information. AI can draft personas from your research. But beware **"synthetic" personas** built from nothing: they sound convincing and may reflect stereotypes, not your actual customers. Use them to generate questions, then check with real people.

A helpful lens is **jobs to be done**: what is the customer trying to get done? ("Make great coffee at home without expensive equipment." "Give my café a story customers remember.")

#### 4. Competitor research

Ask AI to help you compare competitors' **positioning, offers, prices you've collected, content themes and reviews**. Give it the material (copied from public websites and reviews), rather than asking it to "know" about competitors: its knowledge may be outdated or wrong. Summarise as a simple table: who they target, their main promise, their strengths and their gaps.

#### 5. Research ethics and privacy

- Collect **public** information only, and respect websites' terms.
- **Anonymise** customer data before using AI tools, unless your organisation has approved the tool for personal data.
- Get **consent** to record or transcribe interviews.
- Don't present AI-generated "customer quotes" as real.

> **Changes often (last checked December 2026).** Many survey, review and social listening tools now include AI summaries, and their data rules differ. For the current details, see [the official help pages of any tool you use, and the Google Search Central documentation](https://developers.google.com/search/docs).

#### 6. Amara's research

Amara exports 300 reviews (removing names), adds 150 competitor reviews from public pages, and asks AI to group them. Three themes stand out: freshness ("roasted last week"), knowing the farm, and confusion about grind size. She checks 20 reviews by hand to confirm the themes. The grind-size confusion becomes a content idea, and "know your farm" becomes the core of her messaging.

#### Your turn

1. Collect at least 50 real reviews or comments (yours, competitors' or public ones in your niche). Remove names.
2. Use the worked prompt to find themes and exact phrases. Spot-check five themes against the original text.
3. Draft two personas from your findings, each with a "job to be done". Mark which parts are evidence and which are guesses.
4. Build a competitor table for three competitors from their public material.

> **Free route:** use public reviews and any free AI assistant; a spreadsheet is enough for the competitor table.

#### Official pages to bookmark

- [Google Search Central: how search works](https://developers.google.com/search/docs/fundamentals/how-search-works)
- [ICO: UK GDPR guidance and resources](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/): an example of official data protection guidance`,
          lecture_notes: `#### Key points
- Feed AI real evidence: reviews, support questions, surveys, interviews, search and sales data.
- Ask for themes with counts and exact quotes; spot-check the results.
- Personas help, but AI-invented personas can reflect stereotypes; validate with real people.
- Give AI competitors' public material rather than relying on what it "knows".
- Collect public data, anonymise, get consent, never fake quotes.

#### Words to know
- **Persona:** a short profile of a typical customer group.
- **Jobs to be done:** what a customer is trying to achieve.
- **Positioning:** how a brand wants to be seen compared with alternatives.
- **Synthetic persona:** a persona generated without real research.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_01_03',
          section_id: 'sec_mkm_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI in marketing and customer research.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_01',
              lesson_id: 'les_mkm_01_03',
              question: 'Which marketing task is best handed to AI for a first draft?',
              options: [
                'Deciding which customers the brand will serve',
                'Replying to an angry customer’s complaint',
                'Writing ten headline variations to test',
                'Choosing what the brand promises customers',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_02',
              lesson_id: 'les_mkm_01_03',
              question: 'Why paste a marketing brief into the AI before a task?',
              options: [
                'It gives the AI your business context, voice and limits',
                'It removes the need to check the result',
                'It makes the AI respond faster',
                'It is required before the AI will write anything at all',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_03',
              lesson_id: 'les_mkm_01_03',
              question: 'When asking AI to analyse reviews, why request exact quotes?',
              options: [
                'So you can publish the quotes as testimonials without asking',
                'Because quotes make the report longer and more impressive',
                'So the themes stay grounded in what customers actually wrote',
                'Because AI cannot summarise without quotes',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_04',
              lesson_id: 'les_mkm_01_03',
              question: 'What is the main risk of personas generated by AI without research?',
              options: [
                'They are illegal in most countries',
                'They can only describe business customers, never individuals',
                'They are always too short to be useful',
                'They may reflect stereotypes rather than your real customers',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_05',
              lesson_id: 'les_mkm_01_03',
              question: 'What is the best way to research competitors with AI?',
              options: [
                'Ask it what it already knows about them and trust the answer',
                'Give it material copied from their public pages and reviews',
                'Ask it to guess their private sales figures',
                'Ask it to log in to their customer accounts',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_02',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 2: Content and copy',
      position: 3,
      lessons: [
        {
          id: 'les_mkm_02_01',
          section_id: 'sec_mkm_02',
          title: '2.1 Content strategy and calendars',
          type: 'article',
          summary: 'Content pillars, formats and channels, a content calendar, repurposing and original value.',
          implementation_tip: 'Plan one substantial piece a month and repurpose it.',
          content: `### Content strategy and calendars

Random posts get random results. A **content strategy** decides what you'll talk about, for whom, where and why, so every piece has a job. AI makes planning and producing content faster; the strategy keeps it focused.

#### 1. Content pillars

**Pillars** are three to five themes your brand will be known for, chosen where **your expertise** meets **your customers' interests**. For Raíces:

| Pillar | Why it matters to customers | Example content |
|---|---|---|
| **Know your farm** | People want to know where coffee comes from | Farmer profiles, harvest updates |
| **Better coffee at home** | Grind and brewing confusion came up in reviews | Brewing guides, grind-size chart |
| **Freshness** | Freshness is the top praised theme | Roast-date explainers, storage tips |
| **Café partners** | Builds local community and trust | Café spotlights, events |

Ask AI for pillar ideas, then choose using your research from Module 1.

#### 2. Formats and channels

Match formats to channels and stages of the journey:

- **Search (awareness, consideration):** guides, how-tos, comparisons, FAQs.
- **Social (awareness, community):** short videos, carousels, stories, behind-the-scenes.
- **Email (retention):** news, tips, offers, stories.
- **Website (purchase):** product pages, about page, reviews.

#### 3. The calendar

A content calendar lists **date, channel, pillar, format, topic, goal and status**. AI can draft a month of ideas quickly:

\`\`\`text
Using the brief and pillars below, suggest a 4-week content calendar for Instagram, our blog and our email newsletter.
Rules: 2 blog posts, 12 Instagram posts, 4 emails. Balance the pillars. Tie topics to real dates
(harvest in October; Black Friday; local holidays in Colombia, the US, Spain and Germany).
Return a table: date, channel, pillar, format, topic, goal.
[brief] [pillars]
\`\`\`

Check dates and holidays yourself: AI tools can get them wrong, especially for other countries.

#### 4. Repurposing: one idea, many pieces

Start with one substantial piece (an article, video or interview), then adapt it:

1. A **blog guide**: "How to choose the right grind for your coffee maker".
2. A **carousel** with the grind-size chart.
3. A **short video** showing the difference.
4. An **email** with the chart and a link to the guide.
5. **FAQ answers** on product pages.

![One grind-size guide becomes a blog guide, a carousel, a short video, an email and FAQ answers.](/lesson-images/ai-marketing/repurposing.svg)

AI is excellent at repurposing, but adapt for each platform's style; don't paste the same text everywhere.

#### 5. Original value beats volume

Ask: what can we say that **no one else can**? Your data, your experiences, your people, your opinions, your local knowledge. Raíces can write about the 14 named farms; a generic coffee blog can't. Search engines and readers both reward this kind of first-hand content.

> **Changes often (last checked December 2026).** Content planning features in AI assistants, social media schedulers and project tools change frequently. For the current details, see [Google’s guidance on creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

#### 6. Amara's first calendar

Amara chooses four pillars, asks AI for a draft calendar, and edits it heavily: she removes posts about an "International Coffee Day" date the AI got wrong for Colombia, adds a real harvest trip to one farm, and plans one big piece each month (October: the grind guide) with four repurposed pieces from it.

#### Your turn

1. Choose three to five content pillars, each linked to evidence from your customer research.
2. Use AI to draft a four-week calendar, then edit it: check every date, remove weak ideas, add real events.
3. Pick one substantial piece and plan four repurposed versions for different channels.
4. Write down three things only your brand can say.

> **Free route:** use a free AI assistant and a spreadsheet or free project board for the calendar.

#### Official pages to bookmark

- [Google: creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)`,
          lecture_notes: `#### Key points
- Three to five content pillars, where your expertise meets customers' interests.
- Match formats and channels to journey stages.
- A calendar records date, channel, pillar, format, topic, goal and status; check AI-suggested dates.
- Repurpose one substantial piece into many, adapted for each platform.
- Original, first-hand value beats volume.

#### Words to know
- **Content pillar:** a core theme your brand regularly covers.
- **Content calendar:** a schedule of planned content.
- **Carousel:** a multi-image social post people swipe through.
- **First-hand content:** content based on your own experience, data or expertise.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_02_02',
          section_id: 'sec_mkm_02',
          title: '2.2 Writing copy that converts',
          type: 'article',
          summary: 'Copy briefs, brand voice guides, AIDA and PAS, headlines, testing and editing AI drafts.',
          implementation_tip: 'Give the AI a fixed list of facts and forbid any others.',
          content: `### Writing copy that converts

**Copy** is the words that persuade: headlines, product descriptions, ads, emails, buttons. AI is a fast and tireless copywriting partner. Your job is to give it a sharp brief, keep the voice consistent, and make sure every claim is true.

#### 1. Start with a copy brief

Every piece of copy should answer:

- **Who** is reading, and what do they already know?
- **What** one action do you want them to take?
- **Why** should they care: the main benefit, in their words?
- **Proof:** what evidence supports it?
- **Where** will it appear, and how much space is there?

#### 2. A brand voice guide

Write a short voice guide and include it in prompts:

| | Raíces is... | Raíces is not... |
|---|---|---|
| **Tone** | Warm, curious, a little playful | Snobby, salesy, preachy |
| **Words** | "fresh", "farm", "your morning" | "premium", "world-class", "revolutionary" |
| **Style** | Short sentences; talk to "you" | Jargon without explanation |

Give two or three examples of copy you love; AI matches examples better than adjectives.

#### 3. Frameworks that help

- **AIDA:** Attention, Interest, Desire, Action.
- **PAS:** Problem, Agitate (show why it matters), Solution.
- **Features to benefits:** "roast date on every bag" (feature) → "you always know your coffee is fresh" (benefit).

\`\`\`text
Write 5 versions of a product description for our Finca La Esperanza beans (max 60 words each).
Use the PAS framework. Audience: home brewers who find supermarket coffee flat.
Facts you may use: roasted to order; washed process; notes of panela and orange; farm 90 km from Medellín.
Don't add any other facts. Follow the voice guide.
[voice guide]
\`\`\`

"Don't add any other facts" is important: AI tools love to invent awards, percentages and features.

#### 4. Headlines and hooks

Ask for many options, then choose. Good headlines are **specific, clear and benefit-led**: "Fresh-roasted coffee, delivered within 5 days of roasting" beats "Experience coffee excellence". Avoid clickbait that the content doesn't deliver.

![Weak copy is vague, hyped and unprovable; strong copy is specific, benefit-led and true.](/lesson-images/ai-marketing/weak-vs-strong-copy.svg)

#### 5. Testing copy

When you have enough traffic, **test** two versions (an A/B test) and let real behaviour decide. Change one thing at a time (the headline, not everything), and run the test long enough to be meaningful. Module 5 explains measurement.

#### 6. Edit like a professional

AI drafts often need:

- **Cutting:** remove filler ("In today's fast-paced world...").
- **Specifics:** replace vague words with concrete details.
- **Voice:** fix phrases that sound generic or off-brand.
- **Truth:** check every claim; remove anything you can't prove.
- **Reading aloud:** if it sounds odd spoken, it reads oddly too.

> **Changes often (last checked December 2026).** AI writing tools increasingly offer saved brand voices and style settings; features and names change often. For the current details, see [your AI tool’s official help pages and Google’s guidance on helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).

#### 7. Amara rewrites the shop

Amara rewrites all 12 product descriptions with AI using a fixed facts list for each coffee. Two drafts invent awards ("Cup of Excellence winner"), which she deletes. She tests two homepage headlines; "Coffee from 14 farms you can name" gets 18% more clicks to the shop than "Specialty coffee from Colombia" over four weeks.

#### Your turn

1. Write a voice guide for your brand with tone, words to use and avoid, style, and two examples.
2. Write a copy brief for one product, service or campaign.
3. Ask AI for five versions with a fixed facts list. Edit the best one using the five editing checks.
4. Plan an A/B test for one headline or button.

> **Free route:** use a free AI assistant; many website builders and email tools include basic A/B testing on free plans.

#### Official pages to bookmark

- [Google: creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [FTC: advertising and marketing basics](https://www.ftc.gov/business-guidance/advertising-marketing): an example of official advertising rules`,
          lecture_notes: `#### Key points
- Start every piece with a copy brief: who, what action, why, proof, where.
- A brand voice guide with examples keeps AI copy consistent.
- Frameworks such as AIDA, PAS and features-to-benefits structure persuasive copy.
- Give a fixed facts list and forbid invented facts.
- Ask for many headline options; test with real behaviour; edit for cuts, specifics, voice and truth.

#### Words to know
- **Copy:** persuasive marketing text.
- **AIDA / PAS:** copywriting frameworks.
- **Benefit:** what a feature means for the customer.
- **A/B test:** comparing two versions with real users to see which performs better.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_02_03',
          section_id: 'sec_mkm_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of content and copywriting.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_06',
              lesson_id: 'les_mkm_02_03',
              question: 'What are content pillars?',
              options: [
                'The posts that get the most likes each month',
                'The legal rules for publishing content',
                'A few core themes your brand regularly covers',
                'The paid advertising channels a brand uses',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_07',
              lesson_id: 'les_mkm_02_03',
              question: 'An AI-drafted calendar includes a holiday on the wrong date. What does this show?',
              options: [
                'AI suggestions about dates need checking',
                'Calendars should never include holidays',
                'Holiday dates are the same in every country',
                'The AI tool is broken and should be replaced immediately',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_08',
              lesson_id: 'les_mkm_02_03',
              question: 'Why tell the AI “don’t add any other facts” when writing product copy?',
              options: [
                'It helps the copy rank higher in search engines',
                'It is a required phrase for every prompt',
                'It makes the copy shorter',
                'AI tools may invent awards, numbers or features',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_09',
              lesson_id: 'les_mkm_02_03',
              question: 'Which headline is strongest?',
              options: [
                '“You won’t BELIEVE what’s in this coffee bag”',
                '“Coffee roasted to order and delivered within 5 days”',
                '“Experience the revolutionary world of coffee excellence today”',
                '“Coffee”',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_10',
              lesson_id: 'les_mkm_02_03',
              question: 'In an A/B test of a headline, what should you change between the two versions?',
              options: [
                'Only the headline',
                'Nothing, so the results stay fair',
                'Whatever the AI suggests, all at the same time',
                'The headline, the images, the price and the layout at once',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_03',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 3: Search',
      position: 4,
      lessons: [
        {
          id: 'les_mkm_03_01',
          section_id: 'sec_mkm_03',
          title: '3.1 SEO fundamentals in the age of AI',
          type: 'article',
          summary: 'How search works, search intent, keyword research, on-page basics and official guidance on AI content.',
          implementation_tip: 'Study what already ranks before you write.',
          content: `### SEO fundamentals in the age of AI

**Search engine optimisation (SEO)** helps the right people find you when they search. The basics have stayed remarkably stable: understand what people are looking for, create the best answer, and make your site easy for search engines to read. AI helps with each step, and search engines have published clear guidance on AI-generated content.

#### 1. How search works, briefly

Search engines **crawl** the web (discover pages), **index** them (store and understand them), and **rank** results for each search based on relevance and quality. They want to show the most **helpful, reliable** result for what the person wants.

![How search works: search engines crawl pages, index them, rank them for each search, and show the most helpful results.](/lesson-images/ai-marketing/how-search-works.svg)

#### 2. Search intent

Every search has an **intent**:

| Intent | Example | Best content |
|---|---|---|
| **Informational** | "how fine to grind coffee for a moka pot" | A clear guide |
| **Commercial** | "best coffee subscription Germany" | Comparisons, reviews, buying guides |
| **Transactional** | "buy Colombian coffee beans online" | Product or category page |
| **Navigational** | "Raíces coffee" | Your homepage |

The page that best matches intent usually wins. Look at what already ranks to understand what searchers want.

#### 3. Keyword research with AI

1. **Brainstorm** topics and questions with AI using your customer research.
2. **Check real demand** with search tools (search engines offer free keyword data in their advertising and webmaster tools; there are also free and paid third-party tools).
3. **Group** keywords by intent and topic: one page per main intent, not one page per keyword variation.
4. **Prioritise** topics where you can be genuinely helpful and where competition is realistic.

AI can't see real search volumes unless connected to a data source, so don't trust numbers it makes up.

#### 4. On-page basics

- A clear **title** and **headings** that match intent.
- Useful, well-organised content that answers the question **fully**.
- A descriptive **meta description** (it may be shown in results).
- **Images** with descriptive file names and alt text.
- **Internal links** to related pages.
- Readable URLs, and fast, mobile-friendly pages.

#### 5. What search engines say about AI content

Google's guidance focuses on **quality, not production method**: helpful, people-first content can rank however it's created, but using automation, including AI, to produce **lots of pages mainly to manipulate rankings** breaks its spam policies ("scaled content abuse"). Its quality guidance emphasises **experience, expertise, authoritativeness and trustworthiness** (often shortened to E-E-A-T). Other search engines publish similar guidelines.

In practice: use AI to research, outline and draft; add **first-hand experience**, original insight and expert review; check facts; and publish only what genuinely helps.

> **Changes often (last checked December 2026).** Search ranking systems and spam policies are updated regularly, and AI-related guidance is evolving. For the current details, see [Google Search Central’s guidance on AI-generated content](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content).

#### 6. Amara's grind guide

Searches show people asking about grind sizes for specific brewers. Amara creates one thorough guide covering moka pot, French press, filter and espresso, with her own photos of each grind and a downloadable chart. AI helps outline it and draft sections; she adds results from testing each grind at the roastery. After three months, it's the shop's top source of new visitors.

#### Your turn

1. Brainstorm 30 search questions your customers might ask, using AI and your research.
2. Group them by intent and topic, and choose one topic for a page.
3. Search for that topic and study the top results: format, depth, what's missing.
4. Outline a page that beats them with first-hand experience, and list the on-page basics you'll include.

> **Free route:** search engines’ webmaster tools and keyword planners have free versions; any AI assistant can help with outlines.

#### Official pages to bookmark

- [Google: SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [Google: spam policies for web search](https://developers.google.com/search/docs/essentials/spam-policies): including scaled content abuse
- [Google: guidance on AI-generated content](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a)`,
          lecture_notes: `#### Key points
- Search engines crawl, index and rank pages for helpful, reliable results.
- Match content to intent: informational, commercial, transactional, navigational.
- Brainstorm with AI, check real demand with search tools, group by intent, prioritise.
- On-page basics: titles, headings, full answers, meta descriptions, alt text, internal links, speed.
- AI content is judged on quality; mass-produced pages to manipulate rankings break spam policies.

#### Words to know
- **SEO:** improving how a site appears in search results.
- **Search intent:** what the searcher wants to achieve.
- **Indexing:** a search engine storing and understanding a page.
- **E-E-A-T:** experience, expertise, authoritativeness and trustworthiness.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_03_02',
          section_id: 'sec_mkm_03',
          title: '3.2 Visibility in AI answers and local search',
          type: 'article',
          summary: 'AI answers in search, structured data, local search, measuring search and international SEO.',
          implementation_tip: 'Put a short, direct answer near the top of each page.',
          content: `### Visibility in AI answers and local search

People increasingly get answers **without clicking a link**: AI-generated summaries at the top of search results, answers in AI assistants, map listings and rich results. This lesson covers how to be visible in these places, based on official guidance rather than hype.

#### 1. AI answers in search and assistants

Search engines now show **AI-generated overviews** for many queries, with links to sources. AI assistants with web search also cite pages. Official guidance from search engines is consistent: there's **no special trick**. The same practices that earn good rankings make your content more likely to be used and linked:

- Be the **clearest, most useful** source on your topic.
- Make pages **crawlable and indexable**.
- Use clear structure: headings, short answers to common questions, then detail.
- Show **evidence of experience and expertise**: real authors, real tests, real data.
- Keep information **accurate and current**.

![Five ways to be visible in AI answers: be the most useful source, be crawlable, use clear structure, show real expertise, and keep it current.](/lesson-images/ai-marketing/ai-answer-visibility.svg)

Be wary of services promising guaranteed placement in AI answers.

#### 2. Structured data

**Structured data** is code on your page (often in a format called JSON-LD) that describes its content to search engines: products, prices, reviews, events, recipes, FAQs, organisations. It can make you eligible for **rich results**. AI can draft structured data, but **validate** it with the search engine's official testing tools, and only mark up information that's visible on the page and true.

#### 3. Local search

If customers visit you, or you serve an area, **local search** matters:

- Claim and complete your **business profile** on major maps and search services: correct name, address, phone, hours, categories, photos.
- Keep details **consistent** everywhere online.
- **Ask real customers for reviews**, and reply to reviews politely, including negative ones.
- Create pages for each location or service area with genuinely local information.

Never buy, fake or incentivise reviews in ways the platform or the law prohibits (Module 6).

#### 4. Measuring search performance

Free **webmaster tools** from search engines show the searches you appear for, impressions, clicks, and indexing problems. Combine them with your analytics (Module 5) to see which pages bring visitors who buy.

AI summaries can mean **fewer clicks** for simple questions. Focus on content that people still want to click for: tools, detailed guides, original data, products and experiences.

#### 5. A note on international SEO

Selling in several countries? Create genuine **language versions** (not just machine translation without review), use the official method to tell search engines which page is for which language or country, and adapt examples, currencies and units.

> **Changes often (last checked December 2026).** AI search features, eligibility for rich results and business profile rules change frequently. For the current details, see [Google’s page on AI features and your website](https://developers.google.com/search/docs/appearance/ai-features).

#### 6. Amara's local and international work

Amara completes the roastery's business profile with photos, hours and the café partners map, and asks café customers for reviews with a simple QR card. She adds product structured data and validates it. For Germany and Spain she works with native-speaking customers to review AI-assisted translations: the German version had translated "tinto" (Colombian black coffee) as "red wine".

#### Your turn

1. Search five questions from your keyword list. Note which show AI answers, which sources they cite, and why.
2. Rewrite one page so it gives a short, direct answer near the top, followed by detail and evidence.
3. If you have a physical location or service area, audit your business profile and fix three things.
4. Draft structured data for one page with AI and validate it with an official testing tool.

> **Free route:** business profiles, webmaster tools and structured data testing tools are free.

#### Official pages to bookmark

- [Google: AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google: introduction to structured data](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Google Business Profile help](https://support.google.com/business)
- [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a)`,
          lecture_notes: `#### Key points
- AI answers draw on helpful, crawlable, well-structured, trustworthy content; there's no special trick.
- Structured data describes content for rich results; validate it and keep it truthful.
- Local search: complete and consistent business profiles, real reviews, polite replies.
- Use webmaster tools and analytics; focus on content people still click for.
- International: reviewed language versions and proper language signals.

#### Words to know
- **AI overview:** an AI-generated summary shown in search results.
- **Structured data:** code that describes page content to search engines.
- **Rich result:** an enhanced search listing, such as star ratings or prices.
- **Business profile:** a listing on maps and local search.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_03_03',
          section_id: 'sec_mkm_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of search and AI answers.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_11',
              lesson_id: 'les_mkm_03_03',
              question: 'What does “informational” search intent mean?',
              options: [
                'The searcher wants to learn something',
                'The searcher is looking for one particular website by name',
                'The searcher wants to buy a specific product right now',
                'The searcher is an advertiser',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_12',
              lesson_id: 'les_mkm_03_03',
              question: 'According to search engine guidance, which use of AI content risks breaking spam policies?',
              options: [
                'Using AI to check your grammar',
                'Using AI to outline a guide you then improve with real experience',
                'Using AI to brainstorm questions customers ask',
                'Mass-producing pages mainly to manipulate rankings',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_13',
              lesson_id: 'les_mkm_03_03',
              question: 'An AI tool gives you monthly search volumes for keywords without any data source. What should you do?',
              options: [
                'Use the numbers only for keywords in other languages',
                'Trust the numbers, because AI tools have access to all search data',
                'Check demand with real search data tools',
                'Double the numbers to be safe',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_14',
              lesson_id: 'les_mkm_03_03',
              question: 'What is the main purpose of structured data?',
              options: [
                'To guarantee the top position in search results',
                'To describe a page’s content to search engines',
                'To make a page load faster on mobile phones',
                'To hide content from visitors',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_15',
              lesson_id: 'les_mkm_03_03',
              question: 'How can a business improve how it appears in AI-generated search answers?',
              options: [
                'Publish clear, accurate, helpful content that search engines can crawl',
                'Pay a service that guarantees placement in every AI answer',
                'Block search engines from reading the website',
                'Repeat the main keyword in every sentence of every page',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_04',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 4: Social media',
      position: 5,
      lessons: [
        {
          id: 'les_mkm_04_01',
          section_id: 'sec_mkm_04',
          title: '4.1 Social media strategy and content with AI',
          type: 'article',
          summary: 'Choosing platforms, content that works, AI for social content, accessibility and a sustainable rhythm.',
          implementation_tip: 'AI writes the shot list; you film the real moments.',
          content: `### Social media strategy and content with AI

Social media rewards brands that are **consistent, human and useful or entertaining**. AI can help you plan, write, adapt and schedule, so you have more time for the part that matters most: real conversations and real stories.

#### 1. Choose your platforms

You don't need to be everywhere. Choose two or three platforms where **your customers spend time** and where **your content fits**:

| Platform type | Good for | Content style |
|---|---|---|
| **Short video platforms** | Reach, discovery, younger audiences | Fast hooks, trends, behind-the-scenes |
| **Image and story platforms** | Visual products, community | Photos, carousels, stories, reels |
| **Professional networks** | B2B, hiring, expertise | Insights, case studies, opinions |
| **Messaging apps and channels** | Direct relationships, updates | Short updates, offers, support |
| **Community forums and groups** | Niche expertise, trust | Helpful answers, discussions |

Popular platforms differ by country and age group: check where your actual customers are.

#### 2. Content that works on social

- **Hook in the first seconds or first line.** Ask a question, show a surprising result, or state a clear benefit.
- **One idea per post.**
- **Native formats:** vertical video for short-video platforms, carousels for step-by-step tips, text posts for professional networks.
- **People and stories:** faces, voices and real moments outperform polished stock content.
- **A reason to engage:** a question, a poll, a "save this for later" tip.

![A strong social post: a hook, one idea, a native format, a real story, and a reason to engage, with accessibility built in.](/lesson-images/ai-marketing/social-post-anatomy.svg)

#### 3. Using AI for social content

\`\`\`text
Here is our blog guide on grind sizes [paste]. Create:
- 3 Instagram carousel outlines (6 slides each), each with a hook slide and a save-worthy final slide.
- 5 short-video ideas (under 30 seconds) with the hook line, the shot list and on-screen text.
- 3 captions per idea in our brand voice (max 150 characters before "more").
Follow the voice guide. No hashtags in the captions; suggest up to 5 relevant hashtags separately.
\`\`\`

Then **film and photograph real things**. AI can write the shot list; it can't hold the cup.

#### 4. Accessibility on social

- Add **alt text** to images (most platforms allow it). AI can draft it; check it describes what matters.
- Add **captions** to videos; many people watch without sound.
- Use **camel case** for hashtags (#FreshCoffee) so screen readers read them properly.
- Don't rely on colour alone, and keep text on images large and high-contrast.

#### 5. Scheduling and consistency

A realistic, consistent rhythm (for example, three posts a week) beats bursts of activity followed by silence. Use the platform's own scheduler or a scheduling tool, and batch-create content once a week. Leave space for **timely, reactive** posts.

> **Changes often (last checked December 2026).** Platform features, formats, algorithms and AI tools inside social apps change constantly. For the current details, see [each platform’s official help centre and the W3C guidance on images](https://www.w3.org/WAI/tutorials/images/).

#### 6. Kenji's system

Kenji, the freelance social media manager in Osaka, uses one approach for all five clients: a monthly planning session per client, AI-assisted first drafts from each client's brief and voice guide, a weekly filming afternoon, and a shared calendar where clients approve posts. AI saves him about six hours a week, which he spends replying to comments and on client strategy.

#### Your turn

1. Choose two or three platforms for your brand and write one sentence for each explaining why.
2. Turn one piece of content into a carousel outline, two short-video ideas and three captions with AI. Edit them into your voice.
3. Write alt text for three images and check it with the W3C guidance.
4. Plan a four-week posting rhythm you can actually sustain.

> **Free route:** platforms’ built-in schedulers and editors are free; any AI assistant can draft outlines and captions.

#### Official pages to bookmark

- [W3C: images tutorial (alt text)](https://www.w3.org/WAI/tutorials/images/)
- [Meta Business Help Centre](https://www.facebook.com/business/help)
- [TikTok for Business: help](https://ads.tiktok.com/help/)
- [LinkedIn Help](https://www.linkedin.com/help/linkedin)`,
          lecture_notes: `#### Key points
- Choose two or three platforms where your customers are and your content fits.
- Hook early; one idea per post; native formats; real people and stories; a reason to engage.
- AI drafts outlines, shot lists and captions; you create the real content.
- Accessibility: alt text, captions, camel-case hashtags, contrast.
- A sustainable, consistent rhythm beats bursts.

#### Words to know
- **Hook:** the opening that makes people stop scrolling.
- **Native format:** the format a platform is designed for.
- **Alt text:** a text description of an image for people who can't see it.
- **Batching:** creating several pieces of content in one session.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_04_02',
          section_id: 'sec_mkm_04',
          title: '4.2 Communities, ads and influencers',
          type: 'article',
          summary: 'Community management, AI in paid ads, working with creators, disclosure rules and AI-generated people.',
          implementation_tip: 'Ask creators to use the platform’s paid-partnership label.',
          content: `### Communities, ads and influencers

Social media is a two-way channel. This lesson covers replying to people, using AI features in paid advertising, and working with creators and influencers, including the disclosure rules that apply almost everywhere.

#### 1. Community management with AI

AI can help you **sort and draft** replies: thank-you messages, answers to common questions, and first drafts for complaints. Keep these rules:

- **A person reviews** replies to complaints, sensitive topics and anything legal or medical.
- **Never argue** in public; move personal issues to private messages.
- **Don't pretend a bot is a person** if you use automated replies; be transparent.
- **Escalate** safety issues, threats or legal claims to the right person immediately.

#### 2. Paid social and search ads

Advertising platforms now build AI into nearly every step: generating ad text and images, choosing audiences, setting bids and placing ads across many surfaces. This can work well, but:

- **Set clear goals and budgets** before letting automation spend money.
- **Give good inputs:** strong creative, accurate product data, and the right conversion events to optimise for.
- **Review AI-generated ad text and images** for accuracy, brand fit and policy compliance before they run.
- **Watch the results** and the search terms or placements your ads appear on; exclude poor ones.
- **Follow ad policies:** platforms restrict ads for categories such as health, finance, housing, employment, politics and alcohol, and some ban targeting by sensitive characteristics.

![Working with AI ad automation: set goals and budget, give strong inputs, review what the AI creates, watch results and adjust.](/lesson-images/ai-marketing/ad-automation-loop.svg)

#### 3. Influencers and creators

Creators can introduce you to engaged audiences. Choose creators whose **audience matches your customers** and whose **values fit your brand**, and look at genuine engagement rather than follower counts alone (followers can be bought).

**Disclosure rules.** In many countries, when a creator is paid, gets free products or has any material connection with a brand, the post must **clearly disclose** it as an advert or paid partnership: in the post itself, not hidden in a long list of hashtags or behind "more". Examples include the US FTC's Endorsement Guides and the UK's advertising rules for influencers, with similar rules across the EU and elsewhere. **Both the brand and the creator** can be held responsible.

#### 4. Virtual influencers and AI-generated people

Some brands use AI-generated "influencers" or models. If you do, be transparent that they're not real people, follow platform labelling rules for realistic AI content, and never use them to give fake testimonials.

> **Changes often (last checked December 2026).** Ad platforms’ AI features and policies, and influencer disclosure rules, are updated regularly. For the current details, see [the FTC’s Endorsement Guides questions and answers](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking).

#### 5. Amara's first creator partnership

Amara sends free coffee to three home-barista creators in Spain and Germany whose followers match her customers. Her written agreement asks them to give honest opinions and to label posts as paid partnerships using the platform's built-in tool. One creator's honest review mentions the bags are hard to reseal; Amara replies publicly with thanks and fixes the packaging.

#### Your turn

1. Write reply guidelines for your brand: what AI can draft, what a person must review, and what gets escalated.
2. If you run ads, list the goals, inputs and checks you'll use before turning on AI automation.
3. Find the influencer disclosure rules that apply in your country and summarise them in three bullet points.
4. Draft a short creator brief including disclosure requirements.

> **Free route:** community management and creator outreach need no paid tools; you can learn ads in platforms’ free learning centres without spending.

#### Official pages to bookmark

- [FTC: Endorsement Guides, what people are asking](https://www.ftc.gov/business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking)
- [UK ASA and CMA: influencers’ guide](https://www.asa.org.uk/resource/influencers-guide.html)
- [Meta: advertising standards](https://transparency.meta.com/policies/ad-standards/)
- [Google Ads policies](https://support.google.com/adspolicy/answer/6008942)`,
          lecture_notes: `#### Key points
- AI can sort and draft replies; people review complaints and sensitive topics; be transparent about bots.
- Ad automation: set goals and budgets, give strong inputs, review AI creative, watch results, follow ad policies.
- Choose creators for audience fit, values and genuine engagement.
- Paid or gifted endorsements must be clearly disclosed in the post; brands and creators share responsibility.
- Be open about AI-generated people; never use them for fake testimonials.

#### Words to know
- **Community management:** engaging with followers and customers on social channels.
- **Material connection:** any relationship (payment, gifts, family) that could affect an endorsement.
- **Paid partnership label:** a platform tool to disclose sponsored content.
- **Placement:** where an ad is shown.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_04_03',
          section_id: 'sec_mkm_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of social media, ads and influencers.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_16',
              lesson_id: 'les_mkm_04_03',
              question: 'What is the best way to choose social media platforms for a small brand?',
              options: [
                'Choose the platform with the most users worldwide',
                'Choose whichever platform your competitors ignore',
                'Pick two or three where customers are and the content fits',
                'Join every platform that exists so you never miss anyone',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_17',
              lesson_id: 'les_mkm_04_03',
              question: 'Why add captions to social videos?',
              options: [
                'Captions are needed for a video to upload at all',
                'Many people watch without sound, and captions help accessibility',
                'Captions make videos shorter',
                'Captions stop people from sharing the video',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_18',
              lesson_id: 'les_mkm_04_03',
              question: 'An angry customer complains publicly. Which response approach is best?',
              options: [
                'An AI posts an automatic reply arguing that the customer is wrong',
                'Delete the comment and block the customer',
                'Ignore it until it goes away',
                'A person replies calmly and moves details to a private message',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_19',
              lesson_id: 'les_mkm_04_03',
              question: 'A creator receives free coffee and posts about it. What does disclosure guidance typically require?',
              options: [
                'A label hidden among 30 hashtags at the end',
                'A clear label in the post that it is a gifted or paid partnership',
                'No label, because no money was paid',
                'A label only if the creator dislikes the product',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_20',
              lesson_id: 'les_mkm_04_03',
              question: 'Before letting an ad platform’s AI automation spend money, what should you do?',
              options: [
                'Set clear goals and a budget, and review the AI-generated ads',
                'Remove all product information so the AI can be creative',
                'Nothing, because automation always finds the best customers',
                'Turn off conversion tracking',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_05',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 5: Email and measurement',
      position: 6,
      lessons: [
        {
          id: 'les_mkm_05_01',
          section_id: 'sec_mkm_05',
          title: '5.1 Email marketing and automation',
          type: 'article',
          summary: 'Permission-based lists and the law, segments, automated sequences, subject lines and deliverability.',
          implementation_tip: 'Start with a welcome sequence before any newsletter.',
          content: `### Email marketing and automation

Email is one of the few channels you **own**: no algorithm decides whether your subscribers see your message. Used with permission and care, it's often the most profitable channel for small businesses. AI helps with segmenting, writing, testing and timing.

#### 1. Build a permission-based list

- Invite people to subscribe with a **clear reason** (news, tips, early access, a useful guide).
- Say **what they'll get and how often**.
- Make **unsubscribing easy** in every email.
- Never buy lists or add people without permission.

**The law, as a worldwide pattern.** Most countries regulate marketing email. Common requirements: **consent** (often opt-in, especially in the EU, UK and Canada), **identifying yourself**, a working **unsubscribe**, honest subject lines, and a physical address in some countries (such as the US under the CAN-SPAM Act). Canada's anti-spam law (CASL) and EU/UK privacy and electronic communications rules are stricter about consent than the US.

![Bought lists versus permission-based lists: bought lists break laws and damage deliverability; permission lists are legal, engaged and trusted.](/lesson-images/ai-marketing/email-permission.svg)

#### 2. Segments and personalisation

Group subscribers by **what they do and want**: new subscribers, first-time buyers, repeat customers, café owners, people interested in brewing guides. Personalise with **relevant content**, not just a first name. AI can suggest segments from anonymised behaviour data and draft versions of an email for each.

#### 3. Automated sequences

Set up emails triggered by actions:

| Sequence | Trigger | Example |
|---|---|---|
| **Welcome** | Someone subscribes | Story, best guide, first-order offer |
| **Post-purchase** | First order | Brewing tips for the coffee they bought; ask for a review after 2 weeks |
| **Win-back** | No order in 90 days | "We miss you" with what's new |
| **Abandoned cart** | Items left in the cart | A reminder (where the law and consent allow) |

AI can draft whole sequences; check every fact, link and offer.

#### 4. Subject lines and testing

Ask AI for 10 subject lines, choose 2, and **A/B test** them on a portion of the list. Avoid misleading subject lines ("Re: your order" when there's no order): they break trust and, in many places, the law.

#### 5. Deliverability basics

- Authenticate your sending domain (your email platform guides you through the standard records).
- Keep your list **clean**: remove addresses that bounce or never engage.
- Send **consistently**; avoid sudden huge sends.
- Write like a human; avoid spammy formatting.

> **Changes often (last checked December 2026).** Email providers’ sender requirements and email platforms’ AI features change regularly. For the current details, see [the FTC’s CAN-SPAM compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business).

#### 6. Amara's welcome sequence

Amara's 2,000 subscribers have received one random newsletter a month. She sets up a four-email welcome sequence (farm story, grind guide, freshness explainer, first-order offer) and a post-purchase sequence with brewing tips for the exact coffee bought. Within two months, repeat orders from email rise by 31%. She removes 400 addresses that hadn't opened anything in a year, and her open rate improves.

#### Your turn

1. Check your email signup form: is the reason clear, the frequency stated, consent recorded and unsubscribing easy?
2. Draft a three-email welcome sequence with AI. Edit it and check every link and claim.
3. Write 10 subject lines with AI and choose two to test.
4. Look up the email marketing rules for your country and the countries your subscribers live in.

> **Free route:** most email platforms have free plans for small lists, including basic automation and A/B tests.

#### Official pages to bookmark

- [FTC: CAN-SPAM Act compliance guide (US)](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business)
- [CRTC: Canada’s anti-spam legislation, FAQ](https://crtc.gc.ca/eng/com500/faq500.htm)
- [ICO: direct marketing guidance (UK)](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)`,
          lecture_notes: `#### Key points
- Email is an owned channel; build lists by permission with a clear reason and easy unsubscribe.
- Laws worldwide require consent (often opt-in), identification, unsubscribe and honest subject lines.
- Segment by behaviour and interests; personalise with relevant content.
- Automated sequences: welcome, post-purchase, win-back, abandoned cart.
- Test subject lines; protect deliverability with authentication and a clean list.

#### Words to know
- **Opt-in:** a person actively agreeing to receive messages.
- **Segment:** a group of subscribers with something in common.
- **Sequence:** a series of automated emails triggered by an action.
- **Deliverability:** whether your emails reach the inbox.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_05_02',
          section_id: 'sec_mkm_05',
          title: '5.2 Measuring what works',
          type: 'article',
          summary: 'Goals and metrics, tracking with analytics and UTM tags, attribution, testing and AI-assisted analysis.',
          implementation_tip: 'Hold a one-hour review on the same day every month.',
          content: `### Measuring what works

Marketing without measurement is guesswork. You don't need complex dashboards: you need **clear goals**, a **few meaningful numbers**, and the habit of **learning from them**. AI makes analysis faster, as long as the data is right.

#### 1. From goals to metrics

Start with a business goal, then choose the numbers that show progress:

| Business goal | Key metric | Supporting metrics |
|---|---|---|
| Grow repeat orders | Repeat purchase rate | Email clicks, post-purchase sequence revenue |
| Get found in search | Organic visitors who buy | Search impressions, clicks, top pages |
| Grow awareness | Reach among the target audience | Follower growth, video views, branded searches |
| Generate café leads | Qualified enquiries | Landing page conversion rate |

Beware **vanity metrics**: likes and followers feel good but may not lead to sales.

![Measurement flows from a business goal to one key metric, a few supporting metrics, a regular review, and a decision.](/lesson-images/ai-marketing/goals-to-metrics.svg)

#### 2. Tracking campaigns

- Set up **web analytics** on your site, with key events (purchases, signups, enquiries) recorded.
- Add **UTM tags** to links in emails, social posts and ads so analytics shows which campaign brought each visitor. (For example: utm_source=newsletter, utm_medium=email, utm_campaign=grind_guide.)
- Use each platform's own analytics for platform-specific results.
- Respect **cookie and consent rules**: in many countries analytics cookies need consent, so your numbers may be incomplete. That's expected.

#### 3. Attribution, simply

Customers usually see you several times before buying: a video, then a search, then an email. **Attribution** tries to credit each touchpoint. No model is perfect. Use your analytics tool's default, compare channels over time, and remember that **some influence can't be measured** (word of mouth, a friend's recommendation).

#### 4. Testing properly

- Test **one change** at a time.
- Decide **in advance** what you're measuring and how long you'll run the test.
- Wait for **enough data**: tiny samples produce random "winners". Many tools show whether a result is statistically significant.
- Write down what you learned, including "no difference".

#### 5. Using AI to analyse results

Export your data (anonymised, without personal details) and ask AI to **summarise trends, compare periods and suggest hypotheses**:

\`\`\`text
Here is our monthly marketing data for the last 6 months (CSV).
1. Summarise the main trends in 5 bullet points.
2. Which channels brought the most first-time buyers and repeat buyers?
3. Suggest 3 hypotheses to test next month. Mark which conclusions the data supports and which are guesses.
\`\`\`

Check calculations: AI tools can make arithmetic or reading errors. For deeper analysis, see [Data Analysis with AI](/courses/data-analysis-with-ai).

> **Changes often (last checked December 2026).** Analytics platforms, consent requirements and AI analysis features change regularly. For the current details, see [Google Analytics help](https://support.google.com/analytics).

#### 6. Amara's monthly review

Amara holds a one-hour review on the first Monday of each month: one page with the key metric (repeat purchase rate), five supporting numbers, what she tried, what she learned and three decisions. AI drafts the summary from her exported data; she checks it and adds context the data can't show (a coffee festival, a delivery delay).

#### Your turn

1. Write your top business goal and choose one key metric and three supporting metrics.
2. Create UTM-tagged links for your next three campaigns.
3. Plan one A/B test with the metric, duration and minimum sample decided in advance.
4. Run an AI-assisted analysis of some real or sample data, and check two of its numbers by hand.

> **Free route:** free web analytics, webmaster tools and campaign URL builders cover everything in this lesson.

#### Official pages to bookmark

- [Google Analytics help](https://support.google.com/analytics)
- [Campaign URL builder](https://ga-dev-tools.google/campaign-url-builder/): for UTM tags
- [Google Search Console help](https://support.google.com/webmasters)`,
          lecture_notes: `#### Key points
- Start from business goals; choose one key metric and a few supporting metrics; avoid vanity metrics.
- Track with web analytics, key events and UTM tags; respect consent rules.
- Attribution is imperfect; compare over time; some influence can't be measured.
- Test one change, decide in advance, wait for enough data, record learnings.
- AI summarises and suggests hypotheses; check its numbers.

#### Words to know
- **KPI:** a key performance indicator.
- **UTM tag:** parameters added to a link to track campaigns.
- **Attribution:** crediting touchpoints for a conversion.
- **Vanity metric:** a number that looks good but doesn't reflect business results.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_05_03',
          section_id: 'sec_mkm_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of email marketing and measurement.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_21',
              lesson_id: 'les_mkm_05_03',
              question: 'Which is a common legal requirement for marketing emails in many countries?',
              options: [
                'Using only images and no text',
                'Sending at least one email per day to every subscriber',
                'A working unsubscribe option in every email',
                'Hiding the sender’s identity to avoid spam filters',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_22',
              lesson_id: 'les_mkm_05_03',
              question: 'What is a post-purchase email sequence?',
              options: [
                'A sequence of adverts on social media',
                'Emails written by customers to the business',
                'Emails sent only to people who never buy',
                'Automated emails sent after someone buys',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_23',
              lesson_id: 'les_mkm_05_03',
              question: 'Which is a vanity metric for a business focused on repeat orders?',
              options: [
                'Total likes on social posts',
                'Repeat purchase rate',
                'Number of customers who bought twice',
                'Revenue from the post-purchase emails',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_24',
              lesson_id: 'les_mkm_05_03',
              question: 'What does a UTM tag on a newsletter link do?',
              options: [
                'Shows in analytics that the visit came from the newsletter',
                'Encrypts the link for privacy',
                'Makes the newsletter arrive faster',
                'Stops the email going to spam',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_25',
              lesson_id: 'les_mkm_05_03',
              question: 'An A/B test after one day shows version B ahead with 12 visitors each. What should you do?',
              options: [
                'Ask an AI to guess the final result and use that',
                'Keep it running until there is enough data',
                'Declare B the winner and change everything immediately',
                'Stop the test because A has clearly failed',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_06',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 6: Responsible marketing',
      position: 7,
      lessons: [
        {
          id: 'les_mkm_06_01',
          section_id: 'sec_mkm_06',
          title: '6.1 Truthful advertising, reviews and AI disclosure',
          type: 'article',
          summary: 'Claims and evidence, reviews and testimonials, labelling AI content and copyright.',
          implementation_tip: 'Audit every claim: proven, needs evidence, or remove.',
          content: `### Truthful advertising, reviews and AI disclosure

Trust is a brand's most valuable asset, and it's also protected by law. This lesson covers the rules that apply to almost every marketer: truthful claims, genuine reviews, and being open about AI-generated content.

#### 1. Claims must be true and provable

Consumer protection laws in most countries share a principle: **advertising must not mislead**. In practice:

- **Have evidence before you publish** a claim (tests, data, certificates).
- **Be careful with absolute claims**: "best", "fastest", "100% natural", "no. 1".
- **Environmental claims** ("eco-friendly", "carbon neutral") face strict rules in many places, including the EU's rules against greenwashing. Be specific and able to prove them.
- **Health claims** about food and drink are heavily regulated; avoid them unless you know the rules.
- **Prices and offers** must be genuine: no fake "was" prices or "only 2 left" when untrue.
- **AI-written copy is your copy.** If it invents a claim and you publish it, you're responsible.

#### 2. Reviews and testimonials

Reviews strongly influence buyers, so regulators protect them. Common rules worldwide:

- **No fake reviews**, including AI-generated ones, reviews by staff posing as customers, or reviews bought in bulk. The US FTC has a specific rule banning fake reviews and testimonials, and the UK and EU have similar bans.
- **Don't suppress** negative reviews or only ask happy customers in a way that misleads.
- **Disclose incentives** if you offer anything for a review, and check platform rules (many ban incentives entirely).
- **Testimonials must reflect real, typical experiences**, with permission to use them.

![Reviews: never fake, buy or suppress them; ask all customers for honest reviews, disclose incentives and reply politely.](/lesson-images/ai-marketing/reviews-rules.svg)

#### 3. Disclosing AI-generated content

Rules on labelling AI content are developing quickly:

- **Platforms** require labels for realistic AI-generated or altered images, video and audio in many cases, and offer built-in labels.
- **The EU AI Act** includes transparency duties, including labelling **deepfakes** (realistic AI content that could be mistaken for real) and AI-generated text published to inform the public on matters of public interest, with some exceptions.
- **Advertising rules** still apply: an AI-generated image that exaggerates what a product looks like can mislead.

A good default: **don't use AI to show something that isn't real as if it were**, such as a product result, a real person saying something, or a place you've never been. Label realistic AI imagery when it matters.

#### 4. Copyright and AI content

Laws differ on whether AI-generated material is protected by copyright, and some AI outputs may resemble existing work. Don't prompt for content "in the style of" a living artist for commercial use, check that images don't include others' logos or trademarks, and keep records of how content was made.

> **Changes often (last checked December 2026).** Rules on fake reviews, greenwashing and AI content labelling are being introduced or updated in many countries. For the current details, see [the FTC’s questions and answers on the consumer reviews and testimonials rule](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers).

#### 5. Amara's claims audit

Amara reviews all her marketing claims. She removes "eco-friendly packaging" (only the outer box is recyclable) and replaces it with "recyclable outer box; we're working on the bag". She stops a plan to "seed" reviews from friends, and instead adds a review request to the post-purchase email that goes to every customer.

#### Your turn

1. List every claim on your website and in your recent posts. Mark each: proven, needs evidence, or remove.
2. Check how you collect reviews against the rules in section 2.
3. Find the labelling rules for AI content on the two platforms you use most.
4. Write a one-paragraph AI content policy for your marketing.

> **Free route:** everything in this lesson needs only your existing content and the official guidance linked below.

#### Official pages to bookmark

- [FTC: consumer reviews and testimonials rule, Q&A](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers)
- [FTC: advertising and marketing guidance](https://www.ftc.gov/business-guidance/advertising-marketing)
- [European Commission: AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai): transparency obligations
- [YouTube: disclosing altered or synthetic content](https://support.google.com/youtube/answer/14328491)`,
          lecture_notes: `#### Key points
- Advertising must not mislead; have evidence before publishing claims.
- Be careful with absolute, environmental, health and price claims.
- No fake, bought or suppressed reviews; disclose incentives; real testimonials with permission.
- Label realistic AI content where platforms or laws require it; don't show the unreal as real.
- Respect copyright and trademarks; keep records of how content was made.

#### Words to know
- **Substantiation:** evidence that supports a claim.
- **Greenwashing:** misleading environmental claims.
- **Testimonial:** a customer's statement used in marketing.
- **Deepfake:** realistic AI-generated content that could be mistaken for real.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_06_02',
          section_id: 'sec_mkm_06',
          title: '6.2 Privacy, personalisation and brand safety',
          type: 'article',
          summary: 'Privacy principles, AI tools and customer data, personalisation, inclusive marketing and crisis response.',
          implementation_tip: 'Ask: would the customer be surprised to know why they saw this?',
          content: `### Privacy, personalisation and brand safety

Personalised marketing can be helpful, or it can feel creepy and break the law. This lesson covers using customer data responsibly with AI, inclusive marketing, and protecting your brand when things go wrong.

#### 1. Privacy principles for marketers

Data protection laws (the EU and UK GDPR, Brazil's LGPD, South Africa's POPIA, India's DPDP Act, California's privacy law and many others) share common principles:

- **Lawful basis and consent** for collecting and using personal data, especially for marketing and cookies.
- **Transparency:** a clear privacy notice explaining what you collect and why.
- **Data minimisation:** collect only what you need.
- **Purpose limitation:** don't reuse data for unrelated purposes without a legal basis.
- **People's rights:** to access, correct, delete and object to marketing.
- **Security** and care with **international transfers**.

#### 2. AI tools and customer data

- **Don't paste customer personal data** into AI tools unless your organisation has approved the tool for that use (with a suitable contract and settings that stop data being used for training).
- **Anonymise or aggregate** data for analysis whenever possible.
- **Check what your marketing platforms' AI features do with data**, and switch off features you don't need.

![Protecting customer data in AI marketing: approved tools only, anonymise first, minimise what you collect, check platform settings, and respect people’s rights.](/lesson-images/ai-marketing/data-safety-layers.svg)

#### 3. Personalisation without creepiness

Good personalisation feels **helpful and expected**: brewing tips for the coffee you bought. Bad personalisation feels **intrusive**: ads that reveal sensitive inferences (health, finances, religion, sexuality), or messages based on data people didn't know you had. Many ad platforms ban targeting on sensitive characteristics, and the EU's Digital Services Act bans ads targeted using sensitive data on online platforms. Ask: **would the customer be surprised or upset to know why they saw this?**

#### 4. Inclusive marketing

- Represent the **diversity of your real customers** in images and stories.
- Check AI-generated images for **stereotypes** (who is shown as the expert, the customer, the worker).
- Write in **plain language**, and check translations with native speakers.
- Make content **accessible**: alt text, captions, contrast, readable fonts.

#### 5. Brand safety and crisis response

- **Brand safety:** use ad platform controls to avoid appearing next to harmful content.
- **Monitor** mentions of your brand.
- **Have a simple crisis plan:** who decides, who speaks, how fast you respond, and what you **pause** (scheduled posts and automated campaigns can look terrible during a crisis).
- **Respond honestly:** acknowledge, explain what you're doing, follow up.

> **Changes often (last checked December 2026).** Privacy laws, cookie rules and platform targeting policies change frequently and differ by country. For the current details, see [the ICO’s direct marketing guidance (as one example of official guidance)](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/).

#### 6. Amara's privacy tidy-up

Amara updates the shop's privacy notice, adds a proper cookie consent banner, removes an old quiz that collected birth dates for no reason, and switches her AI assistant to a business plan her owner approved, with training on her data turned off. When a delivery partner loses a week of parcels, she pauses scheduled "order now" posts and emails, posts an honest update and emails affected customers individually.

#### Your turn

1. List the personal data your marketing collects. Mark anything you don't need.
2. Check your privacy notice and cookie consent against the principles in section 1.
3. Review five AI-generated or stock images you use for representation and stereotypes.
4. Write a one-page crisis plan: who, how fast, what to pause, and a holding statement.

> **Free route:** use your existing website, notices and the official guidance; no paid tools needed.

#### Official pages to bookmark

- [ICO: direct marketing and privacy guidance (UK)](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/)
- [European Commission: data protection explained](https://commission.europa.eu/law/law-topic/data-protection_en)
- [Meta: advertising standards](https://transparency.meta.com/policies/ad-standards/)
- [W3C: Web Accessibility Initiative](https://www.w3.org/WAI/)`,
          lecture_notes: `#### Key points
- Privacy principles: lawful basis and consent, transparency, minimisation, purpose limitation, rights, security.
- Only approved AI tools for customer data; anonymise; check platform AI settings.
- Personalise helpfully; avoid sensitive targeting; ask whether the customer would be surprised.
- Inclusive marketing: real diversity, no stereotypes, plain language, accessibility.
- Brand safety controls, monitoring and a crisis plan that pauses automation.

#### Words to know
- **Data minimisation:** collecting only the personal data you need.
- **Lawful basis:** a legal reason for processing personal data.
- **Brand safety:** keeping a brand away from harmful content or contexts.
- **Holding statement:** a short first public response during a crisis.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_06_03',
          section_id: 'sec_mkm_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of responsible marketing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mkm_26',
              lesson_id: 'les_mkm_06_03',
              question: 'Before publishing “our packaging is eco-friendly”, what should a business have?',
              options: [
                'A competitor making the same claim',
                'Specific evidence that supports the claim',
                'An AI tool’s confirmation that it sounds right',
                'A positive feeling about the packaging',
              ],
              position: 1,
            },
            {
              id: 'q_mkm_27',
              lesson_id: 'les_mkm_06_03',
              question: 'Which practice is banned by fake-review rules in many countries?',
              options: [
                'Publishing AI-generated reviews posing as customers',
                'Replying politely to negative reviews',
                'Asking every customer for an honest review',
                'Displaying real reviews with permission',
              ],
              position: 2,
            },
            {
              id: 'q_mkm_28',
              lesson_id: 'les_mkm_06_03',
              question: 'When should realistic AI-generated imagery be labelled?',
              options: [
                'Only when the image is in black and white',
                'Only if a competitor complains',
                'When platform rules or laws require it, or it could be mistaken for real',
                'Never, because labels reduce engagement',
              ],
              position: 3,
            },
            {
              id: 'q_mkm_29',
              lesson_id: 'les_mkm_06_03',
              question: 'Which is an example of data minimisation?',
              options: [
                'Sharing customer lists with partners for extra insight',
                'Keeping old customer lists forever',
                'Collecting every piece of data in case it is useful one day',
                'Removing a form field that collects birth dates you don’t need',
              ],
              position: 4,
            },
            {
              id: 'q_mkm_30',
              lesson_id: 'les_mkm_06_03',
              question: 'During a crisis, why pause scheduled posts and automated campaigns?',
              options: [
                'To save money on the scheduling tool',
                'Platforms require all accounts to stop posting during a crisis',
                'Automation always stops working during a crisis',
                'Cheerful automated messages can look insensitive',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mkm_07',
      course_id: 'crs_ai_marketing_32',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_mkm_07_01',
          section_id: 'sec_mkm_07',
          title: '7.1 Capstone: a 30-day AI-assisted marketing plan',
          type: 'article',
          summary: 'Build a complete 30-day plan: research, strategy, content, channels, measurement and responsibility.',
          implementation_tip: 'Mark which parts of your research are evidence and which are guesses.',
          content: `### Capstone: a 30-day AI-assisted marketing plan

Bring the course together by building a practical 30-day marketing plan for a real business, cause or project, and producing the first pieces of it.

![The capstone plan: research, strategy, content, channels, measurement and responsibility, built over 30 days.](/lesson-images/ai-marketing/capstone-plan.svg)

#### 1. Requirements

1. **Marketing brief and voice guide** (Modules 1 and 2).
2. **Customer research summary:** themes from at least 50 real reviews or comments, two personas marked evidence vs guesses, and a competitor table (Module 1).
3. **Goal and measurement plan:** one business goal, one key metric, three supporting metrics, UTM-tagged links and a review date (Module 5).
4. **Content strategy:** three to five pillars and a four-week calendar across two or three channels (Module 2).
5. **One search page outline** with target intent, on-page basics and first-hand value (Module 3).
6. **Social content:** one carousel or short-video plan and three edited captions with alt text (Module 4).
7. **Email:** a three-email welcome or post-purchase sequence (Module 5).
8. **Responsibility check:** a claims audit, review practice check, AI content policy and privacy check (Module 6).
9. **Reflection** (300–500 words): where AI helped, what you changed in its drafts, and what you'd do differently.

> **Free route:** everything can be done with a free AI assistant, a spreadsheet, a document and free analytics and webmaster tools.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Research** | Grounded in real evidence; guesses are marked |
| **Strategy** | Clear goal and metric; pillars linked to research |
| **Content** | On-brand, specific, edited; first-hand value |
| **Channels** | Formats fit each channel; sustainable rhythm |
| **Measurement** | Tracking in place; review planned |
| **Responsibility** | Claims proven; reviews genuine; privacy and disclosure respected |

#### 3. Share it (optional)

Share your content pillars and one before-and-after edit of an AI draft in the lesson's **Q&A** tab (no customer data), and give feedback to another learner.

#### Your turn

Build your plan and the first pieces. Mark this lesson complete when it's finished, then start the 30 days.`,
          lecture_notes: `#### Key points
- Nine parts: brief and voice, research, goal and measurement, content strategy, search page, social, email, responsibility, reflection.
- Ground strategy in real evidence and mark guesses.
- Free tools are enough for every part.

#### Your checklist
- Brief, voice guide and research done.
- Goal, metrics, pillars and calendar set.
- Search, social and email pieces drafted and edited.
- Responsibility checks and reflection complete.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mkm_07_02',
          section_id: 'sec_mkm_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: Foundations.** The customer journey (awareness to advocacy). AI drafts, varies, summarises, repurposes and translates; people own strategy, voice, truth, relationships, ethics and decisions. Beware sameness, invented facts and volume over value. A reusable marketing brief. Research grounded in real evidence; exact quotes; personas validated; competitors from public material; privacy in research.

**Module 2: Content and copy.** Pillars where expertise meets interest; formats matched to channels; calendars with checked dates; repurposing; first-hand value. Copy briefs, voice guides with examples, AIDA, PAS, features to benefits; fixed facts lists; specific headlines; one-change A/B tests; editing for truth and voice.

**Module 3: Search.** Crawl, index, rank. Search intent. Keyword research with real data. On-page basics. AI content judged on quality; scaled content abuse breaks spam policies; E-E-A-T. AI answers reward helpful, crawlable, structured, trustworthy content. Structured data validated and truthful. Local profiles and genuine reviews. Reviewed translations.

**Module 4: Social.** Two or three platforms; hooks, one idea, native formats, real stories, engagement; accessibility; sustainable rhythm. Human review of complaints; transparent bots. Steering ad automation with goals, inputs, review and monitoring; ad policies. Creator fit; clear disclosure of paid and gifted partnerships.

**Module 5: Email and measurement.** Permission-based lists; consent, identification, unsubscribe, honest subject lines. Segments; welcome, post-purchase and win-back sequences; deliverability. Goals to metrics; vanity metrics; analytics, key events and UTM tags; attribution limits; proper testing; checking AI analysis.

**Module 6: Responsible marketing.** Evidence for claims; absolute, green, health and price claims. No fake or bought reviews. AI content labelling. Copyright care. Privacy principles; approved AI tools only; helpful, not creepy, personalisation; inclusive and accessible marketing; brand safety; crisis plans that pause automation.

#### 2. Ten questions to test yourself

1. Name the five stages of the customer journey.
2. Which marketing decisions should stay with people?
3. Why give AI a fixed list of facts when writing copy?
4. What are the four types of search intent?
5. What do search engines say about AI-generated content?
6. What must a creator do when paid or gifted a product?
7. Name three legal requirements for marketing emails.
8. What is a vanity metric? Give an example.
9. Name two kinds of review practice that are banned.
10. When does personalisation become "creepy"?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: real evidence, truthful claims, permission, transparency, measurement and human judgment.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow official guidance:** search engines' webmaster documentation, platform help centres, and your country's advertising and data protection regulators.
- **Next steps at ReactJav:** [AI Video and Content Creation](/courses/ai-video-and-content-creation), [AI-Assisted Graphic Design and Branding](/courses/ai-assisted-graphic-design-and-branding) and [Data Analysis with AI](/courses/data-analysis-with-ai).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, content and copy, search, social, email and measurement, responsible marketing.
- Use the ten self-test questions to check readiness.

#### Final test facts
- 30 questions, 45 minutes, 70% (21 correct) to pass.
- You can flag questions and return to them before submitting.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
