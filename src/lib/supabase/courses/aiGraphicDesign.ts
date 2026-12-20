import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** AI-Assisted Graphic Design and Branding. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_GRAPHIC_DESIGN_COURSE: Course = {
  id: 'crs_ai_graphic_design_30',
  instructor_id: 'usr_instructor_001',
  title: 'AI-Assisted Graphic Design and Branding',
  slug: 'ai-assisted-graphic-design-and-branding',
  description: 'Create professional brand identities with AI as your creative assistant. Learn brand strategy, moodboards, logo design, colour and typography systems, prompting image generators for consistent brand imagery, editing and refining AI output, social media templates, print and packaging, and brand guidelines. Understand copyright, trademarks and honest AI use, and work professionally with clients. For aspiring designers, marketers, freelancers and business owners in any country. Uses free tools for every activity. Ends with a complete brand identity capstone and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Build complete, original brand identities faster, with AI as your assistant and you as the designer.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Brand Strategy',
    'Logo & Identity Design',
    'Colour & Typography Systems',
    'AI Image Prompting',
    'Editing & Refining AI Output',
    'Social, Print & Packaging Design',
    'Brand Guidelines & Client Work',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/ai-assisted-graphic-design-and-branding.svg',
  is_published: true,
  created_at: '2026-12-20T10:30:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_graphic_design_30',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_agd_00',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_agd_00_00',
          section_id: 'sec_agd_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Choose the business you’ll brand before Module 1.',
          content: `### Welcome to AI-Assisted Graphic Design and Branding

Every business needs a brand: a name, a logo, colours, type, imagery and a consistent way of showing up everywhere. AI tools can now generate images, suggest palettes, vectorise sketches and resize designs in seconds. Design skills are among the most in-demand in AI-related roles, because tools are only as good as the person directing them.

This course teaches you to be that person. You'll learn the design and branding thinking that AI can't do for you, and how to use AI to explore more ideas, work faster and produce polished, original work, honestly and legally.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

#### 1. What you'll be able to do by the end

- Explain what a brand is, and turn a client brief into a clear brand strategy.
- Build moodboards and visual directions using AI and real references.
- Design logos that are simple, original and scalable, using AI for ideas and vector tools for the final artwork.
- Create colour and typography systems that are accessible and consistent.
- Prompt image generators for consistent, on-brand imagery, and edit and refine AI output professionally.
- Apply a brand to social media, print and packaging.
- Write brand guidelines, work professionally with clients, and present your work in a portfolio.
- Understand copyright, trademarks, tool licences and honest disclosure of AI use.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No design experience needed |
| **Length** | About 12 hours: 4 weeks at about 3 hours a week |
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

**This course and Web Design with AI.** [Web Design with AI](/courses/web-design-with-ai) teaches interface design: layouts, wireframes, components and prototypes for websites and apps. This course focuses on **brand identity and graphic design**: logos, visual identity systems, imagery, social, print and packaging. They work well together; you can take them in either order.

**A running example.** You'll follow *Valentina*, a junior designer in Buenos Aires who works remotely for clients around the world. Her first big solo project is a complete brand for *Kora*, a made-up start-up in Toronto selling refillable, plant-based cleaning products, launching online and in independent shops in Canada and Europe.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Design, branding and AI** | What a brand is; tools, rights and responsible use | About 1 hour 30 minutes |
| **2. Strategy and direction** | From brief to strategy; moodboards and visual directions | About 1 hour 45 minutes |
| **3. Logos and identity** | Logo design; colour, typography and the identity system | About 2 hours |
| **4. AI imagery** | Prompting image generators; editing and refining | About 2 hours |
| **5. Applying the brand** | Social media and templates; print, packaging and mockups | About 1 hour 45 minutes |
| **6. Professional practice** | Brand guidelines; clients and portfolio | About 1 hour 30 minutes |
| **7. Capstone and final test** | A complete brand identity, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 to 4 hours |
| **Week 2** | Modules 3 and 4 | 4 hours |
| **Week 3** | Modules 5 and 6 | 3 to 4 hours |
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

- **A computer** with internet access. A tablet with a stylus is helpful for sketching but not required.
- **Paper and a pen:** many of the best design ideas start as rough sketches.
- **Free design tools:** a vector editor (such as Inkscape), an image editor (such as GIMP or a free web-based editor), and a free plan of an online design platform for templates.
- **An AI image generator:** many offer free plans or free credits, and some design apps include AI features. Check each tool's terms for commercial use.
- **A business to brand:** your own, a friend's, a local business (with permission), or Kora.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

#### 6. Related ReactJav courses

- [Web Design with AI](/courses/web-design-with-ai): interface and website design.
- [AI Video and Content Creation](/courses/ai-video-and-content-creation): bring your brand to video.
- [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills): turn design skills into paid work.
- [AI for Business and Small-Business Owners](/courses/ai-for-business-and-small-business-owners): if you're branding your own business.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- Beginner; for aspiring designers, marketers, freelancers and business owners anywhere.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 12 hours in total.
- Focus on brand identity and graphic design; Web Design with AI covers interfaces.
- Free tools for every activity; check AI tools' terms for commercial use.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Install a free vector editor and image editor.
- Choose a business to brand.
- Work through Modules 1 to 6, then build a complete identity in the capstone.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_agd_00_01',
          section_id: 'sec_agd_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_pre_1',
              lesson_id: 'les_agd_00_01',
              question: 'What is the difference between a brand and a logo?',
              options: [
                'They are exactly the same thing, described with different words',
                'A logo is always more important than the brand',
                'A logo is one symbol; a brand is the whole identity and reputation',
                'A brand is just the company’s colours, nothing more',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_agd_pre_2',
              lesson_id: 'les_agd_00_01',
              question: 'Why is a final logo usually made as a vector file?',
              options: [
                'Vector files always have more colours',
                'Vectors scale to any size without losing quality',
                'Vectors are created automatically by every camera',
                'Vectors are the only files printers accept',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_agd_pre_3',
              lesson_id: 'les_agd_00_01',
              question: 'In many countries, what is the copyright position of images generated entirely by AI with no human creative input?',
              options: [
                'They are owned by the government',
                'They are protected for 200 years',
                'They may not be protected by copyright at all',
                'They are always owned by the person who typed the prompt',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_agd_pre_4',
              lesson_id: 'les_agd_00_01',
              question: 'What is a moodboard?',
              options: [
                'A list of prices for every design service on offer',
                'A chart recording the client’s moods during each project meeting',
                'A finished logo',
                'A collection of images, colours and type that sets a visual direction',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_agd_pre_5',
              lesson_id: 'les_agd_00_01',
              question: 'Why check colour contrast in a brand palette?',
              options: [
                'So text stays readable, including for people with low vision',
                'Because printers will refuse to print low-contrast files',
                'To make the colours look brighter and more saturated on every screen',
                'To reduce file sizes',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_agd_pre_6',
              lesson_id: 'les_agd_00_01',
              question: 'What do “bleed” and “CMYK” relate to?',
              options: [
                'Preparing designs for print',
                'Designing for social media videos',
                'Building a website',
                'Writing prompts for AI tools',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_agd_pre_7',
              lesson_id: 'les_agd_00_01',
              question: 'What are brand guidelines for?',
              options: [
                'Advertising the brand on television',
                'Replacing the logo',
                'Listing the brand’s financial results',
                'Explaining how to use the brand consistently',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_agd_pre_8',
              lesson_id: 'les_agd_00_01',
              question: 'Is it acceptable to prompt an AI tool to copy another company’s logo for a client?',
              options: [
                'Yes, as long as you change the colour slightly before delivering it',
                'No: it risks legal problems and isn’t original work',
                'Yes, if the client asks for it',
                'Yes, because AI output can’t infringe anything at all',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_01',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 1: Design, branding and AI',
      position: 2,
      lessons: [
        {
          id: 'les_agd_01_01',
          section_id: 'sec_agd_01',
          title: '1.1 What a brand is, and where AI fits',
          type: 'article',
          summary: 'Brand, identity and logo; strategy in one page; the design process; where AI helps and where you lead.',
          implementation_tip: 'Strategy first; tools second.',
          content: `### What a brand is, and where AI fits

Before you open any tool, you need to understand what you're designing. A brand is much more than a logo, and the most valuable parts of design work are the parts AI can't do for you.

#### 1. Brand, identity and logo

- **Brand:** what people think and feel about a business. It's built from every experience: products, service, words, visuals, reputation. A designer can shape it but not fully control it.
- **Brand identity:** the deliberate, visible and verbal expression of the brand: name, logo, colours, typography, imagery, graphic elements, tone of voice.
- **Logo:** one element of the identity: a mark that identifies the business quickly.

A great logo on an inconsistent identity, or for a brand with no clear idea behind it, achieves little. Strategy comes first.

#### 2. Brand strategy in one page

Good identities start from clear answers to a few questions:

- **Purpose:** why does the business exist, beyond making money?
- **Audience:** who is it for? What do they need, value and dislike?
- **Positioning:** how is it different from alternatives, and why should the audience care?
- **Personality:** if the brand were a person, what would they be like? (Three to five adjectives.)
- **Values and promise:** what can people count on?

You'll turn these into a strategy in Module 2.

#### 3. The design process

1. **Brief:** understand the client, goals, audience, budget and deadline.
2. **Research:** the market, competitors, audience, and visual trends.
3. **Strategy:** positioning and personality.
4. **Exploration:** moodboards and rough concepts, usually two or three directions.
5. **Development:** refine the chosen direction into a logo and identity system.
6. **Application:** apply it to real items (social posts, packaging, signage).
7. **Delivery:** final files and brand guidelines.

#### 4. Where AI helps, and where you lead

| Stage | AI can help with | You lead on |
|---|---|---|
| **Research** | Summarising competitors, drafting audience profiles, finding patterns | Checking facts; real conversations with customers |
| **Strategy** | Drafting positioning options and adjectives | Choosing what's true and distinctive |
| **Exploration** | Moodboard images, many quick visual ideas, palette suggestions | Taste, originality, coherence |
| **Development** | Variations, vectorising sketches, recolouring | Craft: proportion, spacing, simplicity, legibility |
| **Application** | Mockups, resizing, template variations, image editing | Consistency and quality control |
| **Delivery** | Drafting guideline text | Accuracy and completeness |

The pattern: **AI widens and speeds up exploration and production; the designer provides judgment, taste, strategy and craft.** Clients pay for the second list.

> **Changes often (last checked December 2026).** AI features in design tools are added and renamed constantly. For the current details, see [the Content Credentials site (an industry initiative on labelling AI-made and edited content)](https://contentcredentials.org).

#### 5. Valentina meets Kora

Kora's founders want "a fresh, modern brand that shows we're eco-friendly". Valentina notices that every competitor already uses green leaves. Instead of starting with images, she asks questions: Who buys refills? (Busy urban renters who care about waste but hate fuss.) What's different? (Refills delivered in reusable aluminium bottles, with a cheerful, no-guilt attitude.) The strategy, not the tool, will make Kora stand out.

#### Your turn

1. Choose the business you'll brand in this course.
2. Write one or two sentences for each strategy question in section 2 (purpose, audience, positioning, personality, promise). Guess where you must; you'll refine it in Module 2.
3. Look at three competitors' identities and list what they have in common. What clichés will you avoid?

#### Official pages to bookmark

- [Content Credentials](https://contentcredentials.org): labelling how images were made and edited
- [Web Design with AI (ReactJav)](/courses/web-design-with-ai): for interface design`,
          lecture_notes: `#### Key points
- Brand: what people think and feel. Identity: the designed expression. Logo: one element.
- Strategy first: purpose, audience, positioning, personality, promise.
- Process: brief, research, strategy, exploration, development, application, delivery.
- AI widens and speeds up exploration and production; designers lead on judgment, taste, strategy and craft.

#### Words to know
- **Brand identity:** the visual and verbal elements that express a brand.
- **Positioning:** how a brand differs from alternatives and why that matters.
- **Brand personality:** human traits used to guide a brand's look and voice.
- **Visual direction:** an overall look and feel being explored.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_agd_01_02',
          section_id: 'sec_agd_01',
          title: '1.2 Tools, rights and responsible use',
          type: 'article',
          summary: 'Kinds of AI design tools, copyright, trademarks, licences and ethics.',
          implementation_tip: 'Read a tool’s terms before using it for client work.',
          content: `### Tools, rights and responsible use

AI design tools raise questions every professional must be able to answer: Who owns this image? Can my client trademark this logo? Can I use this tool for paid work? Is it fair to the artists whose work trained it?

#### 1. Kinds of AI design tools

- **Image generators:** create images from text prompts and reference images.
- **AI features in design apps:** generative fill and expand, background removal, recolouring, text effects, auto-layout and resizing.
- **Vector generators and vectorisers:** create or convert artwork into scalable vector shapes.
- **Upscalers and restorers:** enlarge or clean up images.
- **Assistants:** chat tools that help with naming, copy, research and critique.

#### 2. Copyright and AI output

Copyright laws differ by country, and they're being tested and updated for AI. The common pattern:

- **Human authorship matters.** The US Copyright Office has said that material generated entirely by AI isn't protected by copyright; human creative contributions (selection, arrangement, substantial modification) can be. Many other countries take similar approaches, while some have special rules for computer-generated works.
- **So for a logo,** an image generated directly by AI may give your client weak or no copyright protection. **Redrawing and developing it yourself** strengthens your client's position, and produces better work anyway.
- **Your inputs matter too:** don't upload others' copyrighted images as references unless you have the right to use them.

> **Changes often (last checked December 2026).** Copyright rules for AI-generated work are developing through new guidance, court cases and legislation in many countries. For the current details, see [the US Copyright Office’s AI page (one country’s position, widely referenced)](https://www.copyright.gov/ai/).

#### 3. Trademarks

A **trademark** protects names, logos and other signs that identify a business's goods or services. Before finalising a name or logo, your client should search trademark databases in the countries where they'll trade, and consider professional advice. AI tools can unintentionally produce marks that look like existing ones, so search, and never ask a tool to imitate another brand's logo.

#### 4. Tool terms and licences

Every AI tool has terms covering commercial use, who owns outputs, whether your uploads may be used for training, and content restrictions. Some free plans don't allow commercial use, or add watermarks. **Read the terms before using a tool for client work,** and keep a note of which tools you used for each project.

Fonts and stock images have licences too: check that a font's licence allows logo and commercial use.

#### 5. Ethics: artists, styles and honesty

- **Don't imitate living artists by name** in prompts. It's widely considered unfair, can damage your reputation, and may create legal risks. Describe the qualities you want instead ("bold flat shapes, limited palette, playful geometric forms").
- **Be honest with clients** about where and how you used AI. Many clients now ask; some contracts require disclosure.
- **Don't mislead consumers:** product images must represent the real product.
- **Represent people respectfully,** and check AI images for stereotypes.
- **Label AI content** where platforms or laws require it, and consider Content Credentials, which record how an image was made.

#### 6. Valentina's tool policy

Valentina writes a one-page policy for her freelance work: which tools she uses for what, confirmed commercial-use terms, no artist names in prompts, every logo redrawn as original vector artwork, a sentence in every proposal explaining her AI use, and trademark searches recommended to every client.

#### Your turn

1. Choose an image generator and a design tool you'll use. Find and summarise their terms on commercial use, output ownership and training on uploads.
2. Search a trademark database for one name and one simple logo idea for your business. What did you find?
3. Write your own short AI policy for design work (five to eight points).

#### Official pages to bookmark

- [US Copyright Office: Copyright and Artificial Intelligence](https://www.copyright.gov/ai/)
- [WIPO Global Brand Database](https://branddb.wipo.int): search trademarks in many countries
- [WIPO: AI and intellectual property](https://www.wipo.int/about-ip/en/frontier_technologies/)
- [Content Credentials](https://contentcredentials.org)
- [SIL Open Font License](https://openfontlicense.org): a common licence for free fonts`,
          lecture_notes: `#### Key points
- Tool types: image generators, AI features in design apps, vectorisers, upscalers, assistants.
- Copyright generally needs human authorship; fully AI-generated images may be unprotected. Redraw and develop logos yourself.
- Search trademarks before finalising names and logos; never imitate other brands.
- Read tool, font and stock licences before client work.
- Ethics: no living artists' names in prompts, honest disclosure, no misleading product images, respectful representation, labelling.

#### Words to know
- **Copyright:** legal protection for original creative works.
- **Trademark:** legal protection for signs that identify a business's goods or services.
- **Commercial use:** using work to make money or promote a business.
- **Content Credentials:** metadata recording how content was created and edited.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_01_03',
          section_id: 'sec_agd_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of branding, AI tools and rights.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_01',
              lesson_id: 'les_agd_01_03',
              question: 'Which statement best describes the relationship between a brand and its logo?',
              options: [
                'The logo is the whole brand',
                'The logo is chosen after the brand guidelines are printed',
                'The logo is one element of a brand identity',
                'A brand doesn’t need any visual elements at all',
              ],
              position: 1,
            },
            {
              id: 'q_agd_02',
              lesson_id: 'les_agd_01_03',
              question: 'Which part of a branding project should the designer lead rather than delegate to AI?',
              options: [
                'Generating fifty rough background textures to look through',
                'Resizing a finished post for three social platforms',
                'Removing the background from a product photo',
                'Choosing a positioning that is true and distinctive',
              ],
              position: 2,
            },
            {
              id: 'q_agd_03',
              lesson_id: 'les_agd_01_03',
              question: 'Why redraw an AI-generated logo concept as original vector artwork?',
              options: [
                'It improves the craft and strengthens the client’s ownership',
                'Because vector files are always smaller',
                'Because AI images can’t be opened by design software',
                'Because clients never notice the difference',
              ],
              position: 3,
            },
            {
              id: 'q_agd_04',
              lesson_id: 'les_agd_01_03',
              question: 'What should you check before using an AI tool for paid client work?',
              options: [
                'Only whether it has the most followers on social media this month',
                'Its terms on commercial use, ownership and training',
                'Only how fast it generates images',
                'Only the colour of the tool’s own logo',
              ],
              position: 4,
            },
            {
              id: 'q_agd_05',
              lesson_id: 'les_agd_01_03',
              question: 'A client asks for “a logo in the style of [a famous living illustrator]”. What is the professional response?',
              options: [
                'Copy one of the artist’s images and change the colours',
                'Use the artist’s name in the prompt and deliver the result',
                'Refuse to design anything for the client',
                'Describe the qualities they like instead, without imitating the artist',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_02',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 2: Strategy and direction',
      position: 3,
      lessons: [
        {
          id: 'les_agd_02_01',
          section_id: 'sec_agd_02',
          title: '2.1 From brief to brand strategy',
          type: 'article',
          summary: 'Creative briefs, AI-assisted research, positioning statements, adjective pairs and naming checks.',
          implementation_tip: 'Verify every AI research summary against real sources.',
          content: `### From brief to brand strategy

A good brief and a clear strategy save more time than any AI tool. They tell you what "good" looks like before you design anything, and they give you a reason for every decision you present to a client.

#### 1. The creative brief

A brief should answer:

- **The business:** what it does, its story, its stage (new, growing, rebranding).
- **The goal:** why a new identity now? What should it achieve?
- **The audience:** who, where, what they care about.
- **Competitors:** who else they choose from.
- **Personality and values.**
- **Must-haves and must-avoids:** existing elements to keep, colours to avoid, cultural considerations in each market.
- **Applications:** where the brand will appear (packaging, social, website, signage, uniforms).
- **Deliverables, budget and timeline.**
- **Decision-makers:** who approves the work?

Ask the client to fill in a brief questionnaire, then discuss it. Clients often discover what they really want during this conversation.

#### 2. Research with AI, carefully

AI assistants can help you research quickly:

- Summarise competitors' positioning from their public websites.
- Draft audience profiles from what the client tells you.
- List the visual conventions in a category (colours, typefaces, imagery).

**Check everything:** AI can invent facts about companies and markets. Look at competitors' actual websites and products yourself, and talk to a few real customers if you can.

#### 3. Write a positioning statement

A simple template:

> For **[audience]** who **[need]**, **[brand]** is the **[category]** that **[key difference]**, because **[reason to believe]**.

Kora: *For busy urban renters who want less plastic without the hassle, Kora is the refill cleaning brand that makes sustainable cleaning effortless and cheerful, because refills arrive at the door in bottles you keep forever.*

Use AI to draft several versions, then choose and edit the one that's true and specific.

#### 4. Personality and brand adjectives

Pick three to five adjectives and, just as important, what they **don't** mean. "Playful, not childish." "Confident, not loud." "Natural, not rustic." These pairs guide every visual choice and help clients give useful feedback.

#### 5. Naming (if needed)

AI is a strong brainstorming partner for names: give it the positioning, personality, languages and constraints, and ask for many options in different styles (descriptive, invented, metaphor, compound). Then check each shortlisted name for:

- **Trademarks** in the client's markets.
- **Domain names and social handles.**
- **Meaning and pronunciation** in the languages of every market. A name that's lovely in English can be awkward or offensive elsewhere.

> **Changes often (last checked December 2026).** Trademark databases and domain availability change daily; checks must be done close to the decision. For the current details, see [the WIPO Global Brand Database](https://branddb.wipo.int).

#### 6. Valentina's strategy

Valentina's research shows every competitor uses green, leaves and earnest messages. Kora's positioning statement focuses on "effortless and cheerful". Adjectives: *cheerful, not silly; clean, not clinical; confident, not preachy*. She checks the name "Kora" in Canadian and EU trademark databases with the client's lawyer, and with French-speaking customers for Quebec, before work continues.

#### Your turn

1. Write a creative brief for your business, covering every point in section 1.
2. Use an AI assistant to summarise three competitors, then check each summary against the real websites.
3. Write a positioning statement and three to five adjective pairs.
4. If your business needs a name, brainstorm with AI and check your top three.

> **Free route:** any free AI assistant can help with research and drafting; trademark databases and competitor websites are free to search.

#### Official pages to bookmark

- [WIPO Global Brand Database](https://branddb.wipo.int)
- [EUIPO and partners: TMview trademark search](https://www.tmdn.org/tmview/)
- [USPTO: trademark search](https://www.uspto.gov/trademarks/search)`,
          lecture_notes: `#### Key points
- A brief covers business, goal, audience, competitors, personality, must-haves, applications, deliverables, budget, timeline and decision-makers.
- Use AI for research drafts; verify against real sources and customers.
- Positioning statement: audience, need, brand, category, difference, reason to believe.
- Adjective pairs ("playful, not childish") guide decisions and feedback.
- Check names for trademarks, domains, handles and meaning in every market language.

#### Words to know
- **Creative brief:** a document defining a design project's goals and constraints.
- **Positioning statement:** a sentence defining who a brand is for and why it's different.
- **Brand adjectives:** words describing the brand's personality.
- **Category conventions:** visual habits shared by brands in the same market.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_02_02',
          section_id: 'sec_agd_02',
          title: '2.2 Moodboards and visual directions',
          type: 'article',
          summary: 'Moodboard contents, two or three directions, AI for exploration, avoiding the generic and presenting.',
          implementation_tip: 'Ask which direction best expresses the strategy, not which one they like.',
          content: `### Moodboards and visual directions

With a strategy in place, you explore how the brand could look. A **moodboard** collects images, colours, textures, typography and references that express a direction. Clients react much more clearly to pictures than to words.

#### 1. What goes on a moodboard

- **Photography and imagery style:** subjects, lighting, colour, composition.
- **Colour:** a draft palette.
- **Typography:** typeface examples showing the tone.
- **Textures, patterns and graphic elements.**
- **References from outside the category:** fashion, architecture, packaging, nature. They help avoid category clichés.
- **Short labels** linking each board to the strategy ("cheerful, not silly").

#### 2. Two or three directions

Present **two or three distinct directions**, each fully expressing the same strategy in a different way. One direction gives the client nothing to compare; five overwhelms them. Name each direction ("Sunny Utility", "Soft Geometry", "Bold Refill") and explain how it serves the strategy.

#### 3. Using AI for moodboards

Image generators are excellent for exploring moodboard imagery quickly:

- Generate scenes, textures and product styles that don't exist yet.
- Explore palettes by changing colour words in the same prompt.
- Try the same subject in different styles to compare directions.

**Combine AI images with real references** (photographs, existing packaging, type specimens) so the board stays grounded and achievable. Mark which images are AI-generated. And remember: moodboard images inspire; they aren't final artwork.

\`\`\`text
Prompt for a moodboard image:
Flat lay of refillable aluminium cleaning bottles on a pastel
yellow kitchen counter, morning sunlight, soft shadows,
cheerful and uncluttered, minimal styling, editorial
product photography, 4:5 aspect ratio
\`\`\`

#### 4. Avoiding the generic

AI images tend towards the average of what they've seen: polished, popular and similar to everything else. To push for distinctiveness:

- Start from your **strategy's adjectives**, not trends.
- Add **specific, unexpected** details (materials, eras, places, techniques).
- **Combine references** from outside the category.
- **Edit ruthlessly:** keep only images that really express the direction.
- **Sketch by hand** too; your own marks are original by definition.

#### 5. Presenting directions

For each direction: the moodboard, a one-paragraph rationale linked to the strategy, a rough logo idea or type treatment, and one quick application (a bottle label, a social post). Ask the client which direction best expresses the **strategy**, not which they "like". Then develop **one** direction.

> **Changes often (last checked December 2026).** Moodboard and whiteboard tools with built-in AI image generation are common in online design platforms. For the current details, see [the Content Credentials site, for labelling AI images](https://contentcredentials.org).

#### 6. Valentina's three directions

Valentina presents three directions for Kora: "Sunny Utility" (yellow and navy, bold sans-serif, simple product photography), "Soft Geometry" (pastels, rounded shapes, illustrated icons), and "Refill Club" (retro milk-delivery references, cream and red). The founders choose "Sunny Utility" because it's the most cheerful and stands out most on a shelf of green bottles.

#### Your turn

1. Create two or three moodboards for your brand, each with 8 to 15 items mixing AI images and real references.
2. Name each direction and write a one-paragraph rationale linked to your strategy.
3. Add one rough application to each direction.
4. Choose one direction, or ask someone from your target audience which best fits the strategy.

> **Free route:** use free plans of online design or whiteboard tools for the boards, and free credits of an image generator or free photo libraries for images.

#### Official pages to bookmark

- [Inkscape (free vector editor)](https://inkscape.org)
- [GIMP (free image editor)](https://www.gimp.org)
- [Unsplash license](https://unsplash.com/license): an example of a free photo library licence`,
          lecture_notes: `#### Key points
- Moodboards: imagery, colour, type, textures, outside references, labelled with strategy words.
- Present two or three distinct directions, each serving the same strategy.
- Use AI to explore quickly; combine with real references; label AI images; they inspire, they aren't final art.
- Fight the generic: adjectives, specific details, outside references, ruthless editing, hand sketches.
- Ask clients which direction best expresses the strategy, then develop one.

#### Words to know
- **Moodboard:** a collage defining a visual direction.
- **Direction:** one coherent visual approach to a brand.
- **Rationale:** the reasoning linking design choices to strategy.
- **Application:** a real-world use of the identity, such as a label.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_02_03',
          section_id: 'sec_agd_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of strategy and visual directions.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_06',
              lesson_id: 'les_agd_02_03',
              question: 'Why should a creative brief name who approves the work?',
              options: [
                'So feedback comes from the right people and decisions don’t stall',
                'To make the brief longer',
                'Because AI tools require a named approver before they will work',
                'So the designer can send invoices to everyone in the company',
              ],
              position: 1,
            },
            {
              id: 'q_agd_07',
              lesson_id: 'les_agd_02_03',
              question: 'An AI assistant summarises a competitor’s positioning. What should you do next?',
              options: [
                'Copy it straight into the client presentation',
                'Assume it is correct because it sounds confident',
                'Ask the AI whether it is sure',
                'Check it against the competitor’s actual website and products',
              ],
              position: 2,
            },
            {
              id: 'q_agd_08',
              lesson_id: 'les_agd_02_03',
              question: 'What is the purpose of adjective pairs such as “playful, not childish”?',
              options: [
                'To replace the positioning statement',
                'To guide visual choices and make feedback more precise',
                'To list words for the logo itself',
                'To choose the font size',
              ],
              position: 3,
            },
            {
              id: 'q_agd_09',
              lesson_id: 'les_agd_02_03',
              question: 'How many visual directions is it usually best to present?',
              options: [
                'Exactly one, so the client can’t disagree',
                'At least ten, to show effort',
                'Two or three distinct ones',
                'None until the final logo is finished',
              ],
              position: 4,
            },
            {
              id: 'q_agd_10',
              lesson_id: 'les_agd_02_03',
              question: 'Why add references from outside the category to a moodboard?',
              options: [
                'To avoid the clichés every competitor uses',
                'Because AI tools require it',
                'To make the board larger',
                'Because category references are illegal',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_03',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 3: Logos and identity',
      position: 4,
      lessons: [
        {
          id: 'les_agd_03_01',
          section_id: 'sec_agd_03',
          title: '3.1 Logo design with AI assistance',
          type: 'article',
          summary: 'Logo types, the tests a logo must pass, a process that uses AI well, and AI logo problems.',
          implementation_tip: 'Sketch first; redraw your best idea as clean vector artwork.',
          content: `### Logo design with AI assistance

A logo needs to be **simple, distinctive, memorable, appropriate and versatile**. AI can help you explore ideas, but the final logo is almost always better, and more ownable, when you craft it yourself.

#### 1. Types of logo

| Type | Description | Good when |
|---|---|---|
| **Wordmark** | The name in distinctive type | The name is short and distinctive |
| **Lettermark** | Initials | The name is long |
| **Symbol** | A picture or abstract mark | The brand is established or the symbol is strong |
| **Combination mark** | Symbol and wordmark together, usable separately | Most new brands |
| **Emblem** | Name inside a shape or badge | Heritage feel; packaging and merchandise |

#### 2. The tests a logo must pass

- **Small:** legible as an app icon or a social profile picture.
- **One colour:** works in solid black and solid white.
- **Scalable:** works from a pen to a van.
- **Distinctive:** doesn't look like competitors or famous marks.
- **Appropriate:** expresses the strategy.
- **Timeless enough:** not tied to a passing trend.

#### 3. A process that uses AI well

1. **Sketch first:** 20 to 50 rough thumbnails on paper, exploring ideas from the strategy (for Kora: a refill loop, a sun, a drop, the letter K, a bottle).
2. **Explore with AI:** prompt for logo ideas around your strongest concepts to see variations you hadn't considered. Ask for "simple flat vector logo mark, solid colours, white background".
3. **Select and combine:** choose the strongest ideas from sketches and AI explorations.
4. **Redraw in a vector editor:** build the mark from clean shapes, with careful proportions, curves and spacing. This is where the craft happens.
5. **Develop the wordmark:** choose and adjust a typeface (kerning, weight, custom details), or draw custom letters.
6. **Test:** sizes, one colour, reversed, on photos, on real applications.
7. **Refine:** small adjustments make a big difference.

#### 4. Common problems with AI-generated logos

- **Raster images,** not vectors: blurry when enlarged; can't be edited cleanly.
- **Wobbly shapes and artefacts:** uneven curves, extra bits, broken symmetry.
- **Garbled text:** letters may be wrong or inconsistent, although newer models are better at text.
- **Too much detail:** fails at small sizes.
- **Generic or derivative:** close to existing marks.
- **Weak ownership:** fully AI-generated marks may lack copyright protection.

Automatic **vectorising** (tracing) can convert a raster sketch or AI image into vectors, a useful starting point; expect to clean up and rebuild shapes by hand.

> **Changes often (last checked December 2026).** Some design tools now generate vector graphics directly from text, and image models’ text rendering is improving quickly. For the current details, see [Inkscape’s documentation (a free vector editor with tracing tools)](https://inkscape.org/learn/).

#### 5. Valentina's Kora mark

From 40 sketches and about 60 AI explorations, Valentina combines two ideas: a sun and a circular refill arrow. AI images show versions with too many rays and gradients. She redraws a simple mark: a circle with a curved arrow gap, sitting above a custom rounded wordmark. At 16 pixels, it still reads as a sun; in one colour, it's still clearly Kora. A trademark search finds nothing similar in cleaning products.

#### Your turn

1. Sketch at least 20 thumbnail ideas for your logo on paper.
2. Use an AI image tool to explore variations of your three best ideas.
3. Redraw your strongest concept as a vector in a vector editor, with a wordmark.
4. Test it at small size, in one colour, reversed, and on a photo. Refine.

> **Free route:** Inkscape is free and includes bitmap tracing; free credits of an image generator are enough for exploration.

#### Official pages to bookmark

- [Inkscape: learn](https://inkscape.org/learn/)
- [Google Fonts](https://fonts.google.com): free fonts; check each licence
- [WIPO Global Brand Database](https://branddb.wipo.int): check for similar marks`,
          lecture_notes: `#### Key points
- Logo types: wordmark, lettermark, symbol, combination mark, emblem.
- Tests: small, one colour, scalable, distinctive, appropriate, timeless enough.
- Process: sketch, explore with AI, select, redraw as vector, develop the wordmark, test, refine.
- AI logo problems: raster, artefacts, garbled text, too much detail, generic, weak ownership.
- Tracing gives a starting point; rebuild shapes by hand.

#### Words to know
- **Vector:** artwork made of mathematical shapes that scale without losing quality.
- **Raster:** artwork made of pixels.
- **Kerning:** adjusting the space between specific pairs of letters.
- **Combination mark:** a symbol and wordmark used together.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_03_02',
          section_id: 'sec_agd_03',
          title: '3.2 Colour, typography and the identity system',
          type: 'article',
          summary: 'Palettes with roles, accessible contrast, colour formats, typography and supporting elements.',
          implementation_tip: 'Check contrast for every text-and-background pair.',
          content: `### Colour, typography and the identity system

A logo alone isn't an identity. An **identity system** is a toolkit (colours, type, graphic elements, imagery style) that lets anyone create consistent, recognisable designs, even without the logo.

#### 1. A brand palette

Define colours with **roles**, not just a list:

| Role | Kora example |
|---|---|
| **Primary** (most recognisable) | Sunny yellow |
| **Secondary / text** | Deep navy |
| **Background** | Warm off-white |
| **Accents** (sparingly) | Coral, sky blue |
| **Functional** (for interfaces, if needed) | Green for success, red for errors |

AI tools can suggest palettes from a mood or an image; choose with the strategy in mind, then test.

#### 2. Accessible contrast

Text and essential graphics must contrast strongly with their backgrounds. The Web Content Accessibility Guidelines (WCAG) set minimum contrast ratios: **4.5:1 for normal text** and **3:1 for large text** and essential graphics. Check every text-and-background pair with a contrast checker. Bright colours such as yellow often fail with white text, which is why Kora uses navy text on yellow.

#### 3. Colour formats

| Format | Used for |
|---|---|
| **HEX / RGB** | Screens (web, social, apps) |
| **CMYK** | Standard four-colour printing |
| **Spot colours** (such as Pantone) | Precise colour matching in print and packaging |

Colours look different on screens and in print. Specify all formats in your guidelines, and check printed proofs.

#### 4. Typography

- **Choose one or two typefaces:** a display or heading face with personality and a highly readable text face. Many brands use one family in several weights.
- **Set a hierarchy:** sizes and weights for headings, subheadings, body text and captions.
- **Check licences:** many free fonts allow commercial and logo use; commercial fonts need licences covering print, web, apps and sometimes logos.
- **Languages:** make sure the typefaces support every language and character set the brand needs (accents, Cyrillic, Arabic and so on).

#### 5. Supporting elements

- **Graphic elements:** shapes, patterns, lines or a "super-graphic" from the logo (Kora's circular arrow becomes a pattern).
- **Iconography:** a consistent icon style (line weight, corners, fill).
- **Photography style:** subjects, lighting, colour treatment, composition rules.
- **Illustration style**, if used.
- **Layout principles:** margins, grids, logo placement.

These elements make a brand recognisable even when the logo isn't visible.

> **Changes often (last checked December 2026).** Accessibility guidelines are periodically updated; check the current version and any laws that apply in your markets. For the current details, see [WebAIM’s contrast checker](https://webaim.org/resources/contrastchecker/).

#### 6. Valentina's system

Valentina defines Kora's palette with roles and checks every combination: navy on yellow passes easily; white on yellow fails, so it's banned for text. She chooses a rounded geometric sans-serif family with an open licence, in three weights, supporting French accents for Quebec. The circular arrow becomes a pattern for packaging and social backgrounds.

#### Your turn

1. Define a palette with roles, in HEX, RGB and CMYK.
2. Check contrast for every text-and-background pair you plan to use; fix any failures.
3. Choose your typefaces, confirm their licences and language support, and set a type hierarchy.
4. Create at least one supporting graphic element and describe your photography or illustration style.

> **Free route:** free contrast checkers, free font libraries and a free vector editor are all you need.

#### Official pages to bookmark

- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- [WCAG: understanding contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [Adobe Color](https://color.adobe.com): palette exploration tools
- [Google Fonts](https://fonts.google.com)`,
          lecture_notes: `#### Key points
- An identity system: colours with roles, typography, graphic elements, icons, imagery style, layout principles.
- Contrast: at least 4.5:1 for normal text and 3:1 for large text and essential graphics; check every pair.
- Specify colours in HEX/RGB for screens, CMYK for print, and spot colours where precision matters.
- One or two typefaces with a hierarchy; check licences and language support.
- Supporting elements make the brand recognisable without the logo.

#### Words to know
- **Identity system:** the full toolkit for expressing a brand consistently.
- **Contrast ratio:** a measure of the difference in brightness between two colours.
- **CMYK:** cyan, magenta, yellow and black, the inks of standard printing.
- **Type hierarchy:** the set of text styles showing importance.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_03_03',
          section_id: 'sec_agd_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of logos and identity systems.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_11',
              lesson_id: 'les_agd_03_03',
              question: 'Which test should every logo pass?',
              options: [
                'It includes a detailed illustration',
                'It uses at least five colours',
                'It still works in a single solid colour',
                'It contains the full company address',
              ],
              position: 1,
            },
            {
              id: 'q_agd_12',
              lesson_id: 'les_agd_03_03',
              question: 'Why redraw a promising AI logo idea in a vector editor?',
              options: [
                'AI output is often a raster image with uneven shapes and artefacts',
                'Redrawing is required by every printer',
                'AI images cannot be shown to clients at all',
                'Vector editors make every logo look more colourful',
              ],
              position: 2,
            },
            {
              id: 'q_agd_13',
              lesson_id: 'les_agd_03_03',
              question: 'What is the minimum WCAG contrast ratio for normal-sized text?',
              options: [
                '2 to 1',
                '1.5 to 1',
                '10 to 1',
                '4.5 to 1',
              ],
              position: 3,
            },
            {
              id: 'q_agd_14',
              lesson_id: 'les_agd_03_03',
              question: 'Which colour format is used for standard four-colour printing?',
              options: [
                'RGB',
                'CMYK',
                'MP4',
                'HEX',
              ],
              position: 4,
            },
            {
              id: 'q_agd_15',
              lesson_id: 'les_agd_03_03',
              question: 'What should you check before using a free font in a client’s logo?',
              options: [
                'That its licence allows commercial and logo use',
                'That it is the most popular font this year',
                'That it only supports English',
                'That it has the longest name',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_04',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 4: AI imagery',
      position: 5,
      lessons: [
        {
          id: 'les_agd_04_01',
          section_id: 'sec_agd_04',
          title: '4.1 Prompting image generators for design work',
          type: 'article',
          summary: 'A prompt structure for design, deliberate iteration, consistency, known weaknesses and when not to generate.',
          implementation_tip: 'Keep a prompt template; change only the subject.',
          content: `### Prompting image generators for design work

Image generators can produce product scenes, lifestyle photography, textures, illustrations and backgrounds in seconds. Getting **on-brand, consistent** images, rather than random pretty ones, takes a method.

#### 1. A prompt structure for design images

| Part | Example |
|---|---|
| **Subject** | Two refillable aluminium spray bottles |
| **Setting and action** | On a sunny kitchen windowsill, a hand reaching for one |
| **Composition** | Close-up, centred, generous empty space on the left for text |
| **Style and medium** | Editorial product photography |
| **Lighting** | Soft morning sunlight, gentle shadows |
| **Colour** | Pastel yellow and navy accents, warm off-white background |
| **Mood** | Cheerful, calm, uncluttered |
| **Format** | 4:5 aspect ratio |

Not every prompt needs every part, but **composition** and **colour** are often forgotten, and they matter most for design work: you usually need space for text and colours that match the palette.

#### 2. Iterate deliberately

Change **one thing at a time** so you learn what each word does. Keep a document of prompts that worked, with their results. When something's close, use the tool's options to create variations, or edit only part of the image (Module 4 lesson 2) instead of starting again.

#### 3. Consistency across many images

Brands need sets of images that clearly belong together. Techniques:

- **A fixed prompt template:** keep style, lighting, colour and mood words identical, and change only the subject.
- **Style or reference images:** many tools let you give a reference image to guide style; use your own approved brand images.
- **Seeds and saved styles,** where tools offer them.
- **Post-processing:** apply the same colour grade, crop and treatment to every image.
- **Curate hard:** reject anything off-brand, even if it's beautiful.

\`\`\`text
Brand image template (Kora):
[SUBJECT], editorial product photography, soft morning
sunlight, warm off-white background, pastel yellow and navy
accents, cheerful and uncluttered, plenty of empty space on
the [LEFT/RIGHT] for text, natural textures, no text, no logos
\`\`\`

#### 4. Known weaknesses

- **Text** inside images is often wrong; add real text in your design tool instead.
- **Hands, products and fine details** may be distorted; inspect at full size.
- **Brand products:** generators don't know your client's actual bottle. For accurate product images, photograph the real product, or use the generated scene as a background and composite the real product in.
- **Bias and stereotypes:** check who appears in images and how. Ask explicitly for diversity in age, ethnicity, body type and ability where people appear, and avoid stereotyped roles.

#### 5. When not to generate

Real photography is better when **authenticity** matters: real staff, real customers, real places, real products. Many audiences value it, and some contexts require it. Use AI for concepts, backgrounds, textures, abstract images and scenes you couldn't photograph affordably.

> **Changes often (last checked December 2026).** Image models, their features (reference images, styles, editing) and their terms change frequently. For the current details, see [the Content Credentials site](https://contentcredentials.org).

#### 6. Valentina's image library

Valentina creates Kora's image template and generates backgrounds and lifestyle scenes, rejecting about four out of five. She photographs the real aluminium bottles on a simple table and composites them into the generated scenes, so the product is always accurate. People in the scenes vary in age and ethnicity, reflecting Kora's customers in Toronto and Europe.

#### Your turn

1. Write a brand image template for your identity, using the structure in section 1.
2. Generate at least 12 images with it, changing only the subject, and select the 4 most consistent.
3. Note one weakness you found (text, hands, product accuracy, bias) and how you handled it.
4. Decide which images for your brand should be real photographs instead, and why.

> **Free route:** use the free plan or free credits of an image generator, or a design platform’s free AI image feature; combine with free stock photos and your own phone photography.

#### Official pages to bookmark

- [Content Credentials](https://contentcredentials.org)
- [US Copyright Office: Copyright and AI](https://www.copyright.gov/ai/)
- [Unsplash license](https://unsplash.com/license): free photos as an alternative or complement`,
          lecture_notes: `#### Key points
- Prompt parts: subject, setting, composition, style, lighting, colour, mood, format. Composition and colour matter most for design.
- Iterate one change at a time; save prompts that work.
- Consistency: fixed templates, reference images, seeds or saved styles, post-processing, hard curation.
- Weaknesses: text, hands and details, inaccurate products, bias. Composite real products; add text in your design tool.
- Use real photography when authenticity matters.

#### Words to know
- **Prompt template:** a fixed prompt with only some parts changed.
- **Reference image:** an image given to a generator to guide style or content.
- **Compositing:** combining elements from several images into one.
- **Negative space:** empty areas in a design, often used for text.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_04_02',
          section_id: 'sec_agd_04',
          title: '4.2 Editing and refining AI output',
          type: 'article',
          summary: 'AI-assisted edits, a quality checklist, matching the brand, resolution and formats, and honest editing.',
          implementation_tip: 'Inspect every image at 100% zoom before using it.',
          content: `### Editing and refining AI output

Generated images are raw material. Professional results come from editing: fixing flaws, extending and adjusting compositions, matching brand colours and preparing files correctly.

#### 1. Common AI-assisted edits

| Edit | What it does | Use it for |
|---|---|---|
| **Generative fill / inpainting** | Replaces a selected area with generated content | Removing objects, fixing artefacts, adding small elements |
| **Generative expand / outpainting** | Extends the image beyond its edges | Changing aspect ratios without cropping |
| **Background removal** | Cuts out the subject | Product shots, compositing |
| **Upscaling** | Increases resolution | Preparing images for print or large screens |
| **Recolouring** | Changes colours across an image or vector | Matching brand palettes |
| **Vectorising** | Converts images to vector shapes | Icons, simple illustrations, logo starting points |

#### 2. Quality checklist

Inspect every image **at 100% zoom** before using it:

- Distorted hands, faces, text, product details or logos.
- Repeated or melted textures; impossible reflections and shadows.
- Unwanted logos, watermarks or recognisable trademarks.
- Colour casts that don't match the palette.
- Edges and halos around cut-out subjects.
- Resolution: enough pixels for the final size?

#### 3. Matching the brand

- **Colour-grade** images consistently (a simple set of adjustments applied to all).
- **Recolour** elements to exact brand colours where they're prominent.
- **Crop** for the layout, leaving space for text and logo.
- **Add brand elements** (pattern, shapes, logo) in your design tool, not in the generator.

#### 4. Resolution and file formats

| Format | Use |
|---|---|
| **SVG** | Logos, icons and simple graphics for screens (vector) |
| **PDF** | Print files; vector logos for sharing |
| **EPS / AI** | Vector files some printers and partners still request |
| **PNG** | Screen graphics with transparency |
| **JPG / WebP** | Photographs for screens |

For print, aim for about **300 pixels per inch at the final printed size**. An image that's 1,200 pixels wide prints well at about 10 cm (4 inches) wide. Upscaling helps, but can't add real detail: check results carefully.

#### 5. Honest editing

Editing for appearance is normal; editing that **misleads** isn't. Don't change a product's size, colour, contents or results in ways that misrepresent it. Advertising rules in many countries, and platform policies, prohibit misleading images, and some require labelling of AI-generated or heavily altered content.

> **Changes often (last checked December 2026).** AI editing tools in design apps, and platforms’ labelling requirements, change often. For the current details, see [GIMP’s documentation (a free image editor)](https://www.gimp.org/docs/).

#### 6. Valentina's edits

A generated kitchen scene has a strange reflection in the window and a melted tap. Valentina fixes both with generative fill, extends the image to a wide banner with generative expand, composites the real bottle (background removed from her photo), grades the colours to the palette, and upscales the result for a shop poster. She checks the final file at 100%: one remaining halo around the bottle needs a manual fix.

#### Your turn

1. Take three of your generated images and fix at least one flaw in each.
2. Extend one image to a different aspect ratio, and composite a real product or object into another.
3. Grade all three consistently to match your palette.
4. Export each in the right format for one screen use and one print use, checking resolution.

> **Free route:** GIMP and free web-based editors offer inpainting-style tools, background removal and colour adjustments; Inkscape can trace images to vectors.

#### Official pages to bookmark

- [GIMP documentation](https://www.gimp.org/docs/)
- [Inkscape: learn](https://inkscape.org/learn/): including tracing bitmaps
- [Content Credentials](https://contentcredentials.org)`,
          lecture_notes: `#### Key points
- AI edits: generative fill, generative expand, background removal, upscaling, recolouring, vectorising.
- Inspect at 100%: distortions, artefacts, unwanted marks, colour casts, halos, resolution.
- Match the brand: consistent grading, exact colours, layout-aware crops, brand elements added in the design tool.
- Formats: SVG and PDF (vector), PNG (transparency), JPG/WebP (photos); about 300 ppi at print size.
- Never edit in ways that mislead about a product.

#### Words to know
- **Inpainting:** regenerating a selected part of an image.
- **Outpainting:** extending an image beyond its edges.
- **Upscaling:** increasing an image's resolution.
- **PPI:** pixels per inch, a measure of print resolution.`,
          duration_seconds: 3000,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_04_03',
          section_id: 'sec_agd_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI imagery.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_16',
              lesson_id: 'les_agd_04_03',
              question: 'Which prompt parts are most often forgotten but matter most for design images?',
              options: [
                'The tool’s name and the date',
                'Composition and colour',
                'The file size and format',
                'The designer’s name and email',
              ],
              position: 1,
            },
            {
              id: 'q_agd_17',
              lesson_id: 'les_agd_04_03',
              question: 'How can you keep a set of brand images consistent?',
              options: [
                'Accept every image the tool produces',
                'Use a different tool for every image',
                'Change every word of the prompt for each image',
                'Use a fixed prompt template and change only the subject',
              ],
              position: 2,
            },
            {
              id: 'q_agd_18',
              lesson_id: 'les_agd_04_03',
              question: 'A generator can’t reproduce the client’s real bottle accurately. What should you do?',
              options: [
                'Remove the product from all images',
                'Photograph the real product and composite it into the scene',
                'Use the generated bottle and hope no one notices',
                'Change the real product to match the image',
              ],
              position: 3,
            },
            {
              id: 'q_agd_19',
              lesson_id: 'les_agd_04_03',
              question: 'What resolution should an image have for print?',
              options: [
                'Exactly 72 pixels in total',
                'About 10 pixels per inch',
                'About 300 pixels per inch at the final printed size',
                'Any resolution, because printers fix it',
              ],
              position: 4,
            },
            {
              id: 'q_agd_20',
              lesson_id: 'les_agd_04_03',
              question: 'Which edit would be misleading in product advertising?',
              options: [
                'Making the product look larger than it really is',
                'Removing dust from the background',
                'Cropping to fit the layout',
                'Adjusting the lighting to look natural',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_05',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 5: Applying the brand',
      position: 6,
      lessons: [
        {
          id: 'les_agd_05_01',
          section_id: 'sec_agd_05',
          title: '5.1 Social media, marketing and templates',
          type: 'article',
          summary: 'Formats and safe zones, template design, AI help, content pillars, accessibility and labelling.',
          implementation_tip: 'Lock brand elements; leave content editable.',
          content: `### Social media, marketing and templates

Most people will meet a brand on a phone screen. Templates let a business publish consistent, on-brand content quickly, often without a designer for every post.

#### 1. Formats and sizes

Each platform has recommended sizes and aspect ratios for posts, stories, short videos, profile images and banners. Common ratios are **1:1** (square), **4:5** (portrait feed), **9:16** (stories and short video) and **16:9** (landscape video and banners). Design for **safe zones**: platforms overlay buttons, captions and profile names on parts of the image.

> **Changes often (last checked December 2026).** Recommended sizes, safe zones and labelling rules change often and differ between platforms. For the current details, see [Meta’s guidance on labelling AI-generated content (one platform’s approach)](https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/).

#### 2. Designing templates

Good templates are **flexible but hard to break**:

- **Lock** the logo, brand colours, fonts and key layout elements.
- **Leave editable** the text, images and a few approved colour options.
- **Create a family:** quote post, product post, announcement, tip, event, carousel cover and inner pages.
- **Test with real content:** long headlines, short headlines, different photos.
- **Name and organise** templates clearly for the client's team.

Online design platforms let you share templates with brand colours, fonts and logos pre-loaded ("brand kits"), so the client's team stays on-brand.

#### 3. Where AI helps

- **Resizing** one design into many formats (check every result; automatic resizing often crowds text or crops badly).
- **Drafting copy variations** for headlines and captions in the brand's voice.
- **Generating backgrounds and images** with your brand image template.
- **Producing variations** for testing (two headline options, two images).

#### 4. Content pillars

Help the client plan **content pillars**: three to five recurring themes that support the brand strategy. Kora's: *refill tips*, *behind the scenes*, *customer stories*, *cleaning made cheerful*, and *product news*. Each pillar gets its own template, so the feed has variety within a consistent look.

#### 5. Accessibility on social media

- **Contrast** for text over images (add a solid or tinted panel if needed).
- **Minimal text in images;** put important information in the caption too.
- **Alt text** describing images for screen-reader users (most platforms support it).
- **Captions** on videos.
- **Readable sizes:** text that works on a small phone.

#### 6. Labelling AI images

Some platforms ask you to label realistic AI-generated or altered images and video, and some detect and label them automatically. Follow each platform's rules, and the client's policy.

#### 7. Valentina's template kit

Valentina builds 12 templates in an online design platform with Kora's brand kit: locked logo position, fonts and palette, editable text and images. A tips template uses a yellow panel behind text so contrast always passes, even on busy photos. She records a five-minute video showing the founders how to use the kit.

#### Your turn

1. Design a family of at least six social templates for your brand in two or more aspect ratios.
2. Lock brand elements and leave content editable.
3. Define three to five content pillars, each with a template.
4. Create two finished posts with alt text, and check contrast and safe zones.

> **Free route:** free plans of online design platforms include templates and resizing; brand kit features may be limited on free plans, so share a simple style sheet instead.

#### Official pages to bookmark

- [WebAIM: alternative text](https://webaim.org/techniques/alttext/)
- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- [Canva Help Center](https://www.canva.com/help/): an example of an online design platform
- [Figma Help Center](https://help.figma.com): another design platform with templates and libraries`,
          lecture_notes: `#### Key points
- Common ratios: 1:1, 4:5, 9:16, 16:9; respect safe zones; check platforms' current sizes.
- Templates: lock brand elements, leave content editable, create a family, test with real content.
- AI helps with resizing, copy variations, images and test variations; check every result.
- Content pillars give variety within consistency.
- Accessibility: contrast, minimal text in images, alt text, captions, readable sizes. Label AI images where required.

#### Words to know
- **Aspect ratio:** the proportion of width to height.
- **Safe zone:** the area of a design not covered by platform interface elements.
- **Brand kit:** stored brand colours, fonts and logos in a design platform.
- **Content pillar:** a recurring theme in a brand's content.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_05_02',
          section_id: 'sec_agd_05',
          title: '5.2 Print, packaging and mockups',
          type: 'article',
          summary: 'Print essentials, packaging basics, mockups and physical tests.',
          implementation_tip: 'Ask the printer for specifications before you start.',
          content: `### Print, packaging and mockups

Print is unforgiving: once 5,000 labels are printed, mistakes are expensive. Packaging adds legal information, materials and shelf impact. Learn the basics, and always work closely with your printer.

#### 1. Print essentials

| Term | Meaning |
|---|---|
| **CMYK** | Set print files in CMYK (or follow the printer's colour instructions) |
| **Bleed** | Extend backgrounds about 3 mm (1/8 inch) beyond the trim edge, so no white edges appear after cutting |
| **Safe area** | Keep text and logos a few millimetres inside the trim |
| **Resolution** | About 300 ppi for images at final size |
| **Vector** | Logos, text and simple graphics as vectors for sharp edges |
| **Fonts** | Embed or convert to outlines as the printer requests |
| **Proof** | A test print or digital proof to check before the full run |

Every printer has its own specifications: **ask for them first**, and always approve a proof.

#### 2. Packaging basics

- **Hierarchy on the shelf:** brand, product name, key benefit, then details. A shopper decides in seconds.
- **Dieline:** the flat template of the package, from the printer or manufacturer, showing folds, cuts and glue areas. Design on it, not on a rectangle.
- **Materials and finishes:** colours look different on kraft paper, metal or plastic; finishes (matte, gloss, foil) change the feel.
- **Required information:** packaging laws vary by country and product (ingredients, warnings, recycling symbols, weight, language requirements, barcodes). The client is responsible for content; you must leave the space and make it legible. Some markets require more than one language.
- **Sustainability:** fewer inks, recyclable materials and less packaging support environmental goals (and Kora's brand promise).

#### 3. Mockups

**Mockups** show designs on realistic products and scenes: bottles, boxes, bags, signs, shop fronts. They help clients imagine the brand and test legibility and shelf impact. Options:

- **Template mockups** (layered files where you place your design).
- **3D tools** that wrap designs around models.
- **AI-generated scenes** with your design composited in.

Label mockups clearly as **visualisations**, not photographs of finished products, in proposals and portfolios.

#### 4. Physical tests

Print designs at actual size on an office printer, cut them out, wrap them around a real bottle, and look from shopping distance. You'll catch problems screens hide.

> **Changes often (last checked December 2026).** Packaging and labelling rules (including recycling labels and language requirements) differ by country and change over time. For the current details, see [the European Commission’s packaging rules (one region’s example; check each market)](https://environment.ec.europa.eu/topics/waste-and-recycling/packaging-waste_en).

#### 5. Valentina's labels

Valentina designs the bottle label on the printer's dieline, with bleed, in CMYK plus one spot yellow for consistency. The Canadian label needs English and French text, so she designs a layout with two balanced language panels. A printed test wrapped around a real bottle shows the instructions are too small; she enlarges them before approving the proof.

#### Your turn

1. Get (or find a sample of) a printer's specifications and a dieline for one item: a label, a box, or a business card.
2. Design the item with correct bleed, safe area, colour mode and resolution.
3. Create two mockups of your identity on real products or scenes, clearly labelled as visualisations.
4. Print your design at actual size and test it physically.

> **Free route:** Inkscape and GIMP can produce print-ready files; many printers publish free templates and dielines; free mockup templates are widely available (check their licences).

#### Official pages to bookmark

- [Inkscape: learn](https://inkscape.org/learn/)
- [GIMP documentation](https://www.gimp.org/docs/)
- [Pantone](https://www.pantone.com): a widely used spot colour system`,
          lecture_notes: `#### Key points
- Print: CMYK, about 3 mm bleed, safe area, 300 ppi, vectors, embedded or outlined fonts, and always a proof. Ask the printer for specifications first.
- Packaging: shelf hierarchy, dielines, materials and finishes, required information by country, sustainability.
- Mockups help clients imagine the brand; label them as visualisations.
- Print at actual size and test physically.

#### Words to know
- **Bleed:** artwork extending beyond the trim edge.
- **Dieline:** the flat template of a package showing cuts and folds.
- **Proof:** a test version checked before full printing.
- **Mockup:** a realistic visualisation of a design on a product or scene.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_05_03',
          section_id: 'sec_agd_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of applying the brand.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_21',
              lesson_id: 'les_agd_05_03',
              question: 'What is the purpose of locking elements in a social media template?',
              options: [
                'To stop anyone in the client’s team from using the template at all',
                'To keep logo, colours and fonts consistent as content changes',
                'To make the template file smaller and faster to open',
                'To prevent the template being printed',
              ],
              position: 1,
            },
            {
              id: 'q_agd_22',
              lesson_id: 'les_agd_05_03',
              question: 'Why add alt text to images on social media?',
              options: [
                'To improve the image’s colours',
                'So people using screen readers know what the image shows',
                'To make the image load faster for all users',
                'To hide the image from search engines',
              ],
              position: 2,
            },
            {
              id: 'q_agd_23',
              lesson_id: 'les_agd_05_03',
              question: 'What is bleed in print design?',
              options: [
                'Artwork extending past the trim edge to avoid white edges',
                'Colours that run into each other when the ink is still wet on the paper',
                'A type of glossy finish',
                'Text placed too close to the centre of the page',
              ],
              position: 3,
            },
            {
              id: 'q_agd_24',
              lesson_id: 'les_agd_05_03',
              question: 'What should you design packaging on?',
              options: [
                'A social media template',
                'A blank square of any size',
                'A screenshot of a competitor’s box',
                'The printer’s or manufacturer’s dieline',
              ],
              position: 4,
            },
            {
              id: 'q_agd_25',
              lesson_id: 'les_agd_05_03',
              question: 'How should mockups be presented in a portfolio?',
              options: [
                'With the competitor’s logo added',
                'As real photographs of finished products already on sale in shops',
                'Clearly labelled as visualisations, not photos of finished products',
                'Without any explanation, so viewers can decide for themselves',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_06',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 6: Professional practice',
      position: 7,
      lessons: [
        {
          id: 'les_agd_06_01',
          section_id: 'sec_agd_06',
          title: '6.1 Brand guidelines',
          type: 'article',
          summary: 'What to include, making guidelines usable, AI rules for the brand, and drafting with AI.',
          implementation_tip: 'Show correct and incorrect examples, not just rules.',
          content: `### Brand guidelines

Brand guidelines (a brand book or style guide) explain how to use the identity, so that anyone, from a new employee to an agency, can create consistent work. Without them, a brand slowly falls apart.

#### 1. What to include

1. **Brand essentials:** purpose, positioning, personality and adjective pairs.
2. **Logo:** versions (primary, secondary, symbol only, one colour, reversed), **clear space**, **minimum size**, placement, and clear examples of **misuse** (stretching, recolouring, effects, busy backgrounds).
3. **Colour:** the palette with roles and values (HEX, RGB, CMYK, spot), proportions (how much of each), and approved text and background pairs with contrast results.
4. **Typography:** typefaces, weights, hierarchy, spacing, fallbacks and licence notes.
5. **Graphic elements:** patterns, shapes, icons, with rules.
6. **Imagery:** photography and illustration style with good and bad examples; **AI image rules** (the brand image template, approved tools, review and labelling).
7. **Voice and tone:** how the brand writes, with examples, and words to use and avoid.
8. **Applications:** examples on social posts, packaging, signage, documents and email.
9. **Templates and files:** where to find them and which to use when.
10. **Contacts:** who approves new uses.

#### 2. Make it usable

- **Show, don't just tell:** examples of correct and incorrect use are clearer than rules.
- **Keep it as short as possible:** a 12-page guide that's read beats a 90-page one that isn't. Large brands may need more.
- **Choose a format:** a PDF is easy to share; a simple web page is easier to update and search.
- **Organise the files:** logos in every format and colour version, named clearly, in one shared folder.

#### 3. AI rules for the brand

More and more brands include AI guidance in their guidelines:

- The **brand image template** and reference images for generators.
- **Approved tools** (with commercial-use terms checked).
- **What AI may and may not create** (for example: backgrounds and concept scenes yes; product photos, people in testimonials and the logo no).
- **Review and labelling:** who checks AI images, and how they're labelled where required.
- **Voice prompts** for AI writing assistants, with examples of on-brand text.

#### 4. Use AI to draft, you to decide

An AI assistant can draft sections of guidelines from your notes (voice and tone descriptions, logo usage text), and turn rules into checklists. You must check every value (colours, sizes, spacing) against the actual files.

> **Changes often (last checked December 2026).** Many design platforms now offer brand portals and AI features that apply brand rules automatically. For the current details, see [WebAIM’s contrast checker, for the colour pairs in your guidelines](https://webaim.org/resources/contrastchecker/).

#### 5. Valentina's Kora guidelines

Valentina's Kora guidelines run to 16 pages: brand essentials, logo rules with eight "don'ts", colour roles and proportions (lots of off-white, plenty of yellow, navy for text, coral rarely), type hierarchy, the circular-arrow pattern, an imagery section with the AI prompt template and a rule that product shots must use real photography, voice examples in English and French, and 12 application examples. A shared folder holds every logo file and the template kit.

#### Your turn

1. Write brand guidelines for your identity covering all ten areas (keep each short).
2. Include at least four logo misuse examples and approved colour pairs with contrast results.
3. Add an AI section with your image template and clear rules.
4. Organise final logo files in every needed format and colour version, named clearly.

> **Free route:** build guidelines in a free design platform, a free document tool, or Inkscape as a multi-page PDF.

#### Official pages to bookmark

- [WebAIM contrast checker](https://webaim.org/resources/contrastchecker/)
- [Content Credentials](https://contentcredentials.org): for labelling rules in your AI section
- [SIL Open Font License](https://openfontlicense.org): for font licence notes`,
          lecture_notes: `#### Key points
- Ten areas: essentials, logo, colour, typography, graphic elements, imagery (including AI rules), voice, applications, templates and files, contacts.
- Show correct and incorrect use; keep it short; choose PDF or web; organise files.
- AI rules: image template, approved tools, what AI may and may not create, review and labelling, voice prompts.
- AI can draft text; check every value against real files.

#### Words to know
- **Brand guidelines:** the rules for using a brand identity.
- **Clear space:** the empty area required around a logo.
- **Minimum size:** the smallest size a logo may be used.
- **Misuse examples:** illustrations of what not to do with a logo.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_06_02',
          section_id: 'sec_agd_06',
          title: '6.2 Working with clients and building a portfolio',
          type: 'article',
          summary: 'Proposals and agreements, presenting, feedback, pricing approaches and honest case studies.',
          implementation_tip: 'Agree ownership and AI use in writing before you start.',
          content: `### Working with clients and building a portfolio

Design is a service as much as a craft. Clear agreements, good presentations and an honest portfolio turn skills into a career or a business.

#### 1. Proposals and agreements

Before starting, agree in writing:

- **Scope and deliverables:** exactly what's included (for example, strategy, three directions, one developed identity, 12 templates, guidelines) and what isn't.
- **Process and timeline,** with points where the client approves.
- **Revisions:** how many rounds are included at each stage.
- **Fees and payment schedule:** many designers ask for a deposit before starting.
- **Ownership and licences:** when and how rights in the final work pass to the client (usually on full payment), and which elements stay yours (sketches, unused concepts).
- **AI use:** which tools you use and for what, and how the final artwork is created.
- **Third-party elements:** fonts, stock images and their licences.
- **Portfolio rights:** whether you may show the work.

Use a contract template reviewed for your country, and ask a professional when stakes are high.

#### 2. Presenting work

- **Start with the strategy,** then show how each design choice expresses it.
- **Show work in context:** applications and mockups, not logos floating on white.
- **Present a few strong options,** with a recommendation.
- **Ask for feedback against goals:** "Which direction best shows 'cheerful, not silly' to busy renters?" rather than "Do you like it?"

#### 3. Handling feedback

Listen for the **problem** behind requested solutions. "Make the logo bigger" might mean "I'm worried people won't notice our name". Solve the real problem, explain your reasoning, and stay open: clients know their business.

#### 4. Pricing (without numbers)

Rates vary hugely by country, experience and client. Common approaches are **hourly**, **project-based** and **value-based**. Many designers use project-based pricing for identities, with clearly defined scope. AI can make you faster, but clients pay for judgment, strategy, craft and reliability, not hours alone. The ReactJav course [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills) covers pricing in depth.

#### 5. A portfolio that wins work

- **Case studies, not galleries:** for each project, show the challenge, your strategy, the process (sketches, directions), the final identity and applications, and the results if known.
- **Show your thinking:** sketches and rejected directions show how you work.
- **Be honest about AI:** say where you used it and what you did yourself. Clients increasingly value this.
- **Quality over quantity:** three excellent case studies beat twenty logos.
- **Fictional projects are fine,** labelled as such, when you're starting out.

> **Changes often (last checked December 2026).** Portfolio platforms and freelance marketplaces change their features and policies (including on AI-generated work) regularly. For the current details, see [Behance (an example of a portfolio platform)](https://www.behance.net).

#### 6. Valentina's case study

Valentina's Kora case study opens with the problem ("a sea of green leaves"), shows her strategy and three directions, explains how she used AI (research summaries, moodboard images, scene backgrounds) and what she did herself (strategy, logo, type, system, real product photography), and ends with the launch and a quote from the founders. It wins her a second client within a month.

#### Your turn

1. Write a one-page proposal for your project, covering every point in section 1.
2. Prepare a five-slide presentation of your identity: strategy, direction, logo, system, applications.
3. Write a portfolio case study for your project, including an honest section on how you used AI.

#### Official pages to bookmark

- [Behance](https://www.behance.net): portfolio platform
- [Dribbble](https://dribbble.com): portfolio platform
- [Freelancing and Earning with AI Skills (ReactJav)](/courses/freelancing-and-earning-with-ai-skills)`,
          lecture_notes: `#### Key points
- Agree scope, process, revisions, fees, ownership, AI use, third-party licences and portfolio rights in writing.
- Present strategy first, work in context, a few strong options with a recommendation; ask for feedback against goals.
- Find the problem behind requested changes.
- Pricing: hourly, project-based or value-based; clients pay for judgment and craft.
- Portfolio: honest case studies showing process and AI use; quality over quantity.

#### Words to know
- **Scope:** what a project includes and excludes.
- **Revision round:** a round of changes after feedback.
- **Case study:** a portfolio story of a project from problem to result.
- **Value-based pricing:** pricing based on the value of the outcome to the client.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_06_03',
          section_id: 'sec_agd_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of guidelines and client work.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_agd_26',
              lesson_id: 'les_agd_06_03',
              question: 'Which item belongs in brand guidelines?',
              options: [
                'Every rejected sketch from the project',
                'Logo clear space, minimum size and misuse examples',
                'The client’s sales figures',
                'The designer’s personal bank details',
              ],
              position: 1,
            },
            {
              id: 'q_agd_27',
              lesson_id: 'les_agd_06_03',
              question: 'Why include an AI section in brand guidelines?',
              options: [
                'Because every brand must now use AI tools for every piece of content',
                'To list the current prices of the AI tools the team uses',
                'So AI use follows the brand’s templates, limits and review rules',
                'To replace the logo section',
              ],
              position: 2,
            },
            {
              id: 'q_agd_28',
              lesson_id: 'les_agd_06_03',
              question: 'What should a design agreement say about ownership?',
              options: [
                'That the AI tool owns the work',
                'That the designer owns the client’s business',
                'Nothing, because ownership is always automatic',
                'When and how rights in the final work pass to the client',
              ],
              position: 3,
            },
            {
              id: 'q_agd_29',
              lesson_id: 'les_agd_06_03',
              question: 'A client says “make the logo bigger”. What is the best first response?',
              options: [
                'Find out what problem they’re trying to solve',
                'Make it as large as possible immediately',
                'Refuse any change',
                'Start the whole project again',
              ],
              position: 4,
            },
            {
              id: 'q_agd_30',
              lesson_id: 'les_agd_06_03',
              question: 'What makes a strong portfolio case study?',
              options: [
                'Images copied from other designers',
                'Challenge, strategy, process, final work and honest AI notes',
                'Twenty finished logos shown together with no explanation of any of them',
                'Only the final logo, shown large on a plain white background',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_agd_07',
      course_id: 'crs_ai_graphic_design_30',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_agd_07_01',
          section_id: 'sec_agd_07',
          title: '7.1 Capstone: a complete brand identity',
          type: 'article',
          summary: 'Create a complete identity: strategy, logo, system, imagery, applications, guidelines and case study.',
          implementation_tip: 'Let the strategy drive every decision.',
          content: `### Capstone: a complete brand identity

Bring the course together by creating a complete, original brand identity for a real or fictional business.

#### 1. Choose your client

Your own business, a friend's or a local business (with permission), a non-profit, or a fictional brief. Fictional projects should be labelled as such in your portfolio.

#### 2. What to produce

1. **Creative brief** (Module 2).
2. **Brand strategy:** positioning statement, adjective pairs, and a name check if you created a name (Module 2).
3. **Two or three moodboards** with rationale, and the chosen direction (Module 2).
4. **Logo:** sketches, AI explorations, and final vector artwork in all versions, tested (Module 3).
5. **Identity system:** palette with roles and contrast checks, typography with licences, graphic elements, imagery style (Module 3).
6. **Brand image set:** a prompt template and at least six consistent, edited images, with real photography where authenticity matters (Module 4).
7. **Applications:** at least six social templates, one print item with correct print setup, and two labelled mockups (Module 5).
8. **Brand guidelines** covering the ten areas, including AI rules (Module 6).
9. **Portfolio case study,** with an honest account of your AI use (Module 6).
10. **Reflection** (200–300 words): what AI did well, what you did better, and what you'd change.

> **Free route:** every part can be made with free tools: Inkscape, GIMP, a free design platform plan, free credits of an image generator, free fonts with suitable licences and your own photography.

#### 3. Self-check rubric

| Area | Strong work |
|---|---|
| **Strategy** | Specific, true and distinctive; drives every decision |
| **Logo** | Simple, original, scalable, passes all tests; crafted as vector |
| **System** | Accessible colours, licensed type, distinctive supporting elements |
| **Imagery** | Consistent, on-brand, flaws fixed, honest |
| **Applications** | Consistent templates; print-ready file; clear mockups |
| **Guidelines** | Clear, visual, usable, with AI rules |
| **Professionalism** | Rights checked, AI use disclosed, compelling case study |

#### 4. Share it (optional)

Share your logo, one application and your case study link in the lesson's **Q&A** tab, and give another learner one strength and one suggestion.

#### Your turn

Create the identity and documents. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: brief, strategy, moodboards, logo, identity system, image set, applications, guidelines, case study, reflection.
- Original work: redraw logos as vectors; check rights; disclose AI use.
- Free tools are enough for every part.

#### Your checklist
- Brief, strategy and directions.
- Logo and identity system.
- Images and applications.
- Guidelines, case study and reflection.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_agd_07_02',
          section_id: 'sec_agd_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: Design, branding and AI.** Brand, identity and logo differ. Strategy first. AI widens and speeds exploration and production; designers lead on strategy, taste, craft and judgment. Copyright generally needs human authorship; search trademarks; read tool, font and stock licences; no living artists' names in prompts; disclose AI use; don't mislead.

**Module 2: Strategy and direction.** Complete briefs; AI research verified; positioning statements; adjective pairs; naming checks across markets and languages. Moodboards mixing AI and real references; two or three directions; fight the generic; feedback against the strategy.

**Module 3: Logos and identity.** Logo types and tests (small, one colour, scalable, distinctive, appropriate). Sketch, explore with AI, redraw as vector, test, refine. Palettes with roles; WCAG contrast (4.5:1 normal text); HEX/RGB for screens, CMYK and spot colours for print; licensed, multilingual typography; supporting elements.

**Module 4: AI imagery.** Prompt parts with composition and colour; one change at a time; consistency through templates, references and curation; known weaknesses; real photography for authenticity. Edits: fill, expand, background removal, upscaling, recolouring, vectorising; inspect at 100%; correct formats and 300 ppi for print; honest editing.

**Module 5: Applying the brand.** Ratios and safe zones; locked, flexible templates; content pillars; accessibility (contrast, alt text, captions); AI labels where required. Print: CMYK, bleed, safe area, proofs; packaging dielines and required information; labelled mockups; physical tests.

**Module 6: Professional practice.** Guidelines in ten areas with AI rules. Agreements covering scope, revisions, fees, ownership, AI use and licences; strategy-led presentations; the problem behind feedback; honest case-study portfolios.

#### 2. Ten questions to test yourself

1. What's the difference between a brand, an identity and a logo?
2. Write the positioning statement template from memory.
3. Why present two or three directions?
4. Name five tests a logo must pass.
5. Why redraw AI logo ideas as vector artwork?
6. What contrast ratio does normal text need?
7. Name four parts of a design image prompt.
8. What are bleed, safe area and a proof?
9. Name six areas of brand guidelines.
10. What should a design agreement say about AI and ownership?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: strategy first, originality, craft, accessibility, honesty and checking rights.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Study great identities** and ask why they work.
- **Keep sketching:** your hand is your most original tool.
- **Next steps at ReactJav:** [Web Design with AI](/courses/web-design-with-ai), [AI Video and Content Creation](/courses/ai-video-and-content-creation) and [Freelancing and Earning with AI Skills](/courses/freelancing-and-earning-with-ai-skills).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: branding and AI rights; strategy and directions; logos and identity systems; AI imagery and editing; applications in social, print and packaging; guidelines and client work.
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
