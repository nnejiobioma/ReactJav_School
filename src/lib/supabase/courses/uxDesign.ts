import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** UX Research and Design in Figma. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const UX_DESIGN_COURSE: Course = {
  id: 'crs_ux_design_63',
  instructor_id: 'usr_instructor_001',
  title: 'UX Research and Design in Figma',
  slug: 'ux-research-and-design-in-figma',
  description: 'Learn to design apps and websites that people find easy and pleasant to use. Understand UX and UI, the design process and usability principles; plan and run user interviews; turn findings into personas, journey maps and clear problem statements; organise content and user flows; sketch and wireframe; build screens in Figma with frames, auto layout and components; apply typography, colour and spacing; prototype and run usability tests; design for accessibility; hand designs to developers; and use AI tools honestly. Follows the redesign of a Lagos restaurant’s ordering app from research to tested prototype, and ends with a capstone case study and a 30-question final test. No coding needed.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Research, design, prototype and test an app screen flow in Figma, and present it as a case study.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'UX Principles & Usability Heuristics',
    'User Interviews',
    'Personas & Journey Maps',
    'Information Architecture & User Flows',
    'Sketching & Wireframing',
    'Figma: Frames, Auto Layout & Components',
    'Typography, Colour & Spacing',
    'Prototyping',
    'Usability Testing',
    'Accessible Design & Developer Handoff',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/ux-research-and-design-in-figma.svg',
  is_published: true,
  created_at: '2027-01-01T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ux_design_63',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_uxd_00',
      course_id: 'crs_ux_design_63',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_uxd_00_00',
          section_id: 'sec_uxd_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Chop Corner running example, Figma, quizzes and the final test.',
          implementation_tip: 'Create your free Figma account before Module 1.',
          content: `### Welcome to UX Research and Design in Figma

Have you ever given up on an app because you couldn't find the button you needed, or because it asked for the same information twice? Somebody designed that experience, and it could have been better. **UX (user experience) designers** make apps, websites and services easy, useful and pleasant to use. They do it by **understanding real people first**, then designing, testing and improving.

This course teaches the whole process from zero, using **Figma**, the design tool most product teams use. You don't need any design experience, drawing skills or coding.

![The UX design process: research to understand people, define the problem, design ideas from sketches to screens, prototype, test with real users, then improve and repeat.](/lesson-images/ux-design/design-process.svg)

#### 1. What you'll be able to do by the end

- Explain the difference between **UX** and **UI**, and apply well-known **usability principles**.
- Plan and run **user interviews** that reveal what people really need.
- Turn research into **personas**, **journey maps** and clear **problem statements**.
- Organise content with **information architecture** and map **user flows**.
- **Sketch** ideas quickly and turn them into **wireframes**.
- Build screens in **Figma** with frames, auto layout and reusable **components**.
- Use **typography, colour and spacing** to make designs clear and attractive.
- Build clickable **prototypes** and run **usability tests**.
- Design for **accessibility**, hand designs to developers and use **AI tools** honestly.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No design or coding experience needed |
| **Length** | About 17 hours: 5 weeks at about 3 to 4 hours a week |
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

**A running example.** If you've taken ReactJav's JavaScript or React courses, you've met **Chop Corner**, a small restaurant in Yaba, Lagos, that sells jollof rice, fried rice, puff-puff and zobo. Their ordering app works, but many customers start an order and give up. The owner, **Mama Tolu**, hires **Ifeoma**, a junior UX designer, to find out why and fix it. You'll follow Ifeoma from the first interview to a tested prototype.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. UX foundations** | UX, UI and the design process; usability principles | About 1 hour 30 minutes |
| **2. Research** | Planning and running interviews; making sense of findings | About 2 hours |
| **3. Structure and sketching** | Information architecture and user flows; sketches and wireframes | About 2 hours |
| **4. Designing in Figma** | Figma basics, auto layout and components; visual design | About 3 hours |
| **5. Prototyping and testing** | Prototypes in Figma; usability testing | About 2 hours 30 minutes |
| **6. Accessibility, handoff and AI** | Accessible design; working with developers and AI tools | About 2 hours |
| **7. Capstone and final test** | Chop Corner's checkout case study, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Module 1 | 2 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 3 to 4 hours |
| **Week 4** | Modules 5 and 6 | 4 hours |
| **Week 5** | The capstone, revision and the final test | 3 to 4 hours |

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

- **A computer** (Windows, Mac, Linux or a Chromebook) with a modern web browser. Figma runs in the browser; a desktop app is also available. A tablet or phone isn't enough for designing, but is useful for viewing prototypes.
- **A free Figma account.** Figma's free **Starter** plan is enough for this course. Some features, such as **Dev Mode** for developers and unlimited team files, need a paid plan. Students and teachers can apply for Figma's free Education plan.
- **Paper and a pen** for sketching, and a phone to record interview notes (with permission).

> **Free route:** Everything in this course can be done with Figma’s free Starter plan, paper and a pen. You never need to buy anything.

#### 6. Related ReactJav courses

- [Web Design with AI](/courses/website-development-with-ai): build the websites you design.
- [React for Beginners](/courses/react-for-beginners): where Chop Corner's app is built in code.
- [AI-Assisted Graphic Design and Branding](/courses/ai-assisted-graphic-design-and-branding): logos, colour and brand identity.
- [Digital Marketing Fundamentals](/courses/digital-marketing-fundamentals): landing pages and how customers find products.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- UX designers make products easy, useful and pleasant by understanding real people first.
- The process: research, define, design, prototype, test and improve, then repeat.
- You’ll use Figma; its free Starter plan is enough for the course.
- The running example is Ifeoma redesigning Chop Corner’s ordering app.

#### Words to know
- **UX (user experience):** how a person feels and gets on when using a product or service.
- **UI (user interface):** the screens, buttons, text and visuals people interact with.
- **Figma:** a browser-based tool for designing and prototyping apps and websites.
- **Prototype:** a clickable model of a design used for testing.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_uxd_00_01',
          section_id: 'sec_uxd_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_pre_1',
              lesson_id: 'les_uxd_00_01',
              question: 'What is the main difference between UX and UI?',
              options: [
                'There is no difference; both words mean colours',
                'UX is the whole experience; UI is the screens people use',
                'UX means writing code; UI means drawing pictures by hand',
                'UX is for phones; UI is only for websites and laptops',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_pre_2',
              lesson_id: 'les_uxd_00_01',
              question: 'Why do UX designers interview users?',
              options: [
                'To understand their needs and problems',
                'To check their spelling and grammar',
                'To sell them the product during the call',
                'To collect their passwords for testing',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_pre_3',
              lesson_id: 'les_uxd_00_01',
              question: 'What is a wireframe?',
              options: [
                'A cable that connects a computer to the internet at the office',
                'A bug list',
                'The finished, polished design that is ready to send for printing',
                'A simple layout of a screen without final colours',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_pre_4',
              lesson_id: 'les_uxd_00_01',
              question: 'What is a prototype used for?',
              options: [
                'Testing a design with users before it is built',
                'Storing every customer’s order details safely in the cloud',
                'Printing the final design on paper for the client to sign',
                'Replacing developers',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_pre_5',
              lesson_id: 'les_uxd_00_01',
              question: 'In Figma, what is a component?',
              options: [
                'A comment left on the canvas by another designer on the team',
                'An image folder',
                'A reusable design element, such as a button',
                'A paid plugin that writes the finished app’s code for you',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_pre_6',
              lesson_id: 'les_uxd_00_01',
              question: 'Roughly how many users does a small usability test often need to find most big problems?',
              options: [
                'Over 1,000',
                'Exactly one',
                'About five',
                'At least 500',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_uxd_pre_7',
              lesson_id: 'les_uxd_00_01',
              question: 'Why does colour contrast matter in design?',
              options: [
                'Font licences',
                'Low contrast makes text hard to read for many people',
                'High contrast makes design files much larger and slower to download',
                'Contrast only matters for printed posters, never for screens',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_uxd_pre_8',
              lesson_id: 'les_uxd_00_01',
              question: 'What should you do with AI-generated “user feedback” in research?',
              options: [
                'Use it to decide everything on its own',
                'Publish it as quotes in your case study',
                'Use it instead of talking to real people',
                'Never treat it as real users’ views',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_01',
      course_id: 'crs_ux_design_63',
      title: 'Module 1: UX foundations',
      position: 2,
      lessons: [
        {
          id: 'les_uxd_01_01',
          section_id: 'sec_uxd_01',
          title: '1.1 What UX design is: UX, UI and the design process',
          type: 'article',
          summary: 'UX versus UI, what good UX means, the Double Diamond and what UX designers do.',
          implementation_tip: 'Find the right problem before designing the solution.',
          content: `### What UX design is: UX, UI and the design process

Mama Tolu shows Ifeoma the numbers from Chop Corner's app: last month, **640 people started an order but only 256 finished** it. That's 40%. *"The food is good,"* she says. *"Why do people give up?"* Ifeoma doesn't guess. Her job is to find out, and that starts with understanding what UX design is.

#### 1. UX and UI

![UX compared with UI. UX covers the whole experience: understanding needs, research, structure, flows and testing. UI covers what people see and touch: layout, buttons, typography, colour and icons. Both are needed.](/lesson-images/ux-design/ux-vs-ui.svg)

- **UX (user experience)** is how a person gets on with a product from start to finish: whether it's useful, easy to use and pleasant, and whether it helps them do what they came to do. UX also includes things outside the screen, such as delivery times and customer service.
- **UI (user interface)** is what people see and interact with: screens, buttons, text, colours and icons.

A beautiful UI with poor UX is like a smart restaurant where the menu is impossible to understand. Good products need both. Many job adverts ask for "UX/UI designers" who can do some of each.

#### 2. Good UX is invisible

When UX is good, people don't notice it; they just get things done. When it's bad, they notice immediately: confusing buttons, surprise costs, forms that lose everything after an error. A common way to judge UX is to ask whether a product is:

- **Useful:** does it solve a real need?
- **Usable:** can people work out how to use it quickly and without mistakes?
- **Accessible:** can people with disabilities use it too? (Module 6.)
- **Desirable:** do people enjoy using it and trust it?

#### 3. The design process

UX designers follow a process that keeps real people at the centre. One popular model, from the UK's Design Council, is the **Double Diamond**:

![The Double Diamond design process in four stages: discover, where you research widely; define, where you narrow down to the real problem; develop, where you explore many ideas; and deliver, where you test and refine the best solution.](/lesson-images/ux-design/double-diamond.svg)

1. **Discover:** research widely to understand people and the situation.
2. **Define:** narrow down to the **real problem** worth solving.
3. **Develop:** explore many possible solutions, sketch and prototype.
4. **Deliver:** test the best ideas with users, refine them and launch.

The first diamond is about **finding the right problem**; the second is about **finding the right solution**. The biggest mistake beginners make is jumping straight to the second diamond: designing screens before understanding the problem.

The process is a **loop**, not a straight line. After launch, designers keep learning from users and improving.

#### 4. What UX designers actually do

A UX designer's week might include interviewing customers, mapping a user journey, sketching ideas with the team, building screens and prototypes in Figma, running a usability test, and explaining decisions to developers and managers. Related roles include **UX researcher**, **UI designer**, **product designer**, **interaction designer** and **content designer**. In small companies one person often does all of these.

#### 5. Your turn

1. Think of an app you find frustrating. Write down three moments where you got stuck.
2. For each moment, say whether it's mainly a UX problem (usefulness, flow, structure) or a UI problem (how it looks, how clear the buttons are), or both.
3. For one app you love, write what makes it feel easy.

#### 6. Learn more

- [Nielsen Norman Group: the definition of user experience](https://www.nngroup.com/articles/definition-user-experience/)
- [Design Council: the Double Diamond](https://www.designcouncil.org.uk/our-resources/the-double-diamond/)`,
          lecture_notes: `#### Key points
- UX is the whole experience; UI is what people see and touch. Products need both.
- Good UX is useful, usable, accessible and desirable, and people barely notice it.
- The Double Diamond: discover, define, develop, deliver. Find the right problem before the right solution.
- Design is a loop: keep learning and improving after launch.

#### Words to know
- **Usability:** how easily people can use something to reach their goal.
- **Double Diamond:** a design process with two stages of widening and narrowing.
- **Product designer:** a designer who works on a digital product across UX and UI.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_uxd_01_02',
          section_id: 'sec_uxd_01',
          title: '1.2 Usability principles: why some designs just work',
          type: 'article',
          summary: 'Nielsen’s ten heuristics, laws of UX, mental models and dark patterns.',
          implementation_tip: 'Experts guess; users show. Heuristics are a starting point.',
          content: `### Usability principles: why some designs just work

Before running any research, Ifeoma uses Chop Corner's app herself, slowly, as if she's never seen it. She checks it against a set of well-known **usability principles**. In ten minutes she has a list of likely problems to explore with real customers. In this lesson you'll learn those principles.

#### 1. Ten usability heuristics

A **heuristic** is a rule of thumb. The most famous set for interface design was written by Jakob Nielsen in the 1990s and is still widely used. Here they are in plain words, with an example from Chop Corner:

| Heuristic | In plain words | Chop Corner example |
|---|---|---|
| 1. Visibility of system status | Always show what's happening | No message after tapping "Pay"; people tap again |
| 2. Match the real world | Use words and ideas people know | Menu says "SKU 104" instead of "Jollof rice" |
| 3. User control and freedom | Make it easy to undo and go back | No way to remove an item from the basket |
| 4. Consistency and standards | Same things look and work the same | "Basket" on one screen, "Cart" on another |
| 5. Error prevention | Stop mistakes before they happen | Lets people order for a time when the shop is closed |
| 6. Recognition rather than recall | Show options; don't make people remember | Asks for the address again instead of offering the saved one |
| 7. Flexibility and efficiency | Shortcuts for regular users | No "order again" button |
| 8. Aesthetic and minimalist design | Remove what doesn't help | Huge banner pushes the menu below the fold |
| 9. Help users recover from errors | Clear, kind error messages | "Error 422" when a phone number is too short |
| 10. Help and documentation | Easy help when needed | No way to ask a question about allergies |

Using the heuristics to inspect a design is called a **heuristic evaluation**. It's quick and cheap, but it doesn't replace testing with real users: experts guess, users show.

#### 2. A few laws of UX

![Four laws of UX: Jakob’s law, people expect your app to work like others they use; Hick’s law, more choices take longer to decide; Fitts’s law, big, close targets are faster to tap; and Miller’s idea, people can hold only a few things in mind at once.](/lesson-images/ux-design/ux-laws.svg)

- **Jakob's law:** people spend most of their time on **other** apps, so they expect yours to work the same way. Put the basket icon where other shopping apps put it.
- **Hick's law:** the more choices you show at once, the longer people take to decide. Group Chop Corner's 40 menu items into a few clear categories.
- **Fitts's law:** big targets that are close to where your thumb already is are faster and easier to tap. Make "Add to basket" large and reachable.
- **Limited working memory:** people can only keep a few things in mind. Don't make them remember a code from one screen to type on the next.

#### 3. Mental models

A **mental model** is what a person *believes* about how something works, based on past experience. Problems happen when the design doesn't match the user's mental model. Many Chop Corner customers expect delivery fees to appear before they reach the payment screen, because that's how other food apps work. When the fee appears at the very end, they feel tricked and leave. Research (Module 2) is how you discover users' mental models instead of guessing them.

#### 4. Dark patterns: what not to do

**Dark patterns** are designs that trick people into doing things they didn't mean to: hidden costs revealed at the last step, pre-ticked boxes for extra items, "confirmshaming" ("No thanks, I don't like saving money"), or making it very hard to cancel. They may raise short-term numbers, but they destroy trust, and many countries' consumer protection laws now treat some of them as illegal. Good UX designers refuse to use them.

#### 5. Your turn

1. Choose an app or website you use often. Check it against the ten heuristics and find at least three problems.
2. For each problem, write which heuristic it breaks and one way to fix it.
3. Find one dark pattern you've met online and describe a fair alternative.

#### 6. Learn more

- [Nielsen Norman Group: 10 usability heuristics for user interface design](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Laws of UX](https://lawsofux.com/): short explanations of common UX laws`,
          lecture_notes: `#### Key points
- Nielsen’s ten heuristics are quick rules of thumb for spotting usability problems.
- A heuristic evaluation is fast and cheap but never replaces testing with real users.
- Jakob’s, Hick’s and Fitts’s laws and limited memory explain why familiar, simple, easy-to-tap designs work.
- Match users’ mental models; research shows what those models are.
- Never use dark patterns; they trick people, harm trust and can break consumer law.

#### Words to know
- **Heuristic:** a rule of thumb.
- **Heuristic evaluation:** inspecting a design against usability principles.
- **Mental model:** what a person believes about how something works.
- **Dark pattern:** a design that tricks people into actions they didn’t intend.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_uxd_01_03',
          section_id: 'sec_uxd_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of UX, UI, the design process and usability principles.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_01',
              lesson_id: 'les_uxd_01_03',
              question: 'Which is part of UX rather than UI?',
              options: [
                'Researching what users need',
                'Drawing a new icon set',
                'Choosing the button colour',
                'Picking a font for headings',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_02',
              lesson_id: 'les_uxd_01_03',
              question: 'In the Double Diamond, what is the first diamond about?',
              options: [
                'Writing the app’s code',
                'Choosing the final colours',
                'Finding the right problem',
                'Launching the product',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_03',
              lesson_id: 'les_uxd_01_03',
              question: 'An app shows “Error 422” when a phone number is too short. Which heuristic does it break?',
              options: [
                'Aesthetic and minimalist design',
                'Help users recover from errors',
                'Help and documentation pages',
                'Flexibility and efficiency of use',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_04',
              lesson_id: 'les_uxd_01_03',
              question: 'What does Hick’s law suggest for a menu of 40 items?',
              options: [
                'Hide the menu completely until the user types a search',
                'Use 40 colours',
                'Show all 40 items on one long page so nothing is ever hidden',
                'Group them into a few clear categories',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_05',
              lesson_id: 'les_uxd_01_03',
              question: 'Which of these is a dark pattern?',
              options: [
                'Asking for consent with an unticked box',
                'Showing the total price on every screen',
                'Letting users remove items from the basket',
                'Revealing a hidden fee at the last step',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_02',
      course_id: 'crs_ux_design_63',
      title: 'Module 2: Research',
      position: 3,
      lessons: [
        {
          id: 'les_uxd_02_01',
          section_id: 'sec_uxd_02',
          title: '2.1 Planning and running user interviews',
          type: 'article',
          summary: 'Research questions, choosing methods, recruiting, consent and asking good questions.',
          implementation_tip: 'Ask about what happened, not what people would do.',
          content: `### Planning and running user interviews

Ifeoma's heuristic review gave her guesses. Now she needs evidence. She decides to talk to Chop Corner's customers: some who order often, and some who started an order and gave up. In this lesson you'll plan research and run interviews that reveal what people really do and need.

#### 1. Start with research questions

Research begins with what **you** need to learn, written as **research questions**. These aren't the questions you ask users; they're the questions your research should answer. Ifeoma's are:

1. Why do people who start an order leave before paying?
2. How do customers decide what to order?
3. What do they expect about delivery fees, times and payment?

#### 2. Choose a method

![A two by two map of research methods. Asking people what they say, with many people: surveys. Asking, with few people: interviews. Watching what people do, with few people: usability tests and observation. Watching, with many people: analytics.](/lesson-images/ux-design/research-methods.svg)

- **Interviews** explain **why**: motivations, frustrations, context.
- **Surveys** show **how many** people feel or do something, but rarely why.
- **Usability tests** show what people **actually do** with a design (Module 5).
- **Analytics** show what thousands of people do, such as where they leave, but not why.

People often **say** one thing and **do** another, so good research combines methods. Ifeoma starts with interviews, because the analytics already show *where* people leave (the delivery and payment screens) but not *why*.

#### 3. Recruit the right people

Talk to people who match your real users. Ifeoma recruits **six** customers: three regular customers and three who abandoned an order in the past month (Mama Tolu has their phone numbers because they started orders, and they agree to be contacted). She offers each a free plate of jollof rice as a thank-you. Five to eight interviews often reveal the main themes for one type of user.

#### 4. Consent and respect

Before every interview:

- Explain who you are, why you're doing research and how long it takes.
- Ask permission to take notes or record, and explain how recordings will be stored and when they'll be deleted.
- Say clearly that there are no wrong answers and they can stop at any time.
- Keep notes **anonymous** in reports ("Participant 3, regular customer"), and store personal data securely.

#### 5. Write a good interview guide

An **interview guide** is a list of topics and open questions, not a rigid script. Good questions are:

![Better interview questions. Instead of leading questions like “Don’t you think the delivery fee is too high?”, ask “Tell me about the last time you ordered food online.” Instead of “Would you use a reorder button?”, ask “What happened the last time you ordered the same meal again?”](/lesson-images/ux-design/good-questions.svg)

- **Open**, not yes/no: "Tell me about..." "Walk me through..."
- **About past behaviour**, not imagined futures. "Would you use...?" gets polite guesses; "What happened last time...?" gets facts.
- **Neutral**, not leading. "Don't you think it's too expensive?" pushes people towards your opinion.
- **Followed by "why?"** gently, and by silence. People often say the most useful thing after a pause.

#### 6. During the interview

- Spend most of the time **listening**. Aim for the participant to talk about 80% of the time.
- Don't explain or defend the design. If they're confused, that's data.
- Write down **exact words** for important moments: *"I got to the end and suddenly there was ₦1,500 extra. I just closed it."*
- Thank them and give the reward promised.

#### 7. Your turn

1. Write three research questions for improving an app or service you know.
2. Write an interview guide with six open questions about past behaviour.
3. Interview one friend or family member for 15 minutes (with permission) and note three exact quotes.

#### 8. Learn more

- [Nielsen Norman Group: User interviews 101](https://www.nngroup.com/articles/user-interviews/)`,
          lecture_notes: `#### Key points
- Start with research questions: what you need to learn.
- Interviews explain why; surveys show how many; usability tests and analytics show what people do.
- Recruit people who match real users; five to eight interviews often reveal the main themes.
- Get informed consent, keep notes anonymous and store data securely.
- Ask open, neutral questions about past behaviour; listen far more than you talk.

#### Words to know
- **Research question:** what your research needs to answer.
- **Participant:** a person taking part in research.
- **Interview guide:** a list of topics and open questions.
- **Leading question:** a question that pushes people towards an answer.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_02_02',
          section_id: 'sec_uxd_02',
          title: '2.2 Making sense of research: affinity maps, personas and journeys',
          type: 'article',
          summary: 'Affinity mapping, personas, journey maps, problem statements and How might we.',
          implementation_tip: 'Count people, not notes.',
          content: `### Making sense of research: affinity maps, personas and journeys

Ifeoma now has six interviews' worth of notes: about 120 observations and quotes. Raw notes don't help anyone decide what to design. In this lesson she turns them into themes, a persona, a journey map and a clear problem statement that the whole team can agree on.

#### 1. Affinity mapping: finding themes

**Affinity mapping** means writing each observation on its own sticky note (paper or digital, for example in FigJam), then grouping similar notes until themes appear.

![An affinity map of Chop Corner research: notes grouped into themes. Surprise costs: five of six participants were surprised by the delivery fee at the end. Hard to find basket: four of six. Wants to reorder favourites: three of six. Payment worries: two of six.](/lesson-images/ux-design/affinity-map.svg)

How Ifeoma does it:

1. Write one fact or quote per note, with the participant number.
2. Put all notes on a wall or board and group the ones that feel related, without naming groups yet.
3. Name each group with a short theme, ideally in the user's voice: *"I didn't know the total until the end."*
4. Count **how many participants** each theme came from.

Her strongest themes: **surprise delivery fees** (5 of 6 people), **a basket that's hard to find and edit** (4 of 6), **wanting to reorder favourites** (3 of 6) and **worry that card payments failed** (2 of 6).

#### 2. Personas

A **persona** is a realistic, research-based description of a key user type. It keeps the team focused on real needs instead of on "what I would like".

![A persona for Chop Corner: Segun, 31, a bank worker in Yaba who orders lunch to the office two or three times a week; goal: lunch at his desk within 40 minutes, and knowing the full price first; frustrations: surprise fees and re-entering his address; quote: “Just tell me the total before I start.”](/lesson-images/ux-design/persona.svg)

Good personas are **based on research**, include **goals and frustrations**, and are short enough to remember. Avoid filling them with irrelevant details (favourite film, star sign) or stereotypes.

#### 3. Journey maps

A **journey map** shows the steps a person goes through to reach a goal, with what they do, think and feel at each step. It shows where the experience breaks down.

![Segun’s journey ordering lunch: open the app, feeling hungry and hopeful; choose food, fine; open the basket, confused because it is hidden; enter the address, annoyed at typing it again; see the delivery fee, surprised and frustrated; pay or give up.](/lesson-images/ux-design/journey-map.svg)

The lowest points (finding the basket, the address and the surprise fee) are the **opportunities** for design.

#### 4. Problem statements and "How might we"

Now Ifeoma writes the problem clearly, using a common format:

> **[User] needs a way to [need] because [insight].**

*"Busy office workers ordering lunch need to know the full price, including delivery, before they choose their food, because surprise fees at checkout make them feel tricked and leave."*

Then she turns the problem into **"How might we..."** questions that invite ideas without fixing on one solution:

- How might we show the full price early?
- How might we make the basket always visible and easy to edit?
- How might we help regular customers reorder in one tap?

#### 5. Your turn

1. Take notes from your interview in Lesson 2.1 and do a small affinity map.
2. Write a short persona from it.
3. Write one problem statement and three "How might we" questions.

#### 6. Learn more

- [Nielsen Norman Group: affinity diagramming](https://www.nngroup.com/articles/affinity-diagram/)
- [Nielsen Norman Group: personas](https://www.nngroup.com/articles/persona/)
- [Nielsen Norman Group: journey mapping 101](https://www.nngroup.com/articles/journey-mapping-101/)`,
          lecture_notes: `#### Key points
- Affinity mapping groups single observations into themes; count participants, not notes.
- Personas are short, research-based descriptions of key users with goals and frustrations.
- Journey maps show steps, thoughts and feelings; the low points are design opportunities.
- Problem statement: [user] needs a way to [need] because [insight].
- “How might we” questions open up ideas without fixing on one solution.

#### Words to know
- **Affinity map:** grouped notes that reveal themes.
- **Journey map:** a picture of a person’s steps and feelings towards a goal.
- **Insight:** a deeper understanding of why people behave as they do.
- **How might we:** a question that turns a problem into a design challenge.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_02_03',
          section_id: 'sec_uxd_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of research methods, interviews and synthesis.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_06',
              lesson_id: 'les_uxd_02_03',
              question: 'Which method best explains why people leave at the payment screen?',
              options: [
                'Changing the button colour to see',
                'Counting how many people left',
                'A survey asking for star ratings',
                'Interviews with people who left',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_07',
              lesson_id: 'les_uxd_02_03',
              question: 'Which is the best interview question?',
              options: [
                '“Tell me about the last time you ordered lunch.”',
                '“Do you like our app?”',
                '“Would you use a reorder button if we added one to the basket?”',
                '“Don’t you think the delivery fee is far too high for lunch?”',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_08',
              lesson_id: 'les_uxd_02_03',
              question: 'What should happen before you record an interview?',
              options: [
                'Record secretly so they act natural',
                'Nothing, if the notes are anonymous',
                'Pay them double to allow it',
                'Ask the participant’s permission',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_09',
              lesson_id: 'les_uxd_02_03',
              question: 'In affinity mapping, why count participants rather than notes?',
              options: [
                'Affinity maps never include any numbers',
                'One talkative person can fill many notes',
                'Counting notes takes too long to finish',
                'Notes are always less accurate than people',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_10',
              lesson_id: 'les_uxd_02_03',
              question: 'Which is a well-written problem statement?',
              options: [
                'Users are lazy and don’t read anything on the screen',
                'Copy our competitor',
                'Office workers need the full price early because surprise fees make them leave',
                'We need a new orange checkout button with rounded corners and a bigger font so people notice it',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_11',
              lesson_id: 'les_uxd_02_03',
              question: 'What is a journey map mainly used to show?',
              options: [
                'The delivery rider’s route on a map',
                'Every line of code in the app',
                'Where the experience breaks down',
                'The company’s organisation chart',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_03',
      course_id: 'crs_ux_design_63',
      title: 'Module 3: Structure and sketching',
      position: 4,
      lessons: [
        {
          id: 'les_uxd_03_01',
          section_id: 'sec_uxd_03',
          title: '3.1 Information architecture and user flows',
          type: 'article',
          summary: 'Organising content, sitemaps, card sorting and mapping user flows.',
          implementation_tip: 'Use the words your users use.',
          content: `### Information architecture and user flows

Chop Corner's menu has 40 items in one long list, and the basket is hidden behind a tiny icon. Before drawing any screens, Ifeoma decides **how the content is organised** and **which steps people take**. That's information architecture and user flows.

#### 1. Information architecture

**Information architecture (IA)** is how content is organised, labelled and connected so people can find what they need. Good IA uses **the users' words** and **groups that make sense to them**, not to the business.

![A simple sitemap for the redesigned Chop Corner app: Home leads to Menu, Basket, Orders and Account. Menu has three categories: rice dishes, soups and swallow, and drinks. Orders includes Reorder favourites.](/lesson-images/ux-design/sitemap.svg)

A **sitemap** (or app map) shows the main sections and how they connect. Ifeoma's new structure groups the menu into four categories customers named in interviews, and gives the basket and past orders their own clear places.

#### 2. Card sorting

How do you know which groups make sense to users? Ask them. In a **card sort**, participants sort cards (one per menu item or page) into groups that make sense to them, and name the groups. In an **open** card sort they create the groups; in a **closed** card sort they use groups you provide. Ifeoma runs a quick open card sort with eight customers using paper cards. Most put puff-puff and chin-chin together under "Snacks", and most expect zobo and Chapman under "Drinks".

#### 3. User flows

A **user flow** is the path a person takes through screens and decisions to complete one task. Mapping flows shows unnecessary steps and dead ends before you design.

![The new checkout flow for Chop Corner: choose food with the delivery fee shown on the menu, review the basket with the full total, confirm the saved address, choose payment, and see the order confirmed with a delivery time.](/lesson-images/ux-design/user-flow.svg)

Ifeoma maps the **old** flow first: 8 screens, the delivery fee shown on screen 7, and the address typed in full every time. Then she designs a **new** flow of 5 steps that answers her "How might we" questions: the delivery fee appears from the start, the basket shows the full total, and saved addresses are offered automatically.

#### 4. Flow tips

- **One task per flow**, such as "order lunch" or "reorder a favourite".
- Include **decisions** (Is the shop open? Is the address in the delivery area?) and **error paths** (What if payment fails?).
- Ask: can any step be removed, combined or done automatically?
- A **wireflow** combines a flow with small screen sketches; it's useful for apps.

#### 5. Your turn

1. Draw a sitemap for an app or website you know, then improve it.
2. Do a five-minute card sort with a friend using ten items from a menu or shop.
3. Map the user flow for one task, count the steps and find one to remove.

#### 6. Learn more

- [Nielsen Norman Group: card sorting](https://www.nngroup.com/articles/card-sorting-definition/)
- [Nielsen Norman Group: wireflows](https://www.nngroup.com/articles/wireflows/)`,
          lecture_notes: `#### Key points
- Information architecture organises and labels content so people can find it, in their own words.
- A sitemap shows main sections and connections.
- Card sorting reveals how users group things; open sorts create groups, closed sorts use given ones.
- User flows map the steps and decisions for one task; remove, combine or automate steps.
- Include error paths and decisions; wireflows combine flows with screen sketches.

#### Words to know
- **Information architecture (IA):** how content is organised, labelled and connected.
- **Sitemap:** a diagram of an app’s or site’s structure.
- **Card sort:** a research method where users group items.
- **User flow:** the path through screens to finish a task.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_03_02',
          section_id: 'sec_uxd_03',
          title: '3.2 Sketching and wireframes',
          type: 'article',
          summary: 'Why sketch first, Crazy 8s, levels of fidelity, wireframes and mobile first.',
          implementation_tip: 'Use real content, never placeholder text.',
          content: `### Sketching and wireframes

Ifeoma is tempted to open Figma and start making things look nice. Instead she grabs paper. Sketching lets her try ten ideas in the time it takes to perfect one screen, and nobody feels bad throwing a sketch away. In this lesson you'll go from rough sketches to clear wireframes.

#### 1. Why sketch first

- **Speed:** a sketch takes seconds; you can explore many ideas.
- **Focus:** without colours and fonts, everyone discusses structure and flow, not taste.
- **Low cost of change:** it's easy to say "that doesn't work" about a pencil drawing.

You don't need drawing skills. Boxes, lines and squiggles for text are enough.

#### 2. Crazy 8s

A popular sketching exercise is **Crazy 8s**: fold a sheet of paper into eight panels and sketch eight different ideas for one screen in **eight minutes**. The time limit pushes past the first obvious idea. Ifeoma does Crazy 8s for the basket screen, then shares them with Mama Tolu and the developer, and they vote on the strongest parts of each.

#### 3. Fidelity: low, mid and high

![Three levels of design fidelity: low-fidelity sketches on paper to explore ideas quickly; mid-fidelity wireframes in grey boxes to agree layout and content; high-fidelity designs with real colours, fonts and images to test and hand over.](/lesson-images/ux-design/fidelity.svg)

- **Low fidelity:** quick sketches, on paper or a whiteboard. For exploring.
- **Mid fidelity:** **wireframes**: clean, grey-box layouts with real headings and labels, but no final colours or images. For agreeing structure and content.
- **High fidelity:** real colours, fonts, images and icons, looking like the finished product. For final testing and handover.

#### 4. What a wireframe shows

![A mid-fidelity wireframe of Chop Corner’s new basket screen: a header with Back and Basket, a delivery bar showing the fee and time, item rows with plus and minus buttons, a total section with subtotal, delivery fee and total, and a large Checkout button at the bottom.](/lesson-images/ux-design/wireframe.svg)

A wireframe answers: what's on this screen, in what order, and what can people do? Use **real content**, not "Lorem ipsum" placeholder text: real labels reveal problems, such as a product name too long for its box.

Notice how the wireframe answers the research: the delivery fee and total appear **on the basket screen**, not at the end. (Jollof rice is ₦1,500 a plate and zobo ₦1,200, so 2 jollof + 1 zobo = ₦4,200, plus ₦1,000 delivery = ₦5,200.)

#### 5. Mobile first

Most Chop Corner customers order on phones, so Ifeoma designs for a **phone screen first**, then adapts for larger screens. Designing for the smallest screen forces you to decide what really matters. Keep main actions within easy reach of the thumb, usually in the lower part of the screen.

#### 6. Your turn

1. Do Crazy 8s for one screen of an app you'd like to improve.
2. Pick the best ideas and draw a cleaner wireframe on paper with real words.
3. Check your wireframe against the heuristics in Lesson 1.2.

#### 7. Learn more

- [Nielsen Norman Group: wireflows](https://www.nngroup.com/articles/wireflows/): combining wireframes and flows
- [GOV.UK Design System](https://design-system.service.gov.uk/): real examples of clear, simple screens and patterns`,
          lecture_notes: `#### Key points
- Sketch first: it’s fast, focuses on structure and makes ideas easy to change.
- Crazy 8s: eight ideas in eight minutes pushes past the first idea.
- Low fidelity explores, mid fidelity (wireframes) agrees structure, high fidelity tests and hands over.
- Wireframes use real content, not placeholder text.
- Design mobile first and keep main actions within thumb reach.

#### Words to know
- **Fidelity:** how detailed and realistic a design is.
- **Wireframe:** a simple grey-box layout of a screen.
- **Crazy 8s:** a fast sketching exercise.
- **Mobile first:** designing for small screens before large ones.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_03_03',
          section_id: 'sec_uxd_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of information architecture, flows, sketches and wireframes.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_12',
              lesson_id: 'les_uxd_03_03',
              question: 'What is information architecture about?',
              options: [
                'Choosing the server and database that host the app for the business',
                'Designing the shop’s building, kitchen and seating area',
                'Picking the logo',
                'Organising and labelling content so people can find it',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_13',
              lesson_id: 'les_uxd_03_03',
              question: 'In an open card sort, what do participants do?',
              options: [
                'Rate each screen from one to five',
                'Create and name their own groups',
                'Sort cards into groups you’ve named',
                'Vote for their favourite colour',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_14',
              lesson_id: 'les_uxd_03_03',
              question: 'What is a user flow?',
              options: [
                'The speed at which the app loads',
                'A chart of how many users joined each month',
                'The steps someone takes to finish one task',
                'A list of all users’ email addresses',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_15',
              lesson_id: 'les_uxd_03_03',
              question: 'Why sketch on paper before using Figma?',
              options: [
                'Ideas are fast and cheap to change',
                'Paper sketches are needed for handoff',
                'Clients only accept pencil drawings',
                'Figma can’t open until you sketch',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_16',
              lesson_id: 'les_uxd_03_03',
              question: 'What should a mid-fidelity wireframe include?',
              options: [
                'Real labels and layout, without final colours',
                'Only “Lorem ipsum” placeholder text in every box',
                'The database design',
                'Final photos, brand colours and every animation, ready to ship',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_17',
              lesson_id: 'les_uxd_03_03',
              question: 'Two plates of jollof (₦1,500 each) and one zobo (₦1,200) with ₦1,000 delivery. What total should the basket show?',
              options: [
                '₦6,200',
                '₦5,200',
                '₦4,200',
                '₦3,700',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_04',
      course_id: 'crs_ux_design_63',
      title: 'Module 4: Designing in Figma',
      position: 5,
      lessons: [
        {
          id: 'les_uxd_04_01',
          section_id: 'sec_uxd_04',
          title: '4.1 Figma basics: frames, auto layout and components',
          type: 'article',
          summary: 'Frames, layers, auto layout, constraints, components, instances and variants.',
          implementation_tip: 'Name every layer you’ll keep.',
          content: `### Figma basics: frames, auto layout and components

The wireframe is agreed. Now Ifeoma builds it properly in **Figma**. In this lesson you'll learn the handful of Figma features that do most of the work: frames, shapes and text, auto layout, constraints and components.

#### 1. Getting started

1. Go to figma.com, create a free account and choose the **Starter** plan.
2. Create a new **design file**. You'll see the **canvas** in the middle, **layers** on the left and **properties** on the right.
3. Figma saves automatically, keeps a **version history** and lets others view or comment on your file through a link you control.

#### 2. Frames

A **frame** is a container, usually a screen. Press **F** (or choose the Frame tool) and pick a preset size from the right panel, such as a common phone size. Everything for one screen goes inside its frame. Frames can contain other frames, which is how you build sections, cards and buttons.

#### 3. Shapes, text and layers

- **R** draws rectangles, **O** ellipses, **T** text.
- Every object appears in the **layers** panel. **Name your layers** ("Checkout button", not "Rectangle 47"); it saves time later and helps developers.
- Group related layers, and keep the layer order tidy.

#### 4. Auto layout

**Auto layout** makes frames arrange their contents automatically, like a real app: in a row or column, with set spacing and padding. When text changes, the frame grows or shrinks to fit.

![Auto layout in Figma: a button frame with 16 pixels of padding left and right, 12 top and bottom, containing an icon and a label with 8 pixels between them. When the label changes from Pay to Pay 5,200 naira, the button grows to fit.](/lesson-images/ux-design/auto-layout.svg)

Select objects and press **Shift + A** to add auto layout. Then set:

- **Direction:** horizontal or vertical.
- **Gap:** the space between items (for example 8 px).
- **Padding:** the space inside the frame's edges (for example 16 px).
- **Resizing:** "hug contents" (shrink to fit) or "fill container" (stretch to the parent's width).

Ifeoma builds the basket list as a vertical auto layout of item rows. Adding a new item pushes the totals down automatically, just like the real app.

#### 5. Constraints

**Constraints** tell objects how to behave when their frame resizes: stay pinned to the left, stay centred, or stretch. They matter when the same design has to work on a small phone and a larger one.

#### 6. Components and instances

A **component** is a reusable element, such as a button, a menu item card or a navigation bar. You create the **main component** once; every copy is an **instance**. Change the main component, and every instance updates.

![How components work: one main button component and four instances of it on different screens. Changing the main component’s colour or corner radius updates every instance at once; instances can still have their own label text.](/lesson-images/ux-design/components.svg)

- Select a design and press **Ctrl + Alt + K** (Windows) or **Cmd + Option + K** (Mac) to make it a component.
- Instances can **override** some properties, such as the label text, without breaking the link.
- **Variants** group related versions of one component, for example a button that's primary or secondary, and default, pressed or disabled.

Components keep designs **consistent** (Heuristic 4) and save hours. A collection of components, styles and rules is the start of a **design system**.

#### 7. Learning from others

The **Figma Community** has free UI kits and templates, including official kits for Apple's and Google's design systems. Studying them is a great way to learn, but don't present someone else's work as yours in a portfolio.

#### 8. Your turn

1. Create a phone frame and rebuild your paper wireframe from Lesson 3.2.
2. Build a button with auto layout and check it grows when the label changes.
3. Turn the button into a component, use four instances, then change the main component's colour.

#### 9. Learn more

- [Figma Learn: help centre](https://help.figma.com/hc/en-us)
- [Figma Learn: frames](https://help.figma.com/hc/en-us/articles/360041539473)
- [Figma Learn: guide to auto layout](https://help.figma.com/hc/en-us/articles/360040451373)
- [Figma Learn: constraints](https://help.figma.com/hc/en-us/articles/360039957734)
- [Figma Learn: guide to components](https://help.figma.com/hc/en-us/articles/360038662654)
- [Figma Community](https://www.figma.com/community): free kits and templates
- [Figma plans and pricing](https://www.figma.com/pricing/)`,
          lecture_notes: `#### Key points
- Frames are containers, usually screens; name your layers clearly.
- Auto layout arranges contents in rows or columns with set gap and padding, and resizes with content.
- Constraints control how objects behave when a frame resizes.
- Components are reusable; instances update when the main component changes; variants group versions.
- Use community kits to learn, but don’t present others’ work as yours.

#### Words to know
- **Frame:** a container in Figma, often a screen.
- **Auto layout:** automatic arrangement and resizing of a frame’s contents.
- **Component / instance:** a reusable element and a copy of it.
- **Variant:** one version of a component, such as a disabled button.
- **Design system:** a shared set of components, styles and rules.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_04_02',
          section_id: 'sec_uxd_04',
          title: '4.2 Visual design: typography, colour, spacing and hierarchy',
          type: 'article',
          summary: 'Hierarchy, type scales, the 8-point grid, colour, images and platform patterns.',
          implementation_tip: 'Blur your eyes: the main thing should still stand out.',
          content: `### Visual design: typography, colour, spacing and hierarchy

Ifeoma's grey screens work, but they look unfinished, and some parts compete for attention. Visual design isn't decoration: it guides the eye to what matters, makes text easy to read and builds trust. In this lesson you'll learn simple rules that make screens look professional.

#### 1. Visual hierarchy

**Hierarchy** shows what's most important. People should see, in order: where am I, what's the main thing here, what can I do next? You create hierarchy with **size, weight, colour, position and space**.

![Visual hierarchy on the basket screen: the total price is the largest and boldest text, the Checkout button is the only bright green element, item names are medium, and helper text like delivery time is smaller and grey.](/lesson-images/ux-design/hierarchy.svg)

A quick test: blur your eyes or step back. Can you still tell what the main thing and the main action are?

#### 2. Typography

- **Use one or two typefaces.** One clear sans-serif font is enough for most apps. Many apps use the phone's system font.
- **Make body text readable**: around **16 px** on mobile is a common starting point, with comfortable line spacing (about 1.4 to 1.6 times the font size).
- **Use a type scale**: a small set of sizes (for example 12, 14, 16, 20, 24, 32) instead of random sizes.
- **Use weight for emphasis** (regular, medium, bold) rather than lots of sizes or colours.
- **Left-align body text** in left-to-right languages; centred paragraphs are hard to read.
- Save your text settings as **text styles** in Figma so every screen stays consistent.

#### 3. Spacing and the 8-point grid

Consistent spacing makes designs calm and orderly. Many teams use an **8-point grid**: all spacing and sizes are multiples of 8 (8, 16, 24, 32...), with 4 for small adjustments. Related things sit **closer together**; unrelated things sit **further apart**. This idea, **proximity**, is how people see groups without needing lines or boxes.

#### 4. Colour

- **Start with neutrals** (white, greys, near-black text), then add **one main brand colour** and maybe one accent. A common guide is roughly 60% neutral background, 30% secondary colour and 10% accent.
- **Use colour with meaning and consistency**: if green means "go" (the main action), don't also use green for decoration.
- **Use standard meanings**: red for errors, amber for warnings, green for success, **always with text or an icon too**, never colour alone (Module 6).
- **Check contrast.** Text must stand out clearly from its background (Module 6 explains the exact ratios). Free tools such as WebAIM's contrast checker help.

#### 5. Images and icons

Use real, good-quality photos of the actual food (not stock photos of dishes Chop Corner doesn't sell). Use one consistent icon style, and pair unfamiliar icons with text labels: a heart might mean "favourite" or "like".

#### 6. Consistency with platforms

Apple's **Human Interface Guidelines** and Google's **Material Design** describe how iPhone and Android apps usually look and behave. Following their patterns (such as where the back button sits) makes apps feel familiar (Jakob's law).

#### 7. Your turn

1. Turn your wireframe into a high-fidelity screen with one typeface, a type scale and an 8-point spacing system.
2. Choose a neutral palette plus one main colour; use it only for the main action.
3. Do the blur test: is the main thing and the main action obvious?

#### 8. Learn more

- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Material Design (Google)](https://m3.material.io/)
- [WebAIM: contrast checker](https://webaim.org/resources/contrastchecker/)
- [GOV.UK Design System](https://design-system.service.gov.uk/): clear, accessible typography and spacing`,
          lecture_notes: `#### Key points
- Hierarchy shows what matters first, using size, weight, colour, position and space.
- Use one or two typefaces, readable body text (about 16 px on mobile), a type scale and text styles.
- Use an 8-point spacing grid; put related things closer together.
- Start with neutrals, one main colour, consistent meanings, and never colour alone.
- Use real images, a consistent icon style, labels for unclear icons and familiar platform patterns.

#### Words to know
- **Visual hierarchy:** the order in which people notice things.
- **Type scale:** a fixed set of text sizes.
- **8-point grid:** spacing based on multiples of 8.
- **Proximity:** placing related things close together so they read as a group.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_04_03',
          section_id: 'sec_uxd_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Figma and visual design.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_18',
              lesson_id: 'les_uxd_04_03',
              question: 'In Figma, what is a frame usually used for?',
              options: [
                'A paid feature for exporting code',
                'A container such as a phone screen',
                'A photo filter for product images',
                'A comment thread between designers',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_19',
              lesson_id: 'les_uxd_04_03',
              question: 'What does auto layout do?',
              options: [
                'Arranges contents with set spacing and resizes to fit',
                'Translates text',
                'Picks colours and fonts for the whole design',
                'Writes the app’s code automatically and sends it to the developers',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_20',
              lesson_id: 'les_uxd_04_03',
              question: 'You change the colour of a main component. What happens to its instances?',
              options: [
                'They turn grey until you approve them',
                'Nothing; each must be changed by hand',
                'They all update to match',
                'They are deleted from the file',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_21',
              lesson_id: 'les_uxd_04_03',
              question: 'What is a variant in Figma?',
              options: [
                'A font plugin',
                'A different user’s view of the same canvas',
                'A backup copy of the whole file that Figma makes each night automatically',
                'One version of a component, such as disabled',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_22',
              lesson_id: 'les_uxd_04_03',
              question: 'Which spacing values fit an 8-point grid?',
              options: [
                '3, 9, 12 and 30',
                '7, 13, 19 and 27',
                '5, 10, 15 and 20',
                '8, 16, 24 and 32',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_23',
              lesson_id: 'les_uxd_04_03',
              question: 'How should a design use its main brand colour?',
              options: [
                'Mainly for the primary action, consistently',
                'On every element, so the brand feels as strong as possible everywhere',
                'Only in the logo and nowhere else on any screen',
                'Randomly',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_05',
      course_id: 'crs_ux_design_63',
      title: 'Module 5: Prototyping and testing',
      position: 6,
      lessons: [
        {
          id: 'les_uxd_05_01',
          section_id: 'sec_uxd_05',
          title: '5.1 Prototyping in Figma',
          type: 'article',
          summary: 'Connections, triggers and actions, realistic content, and designing every state.',
          implementation_tip: 'Design the error state before you need it.',
          content: `### Prototyping in Figma

Ifeoma has five high-fidelity screens for the new checkout. Before any developer writes code, she wants to watch real customers try them. A **prototype** makes the static screens clickable, so people can tap through them as if the app were real.

#### 1. What a prototype is (and isn't)

A prototype is a **model** of the product for learning, not the product itself. It only needs to work for the tasks you're testing. Prototypes can be low fidelity (paper screens a researcher swaps by hand) or high fidelity (clickable Figma screens on a phone). The earlier you test, the cheaper changes are: moving a button in Figma takes a minute; changing a finished app can take days.

#### 2. Building a prototype in Figma

![A Figma prototype connecting five screens: tapping Add to basket on the menu goes to the basket; tapping Checkout goes to the address screen; tapping Use this address goes to payment; tapping Pay goes to the confirmation screen.](/lesson-images/ux-design/prototype-links.svg)

1. Switch to the **Prototype** tab in the right panel.
2. Select a button, then drag the small circle that appears onto the screen it should open. That's a **connection**.
3. Choose the **trigger** (for example "On tap") and the **action** (for example "Navigate to"), plus an **animation** (instant, dissolve, slide in, or **Smart animate**, which animates matching layers between screens).
4. Set the **starting point** (flow) so the prototype opens on the right screen.
5. Click **Present** to try it. Share the prototype link, or open it in the **Figma mobile app** to test on a real phone.

#### 3. Make it realistic enough

- Use **real content and prices** (₦1,500 jollof, ₦5,200 total), so people react naturally.
- Include the screens needed for the **tasks** you'll test, plus obvious "back" paths.
- Add **overlays** for things like a "remove item?" confirmation.
- Don't build everything; mark unbuilt areas so testers aren't confused, or simply guide them back.

#### 4. States and edge cases

Real apps have more than the "happy path". Ifeoma designs and links a few key **states**:

![Key states for the basket screen: empty basket with a link back to the menu; loading while totals update; error when payment fails, with a clear message and a retry button; and success with the order number and delivery time.](/lesson-images/ux-design/states.svg)

The error state answers a real worry from research: two participants feared their card was charged when payment failed. The message says clearly that they weren't.

#### 5. Your turn

1. Connect your high-fidelity screens into a clickable prototype for one task.
2. Add an empty state and an error state.
3. Present it on your phone through the Figma mobile app or the shared link.

#### 6. Learn more

- [Figma Learn: guide to prototyping](https://help.figma.com/hc/en-us/articles/360040314193)`,
          lecture_notes: `#### Key points
- A prototype is a clickable model for learning; test early, when changes are cheap.
- In Figma, connections link a trigger (on tap) to an action (navigate to), with an animation.
- Set a starting point, present it, and test on a real phone.
- Use real content and build enough for the tasks you’ll test.
- Design empty, loading, error and success states, not just the happy path.

#### Words to know
- **Connection:** a link from a layer to another screen in a prototype.
- **Trigger / action:** what the user does, and what happens.
- **Smart animate:** Figma animation between matching layers.
- **Edge case:** an unusual situation, such as an empty basket or failed payment.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_05_02',
          section_id: 'sec_uxd_05',
          title: '5.2 Usability testing: watching people use your design',
          type: 'article',
          summary: 'Planning tests, think-aloud, results, prioritising problems and iterating.',
          implementation_tip: 'Don’t help, don’t explain, don’t defend.',
          content: `### Usability testing: watching people use your design

Ifeoma's prototype looks good to her and to Mama Tolu. That means almost nothing: they know how it's meant to work. Only people who don't can show whether it's really easy. In a **usability test**, real users try real tasks while you watch.

#### 1. Plan the test

- **Goal:** can customers order lunch quickly and understand the total before paying?
- **Participants:** about **five** people who match the persona. Nielsen Norman Group's research suggests a small round of about five users finds most of the major usability problems; fix them, then test again with five more.
- **Tasks:** realistic scenarios, not instructions. Write *"You're at work and want lunch for yourself under ₦6,000. Order it to your office."* rather than *"Tap Add, then tap Checkout."*
- **Measures:** whether they **complete** the task, how **long** it takes, where they **hesitate or make errors**, and what they **say**.

#### 2. Run the test

![A usability test session in six steps: welcome and consent, explain that you are testing the design not them, give the first task, watch and listen as they think aloud, ask follow-up questions, then thank them.](/lesson-images/ux-design/test-session.svg)

- Ask participants to **think aloud**: say what they're looking for, thinking and feeling as they go.
- **Don't help.** If they're stuck, ask "What would you do if I weren't here?" Every hesitation is useful data.
- **Note exact quotes and moments**: *"Where's the total? Oh, there it is."*
- Tests can be **moderated** (you're there, in person or on a video call) or **unmoderated** (people record themselves using a testing tool). Moderated tests are easier for beginners.

#### 3. Results: before and after

Ifeoma tested the **old** app and her **new** prototype with five different participants each, using the same task.

![Usability test results: with the old app, 2 of 5 participants completed the lunch order without help, 40 percent, taking 3 minutes 40 seconds on average; with the new prototype, 5 of 5 completed it, 100 percent, in 1 minute 50 seconds on average.](/lesson-images/ux-design/test-results.svg)

| | Old app | New prototype |
|---|---|---|
| Completed without help | 2 of 5 (40%) | 5 of 5 (100%) |
| Average time | 3 min 40 s | 1 min 50 s (half the time) |
| Surprised by the delivery fee | 4 of 5 | 0 of 5 |
| Couldn't find the basket | 3 of 5 | 0 of 5 |
| New problem found | | 2 of 5 found the "−" buttons too small |

With five people, these numbers aren't precise statistics, but the pattern is clear and matches the interviews. The test also found a **new** problem: two participants struggled to tap the small "−" buttons. That goes on the list for the next version.

#### 4. Prioritise what to fix

Rate each problem by **how many people it affected** and **how badly** (did it stop them, slow them or just annoy them?). Fix the serious, common problems first. Then change the design and **test again**. Usability testing is a loop, not a one-off check.

#### 5. Your turn

1. Write a test plan: goal, participant description and three task scenarios.
2. Test your prototype with three friends or family members, using think-aloud.
3. List the problems you saw, rate them, and make one improvement.

#### 6. Learn more

- [Nielsen Norman Group: why you only need to test with 5 users](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)
- [Nielsen Norman Group: thinking aloud](https://www.nngroup.com/articles/thinking-aloud-the-1-usability-tool/)`,
          lecture_notes: `#### Key points
- Usability tests watch real users try realistic tasks; designers can’t judge their own designs.
- About five matching participants per round find most major problems; fix, then test again.
- Write scenarios, not instructions; ask people to think aloud; don’t help or defend.
- Measure completion, time, errors and quotes; small samples show patterns, not precise statistics.
- Prioritise by how many people a problem affected and how badly, then iterate.

#### Words to know
- **Usability test:** watching users try tasks with a design.
- **Think-aloud:** users say what they’re thinking as they work.
- **Task success rate:** the share of participants who complete a task.
- **Moderated / unmoderated:** with or without a facilitator present.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_05_03',
          section_id: 'sec_uxd_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of prototyping and usability testing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_24',
              lesson_id: 'les_uxd_05_03',
              question: 'Why test a prototype before developers build the app?',
              options: [
                'Prototypes are required by app stores',
                'Developers refuse to build untested designs',
                'Changes are much cheaper before code exists',
                'It makes the app download faster',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_25',
              lesson_id: 'les_uxd_05_03',
              question: 'In a Figma prototype, what is a trigger?',
              options: [
                'Version history',
                'The next screen that opens when the prototype moves on',
                'The colour of the layer that is currently selected',
                'What the user does, such as tapping',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_26',
              lesson_id: 'les_uxd_05_03',
              question: 'Which is a good usability test task?',
              options: [
                '“You want lunch under ₦6,000. Order it to your office.”',
                '“Do you like the colours on this screen?”',
                '“Rate our brand.”',
                '“Tap Add, then tap Checkout, then tap Pay, and tell me when you’re done.”',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_27',
              lesson_id: 'les_uxd_05_03',
              question: 'A participant is stuck. What should you do?',
              options: [
                'End the session',
                'Ask what they would do if you weren’t there',
                'Explain how the design is meant to work',
                'Show them exactly where to tap straight away so the session keeps moving',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_28',
              lesson_id: 'les_uxd_05_03',
              question: '4 of 5 participants were surprised by the fee; 1 of 5 disliked a font. What should be fixed first?',
              options: [
                'The font',
                'The surprise fee',
                'Both are equal',
                'Neither; test 500 people first',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_29',
              lesson_id: 'les_uxd_05_03',
              question: 'Why design an error state for failed payments?',
              options: [
                'Because error states are prettier than success screens',
                'To hide the problem from the customer',
                'To tell users clearly what happened and what to do',
                'So developers have more screens to build',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_06',
      course_id: 'crs_ux_design_63',
      title: 'Module 6: Accessibility, handoff and AI',
      position: 7,
      lessons: [
        {
          id: 'les_uxd_06_01',
          section_id: 'sec_uxd_06',
          title: '6.1 Designing for accessibility',
          type: 'article',
          summary: 'WCAG and POUR, contrast, colour, touch targets, labels, errors and testing with assistive technology.',
          implementation_tip: 'Never rely on colour alone.',
          content: `### Designing for accessibility

About one in six people worldwide lives with a significant disability, according to the World Health Organization, and many more have temporary or situational difficulties: a broken arm, bright sunlight on a screen, a noisy bus. **Accessible design** makes products usable by as many people as possible. It's also good design for everyone, and in many countries it's a legal requirement for some organisations.

#### 1. WCAG

The **Web Content Accessibility Guidelines (WCAG)**, published by the W3C, are the international standard. Version **2.2** is current. Most organisations aim for **level AA**. WCAG is organised around four principles, often remembered as **POUR**:

![The four principles of accessibility, POUR: perceivable, people can see or hear the content; operable, people can use it with touch, keyboard or voice; understandable, content and controls are clear; and robust, it works with assistive technologies such as screen readers.](/lesson-images/ux-design/pour.svg)

#### 2. What designers can do

- **Colour contrast.** WCAG AA asks for a contrast ratio of at least **4.5 to 1** for normal text and **3 to 1** for large text, and 3 to 1 for important parts of controls such as button outlines and icons. Check every colour pair with a contrast checker.
- **Never rely on colour alone.** Error fields need an icon and a message, not just a red border. About 1 in 12 men has some form of colour vision deficiency.
- **Touch targets.** WCAG 2.2 AA sets a minimum target size of **24 × 24 CSS pixels** (with some exceptions). Platform guidelines recommend more: Apple suggests about **44 × 44 points** and Google's Material Design about **48 × 48 dp**. Ifeoma enlarges the "−" buttons to 48 × 48.
- **Readable text** that can grow: support larger text settings without breaking layouts.
- **Clear labels** on every form field, kept visible (not only placeholder text that disappears).
- **Helpful errors** that say what went wrong and how to fix it.
- **Text alternatives** for meaningful images and icons, so screen readers can describe them. Note them in your designs for developers.
- **Logical order** for reading and keyboard focus, and visible focus outlines.
- **Motion with care:** avoid flashing content and respect users who turn on "reduce motion".

![An accessible error message on the address form: the phone number field has a visible label, a red border plus a warning icon, and the message “Enter an 11-digit phone number, for example 0803 123 4567”, instead of colour alone.](/lesson-images/ux-design/error-field.svg)

#### 3. Test with assistive technology

Try your designs (or the built app) with a phone's **screen reader** (VoiceOver on iPhone, TalkBack on Android), with large text turned on, and in bright light. Best of all, include disabled people in your usability tests and pay them fairly for their time.

#### 4. Your turn

1. Check every text and background colour pair in your design with a contrast checker; fix any that fail AA.
2. Measure your touch targets; make sure the main ones are at least 44 to 48 px.
3. Redesign one form error so it doesn't rely on colour alone.

#### 5. Learn more

- [W3C: introduction to web accessibility](https://www.w3.org/WAI/fundamentals/accessibility-intro/)
- [W3C: WCAG 2 overview](https://www.w3.org/WAI/standards-guidelines/wcag/)
- [W3C: Understanding contrast (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [W3C: Understanding target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- [WebAIM: contrast checker](https://webaim.org/resources/contrastchecker/)`,
          lecture_notes: `#### Key points
- Accessible design helps people with permanent, temporary and situational disabilities, and everyone else.
- WCAG 2.2 level AA is the common target; its principles are perceivable, operable, understandable, robust.
- Contrast: 4.5:1 for normal text, 3:1 for large text and key control parts.
- Never rely on colour alone; use visible labels, helpful errors and text alternatives.
- Touch targets: WCAG minimum 24 × 24 px; Apple about 44 pt, Material about 48 dp.
- Test with screen readers and large text, and include disabled people in research.

#### Words to know
- **WCAG:** the Web Content Accessibility Guidelines.
- **Contrast ratio:** how different two colours are in brightness.
- **Screen reader:** software that reads the screen aloud.
- **Touch target:** the area that responds to a tap.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_06_02',
          section_id: 'sec_uxd_06',
          title: '6.2 Working with developers, and using AI tools honestly',
          type: 'article',
          summary: 'Preparing a handoff, Dev Mode, after launch, and honest use of AI in UX.',
          implementation_tip: 'Research must come from real people.',
          content: `### Working with developers, and using AI tools honestly

Ifeoma's tested design now needs to become a real app. Tunde, Chop Corner's developer, will build it. A design that's hard to understand gets built wrong, so the **handoff** matters. In this lesson you'll prepare designs for developers, and learn how to use AI tools in UX work without cutting corners.

#### 1. Preparing a handoff

![A handoff checklist: name layers and pages clearly; use components and styles; show every state including empty, loading and error; annotate behaviour such as what happens on tap; note accessibility details like alt text and focus order; mark frames ready for development.](/lesson-images/ux-design/handoff.svg)

- **Organise the file**: a page for final designs, separate from explorations; frames named by screen and state ("Basket – empty").
- **Use components and styles** so developers can see the system, not just pictures.
- **Annotate** what isn't visible: what happens when a button is tapped, what the maximum quantity is, which text comes from the server.
- **Show responsive behaviour**: how screens adapt to small and large phones.
- **Talk early and often.** Invite developers to research sessions and design reviews. They'll spot technical limits early and often suggest better ideas.

Developers inspect designs to find sizes, colours, spacing and assets. In Figma, the developer-focused **Dev Mode** (on Figma's paid plans) adds inspection tools, code snippets and "ready for development" statuses. On the free plan, developers can still view shared files and copy many properties.

#### 2. After launch

Design doesn't end at handoff. Ifeoma checks the built app against the designs, tests it with users again, and watches the numbers. Two months after launch, Chop Corner's order completion rate has risen from **40%** to **68%** of started orders. The work continues with the next problem on the list: reordering favourites.

#### 3. AI tools in UX work

AI tools now appear throughout design work: transcribing and summarising interviews, suggesting themes, writing placeholder content, generating first-draft layouts, renaming layers and turning designs into code. Figma itself includes AI features. Used well, they save time on repetitive work.

![Good and bad uses of AI in UX work. Good: transcribing interviews with consent, drafting realistic placeholder text, exploring layout ideas, renaming layers. Bad: inventing user quotes, replacing real research with AI “synthetic users”, uploading recordings without consent, shipping AI layouts without testing.](/lesson-images/ux-design/ai-ux.svg)

Rules for honest use:

- **Research must come from real people.** AI-generated "personas" or "synthetic users" can help you prepare questions, but they're not evidence. Never present invented quotes or findings as research.
- **Protect participants.** Interview recordings contain personal information. Only upload them to AI tools if participants agreed and the tool's data terms are acceptable; remove names and details where you can.
- **Check AI summaries** against your notes. AI can miss quiet but important comments, or overstate themes.
- **Test AI-generated designs** like any other design. They often look plausible but break usability or accessibility rules.
- **Be open** about how you used AI in a portfolio or case study.

#### 4. Your turn

1. Prepare one screen of your design for handoff: name layers, use components and add three annotations.
2. Write a short note on how you would (and wouldn't) use AI in your next research project.

#### 5. Learn more

- [Figma Learn: guide to Dev Mode](https://help.figma.com/hc/en-us/articles/15023124644247)
- [Figma Learn: guide to components](https://help.figma.com/hc/en-us/articles/360038662654)`,
          lecture_notes: `#### Key points
- A good handoff has clear names, components and styles, every state, behaviour notes and accessibility notes.
- Involve developers early; check the built product against the design and keep testing after launch.
- Figma’s Dev Mode (paid plans) adds inspection and handoff tools.
- AI can transcribe, draft and tidy, but research must come from real people.
- Protect participants’ data, check AI summaries, test AI designs and be open about AI use.

#### Words to know
- **Handoff:** passing designs to developers to build.
- **Annotation:** a note explaining behaviour or details in a design.
- **Dev Mode:** Figma’s developer-focused inspection mode.
- **Synthetic user:** an AI imitation of a user; not real research.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_06_03',
          section_id: 'sec_uxd_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of accessibility, handoff and AI.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_uxd_30',
              lesson_id: 'les_uxd_06_03',
              question: 'What minimum contrast does WCAG AA require for normal-sized text?',
              options: [
                '4.5 to 1',
                '2 to 1',
                '10 to 1',
                '1.5 to 1',
              ],
              position: 1,
            },
            {
              id: 'q_uxd_31',
              lesson_id: 'les_uxd_06_03',
              question: 'A form shows errors only with a red border. What’s wrong?',
              options: [
                'Borders make forms load slowly',
                'Error messages should be hidden',
                'It relies on colour alone',
                'Red borders are banned on phones',
              ],
              position: 2,
            },
            {
              id: 'q_uxd_32',
              lesson_id: 'les_uxd_06_03',
              question: 'What does the R in POUR stand for?',
              options: [
                'Reliable',
                'Robust',
                'Readable',
                'Responsive',
              ],
              position: 3,
            },
            {
              id: 'q_uxd_33',
              lesson_id: 'les_uxd_06_03',
              question: 'What is the main purpose of annotations in a handoff?',
              options: [
                'Replacing components',
                'Explaining behaviour that isn’t visible in the design',
                'Making the design look more colourful and finished when the client sees it',
                'Hiding unfinished screens from the client',
              ],
              position: 4,
            },
            {
              id: 'q_uxd_34',
              lesson_id: 'les_uxd_06_03',
              question: 'Which use of AI in UX research is acceptable?',
              options: [
                'Transcribing interviews that participants agreed to',
                'Uploading recordings secretly',
                'Inventing realistic user quotes for a case study when there wasn’t time to interview',
                'Replacing all interviews with AI personas',
              ],
              position: 5,
            },
            {
              id: 'q_uxd_35',
              lesson_id: 'les_uxd_06_03',
              question: 'On which Figma plans is Dev Mode available?',
              options: [
                'None of them',
                'Only the free Starter plan, for students and beginners',
                'Only inside the Figma mobile app on phones',
                'Paid plans such as Professional',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_uxd_07',
      course_id: 'crs_ux_design_63',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_uxd_07_01',
          section_id: 'sec_uxd_07',
          title: '7.1 Capstone: Chop Corner’s checkout, as a case study',
          type: 'article',
          summary: 'Write a seven-part UX case study with research, decisions, a prototype and results.',
          implementation_tip: 'Show your judgement, not just pretty screens.',
          content: `### Capstone: Chop Corner's checkout, as a case study

UX jobs are won with **portfolios**, and portfolios are made of **case studies**: the story of how you understood a problem, designed a solution and proved it worked. In this capstone you'll produce a case study for a checkout redesign, either for Chop Corner using the material in this course, or (better) for a real small business or app you can research yourself, with permission.

![The structure of a UX case study: the problem and your role, research and key findings, the problem statement, ideas and wireframes, the final design and prototype, testing results, and what you learned.](/lesson-images/ux-design/case-study.svg)

#### Part 1: The problem and your role

One short paragraph. *"Chop Corner's app lost 60% of people who started an order. I was the UX designer, working with the owner and one developer, over five weeks."*

#### Part 2: Research and findings

Explain what you did and why: a heuristic review, analytics, six interviews and a card sort with eight customers. Show the **affinity map themes with counts** (5 of 6 surprised by the fee; 4 of 6 couldn't find the basket; 3 of 6 wanted to reorder; 2 of 6 worried about failed payments). Include two or three short, anonymous quotes.

#### Part 3: The problem statement

*"Busy office workers ordering lunch need to know the full price, including delivery, before they choose their food, because surprise fees at checkout make them feel tricked and leave."* Add your persona and journey map.

#### Part 4: Ideas and wireframes

Show sketches (Crazy 8s), the old and new **user flows** (8 steps → 5 steps) and wireframes. Explain one idea you **rejected**, and why. Showing judgement matters more than showing pretty pictures.

#### Part 5: The final design

Show the high-fidelity screens and link to the **Figma prototype**. Point out decisions and the reasons behind them:

- Delivery fee visible from the menu onwards, and full total on the basket screen.
- Basket button always visible at the bottom, showing item count and total.
- Saved address offered automatically.
- Clear payment error that says the customer wasn't charged.
- Accessible contrast and 48 × 48 px quantity buttons.

#### Part 6: Testing and results

![Capstone results: task success rose from 40 percent to 100 percent in testing; average task time fell from 3 minutes 40 seconds to 1 minute 50 seconds; after launch, order completion rose from 40 percent to 68 percent of started orders.](/lesson-images/ux-design/results-summary.svg)

| Measure | Before | After |
|---|---|---|
| Task success in testing (5 people each) | 40% | 100% |
| Average task time | 3 min 40 s | 1 min 50 s |
| Order completion after launch | 40% of started orders | 68% of started orders |

Be honest about limits: five-person tests show patterns, not precise statistics, and other things (such as a new lunch menu) could also affect launch numbers.

#### Part 7: What you learned and what's next

*"I learned to test the old design first, so I had something to compare. Next, I'd design the reorder feature that 3 of 6 people asked for, and test with more participants who use screen readers."*

#### Your deliverable

Create your case study as a Figma page, a short slide deck or a web page, with a link to your prototype. Keep it scannable: headings, short paragraphs, images with captions. Remove any personal information about participants. That case study is the core of a junior UX portfolio.`,
          lecture_notes: `#### Key points
- Portfolios are made of case studies that tell the story from problem to proven result.
- Seven parts: problem and role, research, problem statement, ideas, final design, results, learning.
- Show evidence with counts and quotes, explain decisions and rejected ideas.
- Chop Corner: success 40% → 100% in testing; time halved; completion 40% → 68% after launch.
- Be honest about limits and protect participants’ privacy.

#### Words to know
- **Case study:** the story of a design project and its results.
- **Portfolio:** a collection of case studies that shows your skills.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_uxd_07_02',
          section_id: 'sec_uxd_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The process, key numbers and rules, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than 5 out of 5.',
          content: `### Review and final test preparation

You've worked through the full UX process: understanding people, defining the problem, designing in Figma, prototyping, testing, accessibility and handoff. This lesson pulls the key ideas together and helps you prepare for the final test.

#### 1. The process in one picture

![The UX process reviewed: interviews and analytics to discover; affinity maps, personas and problem statements to define; flows, sketches and wireframes to develop; Figma designs, prototypes and usability tests to deliver; then improve.](/lesson-images/ux-design/review-cycle.svg)

#### 2. Numbers and rules to remember

| Topic | Remember |
|---|---|
| Interviews | Five to eight per user type often reveal main themes |
| Usability tests | About five per round finds most major problems; test again after fixing |
| Contrast (WCAG AA) | 4.5:1 normal text; 3:1 large text and key control parts |
| Touch targets | WCAG 2.2 AA minimum 24 × 24 px; Apple about 44 pt; Material about 48 dp |
| Spacing | 8-point grid: 8, 16, 24, 32... |
| Body text on mobile | About 16 px, line height about 1.4–1.6 |

#### 3. Common mistakes

- Designing screens before understanding the problem.
- Asking "Would you use...?" or leading questions in interviews.
- Treating your own opinion, or AI-generated "users", as research.
- Using placeholder text instead of real content.
- Designing only the happy path and forgetting empty, loading and error states.
- Relying on colour alone, or using low-contrast text.
- Helping participants during usability tests.
- Handing over messy files with unnamed layers and no notes.
- Dark patterns, such as hidden fees.

#### 4. How to prepare for the final test

1. Retake any module quiz where you scored less than 5 out of 5, and read the explanations.
2. Re-read the Key points and Words to know at the end of each lesson.
3. Practise explaining the Double Diamond, the ten heuristics and POUR in your own words.
4. The final test has **30 questions** in **45 minutes**. You need **70%** (21 correct) to pass and earn your certificate.

#### 5. Where to go next

- Build two or three more case studies; real projects for local businesses or charities are especially valuable.
- [Web Design with AI](/courses/website-development-with-ai) and [React for Beginners](/courses/react-for-beginners): understand how your designs are built.
- [AI-Assisted Graphic Design and Branding](/courses/ai-assisted-graphic-design-and-branding): strengthen your visual skills.
- The **UX/UI Designer** career path on ReactJav puts these courses in order.

Good luck in the final test!`,
          lecture_notes: `#### Key points
- The process: discover, define, develop, design, test, improve, with real people at the centre.
- Remember the key numbers: 5 users per test round, contrast 4.5:1 and 3:1, targets 24/44/48, 8-point spacing, 16 px body text.
- Avoid the common mistakes: skipping research, leading questions, fake research, placeholder text, missing states, colour alone, messy handoff and dark patterns.
- The final test: 30 questions, 45 minutes, 70% to pass.

#### Words to know
- **Iteration:** improving a design in repeated rounds of testing and changes.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
