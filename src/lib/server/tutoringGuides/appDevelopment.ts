import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: App Development (track id app-development). Staff only. */
export const APP_DEVELOPMENT_GUIDE: TutoringGuide = {
  trackId: 'app-development',
  updated: '2026-12-20',
  summary:
    'App Development teaches learners aged 14 and up to design and build mobile apps with React Native and Expo: planning for touch screens, building screens and navigation, using the camera, location and notifications, saving data online and preparing an app for release. The track is 24 one-hour lessons, usually 2 a week for 12 weeks. JavaScript basics help a lot; if the learner has none, plan extra time early or suggest Web Development first.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 14 and up; some JavaScript helps' },
    { label: 'Tools', value: 'VS Code, Node.js, Expo, the Expo Go app on a phone (or a simulator), Supabase or Firebase' },
    { label: 'Projects', value: 'Planner app (lesson 9), social feed app (lesson 20), own app idea (lesson 24)' },
    { label: 'Ends with', value: 'An app running on a phone and a release-ready build plan' },
  ],
  beforeFirstLesson: [
    'Read the request: age, coding experience and app ideas.',
    'Check the learner has a phone to test on (with Expo Go) or a laptop that can run an Android emulator or iOS simulator.',
    'Plan to install Node.js and create the first Expo app in lesson 1.',
    'Accounts needed later (Expo, Supabase or Firebase) follow each service’s age rules; for under-18s, a parent creates or approves them.',
    'If the learner has no JavaScript, prepare 2 refresher lessons from the Web Development guide.',
  ],
  firstLesson: {
    intro: 'The hook is seeing their own app on their own phone. Aim to get “Hello, [name]” running in Expo Go in the first lesson.',
    questions: [
      'Which apps do you use most? What do you like about how they work?',
      'Have you written JavaScript or React before?',
      'What app would you love to build?',
      'Which phone do you have (Android or iPhone)?',
    ],
    placement: [
      { ifLearner: 'has no JavaScript', then: 'Add 2–3 JavaScript lessons before module 2, using the Web Development guide.' },
      { ifLearner: 'knows JavaScript but not React', then: 'Follow the plan, explaining components and state carefully in module 2.' },
      { ifLearner: 'knows React for the web', then: 'Move quickly through module 2 and spend more time on device features and release.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Test on a real phone often. Touch, size and speed feel different from a laptop.',
    'Sketch every screen before building it.',
    'Keep each component small and named after what it shows.',
    'Use the Expo documentation as the source of truth; libraries change quickly.',
  ],
  modules: [
    {
      title: 'Designing for touch screens',
      lessons: [
        lesson(1, 'Welcome and a first app on your phone', 'Create an Expo app and run it on a phone.', [
          [10, 'Get to know the learner with the first-lesson questions.'],
          [20, 'Install Node.js; create an Expo app; open it in Expo Go with the QR code.'],
          [20, 'Change the text and colours and watch it update live.'],
          [5, 'Check: the learner can start the app again on their own.'],
          [5, 'Wrap-up and homework.'],
        ], 'The app runs on the phone.', 'Screenshot 3 apps you like and note one good design detail in each.',
        'import { Text, View } from "react-native";\n\nexport default function App() {\n  return (\n    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>\n      <Text style={{ fontSize: 24 }}>Hello, Ada!</Text>\n    </View>\n  );\n}', 'jsx'),
        lesson(2, 'Designing for touch', 'Apply touch-design basics: thumb reach, tap targets, navigation patterns.', [
          [5, 'Look at the screenshots.'],
          [15, 'Thumb zones, 44–48 point tap targets, tabs versus stacks, readable text sizes.'],
          [25, 'Critique 3 apps and list rules for the learner’s own apps.'],
          [10, 'Check task: spot 3 problems in a poorly designed screen.'],
          [5, 'Wrap-up and homework.'],
        ], 'Problems found with reasons.', 'Sketch the screens of a planner app.'),
        lesson(3, 'Wireframing the planner app', 'Wireframe the project 1 app and plan its components.', [
          [5, 'Look at the sketches.'],
          [20, 'Turn the sketches into wireframes (paper or Figma) and list the components.'],
          [25, 'Start building the main screen layout.'],
          [5, 'Check: the plan matches the wireframes.'],
          [5, 'Wrap-up and homework.'],
        ], 'Wireframes and a component list exist.', 'Do the React Native “core components” tutorial page.'),
      ],
      commonMistakes: [
        { mistake: 'Tiny buttons', help: 'Use at least 44–48 points for tap targets.' },
        { mistake: 'Designing for a laptop screen', help: 'Test on the phone every lesson.' },
      ],
    },
    {
      title: 'Building screens and layouts',
      lessons: [
        lesson(4, 'Core components and styles', 'Use View, Text, Image, Pressable and StyleSheet.', [
          [5, 'Talk about the tutorial.'],
          [15, 'Core components and StyleSheet; how styles differ from CSS.'],
          [25, 'Build a profile card and a button component.'],
          [10, 'Check task: make the button show a pressed state.'],
          [5, 'Wrap-up and homework.'],
        ], 'Components look right on the phone.', 'Make one more reusable component.'),
        lesson(5, 'Layouts with flexbox', 'Lay out screens with flexbox and safe areas.', [
          [5, 'Look at the component.'],
          [15, 'Flex direction (column by default), justify, align, gaps, SafeAreaView.'],
          [25, 'Build the planner’s main screen layout.'],
          [10, 'Check: the layout works on a small and a large phone.'],
          [5, 'Wrap-up and homework.'],
        ], 'No cut-off content.', 'Prepare a list of 20 sample tasks.'),
        lesson(6, 'Lists', 'Show long lists efficiently with FlatList.', [
          [5, 'Look at the sample tasks.'],
          [15, 'FlatList, keyExtractor, renderItem, empty states.'],
          [25, 'Show the tasks in a FlatList with a nice row component.'],
          [10, 'Check task: show a message when the list is empty.'],
          [5, 'Wrap-up and homework.'],
        ], 'The list scrolls smoothly.', 'Think about how a user adds a task.'),
        lesson(7, 'State and input', 'Add, complete and delete items with state and TextInput.', [
          [5, 'Talk about adding tasks.'],
          [15, 'useState, TextInput, keyboard handling.'],
          [25, 'Add, complete and delete tasks.'],
          [10, 'Check: empty tasks cannot be added.'],
          [5, 'Wrap-up and homework.'],
        ], 'All actions work.', 'List what the planner still needs.'),
        lesson(8, 'Project 1: building the planner', 'Build the planner’s remaining features.', [
          [5, 'Look at the list.'],
          [40, 'Build: due dates or categories, filters and tidy styling.'],
          [10, 'Test on the phone.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 1 marking guide.', 'Use the app for a day and note problems.'),
        lesson(9, 'Saving on the device and project 1 finish', 'Save data on the phone with AsyncStorage and present the planner.', [
          [5, 'Look at the notes.'],
          [20, 'AsyncStorage: save and load tasks.'],
          [10, 'Final fixes.'],
          [15, 'Present and mark together.'],
          [10, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Sketch a social feed app: screens and how you move between them.'),
      ],
      commonMistakes: [
        { mistake: 'Using web elements like div', help: 'Use View and Text; every string must be inside Text.' },
        { mistake: 'Keyboard covers the input', help: 'Use KeyboardAvoidingView or scroll.' },
        { mistake: 'Changing state arrays directly', help: 'Create a new array with the change.' },
      ],
    },
    {
      title: 'Moving between screens and sharing data',
      lessons: [
        lesson(10, 'Stack navigation', 'Move between screens with a stack navigator (or Expo Router).', [
          [5, 'Look at the sketch.'],
          [15, 'Navigation concepts; set up a stack with a list and a detail screen.'],
          [25, 'Feed screen and post-detail screen.'],
          [10, 'Check: the back button works as expected.'],
          [5, 'Wrap-up and homework.'],
        ], 'Navigation works.', 'Decide which screens belong in tabs.'),
        lesson(11, 'Tabs and passing data', 'Add tabs and pass data between screens.', [
          [5, 'Talk about tabs.'],
          [15, 'Tab navigation; route parameters.'],
          [25, 'Feed, new post and profile tabs; open a post by its id.'],
          [10, 'Check task: show the right post for each id.'],
          [5, 'Wrap-up and homework.'],
        ], 'Correct data on each screen.', 'Note which data several screens need.'),
        lesson(12, 'Shared state', 'Share data across screens with React Context.', [
          [5, 'Look at the notes.'],
          [15, 'Why prop drilling hurts; Context with a provider and a hook.'],
          [25, 'Share posts and the current user across tabs.'],
          [10, 'Check: a new post appears in the feed immediately.'],
          [5, 'Wrap-up and homework.'],
        ], 'Shared state works.', 'Find a free API with images (resources).'),
        lesson(13, 'Fetching data from APIs', 'Load data from an API with loading, error and refresh states.', [
          [5, 'Look at the API.'],
          [15, 'fetch with async/await, useEffect, pull-to-refresh.'],
          [25, 'Load sample posts from the API into the feed.'],
          [10, 'Check: airplane mode shows a friendly error.'],
          [5, 'Wrap-up and homework.'],
        ], 'All states handled.', 'Think about how photos should work in the feed.'),
      ],
      commonMistakes: [
        { mistake: 'Navigators nested in confusing ways', help: 'Draw the navigation tree before coding.' },
        { mistake: 'Passing whole objects in route parameters', help: 'Pass an id and look up the data.' },
        { mistake: 'No loading or error state', help: 'Every fetch needs both.' },
      ],
    },
    {
      title: 'Using the camera, location and notifications',
      lessons: [
        lesson(14, 'Camera and photos', 'Take or pick photos with permission handling.', [
          [5, 'Talk about photos.'],
          [15, 'Permissions done well: ask at the right moment and explain why. expo-image-picker.'],
          [25, 'Add a photo to a new post.'],
          [10, 'Check: refusing permission shows a helpful message.'],
          [5, 'Wrap-up and homework.'],
        ], 'Permission refusal handled.', 'Decide whether location is useful for your app.'),
        lesson(15, 'Location', 'Get the device location responsibly.', [
          [5, 'Talk about location.'],
          [15, 'expo-location, foreground permission, privacy: only what you need.'],
          [25, 'Tag a post with a city name (not exact coordinates).'],
          [10, 'Check task: explain why exact location is risky to share.'],
          [5, 'Wrap-up and homework.'],
        ], 'Location is approximate and optional.', 'Think of one useful notification for your app.'),
        lesson(16, 'Notifications', 'Schedule local notifications.', [
          [5, 'Hear the idea.'],
          [15, 'Local versus push notifications; permissions; not annoying users.'],
          [25, 'Schedule a reminder notification in the planner or feed app.'],
          [10, 'Check: the notification arrives at the right time.'],
          [5, 'Wrap-up and homework.'],
        ], 'Notification works.', 'Create a Supabase or Firebase account (parent-approved for under-18s).'),
        lesson(17, 'Project 2: building the social feed', 'Build the social feed’s main features with photos.', [
          [5, 'Check the account.'],
          [40, 'Build: create posts with photos and captions, feed and profile.'],
          [10, 'Test on the phone.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 2 marking guide.', 'List what must be saved online.'),
      ],
      commonMistakes: [
        { mistake: 'Asking for every permission at start-up', help: 'Ask when the feature is used, with a reason.' },
        { mistake: 'Storing exact locations', help: 'Use approximate places, and only if needed.' },
        { mistake: 'Too many notifications', help: 'One useful notification beats five annoying ones.' },
      ],
    },
    {
      title: 'Saving data online and getting an app ready to release',
      lessons: [
        lesson(18, 'Saving data online', 'Save and load posts from Supabase or Firebase.', [
          [5, 'Look at the list.'],
          [15, 'Tables or collections, the client library, public versus secret keys.'],
          [25, 'Save and load posts online; upload photos to storage.'],
          [10, 'Check: posts survive reinstalling the app.'],
          [5, 'Wrap-up and homework.'],
        ], 'Data is online.', 'Read the auth quick start for the chosen service.'),
        lesson(19, 'Sign-in and protecting data', 'Add sign-in and make sure users can only change their own posts.', [
          [5, 'Talk about the reading.'],
          [15, 'Sign-up, sign-in, sessions; security rules or row level security.'],
          [25, 'Add sign-in; protect posts so only the author can edit or delete.'],
          [10, 'Check: test with two accounts.'],
          [5, 'Wrap-up and homework.'],
        ], 'Two-account test passes.', 'List what is left for project 2.'),
        lesson(20, 'Project 2: finish and show', 'Finish and present the social feed app.', [
          [5, 'Look at the list.'],
          [25, 'Finish and polish.'],
          [20, 'Present and mark together.'],
          [5, 'Agree on the project 3 idea.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Write a one-page plan for your own app.'),
        lesson(21, 'Project 3: planning your own app', 'Plan the learner’s own app, small enough to finish.', [
          [5, 'Read the plan.'],
          [20, 'Cut to must-haves; wireframe the screens.'],
          [25, 'Set up the project and build the first screen.'],
          [5, 'Check: plan and first screen ready.'],
          [5, 'Wrap-up and homework.'],
        ], 'A small, clear plan.', 'Build one more screen.'),
        lesson(22, 'Project 3: building', 'Build the own app’s main features.', [
          [5, 'Agree on today’s goal.'],
          [40, 'Build and test on the phone.'],
          [10, 'Ask someone to try it and watch.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 3 marking guide.', 'Fix the biggest problem from the test.'),
        lesson(23, 'Getting ready to release', 'Prepare icons, splash screen, app details and a build.', [
          [5, 'Look at the fix.'],
          [15, 'App icon, splash screen, app.json settings, privacy policy, store rules; EAS Build.'],
          [25, 'Add the icon and splash; make a test build or a shareable preview.'],
          [10, 'Check: a release checklist is complete or has a plan.'],
          [5, 'Wrap-up and homework.'],
        ], 'Release checklist done.', 'Prepare a showcase.'),
        lesson(24, 'Showcase and next steps', 'Present all three apps and agree next steps.', [
          [20, 'Showcase on the phone.'],
          [15, 'Final review questions across the track.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: publishing (with a parent for under-18s), Digital Design or Working as a Developer.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Secret keys in the app', help: 'Apps can be unpacked: only public keys go in the app; protect data with rules.' },
        { mistake: 'No security rules', help: 'Test with two accounts before sharing.' },
        { mistake: 'Planning a giant app', help: 'Must-haves first; extras after the track.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a planner or to-do app',
      when: 'Lessons 3–9',
      brief: 'A planner app with a clean layout, list, add/complete/delete and data saved on the phone.',
      mustHave: ['Wireframes before building', 'FlatList with add, complete and delete', 'Data saved with AsyncStorage', 'Tested on a real phone'],
      stretch: ['Categories or due dates', 'Reminder notifications', 'Dark mode'],
      rubric: [
        { criterion: 'Works', secure: 'All features work on the phone.', developing: 'Bugs in key features.' },
        { criterion: 'Design', secure: 'Follows touch-design rules.', developing: 'Small targets or cramped layout.' },
        { criterion: 'Code', secure: 'Small, well-named components.', developing: 'One large file.' },
      ],
    },
    {
      title: 'Project 2: a simple social feed app',
      when: 'Lessons 10–20',
      brief: 'An app with sign-in, a feed of posts with photos, a new-post screen and a profile, saved online.',
      mustHave: ['Tabs and stack navigation', 'Photos with permission handling', 'Sign-in', 'Posts saved online; only authors can edit or delete'],
      stretch: ['Likes or comments', 'Location tags', 'Pull to refresh'],
      rubric: [
        { criterion: 'Features', secure: 'All must-haves work.', developing: 'Some missing.' },
        { criterion: 'Security and privacy', secure: 'Rules tested; permissions handled well.', developing: 'Data unprotected.' },
      ],
    },
    {
      title: 'Project 3: your own app idea, from start to finish',
      when: 'Lessons 21–24',
      brief: 'The learner’s own small app, planned, built, tested with a user and prepared for release.',
      mustHave: ['A plan with must-haves', 'Working core features', 'Tested with at least one person', 'Icon, splash and release checklist'],
      stretch: ['A shareable test build', 'Published (with a parent for under-18s)'],
      rubric: [
        { criterion: 'Scope', secure: 'Small and finished.', developing: 'Too big and unfinished.' },
        { criterion: 'Quality', secure: 'Polished and tested.', developing: 'Untested.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 14–15', advice: 'More JavaScript support and simpler apps; accounts created with a parent.' },
    { learner: 'Learners with web React experience', advice: 'Move fast through screens and spend more time on device features and release.' },
    { learner: 'Learners without a suitable laptop', advice: 'Use Expo Snack in the browser with Expo Go on the phone.' },
    { learner: 'Learners who move fast', advice: 'Add TypeScript, animations or push notifications.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Can explain components, state, navigation and permissions',
      'Protects user data with sign-in and rules',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', true),
  safeguarding: [
    ...CHILD_SAFEGUARDING,
    'Apps that use photos or location keep them private by default. No real photos of other people or exact locations in test data.',
    'Publishing to app stores needs an adult’s developer account for under-18s.',
  ],
  resources: [
    { label: 'Expo documentation', note: 'Getting started, Expo Go and EAS Build', url: 'https://docs.expo.dev/' },
    { label: 'React Native documentation', note: 'Core components and APIs', url: 'https://reactnative.dev/docs/getting-started' },
    { label: 'React Navigation', note: 'Stacks and tabs', url: 'https://reactnavigation.org/' },
    { label: 'Expo Snack', note: 'Build React Native apps in the browser', url: 'https://snack.expo.dev/' },
    { label: 'Supabase documentation', note: 'Database, auth and storage', url: 'https://supabase.com/docs' },
  ],
};
