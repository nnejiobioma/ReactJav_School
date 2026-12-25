import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Mobile Apps with AI: React Native and Expo. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const MOBILE_APPS_COURSE: Course = {
  id: 'crs_mobile_apps_66',
  instructor_id: 'usr_instructor_001',
  title: 'Mobile Apps with AI: React Native and Expo',
  slug: 'mobile-apps-with-ai-react-native',
  description: 'Build a real phone app for Android and iPhone with React Native and Expo, using the React skills you already have. Set up Expo and test on your own phone; build screens with core components and Flexbox; show lists with FlatList; handle taps, state and forms; move between screens with Expo Router; fetch data with loading and error states; save data on the device safely; use phone features such as location, the camera and notifications with proper permissions; add an AI feature through your own server without exposing secret keys; make the app accessible and test it; and learn how builds, app stores and updates work. Follows Tolu building the Chop Corner food-ordering app, and ends with a capstone and a 30-question final test. Basic React needed.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Build and test a working phone app for Android and iPhone, with an AI feature added safely.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'React Native Core Components',
    'Expo & Expo Go',
    'Styling with Flexbox',
    'Lists with FlatList',
    'Navigation with Expo Router',
    'Fetching Data',
    'On-Device Storage',
    'Permissions, Location & Camera',
    'Adding AI Features Safely',
    'Accessibility, Testing & App Store Basics',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/mobile-apps-with-ai-react-native.svg',
  is_published: true,
  created_at: '2027-01-04T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_mobile_apps_66',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_mob_00',
      course_id: 'crs_mobile_apps_66',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_mob_00_00',
          section_id: 'sec_mob_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Chop Corner app, what you need, quizzes and the final test.',
          implementation_tip: 'Install Expo Go on your phone before Module 1.',
          content: `### Welcome to Mobile Apps with AI: React Native and Expo

Most people in the world reach the internet through a phone. Being able to build a phone app is a valuable skill, and if you already know some React, you're closer than you think. **React Native** lets you write an app in JavaScript and React, and run it on both **Android** and **iPhone**. **Expo** is a free set of tools that makes starting, testing and publishing React Native apps much easier.

![One codebase, two phones: you write React components in JavaScript; React Native turns them into real native screens on Android phones and on iPhones.](/lesson-images/mobile-apps/one-code-two-phones.svg)

#### 1. What you'll be able to do by the end

- Create an app with **Expo** and run it on **your own phone**.
- Build screens with **core components** and style them with **Flexbox**.
- Show long lists efficiently with **FlatList**.
- Handle **taps**, **state** and **forms**.
- Move between screens with **Expo Router**.
- **Fetch data** from the internet, with loading and error states.
- **Save data** on the phone, and know what must be kept secure.
- Use **phone features**: location, the camera and photos, and notifications, asking for **permission** properly.
- Add an **AI feature** safely, through your own server, without exposing secret keys.
- Make the app **accessible**, **test** it, and understand **builds**, **app stores** and **updates**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner in mobile. Basic React needed |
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

**What you should know first.** This course assumes you can write simple React components with props and \`useState\`, as taught in [React for Beginners](/courses/react-for-beginners), and basic JavaScript, as in [JavaScript Fundamentals](/courses/javascript-fundamentals).

**A running example.** In the React course, **Tolu** built the ordering website for **Chop Corner**, a small restaurant in Lagos. Now the owner wants a phone app, because most customers order from their phones. You'll follow Tolu as they build it: a menu, a basket with the same rules as the website (₦800 delivery, free from ₦10,000 or for loyalty members), an order form, a "find us" map, a photo of your meal for reviews, order reminders, and an AI menu helper.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Mobile foundations** | How apps work; setting up Expo | About 2 hours |
| **2. Building screens** | Core components and styling; lists and layout | About 2 hours 30 minutes |
| **3. Interaction** | State and touch; forms and the keyboard | About 2 hours 30 minutes |
| **4. Navigation and data** | Expo Router; fetching data | About 2 hours 30 minutes |
| **5. Phone features** | Saving data; permissions, location, camera and notifications | About 2 hours 30 minutes |
| **6. AI and quality** | Adding AI safely; accessibility, testing and publishing | About 2 hours 30 minutes |
| **7. Capstone and final test** | The Chop Corner app, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 4 hours |
| **Week 2** | Module 3 | 3 hours |
| **Week 3** | Modules 4 and 5 | 4 hours |
| **Week 4** | Module 6 | 3 hours |
| **Week 5** | The capstone, revision and the final test | 3 hours |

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

- **A computer** (Windows, Mac or Linux) with **Node.js** (the current LTS version) and a code editor such as VS Code.
- **An Android phone or an iPhone** with the free **Expo Go** app, on the same Wi-Fi as your computer. No phone? You can use an Android emulator or the iOS Simulator (Mac only), or preview many screens in a web browser.
- **Optional:** a free AI coding assistant, used as explained in Module 1.

> **Free route:** Everything in this course can be done for free: Node.js, Expo, Expo Go and VS Code are free, and Expo’s free plan includes some cloud builds each month. You only pay if you choose to publish to the app stores: Google Play charges a one-time fee and Apple charges a yearly fee (Module 6).

#### 6. Related ReactJav courses

- [React for Beginners](/courses/react-for-beginners): the React you'll use throughout.
- [Backend Basics: APIs and Databases with Node.js](/courses/backend-basics-nodejs): build the server your app talks to.
- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): keep your app's code safe and work with others.
- [UX Research and Design in Figma](/courses/ux-research-and-design-in-figma): design screens people find easy to use.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- React Native lets you build Android and iPhone apps with JavaScript and React; Expo makes it easier.
- You’ll test on your own phone with the free Expo Go app.
- Basic React (components, props, useState) is needed first.
- The running example is Tolu building the Chop Corner food-ordering app.

#### Words to know
- **React Native:** a framework for building native phone apps with React.
- **Expo:** free tools and services for building React Native apps.
- **Expo Go:** a free app for trying your project on your phone while you develop.
- **Native app:** an app installed on the phone, with access to its features.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mob_00_01',
          section_id: 'sec_mob_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_pre_1',
              lesson_id: 'les_mob_00_01',
              question: 'What does React Native let you build?',
              options: [
                'Printer drivers',
                'Spreadsheets',
                'Phone apps for Android and iPhone',
                'Only websites that run inside a desktop web browser',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_mob_pre_2',
              lesson_id: 'les_mob_00_01',
              question: 'Which component shows text in React Native?',
              options: [
                'Label',
                'span',
                'Text',
                'p',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_mob_pre_3',
              lesson_id: 'les_mob_00_01',
              question: 'What is FlatList used for?',
              options: [
                'Making buttons',
                'Showing long lists efficiently',
                'Drawing flat, two-dimensional pictures and icons',
                'Flattening arrays',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_mob_pre_4',
              lesson_id: 'les_mob_00_01',
              question: 'Which React hook stores a value that changes on screen?',
              options: [
                'useScreen',
                'useState',
                'useList',
                'useColour',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_mob_pre_5',
              lesson_id: 'les_mob_00_01',
              question: 'What does Expo Router use to create screens?',
              options: [
                'Files in the app folder',
                'A printed diagram of every screen in the app',
                'Phone contacts',
                'Email messages',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_mob_pre_6',
              lesson_id: 'les_mob_00_01',
              question: 'Before using a phone’s location, an app must:',
              options: [
                'Ask the user for permission',
                'Delete the camera',
                'Turn off Wi-Fi',
                'Restart the phone so the GPS sensor can warm up',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_mob_pre_7',
              lesson_id: 'les_mob_00_01',
              question: 'Where should an AI service’s secret key live?',
              options: [
                'In the app name',
                'In the app’s code, so it works even without internet',
                'In a public variable',
                'On your server, never in the app',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_mob_pre_8',
              lesson_id: 'les_mob_00_01',
              question: 'What is accessibilityLabel for?',
              options: [
                'Naming the file',
                'Changing the price',
                'Setting the size of every font used across the whole app',
                'Describing an element for screen readers',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_01',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 1: Mobile foundations',
      position: 2,
      lessons: [
        {
          id: 'les_mob_01_01',
          section_id: 'sec_mob_01',
          title: '1.1 How mobile apps work',
          type: 'article',
          summary: 'Websites, native and cross-platform apps; how React Native works; what Expo adds; app stores in brief.',
          implementation_tip: 'Your React skills carry over: only the building blocks change.',
          content: `### How mobile apps work

Before Tolu writes any code, they want to understand the choices. There are several ways to put Chop Corner on customers' phones, and each has trade-offs.

#### 1. Three ways to reach phones

![Three ways to reach phone users: a mobile website, which runs in the browser and needs no install; a native app written separately for each platform in Kotlin for Android and Swift for iPhone; and a cross-platform app such as React Native, one codebase that produces native apps for both.](/lesson-images/mobile-apps/app-types.svg)

- **A mobile-friendly website** (like the one Tolu built in the React course) works on any phone with a browser and needs no installation. But it has less access to phone features, can't easily send reminders, and doesn't live on the home screen in the same way.
- **Fully native apps** are written separately for each platform: usually **Kotlin** for Android and **Swift** for iPhone. They can do everything the phone allows, but you build and maintain two apps.
- **Cross-platform apps** use one codebase for both. **React Native** (from Meta, used in many well-known apps) and **Flutter** (from Google, using the Dart language) are the most popular. React Native suits Tolu because they already know React.

#### 2. How React Native works

In React for the web, \`<div>\` and \`<p>\` become HTML in a browser. In React Native there's no HTML. Instead, components like \`<View>\` and \`<Text>\` are turned into the phone's **own native interface elements**. That's why React Native apps look and feel like real apps, not web pages.

![React on the web compared with React Native. Web: div, p, img and button become HTML elements in a browser, styled with CSS. React Native: View, Text, Image and Pressable become native Android and iOS views, styled with JavaScript style objects.](/lesson-images/mobile-apps/web-vs-native.svg)

The good news: components, props, state, hooks and JSX all work exactly as you learned. The main differences are the **building blocks** (Module 2), **styling** (no CSS files) and **phone-specific features** (Module 5).

#### 3. What Expo adds

**Expo** is a free, open-source platform around React Native. It gives you:

- A quick way to **create a project** with sensible defaults.
- **Expo Go**, a free app for trying your project on your own phone by scanning a QR code.
- Ready-made **libraries** for phone features: location, camera, notifications, secure storage and more.
- **Expo Router** for moving between screens.
- Optional **cloud services** for building the final app files and sending updates (Module 6).

The React Native team itself recommends using a framework such as Expo for new apps.

#### 4. App stores in brief

Customers install apps from **Google Play** (Android) and the **App Store** (iPhone). Each has a developer account, review rules and privacy requirements. You don't need any of that to learn and test, so we'll leave publishing until Module 6.

#### 5. Your turn

1. Think of three apps you use daily. Could each have been a website instead? Why or why not?
2. Write two reasons Chop Corner might want an app as well as a website.

#### 6. Learn more

- [React Native: core components and native components](https://reactnative.dev/docs/intro-react-native-components)
- [Expo: set up your environment](https://docs.expo.dev/get-started/set-up-your-environment/)`,
          lecture_notes: `#### Key points
- Three options: a mobile website, separate native apps (Kotlin and Swift), or a cross-platform app (React Native, Flutter).
- React Native turns components such as View and Text into real native views.
- Components, props, state, hooks and JSX work as in React for the web; building blocks and styling differ.
- Expo adds project setup, Expo Go, phone-feature libraries, Expo Router and optional cloud services.

#### Words to know
- **Cross-platform:** one codebase for more than one platform.
- **Native view:** an interface element provided by Android or iOS itself.
- **Kotlin / Swift:** the main languages for native Android and iPhone apps.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mob_01_02',
          section_id: 'sec_mob_01',
          title: '1.2 Setting up Expo and running your first app',
          type: 'article',
          summary: 'Creating a project, Expo Go, Fast Refresh, development builds, the first screen and AI coding assistants.',
          implementation_tip: 'All text must be inside a Text component.',
          content: `### Setting up Expo and running your first app

Time to see something on a phone. In this lesson Tolu creates the Chop Corner project, runs it, and changes the first screen.

#### 1. Create the project

With Node.js installed, open a terminal and run:

\`\`\`bash
npx create-expo-app@latest chop-corner
cd chop-corner
npx expo start
\`\`\`

\`create-expo-app\` makes a new project folder with example code. \`npx expo start\` starts the **development server** and shows a **QR code** in the terminal.

![The development loop: write code on your computer; the Expo development server bundles it; Expo Go on your phone loads it after you scan the QR code; save a change and the app updates within seconds.](/lesson-images/mobile-apps/dev-loop.svg)

#### 2. Open it on your phone

1. Install **Expo Go** from Google Play or the App Store.
2. Make sure your phone and computer are on the **same Wi-Fi network**.
3. Scan the QR code: on Android, with the Expo Go app; on iPhone, with the Camera app.

The example app opens. Now edit some text in the code and save: the phone updates within a second or two. This is **Fast Refresh**, and it makes mobile development quick.

If the phone can't connect (common on office or public Wi-Fi), the Expo documentation explains other connection options.

#### 3. Expo Go and development builds

Expo Go is a **playground** app: it's quick and needs no setup, but it only includes the libraries Expo has packed into it. When an app needs its own native code or certain features, such as remote push notifications on Android, you make a **development build**: your own version of a tool like Expo Go, built just for your app. For this course, Expo Go covers almost everything; we'll point out where a development build is needed.

#### 4. The first screen

Tolu replaces the starter screen with their own:

\`\`\`jsx
import { View, Text } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 28, fontWeight: 'bold' }}>Chop Corner</Text>
      <Text>Hot food, delivered across Lagos</Text>
    </View>
  );
}
\`\`\`

The phone shows **Chop Corner** in large bold text, centred, with the tagline underneath. Notice: no \`<div>\` or \`<h1>\`; every piece of text must be inside a \`<Text>\` component.

#### 5. Using an AI coding assistant

AI coding assistants can explain error messages, suggest components and write first drafts of screens. Use them well:

- **Be specific:** "Using React Native with Expo, write a screen that shows a list of dishes from this array…".
- **Read and run** everything. AI tools sometimes suggest outdated libraries or web-only code (like \`<div>\`), because React and React Native look similar.
- **Check the official docs** when something doesn't work; Expo changes frequently.
- **Never paste secret keys or passwords** into an AI tool.
- Make sure you **understand** code before you keep it; you'll have to fix it later.

#### 6. Your turn

1. Create the project and open it on your phone (or an emulator).
2. Change the text and watch Fast Refresh.
3. Add a third line with Chop Corner's opening hours.

#### 7. Learn more

- [Expo: create a project](https://docs.expo.dev/get-started/create-a-project/)
- [Expo: set up your environment](https://docs.expo.dev/get-started/set-up-your-environment/)
- [Expo: introduction to development builds](https://docs.expo.dev/develop/development-builds/introduction/)`,
          lecture_notes: `#### Key points
- Create a project with \`npx create-expo-app@latest\`, start it with \`npx expo start\`, and scan the QR code with Expo Go.
- Phone and computer usually need the same Wi-Fi; Fast Refresh shows changes within seconds.
- Expo Go is a playground; a development build is needed for custom native code and some features.
- All text must be inside a Text component.
- Use AI coding assistants carefully: be specific, run and check code, avoid web-only suggestions, never share secrets.

#### Words to know
- **Development server:** the program on your computer that sends your code to the phone.
- **Fast Refresh:** updating the running app when you save a file.
- **Development build:** your own debug version of the app with its native code included.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mob_01_03',
          section_id: 'sec_mob_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of mobile app types and Expo.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_01',
              lesson_id: 'les_mob_01_03',
              question: 'What does React Native turn a View into?',
              options: [
                'A spreadsheet cell',
                'An HTML div element inside a hidden web browser',
                'A native phone view',
                'A PDF page',
              ],
              position: 1,
            },
            {
              id: 'q_mob_02',
              lesson_id: 'les_mob_01_03',
              question: 'Which language pair is used for fully native apps?',
              options: [
                'Kotlin and Swift',
                'HTML and CSS with a little JavaScript',
                'SQL and Excel',
                'Python and R',
              ],
              position: 2,
            },
            {
              id: 'q_mob_03',
              lesson_id: 'les_mob_01_03',
              question: 'Which command creates a new Expo project?',
              options: [
                'npx create-expo-app@latest',
                'expo uninstall',
                'npm install --global expo-project-maker',
                'git push expo',
              ],
              position: 3,
            },
            {
              id: 'q_mob_04',
              lesson_id: 'les_mob_01_03',
              question: 'What is Fast Refresh?',
              options: [
                'Battery saver',
                'A way to clear the phone',
                'A paid hosting plan that makes your app load faster for users',
                'The app updating when you save a file',
              ],
              position: 4,
            },
            {
              id: 'q_mob_05',
              lesson_id: 'les_mob_01_03',
              question: 'When might you need a development build instead of Expo Go?',
              options: [
                'When styling a View',
                'When the app needs custom native code',
                'When using useState',
                'Whenever you write any text on a screen in your app',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_02',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 2: Building screens',
      position: 3,
      lessons: [
        {
          id: 'les_mob_02_01',
          section_id: 'sec_mob_02',
          title: '2.1 Core components and styling',
          type: 'article',
          summary: 'View, Text, Image, ScrollView, Pressable and TextInput; StyleSheet; Flexbox; images.',
          implementation_tip: 'Flexbox defaults to a column in React Native.',
          content: `### Core components and styling

React Native gives you a small set of **core components** that work on both Android and iPhone. With them, Tolu builds the dish card for the menu.

#### 1. The core components

![The most used React Native core components: View, a container like a div; Text, for all text; Image, for pictures; ScrollView, a scrolling container; Pressable, anything you can tap; and TextInput, for typing.](/lesson-images/mobile-apps/core-components.svg)

#### 2. Styling with StyleSheet

There are no CSS files. Styles are **JavaScript objects**, usually created with \`StyleSheet.create\`. Property names use **camelCase** (\`backgroundColor\`, not \`background-color\`), and numbers have **no units**: they're density-independent pixels, which look roughly the same size on every screen.

\`\`\`jsx
import { View, Text, StyleSheet } from 'react-native';

export function DishCard({ dish }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{dish.name}</Text>
      <Text style={styles.price}>₦{dish.price.toLocaleString('en-NG')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 12 },
  name: { fontSize: 18, fontWeight: '600' },
  price: { fontSize: 16, color: '#15803d', marginTop: 4 },
});
\`\`\`

Used as \`<DishCard dish={{ name: 'Jollof rice', price: 1500 }} />\`, it shows a white rounded card with **Jollof rice** and *₦1,500* in green beneath it.

Styles don't cascade from parents to children the way CSS does (except that text styles pass down to nested \`<Text>\`). Each component gets the styles you give it.

#### 3. Layout with Flexbox

React Native lays everything out with **Flexbox**, with one important difference from the web: the default direction is a **column** (top to bottom), not a row.

![Flexbox in React Native: flexDirection column is the default and stacks items top to bottom; flexDirection row places them side by side; justifyContent arranges items along the main direction; alignItems arranges them across it; flex 1 makes an item fill the remaining space.](/lesson-images/mobile-apps/flexbox.svg)

To put the price on the right of the name, Tolu makes the card a row:

\`\`\`jsx
card: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
\`\`\`

#### 4. Images

\`\`\`jsx
<Image source={{ uri: 'https://example.com/jollof.jpg' }} style={{ width: 80, height: 80, borderRadius: 8 }} />
\`\`\`

Images from the internet need a **width and height**, or they won't appear. Local images use \`source={require('./assets/jollof.jpg')}\`.

#### 5. Your turn

1. Build the \`DishCard\` and show two dishes.
2. Change the card to a row with the price on the right.
3. Add an image to the left of the name.

#### 6. Learn more

- [React Native: core components and APIs](https://reactnative.dev/docs/components-and-apis)
- [React Native: style](https://reactnative.dev/docs/style)
- [React Native: layout with Flexbox](https://reactnative.dev/docs/flexbox)`,
          lecture_notes: `#### Key points
- Core components: View, Text, Image, ScrollView, Pressable, TextInput.
- Styles are JavaScript objects (StyleSheet.create), in camelCase, with unitless numbers.
- Styles don’t cascade like CSS, except text styles inside nested Text.
- Flexbox defaults to a column; use flexDirection: 'row' for side by side.
- Network images need a width and height.

#### Words to know
- **StyleSheet:** React Native’s helper for creating style objects.
- **Flexbox:** the layout system used for all React Native layout.
- **Density-independent pixels:** units that look about the same size on every screen.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_02_02',
          section_id: 'sec_mob_02',
          title: '2.2 Lists, scrolling and screen sizes',
          type: 'article',
          summary: 'FlatList versus ScrollView, keys, headers and empty lists, safe areas and screen sizes.',
          implementation_tip: 'Use FlatList for anything that can grow long.',
          content: `### Lists, scrolling and screen sizes

The Chop Corner menu will grow to dozens of dishes. Tolu needs a list that scrolls smoothly, even on cheaper phones with little memory.

#### 1. ScrollView or FlatList?

![ScrollView compared with FlatList. ScrollView draws every item at once, which is fine for short content but slow for long lists. FlatList only draws the items near the screen and recycles them as you scroll, so it stays fast for long lists.](/lesson-images/mobile-apps/scroll-vs-flat.svg)

#### 2. Using FlatList

\`\`\`jsx
import { FlatList } from 'react-native';
import { DishCard } from './DishCard';

const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

export default function Menu() {
  return (
    <FlatList
      data={menu}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <DishCard dish={item} />}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}
\`\`\`

- **data:** the array to show.
- **renderItem:** a function that receives \`{ item }\` and returns the component for one row.
- **keyExtractor:** returns a unique **string** key for each item, just like \`key\` in React lists.

The phone shows five dish cards, from **Jollof rice** to **Zobo**, and the list scrolls if there are more than fit on the screen.

Useful extras: \`ListHeaderComponent\` (a title above the list), \`ListEmptyComponent\` (shown when the array is empty, such as "No dishes match your search") and \`ItemSeparatorComponent\`. For lists split into groups such as Mains, Sides and Drinks, \`SectionList\` works the same way with sections.

#### 3. Safe areas and different screens

Phones have notches, rounded corners, camera cut-outs and home indicators. Content placed at the very top or bottom can be hidden behind them. The **safe area** is the part of the screen that's always visible. Expo projects include the \`react-native-safe-area-context\` library; wrapping a screen in its \`SafeAreaView\` keeps content clear of these areas.

![A phone screen with the safe area marked: the notch or camera at the top and the home indicator at the bottom are outside the safe area, so important content and buttons stay inside it.](/lesson-images/mobile-apps/safe-area.svg)

Screens also vary from small budget phones to large tablets. Use **flex** and percentages rather than fixed widths, test on a small screen, and remember that people can make text larger in their phone settings, so leave room for text to grow.

#### 4. Your turn

1. Show the menu with FlatList.
2. Add a header ("Today's menu") and an empty message.
3. Wrap the screen in SafeAreaView and test on the smallest phone or emulator you have.

#### 5. Learn more

- [React Native: FlatList](https://reactnative.dev/docs/flatlist)
- [React Native: platform-specific code](https://reactnative.dev/docs/platform-specific-code): for small differences between Android and iPhone`,
          lecture_notes: `#### Key points
- ScrollView draws everything; FlatList draws only what’s near the screen, so use FlatList for long lists.
- FlatList needs data, renderItem and a keyExtractor that returns a unique string.
- ListHeaderComponent, ListEmptyComponent and SectionList help with real menus.
- Keep content inside the safe area; design for small and large screens and larger text.

#### Words to know
- **FlatList:** React Native’s efficient list component.
- **renderItem:** the function that draws one row.
- **Safe area:** the part of the screen not covered by notches or system bars.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_02_03',
          section_id: 'sec_mob_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of components, styling and lists.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_06',
              lesson_id: 'les_mob_02_03',
              question: 'Where must all text go in React Native?',
              options: [
                'Inside a StyleSheet',
                'Directly inside any View, without a wrapper component',
                'Inside a Text component',
                'In a CSS file',
              ],
              position: 1,
            },
            {
              id: 'q_mob_07',
              lesson_id: 'les_mob_02_03',
              question: 'What is the default flexDirection in React Native?',
              options: [
                'Row',
                'Diagonal',
                'Column',
                'Grid',
              ],
              position: 2,
            },
            {
              id: 'q_mob_08',
              lesson_id: 'les_mob_02_03',
              question: 'How are style property names written?',
              options: [
                'In a separate HTML file',
                'In capital letters',
                'With hyphens, like background-color',
                'In camelCase, like backgroundColor',
              ],
              position: 3,
            },
            {
              id: 'q_mob_09',
              lesson_id: 'les_mob_02_03',
              question: 'Why use FlatList for a long menu?',
              options: [
                'It only draws items near the screen',
                'It is tablet-only',
                'It removes images',
                'It draws every item at once so scrolling never has to wait',
              ],
              position: 4,
            },
            {
              id: 'q_mob_10',
              lesson_id: 'les_mob_02_03',
              question: 'What must keyExtractor return?',
              options: [
                'A number of pixels',
                'A unique string for each item',
                'A colour',
                'The whole data array, so React can compare it each time',
              ],
              position: 5,
            },
            {
              id: 'q_mob_11',
              lesson_id: 'les_mob_02_03',
              question: 'What does SafeAreaView help with?',
              options: [
                'Encrypting the data your app saves on the phone so nobody else can read it',
                'Saving battery',
                'Blocking ads',
                'Keeping content clear of notches and system bars',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_03',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 3: Interaction',
      position: 4,
      lessons: [
        {
          id: 'les_mob_03_01',
          section_id: 'sec_mob_03',
          title: '3.1 Touch, state and the basket',
          type: 'article',
          summary: 'Pressable, tap targets, basket state, delivery rules in a plain function, and sharing state.',
          implementation_tip: 'Calculate totals from state; don’t store them separately.',
          content: `### Touch, state and the basket

An app that only displays things isn't much use. In this lesson the dish cards get **Add** buttons, and Chop Corner gets a working basket with the same rules as the website.

#### 1. Pressable

\`Pressable\` makes anything tappable. Its \`onPress\` prop runs a function when tapped; its \`style\` can be a function that receives \`{ pressed }\`, so you can show feedback while the finger is down.

\`\`\`jsx
import { Pressable, Text } from 'react-native';

export function AddButton({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => ({
        backgroundColor: pressed ? '#15803d' : '#16a34a',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
      })}
    >
      <Text style={{ color: '#fff', fontWeight: '600' }}>Add</Text>
    </Pressable>
  );
}
\`\`\`

Tap targets should be **big enough for a finger**: at least about 44 to 48 points square, as Apple's and Google's design guidelines recommend.

#### 2. The basket in state

Exactly as in React, \`useState\` holds values that change. Tolu stores the basket as an object of dish id to quantity:

\`\`\`jsx
const [basket, setBasket] = useState({});

function add(id) {
  setBasket((b) => ({ ...b, [id]: (b[id] || 0) + 1 }));
}

function remove(id) {
  setBasket((b) => {
    const next = { ...b };
    if (next[id] > 1) next[id] -= 1;
    else delete next[id];
    return next;
  });
}
\`\`\`

Notice the **updater function** \`(b) => …\` and the **copies** (\`{ ...b }\`): never change state directly.

#### 3. The totals, in plain JavaScript

The rules belong in a plain function, so they're easy to test (Module 6) and identical to the website:

\`\`\`js
export function basketTotals(basket, menu, isMember = false) {
  const subtotal = menu.reduce((sum, dish) => sum + (basket[dish.id] || 0) * dish.price, 0);
  const delivery = subtotal === 0 || isMember || subtotal >= 10000 ? 0 : 800;
  return { subtotal, delivery, total: subtotal + delivery };
}
\`\`\`

![Checking the basket rules: 2 jollof rice and 1 zobo gives a subtotal of 3,400 naira plus 800 delivery, total 4,200; a subtotal of exactly 10,000 gets free delivery; a loyalty member with 3,400 pays no delivery.](/lesson-images/mobile-apps/basket-totals.svg)

- Two jollof rice (₦1,500 each) and one zobo (₦400): subtotal ₦3,400, delivery ₦800, **total ₦4,200**.
- Five chicken (₦2,000 each): subtotal exactly ₦10,000, so **delivery is free**.
- A loyalty member with the ₦3,400 basket: **₦3,400**.

#### 4. Showing it on screen

\`\`\`jsx
const { subtotal, delivery, total } = basketTotals(basket, menu);
// …
<Text>Subtotal: ₦{subtotal.toLocaleString('en-NG')}</Text>
<Text>Delivery: {delivery === 0 ? 'Free' : '₦' + delivery.toLocaleString('en-NG')}</Text>
<Text style={{ fontWeight: 'bold' }}>Total: ₦{total.toLocaleString('en-NG')}</Text>
\`\`\`

Totals are **calculated from state** every render, not stored separately, so they can never get out of step with the basket.

#### 5. Sharing state between screens

Soon the menu and basket will be on different screens (Module 4). The simplest approach is to keep the basket in a **parent** and pass it down, or use React **context** so any screen can read it. Larger apps sometimes use state libraries, but context is enough for Chop Corner.

#### 6. Your turn

1. Add **+** and **−** buttons to each dish card, and show the quantity.
2. Show subtotal, delivery and total. Test ₦9,999-style edge cases by changing prices.
3. Make the + and − buttons at least 44 points square.

#### 7. Learn more

- [React Native: Pressable](https://reactnative.dev/docs/pressable)
- [Apple: Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Material Design](https://m3.material.io/)`,
          lecture_notes: `#### Key points
- Pressable makes anything tappable; onPress runs your function; style can react to pressed.
- Tap targets should be at least about 44–48 points.
- Keep the basket in state; update with an updater function and copies, never directly.
- Put business rules in plain functions: ₦800 delivery, free from ₦10,000 or for members.
- Calculate totals from state on each render; share state with a parent or context.

#### Words to know
- **Pressable:** a component that responds to taps.
- **Updater function:** a function passed to setState that receives the previous value.
- **Context:** a React feature for sharing values with many components.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_03_02',
          section_id: 'sec_mob_03',
          title: '3.2 Forms and the keyboard',
          type: 'article',
          summary: 'TextInput, keyboard types, autoComplete, keeping fields visible and validation.',
          implementation_tip: 'Show the right keyboard for every field.',
          content: `### Forms and the keyboard

To place an order, customers type their name, phone number and address. On a phone, typing is harder than on a computer, so good forms matter even more.

#### 1. TextInput

\`\`\`jsx
const [phone, setPhone] = useState('');

<TextInput
  value={phone}
  onChangeText={setPhone}
  placeholder="Phone number"
  keyboardType="phone-pad"
  autoComplete="tel"
  accessibilityLabel="Phone number"
  style={{ borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 12 }}
/>
\`\`\`

This is a **controlled input**, just like React on the web, except the change handler is \`onChangeText\`, which gives you the new text directly.

#### 2. The right keyboard

![Matching the keyboard to the field: keyboardType phone-pad for phone numbers; email-address for emails; numeric or number-pad for quantities; and default for names and addresses. Use autoComplete so the phone can fill details in, and secureTextEntry for passwords.](/lesson-images/mobile-apps/keyboards.svg)

Small touches make a big difference: \`autoCapitalize="words"\` for names, \`returnKeyType="next"\` to move between fields, and \`autoComplete\` so the phone can suggest saved details.

#### 3. Keeping fields visible

When the keyboard opens, it can cover the field being typed in. Common fixes: wrap the form in a \`ScrollView\` and \`KeyboardAvoidingView\` so the content moves up, and keep forms short. Test on both Android and iPhone, because they behave a little differently.

#### 4. Checking the form

Tolu writes the checks as a plain function, like the basket rules:

\`\`\`js
export function checkOrder({ name, phone, address }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!/^0[789][01]\\d{8}$/.test(phone.replace(/\\s/g, ''))) errors.phone = 'Enter an 11-digit Nigerian mobile number, like 0803 123 4567.';
  if (address.trim().length < 10) errors.address = 'Please enter your full delivery address.';
  return errors;
}
\`\`\`

- \`checkOrder({ name: 'Ada', phone: '0803 123 4567', address: '12 Allen Avenue, Ikeja' })\` returns \`{}\`: no errors.
- With the phone \`12345\`, it returns the phone error message.

![Running the order checks: a valid name, phone number and address return an empty object, meaning no errors; the phone number 12345 returns the phone error message.](/lesson-images/mobile-apps/check-order.svg)

Show each error **next to its field**, in words (not just a red border), and keep what the customer typed. On the server, check everything again: a phone app's checks can be bypassed.

#### 5. Your turn

1. Build the order form with name, phone and address.
2. Use the right keyboard and autoComplete for each field.
3. Show errors next to fields and test with wrong numbers.

#### 6. Learn more

- [React Native: TextInput](https://reactnative.dev/docs/textinput)
- [React Native: accessibility](https://reactnative.dev/docs/accessibility)`,
          lecture_notes: `#### Key points
- TextInput is controlled with value and onChangeText.
- Match keyboardType to the field; use autoComplete, autoCapitalize and returnKeyType.
- Stop the keyboard covering fields with ScrollView and KeyboardAvoidingView; test on both platforms.
- Put form checks in a plain function; show errors in words next to each field.
- Always check again on the server.

#### Words to know
- **Controlled input:** a field whose value comes from state.
- **keyboardType:** which on-screen keyboard appears.
- **Validation:** checking that input is acceptable.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_03_03',
          section_id: 'sec_mob_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of touch, state and forms.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_12',
              lesson_id: 'les_mob_03_03',
              question: 'Which prop runs a function when a Pressable is tapped?',
              options: [
                'onPress',
                'onHover',
                'onClickText',
                'onScroll',
              ],
              position: 1,
            },
            {
              id: 'q_mob_13',
              lesson_id: 'les_mob_03_03',
              question: 'Roughly how big should a tap target be?',
              options: [
                'As small as possible, so more buttons fit on screen',
                'About 5 points',
                'At least about 44–48 points',
                'About 500 points',
              ],
              position: 2,
            },
            {
              id: 'q_mob_14',
              lesson_id: 'les_mob_03_03',
              question: 'A basket has 2 jollof rice (₦1,500) and 1 zobo (₦400). What is the total with delivery?',
              options: [
                '₦3,800',
                '₦4,200',
                '₦5,000',
                '₦3,400',
              ],
              position: 3,
            },
            {
              id: 'q_mob_15',
              lesson_id: 'les_mob_03_03',
              question: 'A non-member’s subtotal is exactly ₦10,000. What is the delivery charge?',
              options: [
                '₦800',
                '₦1,000',
                '₦100',
                'Free',
              ],
              position: 4,
            },
            {
              id: 'q_mob_16',
              lesson_id: 'les_mob_03_03',
              question: 'Which TextInput prop gives you the new text?',
              options: [
                'onPressIn',
                'keyExtractor',
                'renderItem',
                'onChangeText',
              ],
              position: 5,
            },
            {
              id: 'q_mob_17',
              lesson_id: 'les_mob_03_03',
              question: 'Which keyboardType suits a phone number field?',
              options: [
                'phone-pad',
                'email-address',
                'default',
                'url',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_04',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 4: Navigation and data',
      position: 5,
      lessons: [
        {
          id: 'les_mob_04_01',
          section_id: 'sec_mob_04',
          title: '4.1 Moving between screens with Expo Router',
          type: 'article',
          summary: 'File-based routes, dynamic routes, tabs and stacks, Link and router, deep links.',
          implementation_tip: 'Route values arrive as text: convert ids with Number().',
          content: `### Moving between screens with Expo Router

The Chop Corner app now needs several screens: the menu, a dish's details, the basket, the order form and "find us". **Expo Router** handles navigation using the files in your project.

#### 1. Files become screens

In Expo Router, every file in the \`app\` folder is a **route** (a screen). The file's path becomes its address, just like pages on a website.

![How files in the app folder become screens: app/_layout.js wraps every screen; app/(tabs)/index.js is the Menu tab; app/(tabs)/basket.js is the Basket tab; app/dish/[id].js is a dish details screen whose id comes from the address; app/checkout.js is the checkout screen.](/lesson-images/mobile-apps/routes.svg)

- \`app/(tabs)/index.js\` is the first tab, the **Menu**.
- \`app/(tabs)/basket.js\` is the **Basket** tab.
- \`app/dish/[id].js\` is a **dynamic route**: \`/dish/4\` shows the dish with id 4.
- \`app/checkout.js\` is the **checkout** screen.
- A folder in brackets like \`(tabs)\` groups screens without adding to the address.
- \`_layout.js\` files decide **how** the screens beside them are shown: as tabs, or as a **stack** where new screens slide in on top with a back button.

#### 2. Tabs and stacks

![Two common navigation patterns. Tabs: a bar at the bottom with Menu, Basket and Find us, for switching between main sections. Stack: screens slide in on top of each other, menu then dish details then checkout, with a back button to return.](/lesson-images/mobile-apps/tabs-stack.svg)

Most apps combine both: tabs for the main sections, and stacks for going deeper. The default Expo template already includes a tab layout you can adapt.

#### 3. Linking and moving

\`\`\`jsx
import { Link, router } from 'expo-router';

<Link href="/dish/4">See details</Link>

<Pressable onPress={() => router.push('/checkout')}>
  <Text>Go to checkout</Text>
</Pressable>
\`\`\`

\`Link\` works like a link on a website; \`router.push\` moves to a screen from code, for example after an action; \`router.back()\` goes back.

#### 4. Reading the dish id

\`\`\`jsx
import { useLocalSearchParams } from 'expo-router';

export default function DishDetails() {
  const { id } = useLocalSearchParams();
  const dish = menu.find((d) => d.id === Number(id));
  if (!dish) return <Text>Sorry, we couldn't find that dish.</Text>;
  return <Text>{dish.name}: ₦{dish.price.toLocaleString('en-NG')}</Text>;
}
\`\`\`

Visiting \`/dish/4\` shows **Chicken: ₦2,000**. The id arrives as **text**, so it's converted with \`Number(id)\`. Always handle the "not found" case.

Because routes have addresses, Expo Router can also open a specific screen from a link outside the app (a **deep link**), such as a "your order is ready" message that opens the order screen.

#### 5. Your turn

1. Create Menu and Basket tabs.
2. Add a \`dish/[id]\` screen and link each dish card to it.
3. Add a checkout screen opened with \`router.push\`.

#### 6. Learn more

- [Expo: introduction to Expo Router](https://docs.expo.dev/router/introduction/)
- [Expo: navigation in Expo and React Native apps](https://docs.expo.dev/develop/app-navigation/)`,
          lecture_notes: `#### Key points
- In Expo Router, each file in the app folder is a screen; its path is its address.
- Dynamic routes like dish/[id].js read values with useLocalSearchParams (they arrive as text).
- _layout.js decides tabs or stack; folders in brackets group screens without changing the address.
- Move with Link, router.push and router.back; handle “not found”.

#### Words to know
- **Route:** a screen with an address.
- **Dynamic route:** a route with a changing part, like an id.
- **Tabs / stack:** bottom-bar navigation / screens layered on top of each other.
- **Deep link:** a link that opens a specific screen in an app.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_04_02',
          section_id: 'sec_mob_04',
          title: '4.2 Fetching data: loading, errors and slow networks',
          type: 'article',
          summary: 'fetch with useEffect, the three states, mobile networks, pull to refresh and debugging.',
          implementation_tip: 'Design the error state before you need it.',
          content: `### Fetching data: loading, errors and slow networks

So far the menu has been written into the code. Real menus change daily, so the app should fetch it from Chop Corner's server, the kind of server built in the Backend Basics course.

#### 1. Fetching the menu

React Native includes the same \`fetch\` function as browsers:

\`\`\`jsx
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native';

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [status, setStatus] = useState('loading');

  async function load() {
    setStatus('loading');
    try {
      const res = await fetch('https://api.chopcorner.example/menu');
      if (!res.ok) throw new Error('Server error ' + res.status);
      setMenu(await res.json());
      setStatus('ready');
    } catch (err) {
      setStatus('error');
    }
  }

  useEffect(() => { load(); }, []);

  if (status === 'loading') return <ActivityIndicator size="large" />;
  if (status === 'error') {
    return (
      <View>
        <Text>We couldn't load the menu. Check your connection.</Text>
        <Pressable onPress={load}><Text>Try again</Text></Pressable>
      </View>
    );
  }
  return <FlatList data={menu} keyExtractor={(d) => String(d.id)} renderItem={({ item }) => <Text>{item.name}</Text>} />;
}
\`\`\`

(\`api.chopcorner.example\` is a made-up address for the lesson; use your own server's.)

#### 2. Three states, every time

![Every screen that loads data has three states: loading, showing a spinner or skeleton; error, showing a friendly message and a try again button; and ready, showing the data, or an empty message if there is nothing.](/lesson-images/mobile-apps/three-states.svg)

- **Loading:** a spinner (\`ActivityIndicator\`) or a grey "skeleton" of the content.
- **Error:** a friendly message in plain words and a **Try again** button. Never a blank screen.
- **Ready:** the data, or an empty message such as "No dishes today".

#### 3. Phones and networks

Phone connections are slower and less reliable than office broadband. Many users pay for mobile data by the megabyte.

- **Test on a slow connection.** Developer tools and emulators can simulate slow networks.
- **Keep responses small:** send only the fields the app needs; resize images on the server.
- **Remember the last good data:** show the cached menu while fetching a new one (Module 5).
- **Pull to refresh:** FlatList supports \`onRefresh\` and \`refreshing\` props for the familiar pull-down gesture.
- **Use HTTPS** for every request. Modern Android and iOS block or warn about unencrypted connections by default.

#### 4. Debugging

When something goes wrong, the error appears on the phone and in the terminal. Expo's developer menu (shake the phone, or press \`m\` in the terminal) opens tools for inspecting the app and viewing logs. \`console.log\` messages appear in the terminal. An AI assistant can help you understand an error message, but paste the **message**, not your secret keys.

#### 5. Your turn

1. Fetch a menu from a test server (or a JSON file you host) and show all three states.
2. Turn off Wi-Fi and check the error state and the Try again button.
3. Add pull to refresh.

#### 6. Learn more

- [React Native: networking](https://reactnative.dev/docs/network)
- [React Native: debugging basics](https://reactnative.dev/docs/debugging)`,
          lecture_notes: `#### Key points
- Use fetch inside useEffect; check res.ok and catch errors.
- Every data screen has loading, error (with Try again) and ready (or empty) states.
- Phones have slow, costly connections: test slow networks, keep responses small, cache, use HTTPS.
- Pull to refresh with onRefresh and refreshing.
- Debug with the developer menu and terminal logs.

#### Words to know
- **fetch:** the built-in function for HTTP requests.
- **ActivityIndicator:** a loading spinner.
- **Skeleton screen:** a grey outline of content shown while loading.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_04_03',
          section_id: 'sec_mob_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of navigation and fetching data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_18',
              lesson_id: 'les_mob_04_03',
              question: 'In Expo Router, what creates a screen?',
              options: [
                'An image file',
                'A database table',
                'A new line added to the project’s package.json file',
                'A file in the app folder',
              ],
              position: 1,
            },
            {
              id: 'q_mob_19',
              lesson_id: 'les_mob_04_03',
              question: 'Which file would show the dish with id 4 at /dish/4?',
              options: [
                'app/screens/dish-number-four.css',
                'app/dish/[id].js',
                'app/id/dish.txt',
                'app/[menu].png',
              ],
              position: 2,
            },
            {
              id: 'q_mob_20',
              lesson_id: 'les_mob_04_03',
              question: 'What type is the id from useLocalSearchParams?',
              options: [
                'Text, so convert it with Number()',
                'Always a number, ready to use in comparisons',
                'An image',
                'A boolean',
              ],
              position: 3,
            },
            {
              id: 'q_mob_21',
              lesson_id: 'les_mob_04_03',
              question: 'Which navigation pattern uses a bar at the bottom?',
              options: [
                'Spreadsheet',
                'Tabs',
                'Drawer of files',
                'Stack',
              ],
              position: 4,
            },
            {
              id: 'q_mob_22',
              lesson_id: 'les_mob_04_03',
              question: 'Which three states should a data screen have?',
              options: [
                'Small, medium and large, depending on the phone',
                'Morning, noon, night',
                'Loading, error and ready',
                'Red, amber and green',
              ],
              position: 5,
            },
            {
              id: 'q_mob_23',
              lesson_id: 'les_mob_04_03',
              question: 'Why should requests use HTTPS?',
              options: [
                'To make every image in the app load at a larger size',
                'To change the icon',
                'To encrypt data on the way',
                'To skip permissions',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_05',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 5: Phone features',
      position: 6,
      lessons: [
        {
          id: 'les_mob_05_01',
          section_id: 'sec_mob_05',
          title: '5.1 Saving data on the phone, safely',
          type: 'article',
          summary: 'AsyncStorage, SecureStore, what never to store, saving the basket and privacy.',
          implementation_tip: 'AsyncStorage is not encrypted.',
          content: `### Saving data on the phone, safely

Customers don't want to rebuild their basket every time they open the app, or type their address again. Tolu needs to **save data on the device**, and to think carefully about what's sensitive.

#### 1. Two kinds of storage

![Choosing storage: AsyncStorage is simple, unencrypted key-value storage, fine for the basket, settings and a cached menu; SecureStore encrypts small values using the phone’s keychain or keystore, for login tokens; and some things should never be stored in the app at all, such as card numbers, passwords and secret API keys.](/lesson-images/mobile-apps/storage.svg)

- **AsyncStorage** is a simple, **unencrypted** key-value store. Good for the basket, settings and a cached copy of the menu.
- **SecureStore** (\`expo-secure-store\`) **encrypts** small values using the iPhone keychain or the Android Keystore. Good for a login token. Keep values small; some older iOS versions rejected large values.
- **Never store** card numbers, passwords or secret API keys in the app. Card payments should go through a proper payment provider's tools.

#### 2. Saving the basket

AsyncStorage only stores **text**, so objects are converted with \`JSON.stringify\` and back with \`JSON.parse\`:

\`\`\`jsx
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'chop-corner-basket';

export async function saveBasket(basket) {
  await AsyncStorage.setItem(KEY, JSON.stringify(basket));
}

export async function loadBasket() {
  try {
    const text = await AsyncStorage.getItem(KEY);
    return text ? JSON.parse(text) : {};
  } catch {
    return {};
  }
}
\`\`\`

The \`try…catch\` matters: if the saved text is ever damaged, the app starts with an empty basket instead of crashing. In the screen, load once with \`useEffect\` on start, and save whenever the basket changes.

#### 3. Login tokens

\`\`\`jsx
import * as SecureStore from 'expo-secure-store';

await SecureStore.setItemAsync('token', token);
const token = await SecureStore.getItemAsync('token');
await SecureStore.deleteItemAsync('token'); // on log out
\`\`\`

#### 4. Privacy

Everything you store is personal data under laws such as Nigeria's Data Protection Act, Kenya's Data Protection Act and the EU's GDPR. Store **only what you need**, explain it in your privacy policy, delete it on log out, and remember that phones get lost and shared. The OWASP Mobile Top 10 lists insecure data storage among the most common mobile app security problems.

#### 5. Your turn

1. Save and reload the basket with AsyncStorage.
2. Test: put invalid text in storage and check the app still opens.
3. List every piece of data your app stores and decide where each belongs.

#### 6. Learn more

- [Expo: AsyncStorage](https://docs.expo.dev/versions/latest/sdk/async-storage/)
- [Expo: SecureStore](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [OWASP: Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)`,
          lecture_notes: `#### Key points
- AsyncStorage: simple, unencrypted; fine for the basket, settings and cached data.
- SecureStore: encrypted with the keychain or keystore; for small secrets like login tokens.
- Never store card numbers, passwords or secret API keys in the app.
- AsyncStorage stores text: use JSON.stringify/parse and catch damaged data.
- Store only what you need; follow data protection laws.

#### Words to know
- **Key-value store:** storage that saves values under names (keys).
- **Encryption:** scrambling data so only authorised code can read it.
- **Token:** a value that proves a user is logged in.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_05_02',
          section_id: 'sec_mob_05',
          title: '5.2 Phone features: permissions, location, photos and notifications',
          type: 'article',
          summary: 'Respectful permissions, location, the image picker, and local versus push notifications.',
          implementation_tip: 'Ask for permission at the moment it’s needed.',
          content: `### Phone features: permissions, location, photos and notifications

Apps can do things websites struggle with: find your location, take photos and send reminders. Each needs the user's **permission**, and each must be used respectfully.

#### 1. Asking for permission

![A respectful permission flow: explain why in your own screen first; then show the system permission request; if allowed, use the feature; if denied, keep the app working another way and show how to change it in settings later.](/lesson-images/mobile-apps/permission-flow.svg)

- **Ask when it's needed**, not for everything on first launch. "Find the nearest branch" is a good moment to ask for location.
- **Explain why** in your own words before the system message appears.
- **Handle "no"**: the app must keep working. If location is denied, let the customer pick a branch from a list.
- **Ask for the least access** you need: location "while using the app" rather than "always".

Expo's permission guide explains how to set the explanation text the stores require, such as why the app uses the camera.

#### 2. Location: find the nearest branch

\`\`\`jsx
import * as Location from 'expo-location';

async function findMe() {
  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    setMessage('No problem. Choose your branch from the list instead.');
    return;
  }
  const pos = await Location.getCurrentPositionAsync({});
  setCoords(pos.coords); // latitude and longitude
}
\`\`\`

Tolu compares the customer's coordinates with Chop Corner's two branches to show the nearer one.

#### 3. Photos: review your meal

\`expo-image-picker\` lets the customer choose a photo from their gallery or take one with the camera:

\`\`\`jsx
import * as ImagePicker from 'expo-image-picker';

const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
if (!result.canceled) setPhoto(result.assets[0].uri);
\`\`\`

\`quality: 0.7\` makes the file smaller, kinder to customers' data plans. For a live camera view inside your own screen, there's \`expo-camera\`.

#### 4. Notifications: order reminders

![Two kinds of notifications. Local notifications are scheduled by the app on the phone, for example a reminder in 30 minutes, and work in Expo Go. Push notifications are sent from a server through Apple and Google, for example your order is on its way; on Android they need a development build rather than Expo Go.](/lesson-images/mobile-apps/notifications.svg)

- **Local notifications** are scheduled by the app itself, such as a lunchtime reminder, and work in Expo Go.
- **Push notifications** come from your server through Apple's and Google's services, such as "Your order is on its way". On Android, these need a **development build**; Expo Go doesn't support them.

Notifications need permission too. Send only useful ones; too many and people switch them off or delete the app.

#### 5. Your turn

1. Add a "Find nearest branch" button that handles both "allow" and "deny".
2. Let customers attach a photo to a review.
3. Schedule a local reminder notification and test it in Expo Go.

#### 6. Learn more

- [Expo: permissions](https://docs.expo.dev/guides/permissions/)
- [Expo: Location](https://docs.expo.dev/versions/latest/sdk/location/)
- [Expo: ImagePicker](https://docs.expo.dev/versions/latest/sdk/imagepicker/)
- [Expo: Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)`,
          lecture_notes: `#### Key points
- Ask for permission when needed, explain why first, handle “no”, and ask for the least access.
- Location: requestForegroundPermissionsAsync, then getCurrentPositionAsync.
- Photos: expo-image-picker; reduce quality to save data.
- Local notifications work in Expo Go; push notifications on Android need a development build.
- Send only useful notifications.

#### Words to know
- **Permission:** the user’s consent for an app to use a feature or data.
- **Foreground location:** location only while the app is in use.
- **Push notification:** a message sent from a server to the phone.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_05_03',
          section_id: 'sec_mob_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of storage, permissions and phone features.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_24',
              lesson_id: 'les_mob_05_03',
              question: 'Is AsyncStorage encrypted?',
              options: [
                'Only on Tuesdays',
                'No',
                'Only for images',
                'Yes, always',
              ],
              position: 1,
            },
            {
              id: 'q_mob_25',
              lesson_id: 'les_mob_05_03',
              question: 'What is SecureStore for?',
              options: [
                'Large files such as videos and full-size photos',
                'Small secrets such as login tokens',
                'Public menus',
                'App icons',
              ],
              position: 2,
            },
            {
              id: 'q_mob_26',
              lesson_id: 'les_mob_05_03',
              question: 'Why convert the basket with JSON.stringify before saving?',
              options: [
                'To delete it',
                'To send it to the AI',
                'To encrypt the basket so other apps can’t read it',
                'AsyncStorage stores text',
              ],
              position: 3,
            },
            {
              id: 'q_mob_27',
              lesson_id: 'les_mob_05_03',
              question: 'When should an app ask for location permission?',
              options: [
                'When the feature needs it',
                'Every five minutes',
                'On first launch, with every other permission',
                'Never',
              ],
              position: 4,
            },
            {
              id: 'q_mob_28',
              lesson_id: 'les_mob_05_03',
              question: 'If the user denies location, the app should:',
              options: [
                'Close immediately',
                'Delete the account',
                'Keep working another way',
                'Ask again every time they open any screen until they agree',
              ],
              position: 5,
            },
            {
              id: 'q_mob_29',
              lesson_id: 'les_mob_05_03',
              question: 'Which notifications work in Expo Go on Android?',
              options: [
                'Local notifications',
                'None at all',
                'Push notifications from a server',
                'Only SMS messages',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_06',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 6: AI and quality',
      position: 7,
      lessons: [
        {
          id: 'les_mob_06_01',
          section_id: 'sec_mob_06',
          title: '6.1 Adding AI features safely',
          type: 'article',
          summary: 'Why keys stay on the server, the safe request pattern, designing good AI features and on-device AI.',
          implementation_tip: 'Never put a secret key in an app.',
          content: `### Adding AI features safely

Chop Corner's owner wants an **AI menu helper**: a customer types "something spicy without meat, under ₦2,000" and gets suggestions from today's menu. Tolu can build this with an AI service such as Claude. The most important lesson is **where the code that talks to the AI lives**.

#### 1. Never put secret keys in the app

AI services charge per use and give you a **secret API key**. Anything inside an app can be extracted by someone who downloads it, including keys. Expo's own documentation warns that \`EXPO_PUBLIC_\` environment variables are **visible in plain text** in the finished app, so they must never hold secrets.

![The safe way to add AI to an app: the phone app sends the customer’s question to your own server; your server, which keeps the secret API key, adds today’s menu and rules and calls the AI service; it checks the answer and sends back only the suggestions. The secret key never leaves the server.](/lesson-images/mobile-apps/ai-architecture.svg)

The safe pattern:

1. The **app** sends the customer's question to **your server**, for example \`POST /ai/menu-help\`.
2. Your **server** keeps the secret key, adds today's menu and clear instructions, and calls the AI service.
3. The server **checks** the answer (for example, that suggested dishes really exist) and sends back only what the app needs.

This also lets you **limit use** per customer, so nobody can run up a large bill, and change AI providers without updating the app.

#### 2. The app side

\`\`\`jsx
async function askHelper(question) {
  const res = await fetch('https://api.chopcorner.example/ai/menu-help', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question }),
  });
  if (!res.ok) throw new Error('Helper unavailable');
  return res.json(); // e.g. { suggestions: [{ id: 3, reason: 'Sweet fried plantain, no meat' }] }
}
\`\`\`

Show the three states from Module 4: "Thinking…", a friendly error, and the answer. AI answers can take a few seconds, so show progress.

#### 3. Designing a good AI feature

![A checklist for an AI feature: ground it in your own data, such as today’s menu; keep it on topic; label it clearly as AI; let people check, with links to the real dishes; protect privacy by sending only what is needed; and limit use and cost.](/lesson-images/mobile-apps/ai-feature-check.svg)

- **Ground it** in real data: the server sends today's menu with each request, so the AI suggests real dishes with real prices.
- **Label it** as AI, and show the actual dish cards so prices come from your data, not the AI's text.
- **Health and allergies:** AI must never be the final word on allergens. Show the restaurant's own allergy information and advise customers to ask staff.
- **Privacy:** don't send names, phone numbers or locations to the AI unless truly needed, and say in your privacy policy that an AI service is used.
- **Age rules:** many AI services set minimum ages for direct use; follow your provider's terms and app-store rules if your app is used by young people.

#### 4. On-device AI

Some newer phones can run small AI models on the device itself, which is faster for some tasks and keeps data on the phone. Support varies by phone and changes quickly; the server pattern above works on every phone.

#### 5. Your turn

1. Draw the request flow for an AI feature in your own app idea, marking where the key lives.
2. Build the helper screen with a fake server response first, then connect it to a real server.
3. Write the instructions your server will send to the AI, including "only suggest dishes from this list".

#### 6. Learn more

- [Expo: environment variables](https://docs.expo.dev/guides/environment-variables/): read the warning about EXPO_PUBLIC_ variables
- [Claude Platform: get started](https://platform.claude.com/docs/en/get-started): for the server side
- [OWASP: Mobile Top 10](https://owasp.org/www-project-mobile-top-10/)`,
          lecture_notes: `#### Key points
- Never put secret API keys in an app; EXPO_PUBLIC_ variables are visible in plain text.
- Safe pattern: app → your server (holds the key, adds data and rules, checks answers) → AI service.
- Your server can also limit use and cost.
- Good AI features are grounded in real data, on topic, labelled, checkable, private and limited.
- AI is never the final word on allergies; follow age rules and privacy laws.

#### Words to know
- **API key:** a secret that lets a program use a paid service.
- **Grounding:** giving the AI your real data so its answers match it.
- **Rate limit:** a cap on how often something can be used.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_06_02',
          section_id: 'sec_mob_06',
          title: '6.2 Accessibility, testing and publishing',
          type: 'article',
          summary: 'Screen readers and labels, Jest tests, builds, store accounts and rules, privacy details and updates.',
          implementation_tip: 'Test with your eyes closed and a screen reader on.',
          content: `### Accessibility, testing and publishing

The Chop Corner app works on Tolu's phone. Before real customers use it, it must work for **everyone**, keep working as it changes, and reach the **app stores**.

#### 1. Accessibility

Phones have built-in screen readers: **TalkBack** on Android and **VoiceOver** on iPhone. They read out what's on screen, so every element needs a sensible description.

\`\`\`jsx
<Pressable
  onPress={() => add(dish.id)}
  accessibilityRole="button"
  accessibilityLabel={'Add ' + dish.name + ' to basket'}
>
  <Text>+</Text>
</Pressable>
\`\`\`

Without the label, a screen reader just says "plus". Also: tap targets of at least 44–48 points, good colour contrast, information not shown by colour alone, and layouts that still work when people choose **larger text**. Test by turning on TalkBack or VoiceOver and using your app with your eyes closed.

#### 2. Testing

Expo projects can use **Jest** for automated tests. The plain functions from earlier are easy to test:

\`\`\`js
import { basketTotals } from './basket';

const menu = [
  { id: 1, name: 'Jollof rice', price: 1500 },
  { id: 4, name: 'Chicken', price: 2000 },
  { id: 5, name: 'Zobo', price: 400 },
];

test('adds delivery under ₦10,000', () => {
  expect(basketTotals({ 1: 2, 5: 1 }, menu).total).toBe(4200);
});

test('free delivery at exactly ₦10,000', () => {
  expect(basketTotals({ 4: 5 }, menu).delivery).toBe(0);
});
\`\`\`

![Running the tests with Jest in the terminal: both tests pass, adds delivery under 10,000 naira and free delivery at exactly 10,000 naira.](/lesson-images/mobile-apps/jest-run.svg)

Also test **by hand** on real phones: at least one Android and one iPhone if possible, a small screen, a slow network, larger text and a screen reader.

#### 3. From project to app store

![From project to store: build the app files in the cloud with Expo Build; test them with real users through internal or closed testing; submit to Google Play and the App Store with store listings, privacy information and screenshots; then send small JavaScript fixes with Expo Update.](/lesson-images/mobile-apps/publish-flow.svg)

- **Build:** the stores need packaged app files. **Expo Build** (formerly called EAS Build) builds Android and iOS apps in the cloud with \`eas build --platform all\`, so you don't need a Mac to build an iPhone app. Expo's free plan includes a limited number of builds each month; check Expo's pricing page for current limits.
- **Store accounts:** Google Play has a **one-time US$25** registration fee. Apple's Developer Program costs **US$99 a year** (fee waivers exist for some nonprofits, accredited educational institutions and government bodies).
- **Testing rules:** Google Play requires new **personal** developer accounts to run a closed test with at least **12 testers for 14 days** before publishing to everyone.
- **Privacy:** both stores ask what data your app collects and why: Google Play's **Data safety** section and Apple's **privacy details**. Answer honestly; they must match your app and privacy policy.
- **Review:** Apple reviews every app against its App Review Guidelines; Google also reviews apps. Rejections are common for missing privacy information or unclear permission explanations, so read the guidelines first.
- **Updates:** **Expo Update** (formerly EAS Update) can send fixes to JavaScript, styles and images straight to installed apps, without a new store review. Changes to native code or permissions still need a new build.

#### 4. Your turn

1. Add accessibility labels to every button and test with TalkBack or VoiceOver.
2. Write Jest tests for \`basketTotals\` and \`checkOrder\`.
3. Read Google Play's testing requirement page and list what you would need to publish.

#### 5. Learn more

- [React Native: accessibility](https://reactnative.dev/docs/accessibility)
- [Expo: unit testing with Jest](https://docs.expo.dev/develop/unit-testing/)
- [Expo: Expo Build introduction](https://docs.expo.dev/build/introduction/)
- [Expo: submit to app stores](https://docs.expo.dev/deploy/submit-to-app-stores/)
- [Expo: Expo Update introduction](https://docs.expo.dev/eas-update/introduction/)
- [Expo: pricing](https://expo.dev/pricing)
- [Google Play: get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435)
- [Google Play: testing requirements for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465)
- [Google Play: Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469)
- [Apple Developer Program](https://developer.apple.com/programs/)
- [Apple: App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Apple: App privacy details](https://developer.apple.com/app-store/app-privacy-details/)`,
          lecture_notes: `#### Key points
- Accessibility: accessibilityLabel and accessibilityRole, 44–48 point targets, contrast, larger text; test with TalkBack and VoiceOver.
- Test plain functions with Jest, and test by hand on real phones, slow networks and screen readers.
- Expo Build makes Android and iOS app files in the cloud (\`eas build\`).
- Google Play: US$25 once; new personal accounts need 12 testers for 14 days. Apple: US$99 a year.
- Both stores require honest privacy information; Expo Update sends JavaScript fixes without a new review.

#### Words to know
- **Screen reader:** software that reads the screen aloud (TalkBack, VoiceOver).
- **Jest:** a JavaScript testing tool.
- **Build:** the packaged app file the stores accept.
- **Over-the-air update:** an update sent directly to installed apps.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_06_03',
          section_id: 'sec_mob_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of AI features, accessibility and publishing.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mob_30',
              lesson_id: 'les_mob_06_03',
              question: 'Where should an AI service’s secret key be kept?',
              options: [
                'On your server',
                'In an EXPO_PUBLIC_ variable',
                'In the app’s code',
                'In the app’s description',
              ],
              position: 1,
            },
            {
              id: 'q_mob_31',
              lesson_id: 'les_mob_06_03',
              question: 'What does Expo’s documentation say about EXPO_PUBLIC_ variables?',
              options: [
                'Tablets only',
                'They are deleted on install',
                'They are visible in plain text in the app',
                'They are always encrypted and hidden from anyone who downloads the app',
              ],
              position: 2,
            },
            {
              id: 'q_mob_32',
              lesson_id: 'les_mob_06_03',
              question: 'Why should the server add today’s menu to AI requests?',
              options: [
                'To make each request slower so the server isn’t overloaded',
                'To change the icon',
                'To hide prices',
                'So suggestions match real dishes',
              ],
              position: 3,
            },
            {
              id: 'q_mob_33',
              lesson_id: 'les_mob_06_03',
              question: 'What does accessibilityLabel do?',
              options: [
                'Gives screen readers a description',
                'Sets the price shown on the app’s store page',
                'Changes the font',
                'Names the build file',
              ],
              position: 4,
            },
            {
              id: 'q_mob_34',
              lesson_id: 'les_mob_06_03',
              question: 'What is Google Play’s registration fee?',
              options: [
                'Free forever',
                'US$25 once',
                'US$500 a month',
                'US$99 a year',
              ],
              position: 5,
            },
            {
              id: 'q_mob_35',
              lesson_id: 'les_mob_06_03',
              question: 'What can Expo Update change without a new store review?',
              options: [
                'The phone’s operating system',
                'Native code, permissions and the app’s store account details',
                'Store fees',
                'JavaScript, styles and images',
              ],
              position: 6,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mob_07',
      course_id: 'crs_mobile_apps_66',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_mob_07_01',
          section_id: 'sec_mob_07',
          title: '7.1 Capstone: the Chop Corner app',
          type: 'article',
          summary: 'Build and test a multi-screen ordering app with storage, forms, accessibility, tests and one extra feature.',
          implementation_tip: 'Work through the test-case table before you finish.',
          content: `### Capstone: the Chop Corner app

Now bring everything together. Build the Chop Corner app, or an app of your own with the same features, and test it on a real phone.

#### 1. What to build

![The capstone app’s screens: a menu tab with a FlatList of dishes from the server; dish details from a dynamic route; a basket tab with plus and minus buttons and the delivery rules; a checkout form with validation; a find us screen using location with a fallback list; and an AI menu helper that calls your server.](/lesson-images/mobile-apps/capstone-screens.svg)

**Required:**

1. **Menu tab:** dishes fetched from a server (or a hosted JSON file) with loading, error and ready states, shown in a FlatList.
2. **Dish details:** a dynamic route that handles "not found".
3. **Basket tab:** + and − buttons, subtotal, delivery and total using the rules (₦800, free from ₦10,000 or for members), saved with AsyncStorage.
4. **Checkout:** name, phone and address with the right keyboards and clear errors.
5. **Accessibility:** labels on every button, 44-point targets, works with larger text.
6. **Tests:** Jest tests for the basket and form rules.

**Choose at least one extra:**

- **Find us:** nearest branch with location permission, and a list if permission is denied.
- **Review photo:** pick a photo with ImagePicker.
- **Reminder:** a local notification.
- **AI helper:** through your own server, never with the key in the app.

#### 2. Test cases to check

| Test | Expected |
|---|---|
| 2 jollof rice + 1 zobo | Subtotal ₦3,400, delivery ₦800, total ₦4,200 |
| 5 chicken | Subtotal ₦10,000, delivery free |
| Loyalty member, 2 jollof + 1 zobo | Total ₦3,400 |
| Close and reopen the app | Basket is still there |
| Wi-Fi off, open the menu | Friendly error and Try again |
| Phone \`12345\` at checkout | Clear phone error; other fields kept |
| \`/dish/999\` | "Couldn't find that dish" |
| Location denied | Branch list still works |
| Screen reader on | Every button is read out sensibly |

#### 3. Using AI coding tools

You may use an AI coding assistant. Keep a short note of where you used it, make sure you understand every line you keep, and check the code against the official Expo and React Native documentation.

#### 4. Share it

Share your project with a friend through Expo Go and ask them to try ordering. Watch where they hesitate. Put the code on GitHub (see the Git course), with a README explaining how to run it and a screenshot of each screen.

#### 5. Learn more

- [Expo: create a project](https://docs.expo.dev/get-started/create-a-project/)
- [Expo: create your first build](https://docs.expo.dev/build/setup/): if you want to try a real build`,
          lecture_notes: `#### Key points
- Required: menu with three states, dish details, basket with rules saved on device, checkout form, accessibility, Jest tests.
- At least one extra: location with fallback, review photo, local reminder, or AI helper through your server.
- Check all the test cases in the table, including ₦4,200, free delivery at ₦10,000 and errors.
- Note AI tool use; share through Expo Go; document on GitHub.

#### Words to know
- **Capstone:** a final project combining the whole course.
- **README:** a file explaining what a project is and how to run it.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mob_07_02',
          section_id: 'sec_mob_07',
          title: '7.2 Review and final test preparation',
          type: 'article',
          summary: 'The big picture, key ideas, course numbers, common mistakes and how to prepare.',
          implementation_tip: 'Retake any quiz where you scored less than full marks.',
          content: `### Review and final test preparation

Here's the whole course on one page, before the final test.

#### 1. The big picture

![The course in one picture: set up Expo; build screens with core components and Flexbox; add touch, state and forms; navigate and fetch data; use storage and phone features with permission; add AI safely and ship an accessible, tested app.](/lesson-images/mobile-apps/big-picture.svg)

#### 2. Key ideas to remember

| Topic | Remember |
|---|---|
| React Native | View, Text and friends become native views; no HTML |
| Expo | \`npx create-expo-app@latest\`, \`npx expo start\`, Expo Go |
| Text | Every piece of text goes inside \`<Text>\` |
| Styling | JavaScript objects, camelCase, unitless numbers |
| Flexbox | Defaults to a column |
| Lists | FlatList with data, renderItem and a string keyExtractor |
| Touch | Pressable and onPress; targets at least 44–48 points |
| Forms | TextInput with onChangeText and the right keyboardType |
| Navigation | Expo Router: files in app/ are screens; dish/[id].js |
| Data | Loading, error with Try again, ready |
| Storage | AsyncStorage is unencrypted; SecureStore encrypts small secrets |
| Permissions | Ask when needed, explain, handle "no" |
| Notifications | Local work in Expo Go; Android push needs a development build |
| AI | Secret keys stay on your server; EXPO_PUBLIC_ values are visible |
| Publishing | Expo Build, store fees (US$25 once; US$99 a year), privacy details, Expo Update |

#### 3. Numbers from the course

- Delivery: **₦800**, free from **₦10,000** or for loyalty members.
- 2 jollof rice + 1 zobo = **₦4,200**; 5 chicken = **₦10,000** with free delivery.
- Google Play new personal accounts: **12 testers for 14 days**.

#### 4. Common mistakes

- Text outside a \`<Text>\` component.
- Using ScrollView for long lists.
- Forgetting width and height on network images.
- Storing secrets in the app or in \`EXPO_PUBLIC_\` variables.
- Asking for every permission on first launch.
- No error state when the network fails.

#### 5. Preparing for the final test

- The test has **30 questions** and takes **45 minutes**; you need **70% to pass**.
- Retake any module quiz where you scored less than full marks, and reread the key points at the end of each lesson.

Good luck, and keep building: the best way to learn mobile development is to ship small apps.`,
          lecture_notes: `#### Key points
- Review the summary table and course numbers.
- Avoid common mistakes: loose text, ScrollView for long lists, image sizes, secrets in the app, early permissions, missing error states.
- Final test: 30 questions, 45 minutes, 70% to pass.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
