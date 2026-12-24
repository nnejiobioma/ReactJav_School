import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the App Development guide (track id
 * app-development: React Native with Expo), keyed by lesson number.
 * Staff only. Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const EXPO = 'https://docs.expo.dev';
const RN = 'https://reactnative.dev/docs';
const NAV = 'https://reactnavigation.org/docs';

const EXPO_CREATE = s('Create a project (Expo docs)', `${EXPO}/get-started/create-a-project/`, 'Official set-up guide for a new Expo app.');
const EXPO_TUTORIAL = s('Expo tutorial', `${EXPO}/tutorial/introduction/`, 'Official step-by-step app tutorial covering components, images and navigation.');
const RN_COMPONENTS = s('Core components and APIs (React Native)', `${RN}/components-and-apis`, 'Every built-in component.');
const HIG = s('Human Interface Guidelines (Apple)', 'https://developer.apple.com/design/human-interface-guidelines/', 'Apple’s design guidance for iPhone apps.');
const MATERIAL = s('Material Design 3 (Google)', 'https://m3.material.io/', 'Google’s design system for Android apps.');
const PERMISSIONS = s('Permissions (Expo docs)', `${EXPO}/guides/permissions/`, 'How to request and explain device permissions.');

export const APP_DEVELOPMENT_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'React Native builds real phone apps with JavaScript and React. Expo adds tools that make it much easier: create a project with “npx create-expo-app@latest”, start it with “npx expo start”, and open it on a phone with the Expo Go app by scanning the QR code.',
      'The phone and computer usually need to be on the same Wi-Fi network. Saving a file reloads the app on the phone almost instantly (fast refresh).',
    ],
    keyTerms: [
      { term: 'React Native', meaning: 'A framework for building phone apps with React.' },
      { term: 'Expo', meaning: 'Tools and services that make React Native apps easier to build and test.' },
      { term: 'Expo Go', meaning: 'A phone app for running projects during development.' },
      { term: 'Fast refresh', meaning: 'The app updates as soon as code is saved.' },
    ],
    misconceptions: [
      { idea: 'React Native is a website inside an app.', correction: 'It draws real native interface parts on the phone.' },
      { idea: 'You need a Mac to build any phone app.', correction: 'With Expo you can develop and test on Android and iPhone from Windows; publishing iPhone apps has extra steps.' },
    ],
    questions: ['What happens on the phone when you save a file?', 'Why might the QR code not connect?'],
    sources: [EXPO_CREATE, EXPO_TUTORIAL, s('Getting started (React Native)', `${RN}/getting-started`, 'Official introduction to React Native.')],
  },
  2: {
    notes: [
      'Phones are used with thumbs: put main actions in easy reach near the bottom, make tap targets at least about 44–48 points square, and leave space between them. Common navigation patterns are bottom tabs for main sections and stacks for drilling into details.',
      'Follow platform conventions (Apple’s guidelines and Google’s Material Design) so the app feels familiar.',
    ],
    keyTerms: [
      { term: 'Tap target', meaning: 'The area that responds to a touch.' },
      { term: 'Thumb zone', meaning: 'The part of the screen easy to reach with one thumb.' },
      { term: 'Navigation pattern', meaning: 'A standard way of moving around an app, such as tabs.' },
    ],
    misconceptions: [{ idea: 'Small buttons look cleaner, so they are better.', correction: 'Small targets cause mis-taps; size for fingers.' }],
    questions: ['Can you reach the main button with one thumb?', 'Is this target big enough?'],
    sources: [s('Touch target size (Nielsen Norman Group)', 'https://www.nngroup.com/articles/touch-target-size/', 'Research-based guidance on tap target sizes.'), s('Layout (Apple HIG)', 'https://developer.apple.com/design/human-interface-guidelines/layout', 'Layout and touch guidance.'), MATERIAL],
  },
  3: {
    notes: ['A wireframe is a simple sketch of each screen showing layout and content, without colours or detail. Wireframe the planner app’s screens, then list the components each needs (header, task item, input, button).', 'Planning components early makes building faster and keeps the design consistent.'],
    keyTerms: [{ term: 'Wireframe', meaning: 'A simple layout sketch of a screen.' }, { term: 'Component', meaning: 'A reusable part of the interface.' }],
    misconceptions: [{ idea: 'Wireframes must look polished.', correction: 'Rough is fine; they are for thinking, not showing off.' }],
    questions: ['Which parts repeat and could be one component?', 'What happens when the user taps this?'],
    sources: [HIG, MATERIAL, s('Thinking in React (React docs)', 'https://react.dev/learn/thinking-in-react', 'Breaking a design into components.')],
  },
  4: {
    notes: ['Core components replace HTML: View (a box), Text (all text must be inside it), Image, Pressable (tappable) and TextInput. Styles use JavaScript objects via StyleSheet.create, with camelCase properties (backgroundColor) and numbers without units.'],
    keyTerms: [{ term: 'View', meaning: 'A container, like a div.' }, { term: 'Pressable', meaning: 'A component that responds to taps.' }, { term: 'StyleSheet', meaning: 'Where React Native styles are defined.' }],
    misconceptions: [{ idea: 'Text can go straight inside a View.', correction: 'All text must be inside a <Text> component.' }, { idea: 'Styles use px units.', correction: 'Use plain numbers; they are density-independent points.' }],
    questions: ['Why does this text cause an error?', 'How would you make this box tappable?'],
    sources: [RN_COMPONENTS, s('Style (React Native)', `${RN}/style`, 'How styling works.'), s('Pressable (React Native)', `${RN}/pressable`, 'Handling taps.')],
  },
  5: {
    notes: ['React Native uses flexbox for layout, but the default direction is column (top to bottom), unlike the web. flex: 1 makes an element fill available space.', 'Safe areas keep content away from notches and system bars; use the safe area context provided with Expo.'],
    keyTerms: [{ term: 'flexDirection', meaning: 'Whether children are laid out in a column or row.' }, { term: 'Safe area', meaning: 'The part of the screen not covered by notches or bars.' }],
    misconceptions: [{ idea: 'flexDirection defaults to row like the web.', correction: 'In React Native it defaults to column.' }],
    questions: ['Why is content hidden under the notch?', 'How do we put two buttons side by side?'],
    sources: [s('Flexbox (React Native)', `${RN}/flexbox`, 'Layout with flexbox.'), s('Safe areas (Expo docs)', `${EXPO}/develop/user-interface/safe-areas/`, 'Handling notches and bars.'), RN_COMPONENTS],
  },
  6: {
    notes: ['FlatList renders long lists efficiently by only drawing items on screen. Give it data, a renderItem function and a keyExtractor returning a unique id. Avoid mapping hundreds of items inside a ScrollView.'],
    keyTerms: [{ term: 'FlatList', meaning: 'An efficient scrolling list component.' }, { term: 'keyExtractor', meaning: 'Gives each item a unique key.' }],
    misconceptions: [{ idea: 'ScrollView with map is fine for any list.', correction: 'For long lists it is slow; use FlatList.' }],
    questions: ['What is a good key for each task?', 'What shows when the list is empty?'],
    sources: [s('FlatList (React Native)', `${RN}/flatlist`, 'Official reference.'), RN_COMPONENTS, s('Rendering lists (React docs)', 'https://react.dev/learn/rendering-lists', 'Keys and lists in React.')],
  },
  7: {
    notes: ['useState holds the task list; TextInput updates a text state with onChangeText; a button adds a new task object to a copy of the array. Completing and deleting create new arrays with map and filter.', 'Never change state arrays directly; always set a new array.'],
    keyTerms: [{ term: 'TextInput', meaning: 'A text box for typing.' }, { term: 'Immutable update', meaning: 'Making a new copy instead of changing the original.' }],
    misconceptions: [{ idea: 'tasks.push(newTask) updates the screen.', correction: 'Use setTasks([...tasks, newTask]) so React re-renders.' }],
    questions: ['How do we delete one task?', 'Why make a new array?'],
    sources: [s('TextInput (React Native)', `${RN}/textinput`, 'Official reference.'), s('State: a component’s memory (React docs)', 'https://react.dev/learn/state-a-components-memory', 'useState explained.'), RN_COMPONENTS],
  },
  8: {
    notes: ['Build the planner’s remaining features from the wireframe and component list, testing on the phone after each feature.'],
    keyTerms: [{ term: 'Feature', meaning: 'One thing the app can do.' }],
    misconceptions: [{ idea: 'Testing in the simulator is enough.', correction: 'Test on a real phone; touch and size feel different.' }],
    questions: ['Which feature is next?', 'Does it work well with one thumb?'],
    sources: [EXPO_TUTORIAL, RN_COMPONENTS, HIG],
  },
  9: {
    notes: ['AsyncStorage saves small amounts of data on the device as strings: save with JSON.stringify and load with JSON.parse when the app starts (in useEffect). It is not secure storage; do not keep passwords or tokens there.', 'Present the finished planner.'],
    keyTerms: [{ term: 'AsyncStorage', meaning: 'Simple key-value storage on the device.' }, { term: 'Persistence', meaning: 'Data surviving after the app closes.' }],
    misconceptions: [{ idea: 'AsyncStorage is secure.', correction: 'It is not encrypted; use secure storage for secrets.' }],
    questions: ['When should we save?', 'What happens the first time, when nothing is saved?'],
    sources: [s('AsyncStorage (Expo docs)', `${EXPO}/versions/latest/sdk/async-storage/`, 'Installing and using AsyncStorage with Expo.'), s('useEffect (React docs)', 'https://react.dev/reference/react/useEffect', 'Loading data when the app starts.'), EXPO_TUTORIAL],
  },
  10: {
    notes: ['A stack navigator moves between screens like a pile of cards: navigate pushes a new screen, going back pops it. Expo Router does the same with files in an app/ folder, where each file is a screen.'],
    keyTerms: [{ term: 'Stack navigation', meaning: 'Screens stacked on top of each other, with a back action.' }, { term: 'Expo Router', meaning: 'File-based navigation for Expo apps.' }],
    misconceptions: [{ idea: 'Navigation reloads the app.', correction: 'It changes screens within the running app.' }],
    questions: ['What happens when the user presses back?', 'Which file is the home screen?'],
    sources: [s('Introduction to Expo Router', `${EXPO}/router/introduction/`, 'File-based navigation.'), s('React Navigation getting started', `${NAV}/getting-started/`, 'Stack navigation set-up.'), s('Hello React Navigation', `${NAV}/hello-react-navigation/`, 'First stack navigator.')],
  },
  11: {
    notes: ['Bottom tabs switch between main sections. Pass data to a screen with route parameters (an id is better than a whole object), then load the details on that screen.'],
    keyTerms: [{ term: 'Tabs', meaning: 'Buttons at the bottom for main sections.' }, { term: 'Route params', meaning: 'Data passed to a screen when navigating.' }],
    misconceptions: [{ idea: 'Pass whole objects between screens.', correction: 'Pass an id; large objects can go stale or slow navigation.' }],
    questions: ['What does the details screen need to know?', 'Which sections deserve a tab?'],
    sources: [s('Passing parameters (React Navigation)', `${NAV}/params/`, 'Route params explained.'), s('Bottom tab navigator (React Navigation)', `${NAV}/bottom-tab-navigator/`, 'Setting up tabs.'), MATERIAL],
  },
  12: {
    notes: ['React Context shares data across many screens without passing props through every level: create a context, wrap the app in a provider and read it with useContext. Keep context for truly shared data (signed-in user, theme).'],
    keyTerms: [{ term: 'Context', meaning: 'A way to share data with many components.' }, { term: 'Provider', meaning: 'The component that supplies context data.' }],
    misconceptions: [{ idea: 'Put all state in context.', correction: 'Only shared data; local state stays in components.' }],
    questions: ['Which data do several screens need?', 'Where should the provider go?'],
    sources: [s('Passing data deeply with context (React docs)', 'https://react.dev/learn/passing-data-deeply-with-context', 'Official guide.'), EXPO_TUTORIAL, s('Thinking in React (React docs)', 'https://react.dev/learn/thinking-in-react', 'Deciding where state lives.')],
  },
  13: {
    notes: ['fetch works in React Native as on the web. Show three states: loading, error (with a retry) and data. Pull-to-refresh on a FlatList uses refreshing and onRefresh.'],
    keyTerms: [{ term: 'Loading state', meaning: 'What the user sees while waiting.' }, { term: 'Pull to refresh', meaning: 'Dragging a list down to reload it.' }],
    misconceptions: [{ idea: 'Networks are always available on phones.', correction: 'Phones lose signal often; handle errors kindly.' }],
    questions: ['What does the user see with no signal?', 'How do they retry?'],
    sources: [s('Networking (React Native)', `${RN}/network`, 'Using fetch.'), s('FlatList (React Native)', `${RN}/flatlist`, 'refreshing and onRefresh.'), RN_COMPONENTS],
  },
  14: {
    notes: ['Expo Camera and Image Picker take or choose photos. Ask for permission only when needed, explain why, and handle “denied” gracefully (the app should still work).', 'Keep photos private by default; do not upload without the user’s action.'],
    keyTerms: [{ term: 'Permission', meaning: 'The user’s consent for the app to use a device feature.' }, { term: 'Image picker', meaning: 'A way to choose a photo from the gallery.' }],
    misconceptions: [{ idea: 'Ask for every permission at start-up.', correction: 'Ask when the feature is used, with a clear reason.' }],
    questions: ['What happens if the user says no?', 'When should we ask?'],
    sources: [s('ImagePicker (Expo docs)', `${EXPO}/versions/latest/sdk/imagepicker/`, 'Choosing and taking photos.'), s('Camera (Expo docs)', `${EXPO}/versions/latest/sdk/camera/`, 'Using the camera.'), PERMISSIONS],
  },
  15: {
    notes: ['expo-location gets the device position after permission. Use the lowest accuracy needed, only while the feature is in use, and never share location without clear consent. Location is sensitive personal data.'],
    keyTerms: [{ term: 'Location data', meaning: 'Where the device is; sensitive personal data.' }, { term: 'Accuracy', meaning: 'How precise the location is.' }],
    misconceptions: [{ idea: 'Precise, constant location is harmless.', correction: 'It can reveal home and routine; collect only what is needed.' }],
    questions: ['Does this feature need exact location?', 'Who can see it?'],
    sources: [s('Location (Expo docs)', `${EXPO}/versions/latest/sdk/location/`, 'Getting location with Expo.'), PERMISSIONS, s('Accessibility (React Native)', `${RN}/accessibility`, 'Also covers inclusive design for features like maps.')],
  },
  16: {
    notes: ['Local notifications are scheduled by the app on the device (reminders); push notifications come from a server. Ask permission, keep them useful and infrequent, and let users turn them off.'],
    keyTerms: [{ term: 'Local notification', meaning: 'A reminder scheduled on the device.' }, { term: 'Push notification', meaning: 'A message sent to the device from a server.' }],
    misconceptions: [{ idea: 'More notifications mean more engagement.', correction: 'Too many annoy users, who then turn them off or delete the app.' }],
    questions: ['Is this notification useful?', 'How does the user turn it off?'],
    sources: [s('Notifications (Expo docs)', `${EXPO}/versions/latest/sdk/notifications/`, 'Scheduling notifications.'), PERMISSIONS, HIG],
  },
  17: {
    notes: ['Build the social feed’s main features: a list of posts with photos, a create-post screen and navigation between them. Use sample data first, then connect a database next lesson.'],
    keyTerms: [{ term: 'Feed', meaning: 'A scrolling list of posts.' }, { term: 'Sample data', meaning: 'Fake data used while building.' }],
    misconceptions: [{ idea: 'Connect the database first.', correction: 'Build with sample data first to get the screens right.' }],
    questions: ['What does one post contain?', 'Which screens are needed?'],
    sources: [s('FlatList (React Native)', `${RN}/flatlist`, 'The feed list.'), s('ImagePicker (Expo docs)', `${EXPO}/versions/latest/sdk/imagepicker/`, 'Adding photos.'), EXPO_TUTORIAL],
  },
  18: {
    notes: ['Save and load posts from Supabase (or Firebase). Store photos in storage and the post data in a table with the photo’s path. Keys used in the app must be public (anon) keys only.'],
    keyTerms: [{ term: 'Backend', meaning: 'Servers and databases behind the app.' }, { term: 'Storage bucket', meaning: 'A place to store files such as photos.' }],
    misconceptions: [{ idea: 'Keys inside the app are hidden.', correction: 'Anyone can extract them; only public keys protected by security rules belong in apps.' }],
    questions: ['Where are photos stored?', 'Which key is in the app, and why is that safe?'],
    sources: [s('Supabase with Expo React Native', 'https://supabase.com/docs/guides/getting-started/quickstarts/expo-react-native', 'Official quickstart.'), s('Cloud Firestore (Firebase)', 'https://firebase.google.com/docs/firestore', 'Alternative database option.'), s('Row level security (Supabase)', 'https://supabase.com/docs/guides/database/postgres/row-level-security', 'Protecting data.')],
  },
  19: {
    notes: ['Add sign-in and protect data in the database: row level security (or Firebase rules) so users can only edit or delete their own posts. Test with two accounts.'],
    keyTerms: [{ term: 'Authentication', meaning: 'Checking who the user is.' }, { term: 'Security rules / RLS', meaning: 'Database rules on who can read or change data.' }],
    misconceptions: [{ idea: 'Hiding the delete button protects posts.', correction: 'Only database rules protect data.' }],
    questions: ['Can user B delete user A’s post?', 'How did you test it?'],
    sources: [s('Supabase Auth with React Native', 'https://supabase.com/docs/guides/auth/quickstarts/react-native', 'Sign-in set-up.'), s('Row level security (Supabase)', 'https://supabase.com/docs/guides/database/postgres/row-level-security', 'Policies.'), s('OWASP Top Ten', 'https://owasp.org/projects/top-ten', 'Access control risks.')],
  },
  20: {
    notes: ['Finish and present the social feed app, including how data is protected and what happens offline or on errors.'],
    keyTerms: [{ term: 'Edge case', meaning: 'An unusual situation such as no signal or an empty feed.' }],
    misconceptions: [{ idea: 'Only the happy path matters in a demo.', correction: 'Show error and empty states too.' }],
    questions: ['What happens with no signal?', 'How is each user’s data protected?'],
    sources: [EXPO_TUTORIAL, s('Row level security (Supabase)', 'https://supabase.com/docs/guides/database/postgres/row-level-security', 'Security recap.'), HIG],
  },
  21: {
    notes: ['Plan the learner’s own app: one problem, one main user, three core features, wireframes and a list of what will not be built. Small and finished beats big and unfinished.'],
    keyTerms: [{ term: 'MVP', meaning: 'Minimum viable product: the smallest useful version.' }],
    misconceptions: [{ idea: 'More features impress more.', correction: 'A focused app that works well impresses more.' }],
    questions: ['What problem does it solve, and for whom?', 'What will you leave out?'],
    sources: [HIG, MATERIAL, s('Thinking in React (React docs)', 'https://react.dev/learn/thinking-in-react', 'Planning components.')],
  },
  22: {
    notes: ['Build the main features in order of importance, testing on a phone after each. Keep a short list of bugs and fix the serious ones first.'],
    keyTerms: [{ term: 'Priority', meaning: 'How important a task is compared with others.' }],
    misconceptions: [{ idea: 'Polish as you go.', correction: 'Get core features working first, then polish.' }],
    questions: ['Is the most important feature working?', 'Which bug matters most?'],
    sources: [EXPO_TUTORIAL, RN_COMPONENTS, s('Debugging (React Native)', 'https://reactnative.dev/docs/debugging', 'Tools for finding bugs.')],
  },
  23: {
    notes: ['Release preparation: app icon and splash screen, app name and description, privacy policy, screenshots and a production build with EAS Build. Store accounts and publishing need an adult account holder for under-18s.', 'Store reviews check privacy and permissions carefully.'],
    keyTerms: [{ term: 'Build', meaning: 'The installable app file.' }, { term: 'EAS Build', meaning: 'Expo’s service for making app store builds.' }, { term: 'Privacy policy', meaning: 'A statement of what data the app collects and why.' }],
    misconceptions: [{ idea: 'Publishing is just uploading.', correction: 'Stores review apps against rules, especially privacy.' }],
    questions: ['What data does the app collect, and is that in the privacy policy?', 'Who owns the store account?'],
    sources: [s('Splash screen and app icon (Expo docs)', `${EXPO}/develop/user-interface/splash-screen-and-app-icon/`, 'Preparing icons and splash.'), s('EAS Build introduction (Expo docs)', `${EXPO}/build/introduction/`, 'Making production builds.'), s('App Store Review Guidelines (Apple)', 'https://developer.apple.com/app-store/review/guidelines/', 'What Apple checks before publishing.')],
  },
  24: {
    notes: ['Present all three apps. Next steps: publish one app with an adult account holder, learn TypeScript, add tests, or move to Applied AI Engineering.'],
    keyTerms: [{ term: 'Portfolio', meaning: 'A collection of work that shows your skills.' }],
    misconceptions: [{ idea: 'You must publish to have a real app.', correction: 'A working, demoed app on a phone is real experience.' }],
    questions: ['Which app would you publish first?', 'What would you add next?'],
    sources: [EXPO_TUTORIAL, HIG, MATERIAL],
  },
};
