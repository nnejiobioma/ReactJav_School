import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the UI/UX Design guide (track id
 * digital-design: user research, visual design, Figma, prototyping,
 * accessibility, design systems), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const FIG = 'https://help.figma.com/hc/en-us/articles';
const NNG = 'https://www.nngroup.com/articles';
const M3 = 'https://m3.material.io';

const UI_DESIGN = s('What is UI design? (Figma)', 'https://www.figma.com/resource-library/what-is-ui-design/', 'Figma’s plain-English introduction to UI design.');
const HEURISTICS = s('10 usability heuristics (Nielsen Norman Group)', `${NNG}/ten-usability-heuristics/`, 'The classic principles for usable interfaces.');
const LAWS_UX = s('Laws of UX', 'https://lawsofux.com/', 'Short, illustrated explanations of key design principles.');
const CONTRAST = s('WebAIM contrast checker', 'https://webaim.org/resources/contrastchecker/', 'Check whether text and background colours meet accessibility standards.');
const WCAG_QUICK = s('How to meet WCAG (W3C quick reference)', 'https://www.w3.org/WAI/WCAG22/quickref/', 'The official accessibility requirements, filterable by topic.');
const GOV_DS = s('GOV.UK Design System', 'https://design-system.service.gov.uk/', 'A respected public design system with components, patterns and research.');
const COMPONENTS = s('Guide to components in Figma', `${FIG}/360038662654-Guide-to-components-in-Figma`, 'Official guide to components and instances.');
const AUTO_LAYOUT = s('Guide to auto layout in Figma', `${FIG}/360040451373-Guide-to-auto-layout-in-Figma`, 'Official auto layout guide.');
const PROTOTYPING = s('Guide to prototyping in Figma', `${FIG}/360040314193-Guide-to-prototyping-in-Figma`, 'Official prototyping guide.');

export const DIGITAL_DESIGN_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'UX (user experience) design is about how well a product works for people: understanding their needs and making tasks easy. UI (user interface) design is the look and layout of screens: type, colour, spacing and components. Good products need both.',
      'Figma is a free, browser-based design tool. A frame is a screen or container (choose a phone size to start); shapes, text and images go inside frames.',
    ],
    keyTerms: [
      { term: 'UX design', meaning: 'Designing how a product works and feels to use.' },
      { term: 'UI design', meaning: 'Designing how screens look.' },
      { term: 'Frame', meaning: 'A container in Figma, often one screen.' },
    ],
    misconceptions: [
      { idea: 'Design is about making things pretty.', correction: 'Design is about solving problems for people; looks support that.' },
      { idea: 'UX and UI are the same.', correction: 'UX is how it works for people; UI is how it looks.' },
    ],
    questions: ['Which app do you find easy to use, and why?', 'What problem does a good design solve?'],
    sources: [UI_DESIGN, s('The definition of user experience (Nielsen Norman Group)', `${NNG}/definition-user-experience/`, 'What UX really means.'), s('UX design topic (Interaction Design Foundation)', 'https://ixdf.org/literature/topics/ux-design', 'A broad, readable overview.')],
  },
  2: {
    notes: ['Short user interviews uncover needs: ask open questions about past behaviour (“Tell me about the last time you…”), listen more than you talk and avoid leading questions (“Would you like a feature that…?”).', 'Five or so interviews usually reveal the main patterns. Take notes and look for repeated needs and frustrations.'],
    keyTerms: [{ term: 'User research', meaning: 'Learning about users’ needs and behaviour.' }, { term: 'Open question', meaning: 'A question that cannot be answered with yes or no.' }, { term: 'Leading question', meaning: 'A question that suggests the answer.' }],
    misconceptions: [{ idea: 'Ask users what features they want.', correction: 'Ask about their behaviour and problems; design the solution yourself.' }],
    questions: ['Is this question open or leading?', 'What need did several people mention?'],
    sources: [s('User interviews (Nielsen Norman Group)', `${NNG}/user-interviews/`, 'How to plan and run interviews.'), s('User research (GOV.UK Service Manual)', 'https://www.gov.uk/service-manual/user-research', 'Practical public-sector guidance.'), s('Design thinking (Interaction Design Foundation)', 'https://ixdf.org/literature/topics/design-thinking', 'The empathise–define–ideate process.')],
  },
  3: {
    notes: ['A user journey map shows the steps a person takes to reach a goal, with their thoughts, feelings and pain points at each step. A problem statement then focuses the design: “[User] needs [need] because [insight].”'],
    keyTerms: [{ term: 'Journey map', meaning: 'A diagram of the steps a user takes and how they feel.' }, { term: 'Pain point', meaning: 'A step where the user struggles.' }, { term: 'Problem statement', meaning: 'A short, clear description of the user problem to solve.' }],
    misconceptions: [{ idea: 'The problem statement should include the solution.', correction: 'It describes the need; solutions come later.' }],
    questions: ['Where is the biggest pain point?', 'Does the statement describe a need, not a feature?'],
    sources: [s('Journey mapping 101 (Nielsen Norman Group)', `${NNG}/journey-mapping-101/`, 'How to make journey maps.'), s('Problem statements (Nielsen Norman Group)', `${NNG}/problem-statements/`, 'Writing useful problem statements.'), s('Design (GOV.UK Service Manual)', 'https://www.gov.uk/service-manual/design', 'Designing from user needs.')],
  },
  4: {
    notes: ['Sketch many ideas quickly on paper, choose the best, then make low-detail wireframes in Figma: grey boxes, real headings and placeholder content, no colours or images yet. This keeps focus on layout and flow.'],
    keyTerms: [{ term: 'Sketch', meaning: 'A quick hand drawing of an idea.' }, { term: 'Wireframe', meaning: 'A simple layout of a screen without visual detail.' }, { term: 'Low fidelity', meaning: 'Rough and simple, for quick thinking.' }],
    misconceptions: [{ idea: 'Go straight to high-detail screens.', correction: 'Low-detail wireframes are faster to change and keep focus on structure.' }],
    questions: ['Which sketch solves the problem best?', 'Is the main action obvious?'],
    sources: [s('Guide to auto layout in Figma', `${FIG}/360040451373-Guide-to-auto-layout-in-Figma`, 'Helpful even in wireframes for spacing.'), UI_DESIGN, HEURISTICS],
  },
  5: {
    notes: ['Typography makes text readable and shows hierarchy. Use one or two typefaces, a body size of about 16 px on screens, line height around 1.4–1.6 and a clear size scale for headings. Limit line length to roughly 50–75 characters.'],
    keyTerms: [{ term: 'Typeface', meaning: 'A family of fonts, such as Inter.' }, { term: 'Type scale', meaning: 'A set of related text sizes.' }, { term: 'Line height', meaning: 'The vertical space between lines of text.' }],
    misconceptions: [{ idea: 'More fonts add interest.', correction: 'One or two typefaces look more professional and consistent.' }],
    questions: ['Is the body text big enough on a phone?', 'Can you tell headings from body text at a glance?'],
    sources: [s('Typography (Material Design 3)', `${M3}/styles/typography/overview`, 'Type scales and guidance.'), s('Practical Typography', 'https://practicaltypography.com/', 'Clear, opinionated typography rules.'), s('Google Fonts Knowledge', 'https://fonts.google.com/knowledge', 'Free lessons on choosing and using type.')],
  },
  6: {
    notes: ['A small palette: one main brand colour, one accent, neutrals (greys) and status colours (success, warning, error). Text needs enough contrast against its background: WCAG asks for at least 4.5:1 for normal text and 3:1 for large text.', 'Never use colour alone to carry meaning; add icons or text.'],
    keyTerms: [{ term: 'Palette', meaning: 'The set of colours a design uses.' }, { term: 'Contrast ratio', meaning: 'How different two colours are in brightness.' }, { term: 'Neutral', meaning: 'Greys and near-whites used for backgrounds and text.' }],
    misconceptions: [{ idea: 'Light grey text on white looks elegant and is fine.', correction: 'It often fails contrast and is hard to read; check it.' }],
    questions: ['Does this text pass the contrast check?', 'Is colour the only way this error is shown?'],
    sources: [CONTRAST, s('Color (Material Design 3)', `${M3}/styles/color/overview`, 'Colour roles and palettes.'), s('Coolors palette generator', 'https://coolors.co/', 'Quickly explore colour palettes.')],
  },
  7: {
    notes: ['A grid aligns content into columns; an 8-point spacing system uses multiples of 8 (8, 16, 24, 32) for consistent gaps. Aligning edges and repeating spacing make designs feel calm and organised.'],
    keyTerms: [{ term: 'Grid', meaning: 'Columns and gutters that align content.' }, { term: '8-point system', meaning: 'Spacing in multiples of 8 pixels.' }, { term: 'Alignment', meaning: 'Lining elements up along shared edges.' }],
    misconceptions: [{ idea: 'Spacing can be eyeballed.', correction: 'A spacing system keeps screens consistent and speeds up design.' }],
    questions: ['Is this spacing a multiple of 8?', 'Which edges should line up?'],
    sources: [s('The 8-point grid (Spec)', 'https://spec.fm/specifics/8-pt-grid', 'Why and how to use 8-point spacing.'), s('Accessible design (Material Design 3)', `${M3}/foundations/accessible-design/overview`, 'Layout, spacing and touch-target guidance with accessibility in mind.'), LAWS_UX],
  },
  8: {
    notes: ['Visual hierarchy guides the eye to what matters first using size, weight, colour, contrast and space. The squint test (blur your eyes) shows what stands out; it should be the most important element.'],
    keyTerms: [{ term: 'Visual hierarchy', meaning: 'The order in which people notice things.' }, { term: 'Emphasis', meaning: 'Making something stand out.' }, { term: 'White space', meaning: 'Empty space that separates and highlights content.' }],
    misconceptions: [{ idea: 'Making everything bold makes it important.', correction: 'If everything stands out, nothing does.' }],
    questions: ['What do you notice first when you squint?', 'Is that the most important thing?'],
    sources: [s('Visual hierarchy (Nielsen Norman Group)', `${NNG}/visual-hierarchy-ux-definition/`, 'Definition and techniques.'), LAWS_UX, UI_DESIGN],
  },
  9: {
    notes: ['Finish a set of app screens using typography, colour, grid and hierarchy, then hold a critique: the learner explains decisions, and feedback focuses on goals (“Does this help the user…?”), not personal taste.'],
    keyTerms: [{ term: 'Design critique', meaning: 'Structured feedback on a design against its goals.' }],
    misconceptions: [{ idea: 'Critique means saying what you like.', correction: 'Good critique judges whether the design meets user goals.' }],
    questions: ['What goal does this screen serve?', 'Which decision would you defend, and why?'],
    sources: [HEURISTICS, LAWS_UX, CONTRAST],
  },
  10: {
    notes: ['A component is a reusable design element (button, card); copies are instances that update when the main component changes. Variants group versions of a component (primary/secondary, default/hover/disabled) with properties.'],
    keyTerms: [{ term: 'Component', meaning: 'A reusable design element.' }, { term: 'Instance', meaning: 'A copy of a component that stays linked to it.' }, { term: 'Variant', meaning: 'A version of a component, such as a disabled button.' }],
    misconceptions: [{ idea: 'Copy and paste elements is the same as components.', correction: 'Pasted copies do not update together; instances do.' }],
    questions: ['Which elements repeat and should be components?', 'What states does this button need?'],
    sources: [COMPONENTS, s('Create and use variants (Figma)', `${FIG}/360056440594-Create-and-use-variants`, 'Official variants guide.'), GOV_DS],
  },
  11: {
    notes: ['Auto layout makes frames grow and shrink with their content, like CSS flexbox: set direction, spacing, padding and resizing (hug or fill). Buttons that resize with their label and lists that grow are typical uses.'],
    keyTerms: [{ term: 'Auto layout', meaning: 'Figma’s feature for flexible, content-aware layouts.' }, { term: 'Hug / fill', meaning: 'Whether a frame fits its content or fills its container.' }],
    misconceptions: [{ idea: 'Auto layout is only for advanced designers.', correction: 'It saves time even on simple buttons and cards.' }],
    questions: ['What happens when the button text gets longer?', 'Should this hug or fill?'],
    sources: [AUTO_LAYOUT, COMPONENTS, s('Flexbox (MDN)', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox', 'The CSS equivalent developers will use.')],
  },
  12: {
    notes: ['Styles and variables save decisions once: colour, text, effect styles, and variables for colours, numbers (spacing) and modes such as light and dark. Changing a style updates every use.'],
    keyTerms: [{ term: 'Style', meaning: 'A saved set of properties, such as a text style.' }, { term: 'Variable', meaning: 'A saved value, such as a colour or spacing, that can have modes.' }, { term: 'Design token', meaning: 'A named design decision shared with developers.' }],
    misconceptions: [{ idea: 'Hand-picking colours each time is fine.', correction: 'Styles and variables keep designs consistent and easy to change.' }],
    questions: ['Which colours should become variables?', 'How would dark mode work?'],
    sources: [s('Guide to styles in Figma', `${FIG}/360039238753-Guide-to-styles-in-Figma`, 'Official styles guide.'), s('Guide to variables in Figma', `${FIG}/15339657135383-Guide-to-variables-in-Figma`, 'Official variables guide.'), GOV_DS],
  },
  13: {
    notes: ['Organise components, styles and variables on a library page with clear names and short usage notes. Publishing a library lets other files use the same components.'],
    keyTerms: [{ term: 'Component library', meaning: 'An organised set of reusable components.' }, { term: 'Naming convention', meaning: 'A consistent way of naming things, e.g. Button/Primary.' }],
    misconceptions: [{ idea: 'Names do not matter.', correction: 'Clear names make components easy to find and use.' }],
    questions: ['Can someone else find the button they need?', 'Does each component have usage notes?'],
    sources: [s('Guide to libraries in Figma', `${FIG}/360041051154-Guide-to-libraries-in-Figma`, 'Publishing and using libraries.'), COMPONENTS, GOV_DS],
  },
  14: {
    notes: ['Rebuild the project 1 screens using the library. This shows how components and styles speed up work and expose inconsistencies to fix.'],
    keyTerms: [{ term: 'Consistency', meaning: 'Similar things looking and working the same way.' }],
    misconceptions: [{ idea: 'Detaching instances to tweak them is fine.', correction: 'Detaching breaks the link; update the component or add a variant instead.' }],
    questions: ['What inconsistencies did the rebuild reveal?', 'Should this become a new variant?'],
    sources: [COMPONENTS, AUTO_LAYOUT, HEURISTICS],
  },
  15: {
    notes: ['Prototype links connect frames with interactions (on tap, navigate to). A flow has a starting frame. Prototype only the paths needed to test the main task.'],
    keyTerms: [{ term: 'Prototype', meaning: 'A clickable simulation of the product.' }, { term: 'Flow', meaning: 'A connected set of screens for one task.' }, { term: 'Hotspot', meaning: 'An area that responds to a tap or click.' }],
    misconceptions: [{ idea: 'Link every possible screen.', correction: 'Prototype the main task; that is what you will test.' }],
    questions: ['What task will the prototype test?', 'Where does the flow start?'],
    sources: [PROTOTYPING, HEURISTICS, s('Usability testing 101 (Nielsen Norman Group)', `${NNG}/usability-testing-101/`, 'Preparing to test the prototype.')],
  },
  16: {
    notes: ['Smart animate moves matching layers smoothly between frames. Animation should have a purpose: show where something came from, give feedback or draw attention. Keep it short (around 200–300 ms) and respect reduced-motion preferences in the real product.'],
    keyTerms: [{ term: 'Smart animate', meaning: 'Figma’s automatic animation between matching layers.' }, { term: 'Easing', meaning: 'How an animation speeds up and slows down.' }, { term: 'Reduced motion', meaning: 'A user setting asking for less animation.' }],
    misconceptions: [{ idea: 'More animation makes a better experience.', correction: 'Unneeded animation slows users and can make some people unwell.' }],
    questions: ['What does this animation help the user understand?', 'Is it short enough?'],
    sources: [s('Smart animate (Figma)', `${FIG}/360039818874-Smart-animate-layers-between-frames`, 'Official guide.'), s('The role of animation in UX (Nielsen Norman Group)', `${NNG}/animation-purpose-ux/`, 'When animation helps.'), s('Motion (Material Design 3)', `${M3}/styles/motion/overview/how-it-works`, 'Durations and easing.')],
  },
  17: {
    notes: ['A usability test watches a few real users try tasks with the prototype while thinking aloud. Do not help or explain; note where they hesitate or fail. Five users typically reveal most major problems.'],
    keyTerms: [{ term: 'Usability test', meaning: 'Watching users try tasks to find problems.' }, { term: 'Think aloud', meaning: 'Users say what they are thinking as they work.' }, { term: 'Task', meaning: 'A goal you ask the user to complete.' }],
    misconceptions: [{ idea: 'Help users when they get stuck.', correction: 'Getting stuck is the finding; note it instead.' }],
    questions: ['Where did users hesitate?', 'Was the task wording neutral?'],
    sources: [s('Usability testing 101 (Nielsen Norman Group)', `${NNG}/usability-testing-101/`, 'How to run tests.'), s('Why you only need to test with 5 users (Nielsen Norman Group)', `${NNG}/why-you-only-need-to-test-with-5-users/`, 'The reasoning behind small tests.'), s('User research (GOV.UK Service Manual)', 'https://www.gov.uk/service-manual/user-research', 'Running research sessions.')],
  },
  18: {
    notes: ['Prioritise problems by how many users hit them and how badly they block the task. Fix the biggest first, then retest if possible.'],
    keyTerms: [{ term: 'Severity', meaning: 'How badly a problem affects users.' }, { term: 'Iteration', meaning: 'Improving the design in rounds.' }],
    misconceptions: [{ idea: 'Fix every comment.', correction: 'Fix the problems that most affect task success.' }],
    questions: ['Which problem blocked the most users?', 'How will you know the fix worked?'],
    sources: [HEURISTICS, s('Usability testing 101 (Nielsen Norman Group)', `${NNG}/usability-testing-101/`, 'Analysing results.'), PROTOTYPING],
  },
  19: {
    notes: ['Present the prototype as a case study: problem, research, design decisions, testing, changes and results. Case studies are the core of a design portfolio.'],
    keyTerms: [{ term: 'Case study', meaning: 'A story of a design project from problem to result.' }],
    misconceptions: [{ idea: 'A portfolio only needs final screens.', correction: 'Employers want to see the process and decisions.' }],
    questions: ['What changed because of testing?', 'What would you do next?'],
    sources: [UI_DESIGN, HEURISTICS, s('Design thinking (Interaction Design Foundation)', 'https://ixdf.org/literature/topics/design-thinking', 'Framing the process.')],
  },
  20: {
    notes: ['Design for everyone: enough contrast, readable text sizes, tap targets of at least 24×24 CSS pixels (44 points or more is better on phones), visible focus states, labels on inputs, not relying on colour alone and alt text for images. WCAG is the international standard.'],
    keyTerms: [{ term: 'Accessibility', meaning: 'Making products usable by disabled people and everyone else.' }, { term: 'WCAG', meaning: 'Web Content Accessibility Guidelines, the international standard.' }, { term: 'Focus state', meaning: 'How an element looks when selected with a keyboard.' }],
    misconceptions: [{ idea: 'Accessibility only helps a few people.', correction: 'It helps many people, including in bright sun, with injuries or as they age.' }],
    questions: ['Does every input have a label?', 'Can you see where keyboard focus is?'],
    sources: [s('Introduction to web accessibility (W3C)', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/', 'Why accessibility matters.'), WCAG_QUICK, CONTRAST],
  },
  21: {
    notes: ['A design system is a shared set of principles, components, patterns, styles and guidance that teams use to build consistent products. Document a small one: colours, type, spacing, key components and when to use each.'],
    keyTerms: [{ term: 'Design system', meaning: 'Shared components, styles and rules for a product.' }, { term: 'Pattern', meaning: 'A standard solution to a common design problem.' }],
    misconceptions: [{ idea: 'A design system is just a component library.', correction: 'It also includes principles, guidance and documentation.' }],
    questions: ['When should someone use this component?', 'What rule covers spacing?'],
    sources: [s('Design systems 101 (Nielsen Norman Group)', `${NNG}/design-systems-101/`, 'What design systems are.'), GOV_DS, s('Atlassian Design System', 'https://atlassian.design/', 'A well-documented commercial example.')],
  },
  22: {
    notes: ['A brand and style guide records the logo use, colours, typography, tone of voice and imagery style, with do’s and don’ts. It keeps every screen and document consistent.'],
    keyTerms: [{ term: 'Brand guide', meaning: 'Rules for how a brand looks and sounds.' }, { term: 'Tone of voice', meaning: 'The personality of the brand’s words.' }],
    misconceptions: [{ idea: 'A brand is just a logo.', correction: 'It is the whole look, voice and feel.' }],
    questions: ['What are the do’s and don’ts for the logo?', 'How does the brand sound?'],
    sources: [s('Uber brand guidelines', 'https://brand.uber.com/', 'A public example of a full brand guide.'), GOV_DS, s('Google Fonts Knowledge', 'https://fonts.google.com/knowledge', 'Choosing brand typography.')],
  },
  23: {
    notes: ['Handing off: name layers and components clearly, use styles and variables, annotate behaviour and states (hover, error, empty, loading), and share via Dev Mode so developers can inspect sizes, spacing and code hints. Talk with developers early.'],
    keyTerms: [{ term: 'Handoff', meaning: 'Passing designs to developers to build.' }, { term: 'Dev Mode', meaning: 'Figma’s view for developers to inspect designs.' }, { term: 'Annotation', meaning: 'A note explaining behaviour or details.' }],
    misconceptions: [{ idea: 'Developers only need the final screens.', correction: 'They need states, behaviour and spacing rules too.' }],
    questions: ['Is every state designed?', 'Are spacing and colours from variables?'],
    sources: [s('Guide to Dev Mode in Figma', `${FIG}/15023124644247-Guide-to-Dev-Mode-in-Figma`, 'Official Dev Mode guide.'), s('Guide to variables in Figma', `${FIG}/15339657135383-Guide-to-variables-in-Figma`, 'Tokens developers can use.'), GOV_DS],
  },
  24: {
    notes: ['Present the portfolio: the case study, the component library and the style guide. Next steps: more case studies, learning front-end basics (Web Development), or deeper research skills.'],
    keyTerms: [{ term: 'Design portfolio', meaning: 'Case studies showing your process and results.' }],
    misconceptions: [{ idea: 'Designers do not need to know code.', correction: 'Basic HTML and CSS knowledge helps designers work well with developers.' }],
    questions: ['Which case study best shows your process?', 'What will you learn next?'],
    sources: [UI_DESIGN, LAWS_UX, s('Introduction to web accessibility (W3C)', 'https://www.w3.org/WAI/fundamentals/accessibility-intro/', 'Keep accessibility central.')],
  },
};
