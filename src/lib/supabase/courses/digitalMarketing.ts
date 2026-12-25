import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Digital Marketing Fundamentals. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const DIGITAL_MARKETING_COURSE: Course = {
  id: 'crs_digital_marketing_62',
  instructor_id: 'usr_instructor_001',
  title: 'Digital Marketing Fundamentals',
  slug: 'digital-marketing-fundamentals',
  description: 'Learn how businesses find and keep customers online, from first principles. Understand the customer journey, set clear goals, build a landing page people trust, get found on Google with SEO basics, plan content and social media, run email and WhatsApp marketing with permission, set up your first Meta and Google ads, and measure results with Google Analytics, UTM links and simple numbers such as CTR, cost per order and ROAS. Covers the law, honest advertising and using AI tools safely. Follows a Lagos retailer\'s December campaign from plan to results and ends with a full campaign-plan project and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Plan, run and measure a small digital marketing campaign across search, social, email and ads.',
  duration_weeks: 4,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Customer Journey & Funnels',
    'Goals, KPIs & Budgets',
    'Landing Pages',
    'SEO Basics',
    'Content & Social Media',
    'Email & WhatsApp Marketing',
    'Meta & Google Ads Basics',
    'Google Analytics & UTM Links',
    'Campaign Metrics (CTR, CPA, ROAS)',
    'Marketing Law & Ethics',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/digital-marketing-fundamentals.svg',
  is_published: true,
  created_at: '2026-12-31T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_digital_marketing_62',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_dmk_00',
      course_id: 'crs_digital_marketing_62',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_dmk_00_00',
          section_id: 'sec_dmk_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Sunrise running example, quizzes and the final test.',
          implementation_tip: 'You never need to spend money on ads to complete this course.',
          content: `### Welcome to Digital Marketing Fundamentals

Every business needs customers, and most customers now find businesses online: on Google, Instagram, TikTok, WhatsApp, YouTube and in their email. **Digital marketing** is the work of reaching those people, earning their trust and turning them into happy, returning customers, using the internet. It's one of the most useful skills for business owners, freelancers and anyone looking for a first job in marketing.

This course starts from zero. You don't need any marketing experience or any coding. You'll learn the ideas that stay true whatever the latest app is, and you'll practise them on a realistic campaign.

![The digital marketing cycle: understand your customer, set a goal, create content and offers, reach people through channels, measure the results, then learn and improve before going round again.](/lesson-images/digital-marketing/marketing-cycle.svg)

#### 1. What you'll be able to do by the end

- Explain the **customer journey** and the difference between owned, earned and paid channels.
- Describe your customer, write a clear offer and set **SMART goals** with a budget.
- Plan a **landing page** that loads fast, works on phones and makes one clear request.
- Help a business get found on Google with **SEO basics** and a **Google Business Profile**.
- Plan **content** and run **social media** accounts that people want to follow.
- Grow an **email list** with permission and use **WhatsApp Business** without spamming.
- Set up simple **Meta** and **Google** ads, write ad text and test it.
- Measure results with **Google Analytics** and **UTM links**, and work out CTR, cost per order and ROAS.
- Stay within the law, advertise honestly and use AI tools safely.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No experience needed |
| **Length** | About 14 hours: 4 weeks at about 3 to 4 hours a week |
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

**A running example.** You may have met **Sunrise Mobile Accessories** in ReactJav's Excel, Python and Dashboards courses. Sunrise sells phone cases, chargers, earbuds and smartwatches from shops in Ikeja, Lekki and Yaba in Lagos, and in Wuse, Abuja. Until now almost all their sales happened in the shops. The owner, **Mrs Bello**, has hired **Zainab**, a new marketing assistant, to grow online orders, starting with a December campaign. You'll plan, run and measure that campaign with Zainab.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Marketing foundations** | The customer journey and channels; customers, offers, goals and budgets | About 1 hour 30 minutes |
| **2. Your online home** | Landing pages and Google Business Profile; SEO basics | About 2 hours |
| **3. Content and social media** | Planning content; running social media and working with creators | About 2 hours |
| **4. Email and messaging** | Email marketing; WhatsApp Business and SMS | About 1 hour 30 minutes |
| **5. Paid advertising** | How Meta and Google ads work; writing, testing and the key numbers | About 2 hours |
| **6. Measure, the law and AI** | Google Analytics and UTM links; law, honesty and AI tools | About 2 hours |
| **7. Capstone and final test** | Sunrise's December campaign, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 4 hours |
| **Week 2** | Modules 3 and 4 | 3 to 4 hours |
| **Week 3** | Modules 5 and 6 | 4 hours |
| **Week 4** | The capstone, revision and the final test | 3 hours |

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

- **A computer or a smartphone** with a web browser. A computer is easier for the analytics and ads lessons.
- **A free Google account**, to explore Google Trends, Search Console and Google Analytics.
- **Optional:** a Facebook or Instagram business account to look around Meta's ad tools. **You don't need to spend any money on ads to complete this course.** Every exercise can be done as a plan on paper or in a document.

> **Free route:** Every tool used in this course has a free version or a free way to explore it. Advertising costs money only when you choose to run real ads; the course never asks you to.

#### 6. Related ReactJav courses

- [AI for Marketing, SEO and Social Media](/courses/ai-for-marketing-seo-and-social-media): the next step, using AI to work faster on everything in this course.
- [AI Video and Content Creation](/courses/ai-video-and-content-creation): make videos and graphics for your campaigns.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): turn your campaign numbers into a dashboard.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): find clients for your new marketing skills.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Digital marketing means reaching people online, earning their trust and turning them into returning customers.
- The cycle never stops: understand, set a goal, create, reach, measure, improve.
- The running example is Sunrise Mobile Accessories' first December online campaign, run by Zainab.
- You never have to spend money on ads to complete the course.

#### Words to know
- **Digital marketing:** marketing that uses the internet: search, social media, email, messaging, websites and online ads.
- **Campaign:** a planned set of marketing activities with one goal and a start and end date.
- **Channel:** a route to reach customers, such as Instagram, Google search or email.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dmk_00_01',
          section_id: 'sec_dmk_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_pre_1',
              lesson_id: 'les_dmk_00_01',
              question: 'What does SEO stand for?',
              options: [
                'Sponsored entry offer',
                'Sales and email operations',
                'Social engagement online',
                'Search engine optimisation',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_pre_2',
              lesson_id: 'les_dmk_00_01',
              question: 'Which of these is a paid channel?',
              options: [
                'Your email newsletter',
                'An Instagram advert',
                'A customer’s free review',
                'Your own website',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_pre_3',
              lesson_id: 'les_dmk_00_01',
              question: 'An advert was shown 10,000 times and clicked 200 times. What is its click-through rate (CTR)?',
              options: [
                '0.2%',
                '200%',
                '2%',
                '20%',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_pre_4',
              lesson_id: 'les_dmk_00_01',
              question: 'Before adding someone to a marketing email list, what do you usually need?',
              options: [
                'A paid subscription to an email app',
                'Only their phone number',
                'Their clear permission',
                'Nothing, if the email is free',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_pre_5',
              lesson_id: 'les_dmk_00_01',
              question: 'What is a landing page?',
              options: [
                'The page people arrive on after clicking an ad or link',
                'The first page of every Google search, shown before any ads',
                'A page that only staff can see',
                'The login page of an email account where you type your password',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_pre_6',
              lesson_id: 'les_dmk_00_01',
              question: 'What is a UTM link used for?',
              options: [
                'Making links shorter and easier for customers to type',
                'Hiding a website from Google so competitors can’t find it',
                'Paying for an advert',
                'Showing which campaign sent each visitor',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_dmk_pre_7',
              lesson_id: 'les_dmk_00_01',
              question: 'An influencer is paid to post about a product. What should the post do?',
              options: [
                'Only be shown at night',
                'Clearly say it’s an ad',
                'Avoid naming the product',
                'Hide the payment to seem natural',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_dmk_pre_8',
              lesson_id: 'les_dmk_00_01',
              question: 'What does ROAS measure?',
              options: [
                'Revenue earned for each naira spent on ads',
                'How many people follow your page across every social platform',
                'The number of emails opened',
                'How fast your website loads on a phone using mobile data',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_01',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 1: Marketing foundations',
      position: 2,
      lessons: [
        {
          id: 'les_dmk_01_01',
          section_id: 'sec_dmk_01',
          title: '1.1 What digital marketing is: the customer journey and channels',
          type: 'article',
          summary: 'Awareness, consideration, purchase and loyalty; owned, earned and paid channels; the main digital channels.',
          implementation_tip: 'Two or three channels done well beat seven done badly.',
          content: `### What digital marketing is: the customer journey and channels

Zainab's first day starts with a question from Mrs Bello: *"We have four busy shops. Why do we need to be online?"* Zainab answers with a fact Mrs Bello already knows from her own life: before buying a phone charger or a smartwatch, most people search Google, ask friends on WhatsApp, look at Instagram or compare prices online. Customers who never see Sunrise online buy from someone else. In this lesson you'll learn how people move from "never heard of you" to "loyal customer", and the main ways to reach them.

#### 1. Marketing in one sentence

**Marketing** is understanding what people need and helping the right people find, trust and choose what you offer. **Digital** marketing does that with the internet. It isn't only advertising: a helpful Google listing, a quick WhatsApp reply and a useful Instagram post are all marketing.

Good marketing is **honest**. It makes promises the product keeps. Tricks may bring one sale, but they cost repeat customers and recommendations, which are worth far more.

#### 2. The customer journey

People rarely buy the first time they see a business. They move through stages, often over days or weeks. One common way to describe it:

![The customer journey as a funnel: awareness, where many people first notice a business; consideration, where fewer compare options; purchase, where some buy; and loyalty, where the best customers buy again and recommend it.](/lesson-images/digital-marketing/customer-journey.svg)

| Stage | What the customer is thinking | What helps | Sunrise example |
|---|---|---|---|
| **Awareness** | "I need a new charger" or "What's that brand?" | Being visible: search results, social posts, ads, word of mouth | A Reel showing a power bank charging two phones at once |
| **Consideration** | "Which one is best? Can I trust this shop?" | Reviews, clear prices, comparisons, fast answers | A product page with photos, prices, warranty and Google reviews |
| **Purchase** | "How do I buy, and is it safe?" | An easy checkout, delivery options, trusted payment | Order on WhatsApp, pay on delivery in Lagos |
| **Loyalty** | "Would I buy again? Would I recommend them?" | Good service, follow-up, offers for returning customers | An email two weeks later with a case that fits their new phone |

The funnel is narrower at the bottom because fewer people reach each stage. That's normal. Marketing tries to **move more of the right people down** and to keep the customers at the bottom coming back, because keeping a customer usually costs much less than finding a new one.

> **Tip:** the journey isn't always a straight line. Someone may see an ad, forget about it, search Google a week later, ask a friend, and then buy. That's why businesses use several channels together.

#### 3. Owned, earned and paid channels

A **channel** is any route to reach people. Marketers sort channels into three groups:

![Three kinds of channel: owned media you control, such as your website, email list and social accounts; earned media others give you, such as reviews, shares and press; and paid media you buy, such as ads and sponsored posts.](/lesson-images/digital-marketing/owned-earned-paid.svg)

- **Owned** channels are yours. They cost time more than money, and they keep working. But social accounts are only partly owned: the platform can change its rules or how many people see your posts.
- **Earned** channels are the most trusted, because they come from other people. You can't buy them directly, but you earn them with good products, good service and by asking happy customers for reviews.
- **Paid** channels are fast and can be aimed at exactly the people you want. But they stop the moment you stop paying.

Strong marketing uses all three together: paid ads bring new people to owned channels (your page, your list), and good experiences turn into earned reviews and recommendations.

#### 4. The main digital channels

| Channel | Best for | Watch out for |
|---|---|---|
| **Search (Google)** | People already looking for what you sell | Takes time to rank without paying |
| **Social media** (Instagram, TikTok, Facebook, X, LinkedIn) | Being seen, building a community, showing products | Needs regular posting; reach can drop |
| **Email** | Repeat sales and loyal customers; you own the list | Needs permission; must be useful |
| **Messaging** (WhatsApp, SMS) | Fast answers, orders, updates | Easy to become spam; needs consent |
| **Online ads** | Fast, targeted reach | Costs money; needs measuring |
| **Website and landing pages** | Explaining, convincing and selling | Must be fast and work on phones |

You don't need every channel. A small business usually does better with **two or three channels done well** than with seven done badly.

#### 5. Your turn

Think of the last thing you bought online or after looking online. Write down:

1. Where you first noticed it (awareness).
2. What you checked before deciding (consideration).
3. How you paid and received it (purchase).
4. Whether you'd buy again, and why (loyalty).
5. Which channels were owned, earned or paid.

#### 6. Learn more

- [HubSpot Academy: free marketing courses](https://academy.hubspot.com/)
- [Google Skillshop: free training for Google’s marketing tools](https://skillshop.withgoogle.com/)`,
          lecture_notes: `#### Key points
- Marketing helps the right people find, trust and choose what you offer; digital marketing does it online.
- The customer journey: awareness, consideration, purchase, loyalty. Fewer people reach each stage.
- Owned channels you control, earned channels others give you, paid channels you buy. Use them together.
- Two or three channels done well beat many done badly.
- Keeping customers usually costs less than finding new ones.

#### Words to know
- **Customer journey:** the stages people go through from first noticing a business to buying again.
- **Funnel:** a picture of the journey; wide at the top, narrow at the bottom.
- **Owned, earned, paid media:** channels you control, channels others give you, and channels you pay for.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dmk_01_02',
          section_id: 'sec_dmk_01',
          title: '1.2 Know your customer: personas, offers, goals and budgets',
          type: 'article',
          summary: 'Evidence-based personas, value propositions, SMART goals, KPIs versus vanity metrics, and setting a budget.',
          implementation_tip: 'Decide who, what and how you’ll measure success before choosing channels.',
          content: `### Know your customer: personas, offers, goals and budgets

Zainab's first idea is "Let's post more on Instagram!" Mrs Bello asks two questions that stop her: *"Posting to whom? And how will we know if it worked?"* Before choosing channels or making a single post, good marketers decide **who** they're talking to, **what** they're offering, **what success looks like** and **how much** they can spend.

#### 1. Who is your customer?

You can't talk to everyone at once. Messages written for "everyone" usually reach no one. Instead, describe your main customer groups clearly. A **persona** is a short, realistic description of one typical customer, based on real information: sales records, conversations with staff, reviews and questions customers ask.

![An example customer persona for Sunrise: Tolu, 27, an office worker in Lekki who is always on the move, uses her phone all day, worries her battery won’t last, checks Instagram and Google reviews before buying and prefers delivery to her office.](/lesson-images/digital-marketing/persona-card.svg)

Zainab looks at Sunrise's sales and talks to the shop staff. She writes two personas: **Busy Tolu**, who needs reliable charging on the go, and **Gift-buying Emeka**, who buys earbuds and smartwatches as presents in December. Each persona tells her what to say and where to say it.

> **Tip:** base personas on evidence, not guesses. Ask staff "What do customers ask most?" and read your reviews. A persona built from stereotypes leads to adverts that annoy people.

#### 2. What are you offering? The value proposition

A **value proposition** is a short, clear statement of why the right customer should choose you. A simple formula:

> **For** [customer] **who** [problem], **we offer** [product or service] **that** [main benefit], **unlike** [alternatives] **because** [proof].

Zainab writes: *"For busy Lagos professionals whose phones die before the day ends, Sunrise offers original power banks and fast chargers with a 6-month warranty and same-day delivery, unlike roadside sellers whose chargers fail in weeks."*

Notice what makes it strong: a real problem, a specific benefit, and **proof** (the warranty, same-day delivery). Notice also that it's honest: Sunrise really does offer that warranty and delivery.

#### 3. Set SMART goals

"Get more sales" isn't a goal you can check. A **SMART** goal is:

![SMART goals are specific, measurable, achievable, relevant and time-bound. Example: get 150 online orders from the December campaign between 1 and 24 December, at an advertising cost below 2,000 naira per order.](/lesson-images/digital-marketing/smart-goals.svg)

Zainab's campaign goal: **"Get 150 online orders from the December campaign between 1 and 24 December 2026, at an advertising cost below ₦2,000 per order."** At the end of the course you'll see whether she made it.

Every goal needs a few **KPIs** (key performance indicators): the numbers you'll check to see progress, such as orders, cost per order or new email subscribers. Choose KPIs that connect to money or real customer actions. **Vanity metrics**, such as likes or follower counts, feel good but don't always lead to sales. They can be useful signs of interest, but they aren't the goal.

#### 4. Set a budget

Marketing costs money (for ads, tools and content) and time. A simple way to set a starting budget:

1. **Start from the goal.** If you hope to pay about ₦1,500 in ads per order and want 100 ad-driven orders, you need about ₦150,000.
2. **Check what you can afford to lose.** A first campaign is partly a test. Never spend money the business needs for rent, wages or stock.
3. **Keep some back.** Hold about 10 to 20% to put behind whatever works best once you see early results.

Mrs Bello agrees a December advertising budget of **₦150,000**, plus Zainab's time. Email and organic social media cost time, not ad money.

#### 5. Your turn

Choose a real or imaginary small business (a bakery, a tailor, a phone repair shop). Write:

1. One persona: who they are, their problem, where they look and what convinces them.
2. A value proposition using the formula above.
3. One SMART goal for a one-month campaign.
4. Two KPIs and one vanity metric you'll **not** treat as the goal.

#### 6. Learn more

- [HubSpot Academy: inbound marketing and buyer personas](https://academy.hubspot.com/)
- [Google Trends: see what people search for and when](https://trends.google.com/)`,
          lecture_notes: `#### Key points
- Decide who, what, what success looks like and how much, before choosing channels.
- Personas describe typical customers using real evidence, not stereotypes.
- A value proposition names the customer, the problem, the benefit and proof.
- SMART goals are specific, measurable, achievable, relevant and time-bound.
- KPIs track progress; vanity metrics like likes aren't the goal.
- Set a budget from the goal, never risk money the business needs, and keep some back.

#### Words to know
- **Persona:** a realistic description of a typical customer.
- **Value proposition:** why the right customer should choose you.
- **KPI:** a number that shows progress towards a goal.
- **Vanity metric:** a number that looks good but doesn't show real business results.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_dmk_01_03',
          section_id: 'sec_dmk_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of the customer journey, channels and goals.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_01',
              lesson_id: 'les_dmk_01_03',
              question: 'What are the four stages of the customer journey used in this course?',
              options: [
                'Posting, liking, sharing and following on social media',
                'Awareness, consideration, purchase, loyalty',
                'Advertising, clicking, paying and then asking for refunds',
                'Searching, browsing, leaving, forgetting',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_02',
              lesson_id: 'les_dmk_01_03',
              question: 'A customer leaves a free five-star review on Google. What kind of channel is that?',
              options: [
                'Paid',
                'Owned',
                'Earned',
                'Rented',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_03',
              lesson_id: 'les_dmk_01_03',
              question: 'Why is the funnel narrower at the bottom?',
              options: [
                'Fewer people reach each later stage',
                'Paid ads only reach the top',
                'Loyal customers cost more to reach',
                'Marketing stops at the purchase stage',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_04',
              lesson_id: 'les_dmk_01_03',
              question: 'Which is a SMART goal?',
              options: [
                'Become the most popular phone accessories shop in the whole of Nigeria as soon as we can',
                'Make customers happier with our brand this year',
                'Post much more on Instagram and TikTok so that we get more sales soon, hopefully',
                'Get 150 online orders between 1 and 24 December at under ₦2,000 ad cost per order',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_05',
              lesson_id: 'les_dmk_01_03',
              question: 'Which is a vanity metric for a shop whose goal is online sales?',
              options: [
                'Revenue from the campaign',
                'Number of likes on a post',
                'Cost per order',
                'Online orders',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_02',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 2: Your online home',
      position: 3,
      lessons: [
        {
          id: 'les_dmk_02_01',
          section_id: 'sec_dmk_02',
          title: '2.1 Your online home: landing pages and Google Business Profile',
          type: 'article',
          summary: 'One page, one action; speed, trust and mobile; setting up and managing a Google Business Profile.',
          implementation_tip: 'Make the landing page match the ad exactly.',
          content: `### Your online home: landing pages and Google Business Profile

Zainab's first ad idea sends people to Sunrise's Instagram profile. Mrs Bello asks: *"And then what? Where do they order?"* Every campaign needs a clear place for people to land and act. In this lesson you'll plan a landing page that turns visitors into customers, and set up the free Google listing that helps local shoppers find you.

#### 1. What a landing page is

A **landing page** is the page people arrive on after clicking an ad, a link in an email or a post. Unlike a home page, which tries to do many things, a good landing page has **one job**: get the visitor to take **one action**, such as ordering, joining a list or sending a WhatsApp message. That action is the **call to action (CTA)**.

![A good landing page from top to bottom: a clear headline that matches the ad, a product photo, the price and offer, three short benefits, trust signals such as reviews and the warranty, and one big order button, with nothing distracting.](/lesson-images/digital-marketing/landing-page.svg)

#### 2. What makes a landing page work

- **It matches the ad.** If the ad says "Power banks from ₦13,500", the page must show that exact product and price. A mismatch makes people leave.
- **It works on phones.** Most visitors in Nigeria and many other countries arrive on a phone. Text must be readable without zooming, and buttons must be easy to tap.
- **It loads fast.** Every extra second loses visitors, especially on mobile data. Use compressed images and avoid heavy videos at the top. Google's free **PageSpeed Insights** tool scores your page and suggests fixes.
- **It's clear in five seconds.** What is it, how much, why this shop, what do I do next?
- **It builds trust.** Real photos, honest prices including delivery, reviews, a warranty, a physical address and a phone number.
- **It has one main CTA.** Use an action phrase: "Order on WhatsApp", "Get my power bank". Repeat the same button lower down rather than adding different ones.
- **It removes friction.** Ask only for information you need. Every extra form field loses people.

> **Note:** you don't need to code a landing page. Many website builders and online store tools offer templates. If you'd like to build one yourself, ReactJav's [Web Design with AI](/courses/website-development-with-ai) course shows how.

#### 3. Google Business Profile: free local visibility

When someone searches "phone accessories near me" or "Sunrise Mobile Lekki", Google often shows a box with businesses on a map, with photos, opening hours and reviews. That box comes from **Google Business Profile**, a free listing any business with a real location or service area can create.

![What a complete Google Business Profile shows: the business name and category, address and map, opening hours, phone number and website, photos, reviews with replies, and posts about offers.](/lesson-images/digital-marketing/business-profile.svg)

To make the most of it:

1. **Verify** the business, following Google's steps.
2. **Fill in everything:** the right category, accurate hours (including holiday hours in December), phone, website and a short description.
3. **Add real photos** of the shop and products, and keep adding new ones.
4. **Ask happy customers for reviews**, for example with a link on the receipt. Never buy fake reviews or offer rewards only for positive ones; it breaks Google's rules and misleads customers.
5. **Reply to every review**, especially the bad ones. A calm, helpful reply to a complaint shows future customers that you care.

Each of Sunrise's four branches gets its own profile, with its own address and hours.

#### 4. Your turn

1. Find a local business you know on Google Maps. List three things its profile does well and three that are missing.
2. Sketch, on paper, a landing page for one product: headline, photo, price, three benefits, trust signals and one CTA.
3. Run a real website you like through PageSpeed Insights and note its mobile score.

#### 5. Learn more

- [Google: Get started with Google Business Profile](https://support.google.com/business/answer/3038063)
- [Google Business Profile](https://www.google.com/business/)
- [PageSpeed Insights](https://pagespeed.web.dev/): test how fast a page loads on mobile
- [web.dev: Web Vitals](https://web.dev/articles/vitals): what Google measures about page experience`,
          lecture_notes: `#### Key points
- A landing page has one job and one main call to action.
- Match the ad, work on phones, load fast, be clear in five seconds, build trust and remove friction.
- Google Business Profile is a free listing that helps local customers find you on Search and Maps.
- Fill it in fully, add real photos, ask for genuine reviews and reply to every review.
- Never buy fake reviews or reward only positive ones.

#### Words to know
- **Landing page:** the page people arrive on after clicking a link or ad.
- **Call to action (CTA):** the one thing you ask visitors to do, often a button.
- **Friction:** anything that makes taking the action harder.
- **Google Business Profile:** Google’s free listing for local businesses.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_02_02',
          section_id: 'sec_dmk_02',
          title: '2.2 Getting found on Google: SEO basics',
          type: 'article',
          summary: 'How search works, keywords, titles and meta descriptions, helpful content, local SEO and Search Console.',
          implementation_tip: 'Write for people first; Google rewards helpful pages.',
          content: `### Getting found on Google: SEO basics

When Tolu searches "best power bank Lagos", Google shows a list of results. The first few get most of the clicks. Ads appear at the top, but most of the page is **organic results**: results Google chooses for free, based on how useful it thinks each page is. **SEO** (search engine optimisation) is the work of helping your pages earn those free places. It's slower than ads, but the traffic keeps coming without paying for every click.

#### 1. How Google search works, simply

Google works in three steps:

![How Google search works in three steps: crawling, where Google’s programs discover pages by following links; indexing, where Google reads and stores what each page is about; and ranking, where Google chooses the most helpful pages for each search.](/lesson-images/digital-marketing/how-search-works.svg)

1. **Crawling.** Google's programs discover pages, mainly by following links from pages they already know.
2. **Indexing.** Google reads each page and stores what it's about.
3. **Ranking.** For each search, Google picks the pages it believes are most helpful and reliable for that person.

Google states clearly that you can't pay to rank higher in organic results. Be wary of anyone who "guarantees" first place.

#### 2. Keywords: the words people actually search

A **keyword** is a word or phrase people type into Google. Good SEO starts with finding the words **your customers** use, which are often different from the words you use inside the business.

- Sunrise calls it a "portable charger". Customers search "**power bank**".
- **Short keywords** ("power bank") are searched a lot, but many big sellers compete for them.
- **Long-tail keywords** ("20000mAh power bank Lagos delivery") are searched less, but the people using them know exactly what they want, so they buy more often.

Free tools to find keywords:

- **Google's own search box:** start typing and look at the suggestions, and at "People also ask".
- **Google Trends:** shows how interest in a search changes over time and by region. Searches for "smartwatch" rise sharply before Christmas.
- **Google Keyword Planner:** part of Google Ads; shows estimated search volumes (you can use it without running ads).

#### 3. On-page SEO: making each page clear

![The parts of a Google search result: the title link, which usually comes from the page’s title; the web address; and the snippet, which often comes from the page’s meta description.](/lesson-images/digital-marketing/search-result.svg)

- **Write a clear page title.** It often becomes the blue title link in Google. Put the main keyword near the start, keep it short and make each page's title different.
- **Write a helpful meta description.** It's a short summary that Google may show as the snippet. It doesn't directly change ranking, but a good one gets more clicks.
- **Use headings** that describe each section, as you would in a well-organised document.
- **Write for people first.** Answer the questions customers really ask: Which power bank charges an iPhone fastest? Does it work on a plane? How long is the warranty?
- **Describe images** with short "alt text" ("Black 20,000mAh power bank charging two phones"). It helps people using screen readers, and helps Google understand the picture.
- **Link your pages together**, so visitors and Google can find related products.

#### 4. Helpful content and trust

Google's guidance asks a simple question: is this content made **to help people**, or made only to rank? Pages that show real experience and knowledge do better over time: a buying guide written by staff who have tested the products, with honest pros and cons, beats a page stuffed with the same keyword twenty times. **Keyword stuffing** (repeating words unnaturally) breaks Google's spam policies and can harm your ranking.

#### 5. Local SEO and technical basics

- **Local SEO:** for shops, the Google Business Profile from the last lesson matters most. Keep the name, address and phone number exactly the same everywhere online.
- **Mobile and speed:** Google mainly looks at the mobile version of your site, and slow pages frustrate visitors.
- **Google Search Console:** a free tool from Google that shows which searches bring people to your site, which pages are indexed and any problems found. Every business website should use it.

> **Tip:** SEO is slow. New pages can take weeks or months to rank. That's why Zainab uses ads for the December campaign, while starting SEO work that will keep paying off next year.

#### 6. Your turn

1. Type three product words into Google and write down the suggestions that appear.
2. Compare "power bank" and "smartwatch" in Google Trends for your country over the past five years. When do they peak?
3. Write a page title (under about 60 characters) and a meta description (under about 155 characters) for one product page.

#### 7. Learn more

- [Google: SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide): Google’s own beginner guide
- [Google: How Search works](https://developers.google.com/search/docs/fundamentals/how-search-works)
- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content)
- [Google Search Essentials](https://developers.google.com/search/docs/essentials): including spam policies
- [Google: Influencing title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google: How to write meta descriptions](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search Console](https://search.google.com/search-console/about)
- [Google Keyword Planner help](https://support.google.com/google-ads/answer/7337243)`,
          lecture_notes: `#### Key points
- SEO helps your pages earn free (organic) places in search results; it's slow but lasting.
- Google crawls, indexes and ranks pages; nobody can pay for higher organic ranking.
- Find the words customers really use; long-tail keywords often bring buyers.
- Clear titles, helpful meta descriptions, headings, alt text and internal links help people and Google.
- Write helpful content for people; keyword stuffing breaks Google’s spam policies.
- Use Google Business Profile for local SEO and Search Console to see how you’re doing.

#### Words to know
- **SEO:** search engine optimisation.
- **Organic results:** unpaid search results.
- **Keyword:** a word or phrase people search for.
- **Long-tail keyword:** a longer, more specific search phrase.
- **Meta description:** a short page summary Google may show in results.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_02_03',
          section_id: 'sec_dmk_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of landing pages, Google Business Profile and SEO.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_06',
              lesson_id: 'les_dmk_02_03',
              question: 'What is the main job of a landing page?',
              options: [
                'To get visitors to take one clear action',
                'To list every product the shop has ever sold',
                'To link to every social media account',
                'To show the company history and all staff',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_07',
              lesson_id: 'les_dmk_02_03',
              question: 'An ad says “Power banks from ₦13,500” but the landing page shows the shop’s home page. What’s the problem?',
              options: [
                'The ad should show no price at all',
                'Prices must never appear in adverts because they change too often',
                'The page doesn’t match the ad, so visitors may leave',
                'Home pages are not allowed as the destination for any kind of advert',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_08',
              lesson_id: 'les_dmk_02_03',
              question: 'What can Google Business Profile help a shop with?',
              options: [
                'Buying positive reviews safely',
                'Appearing on Google Search and Maps for local searches',
                'Sending email newsletters to customers who visited the shop last month',
                'Running paid TikTok and Instagram adverts automatically every week',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_09',
              lesson_id: 'les_dmk_02_03',
              question: 'Can a business pay Google to rank higher in the free (organic) results?',
              options: [
                'Yes, by paying Google every month',
                'Yes, if it uses Google Ads at the same time',
                'Only for local businesses with a profile',
                'No; organic ranking can’t be bought',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_10',
              lesson_id: 'les_dmk_02_03',
              question: 'Which is a long-tail keyword?',
              options: [
                'Power bank',
                '20000mAh power bank Lagos delivery',
                'Charger',
                'Phone',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_11',
              lesson_id: 'les_dmk_02_03',
              question: 'What does a meta description mainly affect?',
              options: [
                'The snippet people may see, and so how many click',
                'How often Google crawls every page of the whole website each day',
                'The price in Google Shopping',
                'The colour and size of the blue link shown in search results',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_03',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 3: Content and social media',
      position: 4,
      lessons: [
        {
          id: 'les_dmk_03_01',
          section_id: 'sec_dmk_03',
          title: '3.1 Content marketing: planning what to say',
          type: 'article',
          summary: 'Help first, sell second; content pillars, formats, a content calendar, repurposing and AI help.',
          implementation_tip: 'One good video can become five pieces of content.',
          content: `### Content marketing: planning what to say

Zainab notices that Sunrise's old Instagram posts are almost all the same: a product photo and "DM to order". Few people like or share them. Mrs Bello wonders whether social media "works". It does, Zainab explains, but people follow accounts that **give them something**: useful tips, entertainment, or a reason to care. That's the idea behind **content marketing**.

#### 1. What content marketing is

**Content marketing** means creating useful or enjoyable material (posts, videos, guides, emails) that attracts the right people and builds trust, so that when they're ready to buy, they think of you. A simple rule many marketers use: **help first, sell second.** Not every post should ask for a sale.

#### 2. Content pillars

**Content pillars** are 3 to 5 themes you return to again and again. They keep your content focused and make planning easier. Zainab chooses four for Sunrise:

![Sunrise’s four content pillars: tips, such as making your battery last longer; product demos, such as a power bank charging two phones; customer stories and reviews; and behind the scenes at the shops, plus occasional offers.](/lesson-images/digital-marketing/content-pillars.svg)

Offers and sales posts still appear, but around one post in four or five, not every time.

#### 3. Formats

- **Short video** (Reels, TikTok, YouTube Shorts): usually the biggest reach on social media today. Show, don't tell: the product in use, in the first two seconds.
- **Images and carousels:** good for step-by-step tips and comparisons.
- **Stories and Status:** quick, everyday updates that disappear after 24 hours.
- **Blog posts and guides:** help with SEO and answer detailed questions ("Which charger is safe for my iPhone?").
- **Email newsletters:** covered in Module 4.

You don't need expensive equipment. A modern phone, daylight from a window, steady hands and clear sound are enough. Add **captions** to videos: many people watch with the sound off, and captions help viewers who are deaf or hard of hearing.

#### 4. A content calendar

A **content calendar** is a simple plan of what you'll publish, where and when. It stops last-minute panic and keeps a balance between pillars.

![One week of Sunrise’s content calendar: Monday a battery tip carousel, Tuesday a power bank demo Reel, Wednesday a customer review, Thursday a behind-the-scenes Story, Friday a weekend offer, with Saturday and Sunday for replying to comments.](/lesson-images/digital-marketing/content-calendar.svg)

A spreadsheet works fine. Useful columns: date, channel, pillar, idea, format, caption, who's making it, status and a link to the finished post.

#### 5. Repurposing: make once, use many times

One good piece of content can become many. Zainab films one 3-minute video of a staff member comparing three power banks. From it she makes:

- a 30-second Reel and TikTok with the best moment,
- a carousel of the comparison table,
- a blog post "Which power bank should you buy?" for SEO,
- a section of the next email newsletter,
- a short WhatsApp Status clip.

#### 6. Using AI to help with content

AI assistants can help you brainstorm ideas, draft captions, suggest hooks and turn a long video script into shorter posts. Use them as a **helper, not an author**:

- **Check every fact.** AI can invent product features, prices or statistics.
- **Keep your brand's voice.** Edit drafts so they sound like you, not like everyone else using the same tool.
- **Don't paste customer details** or private business information into public AI tools.
- **Be honest with images.** Don't use AI-generated photos that make a product look better than it really is.

ReactJav's [AI for Marketing, SEO and Social Media](/courses/ai-for-marketing-seo-and-social-media) course goes much further with AI tools.

#### 7. Your turn

For your chosen business from Module 1:

1. Choose four content pillars and write one post idea for each.
2. Plan one week in a simple content calendar.
3. Take one idea and list four ways to repurpose it.

#### 8. Learn more

- [HubSpot Academy: content marketing courses](https://academy.hubspot.com/)
- [Google: Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): useful for blog content too`,
          lecture_notes: `#### Key points
- Content marketing attracts and builds trust with useful or enjoyable material: help first, sell second.
- Choose 3 to 5 content pillars and keep sales posts to roughly one in four or five.
- Short video usually reaches most people; add captions, show the product early.
- A content calendar keeps you consistent and balanced.
- Repurpose one good piece into many formats.
- Use AI as a helper: check facts, keep your voice, protect private data, stay honest.

#### Words to know
- **Content marketing:** attracting customers by creating useful or enjoyable material.
- **Content pillar:** a theme you post about regularly.
- **Content calendar:** a plan of what to publish, where and when.
- **Repurposing:** turning one piece of content into several formats.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_03_02',
          section_id: 'sec_dmk_03',
          title: '3.2 Social media marketing and working with creators',
          type: 'article',
          summary: 'Choosing platforms, hooks, community management, micro-influencers and ad disclosure rules.',
          implementation_tip: 'Paid or gifted posts must be clearly labelled as ads.',
          content: `### Social media marketing and working with creators

Sunrise has accounts on Instagram, Facebook, TikTok, X and LinkedIn, but posts rarely, and different staff answer messages in different ways. Zainab decides to do fewer things better. In this lesson you'll choose platforms, post in a way people respond to, manage comments and messages, and work with influencers honestly.

#### 1. Choose your platforms

Go where **your** customers already spend time. Each platform suits different goals:

| Platform | Strengths | Good for Sunrise? |
|---|---|---|
| **Instagram** | Visual products, Reels, Stories, shopping and DMs | Yes: main channel for gadgets and gifts |
| **TikTok** | Short entertaining videos, huge reach with younger audiences | Yes: product demos and tips |
| **Facebook** | Older audiences, groups, Marketplace, events | Partly: many older customers still use it |
| **WhatsApp** | Direct conversations, Status, catalogues and orders | Yes: where most orders are confirmed |
| **X (Twitter)** | News, conversations, customer service in public | Lightly: reply to mentions |
| **LinkedIn** | Professional audiences and business buyers | Only for business orders (offices buying chargers in bulk) |

Zainab focuses on **Instagram, TikTok and WhatsApp**, keeps Facebook ticking over with the same content, and checks X and LinkedIn for messages.

#### 2. What makes people stop scrolling

- **A hook in the first one to two seconds:** a surprising result, a question or a problem ("Your phone dies at 4 pm?").
- **Real people and real products**, not only polished adverts.
- **One idea per post.** Keep it simple.
- **A clear next step** when you do ask: "Order on WhatsApp", "Save this for later".
- **Consistency:** posting regularly matters more than posting a lot. Three good posts a week beat ten rushed ones.

Use each platform's free **insights** (analytics) to see which posts reach people and get saves, shares and messages. Do more of what works.

#### 3. Community management: comments and messages

Social media is a conversation, not a noticeboard. Every comment and message is a customer, or a future one.

![A good reply to an unhappy customer comment: the customer says their charger stopped working after two weeks; Sunrise apologises, confirms it is covered by the warranty and moves the details to a private message to arrange a replacement.](/lesson-images/digital-marketing/reply-chat.svg)

Good habits:

- **Reply quickly**, ideally within a few hours during business hours.
- **Use a consistent, friendly voice.** Write a short guide for staff: how to greet, how to sign off, what to say about delivery times and the warranty.
- **Take personal details to private messages.** Never ask for addresses or payment details in public comments.
- **Stay calm with complaints.** Apologise, fix the problem, and let others see you fixed it. Don't delete fair criticism.
- **Watch for scams.** Fake accounts copying your name sometimes message customers asking for payment. Warn customers that you only take payment through your official channels.

#### 4. Influencers and creators

An **influencer** or **creator** is someone with an engaged audience who can recommend products. For a small business, **micro-influencers** (often a few thousand to tens of thousands of followers) usually work better than celebrities: their audiences trust them, they cost less, and you can choose ones whose followers match your customers.

How Zainab chooses creators:

1. Their followers match the persona (young Lagos professionals interested in tech).
2. Their comments are real conversations, not just emojis or bots. A big follower count with no real engagement may include fake followers.
3. Their values and past posts fit Sunrise's brand.
4. They're happy to give honest opinions, and they'll actually use the product.

Agree everything **in writing**: what they'll post, when, what they'll be paid or given, who owns the content and how it will be labelled.

#### 5. Disclosure: paid posts must say they're ads

If a creator is paid, given free products or rewarded in any way for a post, **followers must be told clearly**. Advertising rules in many countries require this. For example, the UK's advertising regulator (the ASA) expects a clear label such as **"#ad"** or "Ad" at the start, and the US Federal Trade Commission gives similar guidance. In Nigeria, advertising is regulated by the **Advertising Regulatory Council of Nigeria (ARCON)**, and its rules on honest, identifiable advertising apply to social media too.

- Labels must be **clear and up front**, not hidden among twenty hashtags.
- Vague words like "#sp", "#collab" or "thanks to Sunrise" aren't enough on their own.
- Use the platform's **paid partnership** label as well where available.
- The business is responsible too, not just the creator.

> **Note:** these rules exist because hidden advertising tricks people. Clear labels protect your customers and your reputation.

#### 6. Your turn

1. For your chosen business, pick two or three platforms and explain why.
2. Write a short "how we reply" guide: a greeting, a reply to a delivery question and a reply to a complaint.
3. Find two creators in your area whose audience might suit the business, and check their comments for real engagement.

#### 7. Learn more

- [ASA: Recognising ads on social media and influencer marketing](https://www.asa.org.uk/advice-online/recognising-ads-social-media.html)
- [FTC: Disclosures 101 for social media influencers](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers)
- [TikTok for Business: help centre](https://ads.tiktok.com/help/)
- [LinkedIn: marketing solutions](https://business.linkedin.com/marketing-solutions)`,
          lecture_notes: `#### Key points
- Choose platforms where your customers are; do two or three well.
- Hook people in the first seconds, show real people and products, post consistently and use insights.
- Reply quickly and kindly, move personal details to private messages and don’t delete fair criticism.
- Micro-influencers with real engagement and matching audiences often work best; agree terms in writing.
- Paid or gifted posts must be clearly labelled as ads, up front; the business is responsible too.

#### Words to know
- **Insights:** a platform’s free analytics for your posts.
- **Community management:** looking after comments, messages and conversations.
- **Influencer or creator:** someone whose audience trusts their recommendations.
- **Disclosure:** clearly telling people that a post is paid or sponsored.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_03_03',
          section_id: 'sec_dmk_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of content, social media and influencer rules.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_12',
              lesson_id: 'les_dmk_03_03',
              question: 'What does “help first, sell second” mean in content marketing?',
              options: [
                'Most posts give value; only some ask for a sale',
                'Never mention your products or prices online under any circumstances',
                'Only post on social media after a customer has already bought something',
                'Offer a discount in every post',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_13',
              lesson_id: 'les_dmk_03_03',
              question: 'What are content pillars?',
              options: [
                'A few themes you post about again and again',
                'The rules each social platform sets for what businesses can post',
                'The posts that got the most likes and comments this month',
                'The staff who approve posts',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_14',
              lesson_id: 'les_dmk_03_03',
              question: 'Why add captions to short videos?',
              options: [
                'Captions stop people copying it',
                'Videos without captions are always removed by the platform within a day',
                'Many people watch without sound, and captions help deaf viewers',
                'Captions make the video file much smaller, so it uploads faster on mobile data',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_15',
              lesson_id: 'les_dmk_03_03',
              question: 'A customer complains publicly that a charger broke. What’s the best response?',
              options: [
                'Delete the comment quickly so that other customers don’t see the complaint',
                'Apologise, offer the warranty fix and move details to a DM',
                'Ignore it and post a discount',
                'Argue in the comments that the customer must have broken it themselves',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_16',
              lesson_id: 'les_dmk_03_03',
              question: 'A creator is given free earbuds to review. What must the post do?',
              options: [
                'Only say “thanks to Sunrise” at the end',
                'Clearly label it as an ad, up front',
                'Nothing, because no money was paid',
                'Mention it in the 20th hashtag',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_17',
              lesson_id: 'les_dmk_03_03',
              question: 'Which creator is likely to be the best fit for Sunrise?',
              options: [
                'A celebrity with 5 million followers abroad',
                'A food blogger whose audience is mainly in Canada',
                'An account with 200,000 followers but only emoji comments',
                'A Lagos tech reviewer with 15,000 engaged followers',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_04',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 4: Email and messaging',
      position: 5,
      lessons: [
        {
          id: 'les_dmk_04_01',
          section_id: 'sec_dmk_04',
          title: '4.1 Email marketing: lists, permission and newsletters',
          type: 'article',
          summary: 'Permission and the law, welcome emails and newsletters, subject lines, email numbers and deliverability.',
          implementation_tip: 'Never buy a list; grow it with clear permission.',
          content: `### Email marketing: lists, permission and newsletters

Social media platforms decide how many of your followers see each post. Email is different: if someone joins your list, your message goes to their inbox. That's why many businesses earn more from email than from any other channel they own. In this lesson Zainab starts Sunrise's first email list, the right way.

#### 1. Why email still matters

- **You own the list.** If a social platform changes its rules or closes your account, your email list stays yours.
- **It reaches people who already like you**: past customers and people who asked to hear from you.
- **It's cheap.** Many email tools, such as **Sender**, have free plans for small lists.
- **It's great for loyalty and repeat sales**, the bottom of the funnel.

#### 2. Permission first

You must have **clear permission** to send marketing emails to someone. Data protection and marketing laws in many countries require it, including Nigeria's **Data Protection Act 2023**, Kenya's **Data Protection Act 2019** and, in Europe and the UK, the GDPR and electronic marketing rules. In the US, the **CAN-SPAM Act** sets rules for every commercial email, such as honest subject lines and an easy way to unsubscribe.

What permission looks like in practice:

- A sign-up form that says what people will get: "Join for one email a week with tips and offers."
- A **tick box that is not ticked already**, if you collect emails at checkout for something else.
- **Never buy email lists.** People on bought lists never agreed to hear from you; it's often illegal, and it damages your sender reputation.
- **An unsubscribe link in every email**, and remove people promptly when they use it.
- **Double opt-in** (asking people to confirm by clicking a link) keeps your list clean.

![Ways to grow an email list with permission: a sign-up form on the website, a checkbox at checkout that isn’t pre-ticked, a QR code at the shop counter, and a useful free guide in exchange for an email. Never buy lists.](/lesson-images/digital-marketing/list-growth.svg)

#### 3. Types of marketing email

- **Welcome email or series:** sent automatically when someone joins. It's usually the most-read email you'll send. Say thank you, explain what's coming and make one gentle offer.
- **Newsletter:** a regular email (weekly or monthly) with useful content and a few offers.
- **Promotional email:** a specific offer, such as the December sale.
- **Automated emails** triggered by actions: a thank-you after an order, a "how's your new power bank?" check-in, a reminder before a free trial ends.

#### 4. Writing emails people open and click

- **Sender name:** use a name people recognise, such as "Zainab at Sunrise".
- **Subject line:** short, clear and honest. "Your December gift guide: 5 gadgets under ₦20,000" beats "AMAZING DEALS!!!" Misleading subject lines break the law in some countries and lose trust everywhere.
- **Preview text:** the line shown after the subject in many inboxes; use it to add a reason to open.
- **One main goal per email**, with one clear button.
- **Mobile-friendly:** short paragraphs, big buttons, images that aren't essential (some inboxes block them).
- **Segment your list** where you can: people who bought a phone recently might want a case; people who bought earbuds might not.

#### 5. The numbers to watch

![An email test: subject line A was sent to 900 people and got 99 clicks, an 11 percent click rate; subject line B was sent to 900 people and got 117 clicks, a 13 percent click rate.](/lesson-images/digital-marketing/email-results.svg)

| Number | What it means | Watch out |
|---|---|---|
| **Open rate** | Share of delivered emails that were opened | Unreliable: Apple Mail Privacy Protection and image blocking make opens look higher or lower than reality |
| **Click rate** | Clicks ÷ delivered emails | Better sign of real interest |
| **Conversion rate** | Orders ÷ clicks | The number closest to money |
| **Unsubscribe rate** | Unsubscribes ÷ delivered | A rise means emails are too frequent or not useful |
| **Spam complaints** | People marking you as spam | Keep these very low, or inboxes may block you |

Zainab tested two subject lines on 900 people each. **B** got 117 clicks (13%) and **A** got 99 (11%). With only 900 people in each group, a two-point difference could partly be chance, so she'll test again before treating "gifts under ₦20,000" as a rule.

#### 6. Landing in the inbox, not spam

Big email providers such as Gmail now require bulk senders to **authenticate** their email (with records called SPF, DKIM and DMARC), make unsubscribing easy and keep spam complaints low. Good email tools guide you through the setup. The simplest ways to stay out of spam: email only people who asked, send useful emails, and remove people who never open.

#### 7. Your turn

1. Write a sign-up form line that says exactly what people will receive.
2. Write a welcome email: subject line, preview text, three short paragraphs and one button.
3. Write two subject lines you could test against each other.

#### 8. Learn more

- [Sender: email marketing platform with a free plan](https://www.sender.net/)
- [Gmail: Email sender guidelines](https://support.google.com/a/answer/81126): authentication and unsubscribe rules
- [FTC: CAN-SPAM Act compliance guide](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business): US rules for commercial email
- [Nigeria Data Protection Commission](https://ndpc.gov.ng/)
- [Kenya: Office of the Data Protection Commissioner](https://www.odpc.go.ke/)`,
          lecture_notes: `#### Key points
- You own your email list; email is cheap and strong for loyalty and repeat sales.
- Get clear permission; never buy lists; include an unsubscribe link in every email.
- Welcome emails, newsletters, promotions and automated emails each have a job.
- Clear, honest subject lines, one goal per email and mobile-friendly design work best.
- Open rates are unreliable; click rate and conversions show real interest.
- Authenticate your sending domain and keep spam complaints low to reach the inbox.

#### Words to know
- **Opt-in:** a person’s clear agreement to receive marketing.
- **Double opt-in:** confirming a sign-up by clicking a link in an email.
- **Segment:** a group within your list, such as recent buyers.
- **Click rate:** clicks divided by delivered emails.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_04_02',
          section_id: 'sec_dmk_04',
          title: '4.2 WhatsApp Business and SMS: fast, personal and permission-based',
          type: 'article',
          summary: 'WhatsApp Business tools, fast service, broadcasts and Status without spamming, and SMS rules.',
          implementation_tip: 'Ask before adding anyone to a broadcast list.',
          content: `### WhatsApp Business and SMS: fast, personal and permission-based

Most of Sunrise's orders end in a WhatsApp chat. But messages come to three staff phones, replies are slow at busy times, and nobody knows which customers asked about what. Zainab moves Sunrise onto the free **WhatsApp Business** app and sets some simple rules.

#### 1. WhatsApp Business: the free app

The WhatsApp Business app is free and designed for small businesses. Useful features:

![Useful WhatsApp Business app features: a business profile with address and hours, a product catalogue, quick replies for common questions, greeting and away messages, and labels to organise chats such as new order, paid and delivered.](/lesson-images/digital-marketing/whatsapp-tools.svg)

For larger businesses, the **WhatsApp Business Platform** (sometimes called the API) connects WhatsApp to customer service and sales software and supports bigger teams. It has rules about templates and costs per message, and it requires customers' permission.

#### 2. Fast, friendly service

![A WhatsApp order conversation: the customer asks about a power bank; Sunrise replies with the price, warranty and delivery time using a quick reply, shares the catalogue item, confirms the order and delivery address, and sends a thank-you message.](/lesson-images/digital-marketing/whatsapp-order.svg)

- **Answer quickly.** Set a greeting message so people know you've seen them, and say when a person will reply.
- **Use quick replies** for common questions, but personalise them (use the customer's name; answer their exact question).
- **Label chats** so nobody forgets an order or a follow-up.
- **Share catalogue items** instead of long text descriptions.
- **Protect customers:** never ask for card details or passwords in chat, and warn customers that you'll never ask for payment to a personal account.

#### 3. Broadcasts, Status and groups, without spamming

- **Status** is like Stories: anyone who has saved your number can see it, and it disappears after 24 hours. Great for new arrivals and quick offers.
- **Broadcast lists** send one message to many people individually. Messages only reach people who have **saved your number**, which works as a natural permission check.
- **Ask before adding anyone** to a broadcast list or group, and make it easy to stop: "Reply STOP to stop receiving offers."
- **Don't over-send.** One useful message a week is welcome; three offers a day gets you blocked and reported. Too many reports can get a business number banned.

#### 4. SMS

**SMS** (text messages) reach almost every phone, including those without internet, and are read quickly. They're useful for order and delivery updates, appointment reminders and the occasional important offer. The same rules apply: get permission for marketing messages, say who you are, and offer an easy way to opt out. In many countries, telecom regulators have extra rules for promotional texts, such as do-not-disturb lists, so check them before sending marketing SMS. Messages cost money per text, so keep them short and useful.

#### 5. Your turn

1. Write four quick replies for your chosen business: price, delivery, payment and warranty or returns.
2. Write a greeting message and an away message.
3. Write one broadcast message with a clear offer and a way to opt out.

#### 6. Learn more

- [Nigeria Data Protection Commission](https://ndpc.gov.ng/): consent and personal data
- [Kenya: Office of the Data Protection Commissioner](https://www.odpc.go.ke/)

WhatsApp's own Business help pages, inside the app under **Settings → Business tools**, explain each feature and change from time to time.`,
          lecture_notes: `#### Key points
- The free WhatsApp Business app adds a business profile, catalogue, quick replies, greeting and away messages, and labels.
- Reply fast and personally; label chats; never ask for card details or passwords in chat.
- Status and broadcast lists reach people who saved your number; ask before adding anyone and offer an easy opt-out.
- Over-sending gets you blocked, reported and possibly banned.
- SMS reaches every phone; get permission for marketing texts and check local rules.

#### Words to know
- **Quick reply:** a saved message you can send with a shortcut.
- **Broadcast list:** one message sent individually to many contacts.
- **Opt-out:** a simple way for someone to stop receiving messages.`,
          duration_seconds: 1800,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_04_03',
          section_id: 'sec_dmk_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of email, WhatsApp and SMS marketing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_18',
              lesson_id: 'les_dmk_04_03',
              question: 'Why do many businesses value their email list so highly?',
              options: [
                'Email is the only marketing channel that Google uses when ranking websites',
                'Lists can be bought cheaply',
                'Email messages never go to spam folders, whatever the business sends to people',
                'They own it, and messages reach people who asked to hear from them',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_19',
              lesson_id: 'les_dmk_04_03',
              question: 'Which is a lawful, sensible way to grow an email list?',
              options: [
                'Buying 10,000 email addresses from a data seller who says they are all real',
                'An unticked box at checkout saying what people will receive',
                'Copying emails from WhatsApp groups',
                'Adding every past customer to the list automatically without asking any of them',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_20',
              lesson_id: 'les_dmk_04_03',
              question: 'Why is open rate an unreliable email number?',
              options: [
                'Privacy features and image blocking distort it',
                'It includes unsubscribed people',
                'It only works for people who read their email using Gmail on a laptop',
                'It counts every email the business has ever sent, including old ones',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_21',
              lesson_id: 'les_dmk_04_03',
              question: 'Subject line B got 117 clicks from 900 people; A got 99 from 900. What should Zainab do?',
              options: [
                'Treat B as promising and test again before making it a rule',
                'Stop testing subject lines, because a difference of two points is always conclusive',
                'Use only subject line B in every future email, because B has clearly won for good',
                'Choose A because it was sent first',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_22',
              lesson_id: 'les_dmk_04_03',
              question: 'Who can see a business’s WhatsApp broadcast messages?',
              options: [
                'Anyone who follows the business’s Instagram or Facebook page',
                'Everyone in Nigeria who has WhatsApp installed on their phone',
                'Only people in the same city',
                'Only contacts who have saved the business’s number',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_23',
              lesson_id: 'les_dmk_04_03',
              question: 'What is a quick reply in WhatsApp Business?',
              options: [
                'A message that deletes itself a minute after the customer has read it',
                'An automatic payment link that is added to every chat with a customer',
                'A saved answer to a common question, sent with a shortcut',
                'A paid advert shown in chats',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_05',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 5: Paid advertising',
      position: 6,
      lessons: [
        {
          id: 'les_dmk_05_01',
          section_id: 'sec_dmk_05',
          title: '5.1 How online ads work: Meta and Google',
          type: 'article',
          summary: 'Search versus social ads, the ad auction, Meta campaign structure, Google keywords, ads and Quality Score.',
          implementation_tip: 'Relevant ads can win auctions with lower bids.',
          content: `### How online ads work: Meta and Google

SEO and organic social media take time. Zainab's December campaign needs results in weeks, so she plans **paid ads**. Online ads can be shown to exactly the right people, start in minutes and be stopped at any time. But they can also waste money fast if they're set up carelessly. In this lesson you'll learn how the two biggest ad systems work.

#### 1. Two kinds of advertising

![Two kinds of online advertising: search ads, such as Google, reach people who are already searching for something, which captures demand; social ads, such as Instagram and Facebook, show products to people who may not be looking yet, which creates demand.](/lesson-images/digital-marketing/push-pull.svg)

Most small businesses use both: **social ads** to make people aware and interested, **search ads** to catch them when they're ready to buy.

#### 2. The ad auction, simply

Neither Google nor Meta sells ad space at a fixed price. Each time there's a place to show an ad, an **auction** happens in a fraction of a second. The winner isn't only the highest bidder: both systems also judge how **relevant and useful** the ad is likely to be for that person. A relevant, well-made ad can win with a lower bid. You set a **budget** (for example ₦3,000 a day) and the system won't spend more than about that amount over time.

How you pay depends on your settings. Common options are paying per thousand times your ad is shown (**CPM**), per click (**CPC**), or letting the system aim for a result, such as purchases, within your budget.

#### 3. Meta ads (Facebook and Instagram)

Meta's **Ads Manager** runs ads on Facebook, Instagram, Messenger and partner apps. A campaign has three levels:

![The structure of a Meta ad campaign: the campaign sets the objective, such as sales; ad sets choose the audience, budget, schedule and placements; and each ad set holds the ads themselves, with images or video, text and a button.](/lesson-images/digital-marketing/meta-structure.svg)

1. **Campaign: the objective.** What do you want? Meta's objectives include Awareness, Traffic, Engagement, Leads, App promotion and Sales. Choose the one that matches your goal: for online orders, Sales (or Traffic, if you can't yet track sales).
2. **Ad set: the audience, budget, schedule and placements.** Choose location, age and interests, or let Meta find people likely to respond. You can also reach **custom audiences** (people who visited your website or engaged with your page) and **lookalike audiences** (people similar to your customers).
3. **Ad: the creative.** The image or video, the text, the headline and the button ("Shop now", "Send WhatsApp message").

Meta has strict **advertising standards**: some products are banned or restricted, and ads mustn't use misleading claims or before-and-after tricks. Ads are reviewed before they run.

#### 4. Google Search ads

Google Ads shows text ads above and below the free search results when people search for your **keywords**.

- **Keywords and match types.** Google offers **broad match** (searches related to your keyword), **phrase match** (searches that include the meaning of your keyword) and **exact match** (searches with the same meaning). Start more precise, and add **negative keywords** to stop showing for searches you don't want, such as "free" or "repair".
- **Responsive search ads.** You write several headlines (up to 15, each up to 30 characters) and descriptions (up to 4, each up to 90 characters). Google tests combinations and shows the best ones.
- **Assets** add extra information, such as your phone number, location or links to other pages.
- **Quality Score** (1 to 10) is Google's estimate of how relevant your keywords, ads and landing page are. It's based on **expected click-through rate, ad relevance and landing page experience**. Better scores usually mean lower costs and better positions.

![An example Google search ad for Sunrise: labelled Sponsored, with the headline Power Banks in Lagos, Same-Day Delivery, Sunrise Official Store, a description about the 6-month warranty and pay on delivery, and links to Chargers and Smartwatches.](/lesson-images/digital-marketing/search-ad.svg)

#### 5. Other platforms

**TikTok**, **LinkedIn**, **X** and **YouTube** (part of Google Ads) also sell ads. The ideas are the same: an objective, an audience, a budget and a creative. Choose the platform where your customers are; for most consumer products in Nigeria that means Meta and Google first, TikTok if your audience is young.

> **Note:** every ad platform has policies, and ads in some countries must also meet national rules. In Nigeria, ARCON requires many adverts to be approved before they're published. Check the current rules for your product and country before launching a campaign.

#### 6. Your turn

1. Choose a Meta objective for each goal: get people to watch a new video; get WhatsApp messages; get online purchases.
2. Write five keywords and three negative keywords for a Google Search campaign for your business.
3. Write three headlines (30 characters or fewer) and one description (90 characters or fewer).

#### 7. Learn more

- [Google Ads: your guide to Google Ads](https://support.google.com/google-ads/answer/6146252)
- [Google Ads: keyword matching options](https://support.google.com/google-ads/answer/7478529)
- [Google Ads: basic tips for building a keyword list](https://support.google.com/google-ads/answer/2453981)
- [Google Ads: about text ads](https://support.google.com/google-ads/answer/1704389)
- [Google Ads: about assets](https://support.google.com/google-ads/answer/2375499)
- [Google Ads: about Quality Score](https://support.google.com/google-ads/answer/2454010)
- [Google Ads policies](https://support.google.com/adspolicy/answer/6008942)

Meta's guides are in the **Meta Business Help Centre**, linked from inside Ads Manager.`,
          lecture_notes: `#### Key points
- Search ads capture demand from people already searching; social ads create demand among people scrolling.
- Ads are sold in instant auctions that judge relevance as well as bids; you control the budget.
- Meta campaigns: objective (campaign), audience and budget (ad set), creative (ad).
- Google Search ads use keywords, match types, negative keywords, responsive search ads and assets.
- Quality Score reflects expected CTR, ad relevance and landing page experience.
- Follow each platform’s ad policies and your country’s advertising rules.

#### Words to know
- **CPM:** cost per thousand impressions (times an ad is shown).
- **CPC:** cost per click.
- **Custom audience:** people who already interacted with you.
- **Lookalike audience:** people similar to your existing customers.
- **Negative keyword:** a search term you don’t want your ad to appear for.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_05_02',
          section_id: 'sec_dmk_05',
          title: '5.2 Writing ads, testing and the numbers that matter',
          type: 'article',
          summary: 'Problem, solution, proof, action; A/B testing; CTR, CPC, CPA, ROAS and break-even ROAS.',
          implementation_tip: 'ROAS isn’t profit: always compare it with break-even.',
          content: `### Writing ads, testing and the numbers that matter

Zainab's first Instagram ad is a photo of a power bank on a white background with the words "Quality power banks. Order now." It gets very few clicks. In this lesson you'll learn how to write ads people respond to, how to test them fairly, and how to read the numbers that tell you whether ads are making or losing money.

#### 1. Writing an ad that works

A simple, widely used structure is **problem → solution → proof → action**:

> *Phone dead by 4 pm?* (problem) *This 20,000mAh power bank charges two phones at once* (solution). *6-month warranty, 4.7★ from 186 Google reviews* (proof). *Order on WhatsApp for same-day Lagos delivery* (action).

Other tips:

- **Speak to one persona.** "Busy in Lekki?" beats "Dear customers".
- **Show the product in use**, ideally in a short vertical video, with the key message in the first seconds.
- **Be specific**: "charges an iPhone 3 times" beats "long-lasting".
- **Stay honest.** Every claim must be true and provable. Exaggerated claims break ad policies and advertising codes, and disappoint customers.
- **Match the landing page** to the ad (Module 2).

#### 2. Testing: change one thing at a time

An **A/B test** shows two versions that differ in **one** thing (the image, the headline or the offer) to similar audiences, then compares results. If you change several things at once, you can't tell which one made the difference. Ad platforms have built-in tools for fair tests.

Give tests enough time and enough people. A handful of clicks isn't enough to decide; small differences can be chance. Let an ad run for several days before judging it, unless it is clearly failing.

#### 3. The numbers that matter

![The ad numbers as a funnel for Sunrise’s Meta ads: 75,000 impressions led to 1,500 clicks, a 2 percent click-through rate, which led to 45 orders, a 3 percent conversion rate.](/lesson-images/digital-marketing/ad-funnel.svg)

Here are Zainab's Meta ad results for the first part of December, and how to work out each number:

| Number | Formula | Sunrise Meta ads |
|---|---|---|
| **Spend** | | ₦90,000 |
| **Impressions** | Times the ad was shown | 75,000 |
| **CPM** | Spend ÷ impressions × 1,000 | ₦90,000 ÷ 75,000 × 1,000 = **₦1,200** |
| **Clicks** | | 1,500 |
| **CTR** (click-through rate) | Clicks ÷ impressions | 1,500 ÷ 75,000 = **2.0%** |
| **CPC** (cost per click) | Spend ÷ clicks | ₦90,000 ÷ 1,500 = **₦60** |
| **Orders** (conversions) | | 45 |
| **Conversion rate** | Orders ÷ clicks | 45 ÷ 1,500 = **3.0%** |
| **CPA** (cost per acquisition, here cost per order) | Spend ÷ orders | ₦90,000 ÷ 45 = **₦2,000** |
| **Revenue** | Orders × average order value | 45 × ₦18,000 = ₦810,000 |
| **ROAS** (return on ad spend) | Revenue ÷ spend | ₦810,000 ÷ ₦90,000 = **9.0** |

A ROAS of 9.0 means every ₦1 spent on these ads brought back ₦9 in sales.

#### 4. ROAS isn't profit

Revenue isn't money in the bank. Sunrise has to buy the products first. If Sunrise keeps about **40%** of the selling price after the cost of the product (its **gross margin**), then:

- Gross profit from the Meta orders: ₦810,000 × 40% = ₦324,000.
- Minus ad spend: ₦324,000 − ₦90,000 = **₦234,000** profit before other costs such as delivery and staff time.

The **break-even ROAS** is 1 ÷ gross margin = 1 ÷ 0.40 = **2.5**. Below a ROAS of 2.5, the ads lose money on the first order, even though they "bring in sales". Some businesses accept a lower ROAS on a first order because loyal customers buy again, but they make that choice knowingly.

![Comparing Sunrise’s Meta ROAS of 9.0 with its break-even ROAS of 2.5: anything above 2.5 makes money on the first order at a 40 percent gross margin.](/lesson-images/digital-marketing/break-even.svg)

#### 5. Making decisions from the numbers

| If you see... | It often means... | Try... |
|---|---|---|
| Low CTR | The ad doesn't grab the right people | A new hook, image or audience |
| Good CTR, low conversion rate | People like the ad but the page or offer puts them off | Fix the landing page, price clarity or delivery cost |
| High CPA | Too much spent per order | Narrow the audience, improve the ad, or pause it |
| ROAS below break-even | Losing money on each first order | Pause, fix, or only continue on purpose for loyalty |

Move budget towards what works, a little at a time, rather than all at once.

#### 6. Your turn

An ad cost ₦40,000, was shown 50,000 times, got 800 clicks and 20 orders, with an average order value of ₦15,000. Work out the CPM, CTR, CPC, conversion rate, CPA and ROAS. If the gross margin is 30%, did the ad make or lose money on the first orders? (Answers at the end of Module 7's review lesson.)

#### 7. Learn more

- [Google Ads: about Quality Score](https://support.google.com/google-ads/answer/2454010): why relevance lowers costs
- [Google Ads: your guide to Google Ads](https://support.google.com/google-ads/answer/6146252)
- [ASA: advertising codes](https://www.asa.org.uk/codes-and-rulings/advertising-codes.html): the UK rules on honest advertising; a useful model elsewhere too`,
          lecture_notes: `#### Key points
- Ads that work follow problem, solution, proof, action; speak to one persona and stay honest.
- A/B tests change one thing at a time and need enough people and time.
- CTR = clicks ÷ impressions; CPC = spend ÷ clicks; conversion rate = orders ÷ clicks; CPA = spend ÷ orders; ROAS = revenue ÷ spend.
- ROAS isn’t profit: break-even ROAS = 1 ÷ gross margin.
- Low CTR points to the ad; low conversion points to the page or offer; high CPA means paying too much per order.

#### Words to know
- **Impression:** one showing of an ad.
- **Conversion:** a valuable action, such as an order.
- **CPA:** cost per acquisition; here, cost per order.
- **ROAS:** return on ad spend.
- **Gross margin:** the share of the price left after paying for the product.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_05_03',
          section_id: 'sec_dmk_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of online ads and ad metrics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_24',
              lesson_id: 'les_dmk_05_03',
              question: 'What is the main difference between search ads and social ads?',
              options: [
                'Search ads are always free to run, but social ads cost money every single time they appear',
                'Search ads reach people already searching; social ads reach people scrolling',
                'Social ads can only show text, while search ads can only show videos to people',
                'Search ads can’t target locations',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_25',
              lesson_id: 'les_dmk_05_03',
              question: 'In a Meta campaign, where do you choose the audience and budget?',
              options: [
                'The ad',
                'The campaign',
                'The Page settings',
                'The ad set',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_26',
              lesson_id: 'les_dmk_05_03',
              question: 'What does Google’s Quality Score reflect?',
              options: [
                'How much you bid compared with every competitor in your country',
                'How many ads you ran last year',
                'Expected CTR, ad relevance and landing page experience',
                'The number of followers your business has across all social platforms',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_27',
              lesson_id: 'les_dmk_05_03',
              question: 'An ad was shown 75,000 times and clicked 1,500 times. What is the CTR?',
              options: [
                '2.0%',
                '0.2%',
                '20%',
                '5.0%',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_28',
              lesson_id: 'les_dmk_05_03',
              question: '₦90,000 of ads brought 45 orders worth ₦810,000. What is the ROAS?',
              options: [
                '45.0',
                '18.0',
                '9.0',
                '2.0',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_29',
              lesson_id: 'les_dmk_05_03',
              question: 'An ad has a good CTR but a very low conversion rate. What’s the likely problem?',
              options: [
                'The CPM is too low',
                'The ad itself is not grabbing the attention of the right people',
                'The daily budget is far too small for the ad system to work properly',
                'The landing page or offer is putting people off',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_06',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 6: Measure, the law and AI',
      position: 7,
      lessons: [
        {
          id: 'les_dmk_06_01',
          section_id: 'sec_dmk_06',
          title: '6.1 Measuring results: Google Analytics and UTM links',
          type: 'article',
          summary: 'GA4 events and key events, traffic sources, UTM links and why tools report different numbers.',
          implementation_tip: 'Use lower case and a shared naming list for every UTM tag.',
          content: `### Measuring results: Google Analytics and UTM links

Mrs Bello asks Zainab a simple question: *"Which of our marketing is actually bringing orders?"* The ad platforms each report their own results, and each one tends to take credit. To see the whole picture on Sunrise's own website, Zainab uses **Google Analytics** and tags every campaign link.

#### 1. Google Analytics 4 in plain words

**Google Analytics 4 (GA4)** is Google's free tool for measuring what happens on a website or app. A small piece of code (added by your website builder or developer) records **events**: things people do, such as viewing a page, clicking a button or completing a purchase.

![How Google Analytics measures a visit: a visitor arrives from a source such as Instagram, the site records events such as page views and add to basket, a purchase is marked as a key event, and reports show results by source and campaign.](/lesson-images/digital-marketing/ga-flow.svg)

Some words you'll see:

- **Users:** roughly, the number of people (really, browsers or devices) that visited.
- **Sessions:** visits. One user can have several sessions.
- **Engagement rate:** the share of sessions where people actually interacted (stayed a while, viewed more than one page or completed a key event).
- **Events:** actions people take.
- **Key events:** the events that matter most to your business, such as purchases or WhatsApp button clicks. (Google used to call these "conversions" in Analytics.)
- **Traffic source:** where visitors came from: Google search, Instagram, email, direct (typed the address), and so on.

> **Privacy:** analytics tools use cookies or similar technology. In many countries, including the UK, the EU and under Nigeria's data protection rules, you must tell visitors and, where required, ask for consent with a cookie banner. Never send personal information such as names, emails or phone numbers into Analytics.

#### 2. UTM links: labelling where visitors came from

Analytics can't always tell where a visitor came from. A link inside an Instagram ad, a WhatsApp broadcast or an email may all show up as unclear or "direct" traffic. **UTM parameters** fix this: extra labels added to the end of a link that tell Analytics exactly which campaign sent the visitor.

![The parts of a UTM link: the page address, followed by utm_source equals instagram, utm_medium equals paid_social, utm_campaign equals december_sale and utm_content equals powerbank_reel.](/lesson-images/digital-marketing/utm-link.svg)

The full link looks like this:

\`https://sunrise-accessories.example/december?utm_source=instagram&utm_medium=paid_social&utm_campaign=december_sale&utm_content=powerbank_reel\`

Rules that keep UTM data clean:

- **Use lower case, always.** "Instagram" and "instagram" show up as two different sources.
- **Agree a naming list** and keep it in a shared sheet: sources (instagram, facebook, google, email, whatsapp), mediums (paid_social, cpc, email, social, referral) and campaign names.
- **Use UTM links only for links from outside your site**, never for links between your own pages.
- **Use Google's free Campaign URL Builder** so you don't make typing mistakes, then shorten the link if it will be seen by people.

#### 3. Reading the results

With UTM links in place, Analytics' **traffic acquisition** reports show sessions, engagement and key events for each source, medium and campaign. Zainab can now compare Instagram ads, Google ads, the email newsletter and WhatsApp broadcasts on the same website, measured the same way.

Remember that each tool measures differently. Meta Ads Manager may count an order if someone saw an ad and bought within a few days, even without clicking; Analytics usually credits the last click. **The numbers won't match exactly**, and that's normal. Pick one main source of truth for decisions (often your own sales records plus Analytics), and use each platform's numbers to improve that platform.

> **Tip:** put your key campaign numbers on one simple dashboard. ReactJav's [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio) course shows how.

#### 4. Your turn

1. Build three UTM links with the Campaign URL Builder for one campaign: an Instagram ad, an email newsletter and a WhatsApp broadcast.
2. Write a naming list for sources, mediums and campaigns that your team would use.
3. Explain in two sentences why Meta and Analytics might report different numbers of orders.

#### 5. Learn more

- [Google Analytics: set up Analytics for a website](https://support.google.com/analytics/answer/9304153)
- [Google Analytics: how it works](https://support.google.com/analytics/answer/12159447)
- [Google Analytics: recommended events](https://support.google.com/analytics/answer/9267735)
- [Google Analytics: conversions versus key events](https://support.google.com/analytics/answer/13965727)
- [Google Analytics: URL builders and campaign data](https://support.google.com/analytics/answer/10917952)
- [Google: Campaign URL Builder](https://ga-dev-tools.google/campaign-url-builder/): build UTM links without typos`,
          lecture_notes: `#### Key points
- Google Analytics 4 records events on your site; key events are the ones that matter most, such as purchases.
- Users, sessions, engagement rate and traffic sources describe how people arrive and behave.
- Tell visitors about analytics cookies and ask for consent where required; never send personal data to Analytics.
- UTM parameters (source, medium, campaign, content) label exactly where visitors came from.
- Use lower case, a shared naming list and Google’s Campaign URL Builder; don’t tag internal links.
- Different tools count differently; choose one main source of truth.

#### Words to know
- **Event:** an action recorded in Analytics.
- **Key event:** an important event, such as a purchase (formerly called a conversion in Analytics).
- **Session:** one visit to a site.
- **UTM parameters:** labels added to a link to show where a visitor came from.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_06_02',
          section_id: 'sec_dmk_06',
          title: '6.2 Marketing law, honesty and using AI safely',
          type: 'article',
          summary: 'Personal data and consent, honest advertising rules, and safe ways to use AI in marketing.',
          implementation_tip: 'If a shortcut tricks customers, don’t take it.',
          content: `### Marketing law, honesty and using AI safely

Halfway through planning, a friend of Mrs Bello offers Zainab a "database of 50,000 Lagos phone numbers" for ₦20,000, and an AI tool offers to create "realistic customer reviews". Both would be fast. Both would be wrong. In this lesson you'll learn the rules that keep marketing legal and honest, and how to use AI without harming customers or your business.

#### 1. Personal data and consent

Marketing uses personal information: names, emails, phone numbers, browsing behaviour. Data protection laws give people rights over that information. Examples include **Nigeria's Data Protection Act 2023** (overseen by the Nigeria Data Protection Commission), **Kenya's Data Protection Act 2019**, and the **GDPR** in the EU and UK. They share common ideas:

![Five data protection habits for marketers: collect only what you need, get clear consent for marketing, say how you’ll use the data in a privacy notice, keep it secure, and honour requests to stop or delete.](/lesson-images/digital-marketing/data-rules.svg)

That "database of 50,000 numbers" fails almost every rule: those people never agreed to hear from Sunrise. Messaging them risks complaints, fines and a banned WhatsApp number. Zainab says no.

#### 2. Honest advertising

Advertising rules exist in most countries. In Nigeria, the **Advertising Regulatory Council of Nigeria (ARCON)** regulates advertising; in the UK, the **Advertising Standards Authority (ASA)** applies the advertising codes; in the US, the **Federal Trade Commission (FTC)** enforces truth-in-advertising law. The common principles:

- **Claims must be true and provable.** "Charges a phone 3 times" needs evidence.
- **Prices must be clear**, including delivery fees and conditions.
- **Ads must be recognisable as ads**, including influencer posts (Module 3).
- **No fake reviews or testimonials.** Never write reviews yourself, pay for fake ones or post AI-generated "customers".
- **No fake urgency.** "Only 2 left!" must be true. A countdown that restarts every time someone visits is misleading.
- **Take extra care with children** and with products that carry health or financial risks.

> **Note:** this lesson is general guidance, not legal advice. Rules differ by country and product and change over time. For a large campaign, or anything in health, finance, alcohol or products for children, check the current rules or ask a professional.

#### 3. Using AI tools safely in marketing

AI tools can save marketers hours: brainstorming campaign ideas, drafting captions and emails, suggesting keywords, summarising reviews, and resizing images. Use them with clear rules:

![Safe and unsafe uses of AI in marketing. Safe: brainstorming ideas, drafting captions to edit, suggesting keywords, summarising anonymous feedback. Unsafe: inventing reviews, making product photos look better than reality, pasting customer lists into public AI tools, publishing facts without checking.](/lesson-images/digital-marketing/ai-rules.svg)

- **Check every fact, price and claim.** AI can confidently make things up.
- **Protect personal data.** Don't paste customer names, numbers or emails into public AI tools; use approved business tools with proper data agreements if you must.
- **Images must be honest.** AI-generated or heavily edited product images mustn't show features, colours or results the product doesn't have. Some platforms ask you to label realistic AI-generated content; follow their rules.
- **Keep a human in charge.** A person approves everything before it's published.
- **Keep your brand voice.** Edit AI drafts so they sound like your business.

#### 4. Your turn

1. List three pieces of personal data your chosen business collects, and say why it needs each one.
2. Rewrite this misleading ad honestly: "BEST charger in Nigeria!!! Only 1 left — buy NOW before it's gone forever!"
3. Write three rules for how your team will use AI tools in marketing.

#### 5. Learn more

- [Nigeria Data Protection Commission](https://ndpc.gov.ng/)
- [Kenya: Office of the Data Protection Commissioner](https://www.odpc.go.ke/)
- [ASA: advertising codes](https://www.asa.org.uk/codes-and-rulings/advertising-codes.html)
- [FTC: Disclosures 101 for social media influencers](https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers)`,
          lecture_notes: `#### Key points
- Data protection laws require collecting only what you need, clear consent for marketing, a privacy notice, security and honouring requests.
- Never buy contact lists or message people who didn’t agree.
- Advertising must be true, provable, clearly priced and recognisable as advertising; no fake reviews or fake urgency.
- Use AI for ideas and drafts; check facts, protect personal data, keep images honest and keep a human in charge.
- This is general guidance; check current local rules for big or sensitive campaigns.

#### Words to know
- **Personal data:** information that identifies a person, such as a name, phone number or email.
- **Consent:** clear agreement given freely.
- **Privacy notice:** a plain explanation of how a business uses personal data.
- **Fake urgency:** false claims that stock or time is running out.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_06_03',
          section_id: 'sec_dmk_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of analytics, the law and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_dmk_30',
              lesson_id: 'les_dmk_06_03',
              question: 'What are UTM parameters for?',
              options: [
                'Stopping Google from crawling and indexing a page that isn’t finished yet',
                'Making a website load faster on mobile phones with slow data connections',
                'Encrypting data in Analytics',
                'Labelling links so Analytics shows which campaign sent visitors',
              ],
              position: 1,
            },
            {
              id: 'q_dmk_31',
              lesson_id: 'les_dmk_06_03',
              question: 'Why should UTM values always be lower case?',
              options: [
                'Analytics treats “Instagram” and “instagram” as different',
                'Upper-case letters break every link, so customers see an error page instead',
                'Lower-case links are shorter',
                'Google Ads rejects any link that contains a capital letter anywhere in it',
              ],
              position: 2,
            },
            {
              id: 'q_dmk_32',
              lesson_id: 'les_dmk_06_03',
              question: 'What is a key event in Google Analytics?',
              options: [
                'An event that matters most, such as a purchase',
                'The very first page a visitor sees when they arrive on the site',
                'Any visit to the website that lasts for over one hour',
                'An error message on the site',
              ],
              position: 3,
            },
            {
              id: 'q_dmk_33',
              lesson_id: 'les_dmk_06_03',
              question: 'Meta reports 52 orders; Analytics reports 41 from Meta ads. What’s the best explanation?',
              options: [
                'One of the two tools must be broken and should be replaced',
                'Meta always doubles its numbers',
                'The tools count and credit orders differently',
                'Customers lied to both tools about where they came from',
              ],
              position: 4,
            },
            {
              id: 'q_dmk_34',
              lesson_id: 'les_dmk_06_03',
              question: 'Someone offers Sunrise a list of 50,000 phone numbers to message. What should Zainab do?',
              options: [
                'Use it only for SMS, not WhatsApp',
                'Buy it and send everyone just one friendly message about the sale',
                'Buy it, but only send messages on Sundays when people are relaxed',
                'Refuse, because those people never consented',
              ],
              position: 5,
            },
            {
              id: 'q_dmk_35',
              lesson_id: 'les_dmk_06_03',
              question: 'Which use of AI in marketing is acceptable?',
              options: [
                'Pasting customer lists into a chatbot',
                'Drafting captions that a person checks and edits',
                'Writing realistic customer reviews for the website and Google profile',
                'Making a product look better in photos than it really is in the shop',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_dmk_07',
      course_id: 'crs_digital_marketing_62',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_dmk_07_01',
          section_id: 'sec_dmk_07',
          title: '7.1 Capstone: Sunrise’s December campaign, from plan to results',
          type: 'article',
          summary: 'Write a full campaign plan, then analyse the results by channel and recommend next steps.',
          implementation_tip: 'Check every number with a calculator.',
          content: `### Capstone: Sunrise's December campaign, from plan to results

It's time to bring everything together. In this capstone you'll write a complete campaign plan, the way Zainab did, and then analyse the real results to decide what Sunrise should do next. Work in a document or a spreadsheet. If you prefer, use your own business instead of Sunrise; the steps are the same.

![The capstone in six steps: set the goal, describe the audience, choose channels and the offer, plan content and budget, set up tracking, then analyse results and decide next steps.](/lesson-images/digital-marketing/capstone-steps.svg)

#### Step 1: Goal and KPIs

Zainab's goal: **150 online orders from the December campaign, 1 to 24 December 2026, at an advertising cost below ₦2,000 per order.**

KPIs: online orders, cost per order (CPA), ROAS and new email subscribers. She will **not** judge the campaign on likes or follower counts.

#### Step 2: Audience and offer

- **Personas:** Busy Tolu (power banks and fast chargers) and Gift-buying Emeka (earbuds and smartwatches as presents).
- **Offer:** a December gift guide with free same-day delivery in Lagos and Abuja on orders over ₦15,000, and gift wrapping. No fake discounts: the prices are the normal prices, and the benefit is delivery and convenience.
- **Landing page:** one page, "December gifts", with the six best-sellers, honest prices, reviews, the warranty and one button: **Order on WhatsApp**.

#### Step 3: Channels

| Channel | Role in the journey | Cost |
|---|---|---|
| Instagram and Facebook ads (Meta) | Awareness and consideration: gift ideas to people not yet searching | ₦90,000 |
| Google Search ads | Purchase: catch people searching "power bank Lagos", "smartwatch gift" | ₦60,000 |
| Email newsletter (1,800 subscribers) | Loyalty: past customers and subscribers | Free plan |
| Organic Instagram, TikTok and WhatsApp Status | Awareness and trust: tips, demos, customer stories | Staff time |
| Google Business Profiles | Local visibility; updated December hours | Free |

#### Step 4: Content calendar and budget

![The December campaign timeline: 25 to 30 November prepare the landing page, tracking and content; 1 December launch the ads and the first email; 8 December review the first week’s numbers; 15 December move budget to the best ads and send the second email; 22 December last-delivery reminder; 24 December the campaign ends.](/lesson-images/digital-marketing/campaign-timeline.svg)

Total ad budget: **₦150,000** (60% Meta, 40% Google), with permission to move money between them after the first week's review.

#### Step 5: Tracking

- Every link has **UTM tags** from the naming list: \`utm_campaign=december_sale\` with sources \`instagram\`, \`facebook\`, \`google\`, \`email\` and \`whatsapp\`.
- The WhatsApp order button click is set as a **key event** in Google Analytics.
- Staff ask every WhatsApp customer "How did you hear about us?" and record orders in a shared sheet, so the sheet becomes the main source of truth.

#### Step 6: Results and next steps

Here are the campaign's results on 24 December. Average order value across the campaign was ₦18,000.

![ROAS by channel in the December campaign: Google Search ads 14.4, Meta ads 9.0; the email newsletter had no ad cost.](/lesson-images/digital-marketing/results-roas.svg)

| Channel | Spend | Impressions or sends | Clicks | CTR or click rate | Orders | Conversion rate | CPA | Revenue | ROAS |
|---|---|---|---|---|---|---|---|---|---|
| Meta ads | ₦90,000 | 75,000 | 1,500 | 2.0% | 45 | 3.0% | ₦2,000 | ₦810,000 | 9.0 |
| Google Search ads | ₦60,000 | 12,000 | 960 | 8.0% | 48 | 5.0% | ₦1,250 | ₦864,000 | 14.4 |
| Email newsletter | ₦0 | 1,800 | 216 | 12.0% | 27 | 12.5% | ₦0 | ₦486,000 | n/a |
| **Total** | **₦150,000** | | | | **120** | | | **₦2,160,000** | |

Work out the overall figures yourself, then check:

- **Paid ads only:** 45 + 48 = **93 orders** for ₦150,000, so CPA = ₦150,000 ÷ 93 = **₦1,613** (to the nearest naira). Paid revenue ₦810,000 + ₦864,000 = ₦1,674,000, so paid ROAS = ₦1,674,000 ÷ ₦150,000 = **11.16**.
- **All campaign orders:** **120**, below the goal of 150.
- **Cost per order target:** ₦1,613 is **below** the ₦2,000 limit, so that part of the goal was met.
- **Gross profit on campaign sales** at a 40% margin: ₦2,160,000 × 40% = ₦864,000, minus ₦150,000 of ads = **₦714,000** before delivery and staff costs.

**What Zainab tells Mrs Bello.** The campaign made money and every channel beat the break-even ROAS of 2.5, but it reached 120 orders, not 150. Google Search ads were the most efficient (CPA ₦1,250, ROAS 14.4) because they reached people already looking to buy. Meta ads cost more per order (₦2,000, exactly at the limit) but introduced Sunrise to thousands of new people, some of whom later searched for Sunrise on Google. Email was the best value of all, which shows the list should grow.

**Next steps she recommends:**

1. Move more budget to Google Search for buyers who are already looking, while keeping Meta for new audiences.
2. Test new Meta creatives (the power bank demo Reel did best; make more like it).
3. Grow the email list in-store with a QR code and a useful free guide.
4. Start SEO work now on gift-guide and product pages, ready for next December.
5. Set a goal for next time based on this data: 150 orders is realistic with a slightly bigger Google budget and a bigger email list.

#### Your deliverable

Write your own campaign plan using the six steps, then write a one-page results summary like Zainab's: what happened, what worked, what didn't, and three next steps. Check every number with a calculator. That plan is a strong piece for a portfolio or a job interview.`,
          lecture_notes: `#### Key points
- A campaign plan covers goal and KPIs, audience and offer, channels, content and budget, tracking and results.
- Use honest offers; Sunrise’s benefit was delivery and convenience, not a fake discount.
- Tag every link with UTMs, set key events and keep your own order records as the source of truth.
- Sunrise’s results: 120 orders (goal 150), paid CPA ₦1,613 (target under ₦2,000), paid ROAS 11.16.
- Google Search was most efficient; Meta built awareness; email was the best value.
- Turn results into specific next steps and a better-informed goal for next time.

#### Words to know
- **Source of truth:** the records you trust most when numbers disagree.
- **Blended (overall) CPA:** total spend divided by total orders from several channels.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_dmk_07_02',
          section_id: 'sec_dmk_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big ideas, the formulas, answers to the practice exercise, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than 5 out of 5.',
          content: `### Review and final test preparation

You've covered the whole of digital marketing at a beginner level: from the customer journey to campaign results. This lesson brings the most important ideas together and helps you prepare for the final test.

#### 1. The big ideas

![The big ideas of the course: know the customer, set SMART goals, own your channels, earn trust honestly, get permission, measure what matters and keep improving.](/lesson-images/digital-marketing/big-ideas.svg)

#### 2. Formulas to know

| Number | Formula |
|---|---|
| CTR | Clicks ÷ impressions |
| CPC | Spend ÷ clicks |
| CPM | Spend ÷ impressions × 1,000 |
| Conversion rate | Conversions ÷ clicks |
| CPA | Spend ÷ conversions |
| ROAS | Revenue ÷ ad spend |
| Break-even ROAS | 1 ÷ gross margin |
| Email click rate | Clicks ÷ delivered emails |

#### 3. Answers to the Module 5 exercise

The ad cost ₦40,000, had 50,000 impressions, 800 clicks and 20 orders at ₦15,000 average order value:

- CPM = ₦40,000 ÷ 50,000 × 1,000 = **₦800**
- CTR = 800 ÷ 50,000 = **1.6%**
- CPC = ₦40,000 ÷ 800 = **₦50**
- Conversion rate = 20 ÷ 800 = **2.5%**
- CPA = ₦40,000 ÷ 20 = **₦2,000**
- Revenue = 20 × ₦15,000 = ₦300,000, so ROAS = ₦300,000 ÷ ₦40,000 = **7.5**
- At a 30% margin, gross profit = ₦300,000 × 30% = ₦90,000, minus ₦40,000 of ads = **₦50,000**. The ad **made money** on the first orders. (Break-even ROAS = 1 ÷ 0.30 ≈ 3.3, and 7.5 is well above it.)

#### 4. Common mistakes

- Choosing channels before knowing the customer and the goal.
- Judging success by likes and followers instead of orders and cost per order.
- Sending ad clicks to a home page instead of a matching landing page.
- Buying contact lists, adding people without permission, or hiding the unsubscribe link.
- Hidden influencer ads, fake reviews and fake urgency.
- Changing several things at once in a test, or judging after a handful of clicks.
- Forgetting that ROAS isn't profit.
- Messy UTM tags ("Instagram", "instagram", "IG") that split the data.

#### 5. How to prepare for the final test

1. Retake any module quiz where you scored less than 5 out of 5, and read the explanations.
2. Practise the formulas with your own numbers until they feel easy.
3. Re-read the Key points at the end of each lesson.
4. The final test has **30 questions** in **45 minutes**. You need **70%** (21 correct) to pass and earn your certificate.

#### 6. Where to go next

- [AI for Marketing, SEO and Social Media](/courses/ai-for-marketing-seo-and-social-media): use AI to research, write and analyse faster.
- [AI Video and Content Creation](/courses/ai-video-and-content-creation): create video and graphics for campaigns.
- [Dashboards with Power BI and Data Studio](/courses/dashboards-power-bi-data-studio): build a campaign dashboard.
- The **Digital Marketer** career path on ReactJav puts these courses in order.
- Free certificates from **Google Skillshop** and **HubSpot Academy** are a good next step for your CV.

Good luck in the final test!`,
          lecture_notes: `#### Key points
- Know the customer, set SMART goals, own channels, earn trust honestly, get permission, measure what matters, keep improving.
- Learn the formulas: CTR, CPC, CPM, conversion rate, CPA, ROAS and break-even ROAS.
- Avoid the common mistakes: vanity metrics, mismatched landing pages, bought lists, hidden ads and messy UTMs.
- The final test: 30 questions, 45 minutes, 70% to pass.

#### Words to know
- **Break-even ROAS:** the ROAS at which ads exactly pay for the products sold; 1 ÷ gross margin.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
