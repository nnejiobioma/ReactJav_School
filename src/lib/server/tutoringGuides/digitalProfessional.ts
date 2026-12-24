import type { TutoringGuide } from '@/types/tutoringGuide';
import { ADULT_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: Working as a Developer (track id digital-professional). Staff only. */
export const DIGITAL_PROFESSIONAL_GUIDE: TutoringGuide = {
  trackId: 'digital-professional',
  updated: '2026-12-24',
  summary:
    'Working as a Developer bridges the gap between learning to code and working in a software team. Learners aged 16 and up practise Git and GitHub, the terminal, testing and automatic checks, clear documentation and developer job interviews. The track is 24 one-hour lessons, usually 2 a week for 12 weeks. Learners need some coding experience in any language; examples use Python or JavaScript, whichever the learner knows.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 16 and up; some coding experience' },
    { label: 'Tools', value: 'Git, GitHub, a terminal (bash or zsh; Git Bash or WSL on Windows), VS Code, pytest or Jest, GitHub Actions' },
    { label: 'Projects', value: 'Open-source contribution (lessons 5–24), test-and-check workflow (lesson 15), written project plan (lesson 19)' },
    { label: 'Ends with', value: 'Mock interviews and a showcase' },
  ],
  beforeFirstLesson: [
    'Read the request: coding experience, languages, goals (first job, internship, freelance) and any interview dates.',
    'Ask the learner to share a link to some code they wrote (GitHub or a file).',
    'Check Git is installed and a GitHub account exists (for 16–17-year-olds, GitHub’s terms apply; agree with a parent).',
    'Prepare a small practice repository with a few issues to work on in lessons 2–4.',
  ],
  firstLesson: {
    intro: 'Find out where the learner is and where they want to be, then do a first real Git commit together. Most learners know some Git commands but not the ideas behind them.',
    questions: [
      'What have you built so far? Show me your favourite project.',
      'Which languages and tools are you comfortable with?',
      'Have you used Git or worked on code with other people?',
      'What job or role are you aiming for, and when?',
    ],
    placement: [
      { ifLearner: 'has never used Git or a terminal', then: 'Take module 2 (terminal) before module 1, and go slowly through commits and branches.' },
      { ifLearner: 'uses Git daily on their own', then: 'Move quickly through lessons 1–3 and focus on pull requests, reviews and conflicts.' },
      { ifLearner: 'has interviews soon', then: 'Bring module 5 forward and weave in interview practice from the start.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Use real workflows: issues, branches, pull requests and reviews, even when it is just the two of you.',
    'Review the learner’s pull requests as a teammate would: kind, specific and actionable.',
    'Draw Git history on screen often; pictures make branches and merges clear.',
    'Treat communication (commit messages, PR descriptions, docs) as a skill as important as code.',
  ],
  modules: [
    {
      title: 'Git and GitHub: branches and pull requests',
      lessons: [
        lesson(1, 'Welcome: how teams build software', 'Explain the team workflow and make first commits with good messages.', [
          [10, 'Get to know the learner with the first-lesson questions.'],
          [10, 'The workflow: issue, branch, commits, pull request, review, merge, deploy.'],
          [25, 'Initialise a repository; stage and commit changes; read git log and git diff.'],
          [10, 'Check task: write 3 good commit messages for given changes.'],
          [5, 'Wrap-up and homework.'],
        ], 'Messages are clear and in the imperative (“Add login form”).', 'Make 5 small commits to a project of your own.'),
        lesson(2, 'Branches and merging', 'Create branches, merge them and draw the history.', [
          [5, 'Look at the commits.'],
          [15, 'Branches as pointers; switch, merge, fast-forward versus merge commits.'],
          [25, 'Feature branches in the practice repository; draw the history.'],
          [10, 'Check: explain the history graph.'],
          [5, 'Wrap-up and homework.'],
        ], 'Correct explanation.', 'Create two branches that change the same line.',
        'git switch -c feature/search\n# edit files\ngit add search.py\ngit commit -m "Add search by title"\ngit switch main\ngit merge feature/search', 'bash'),
        lesson(3, 'Merge conflicts', 'Resolve merge conflicts calmly.', [
          [5, 'Look at the two branches.'],
          [15, 'Why conflicts happen; reading conflict markers; resolving in VS Code.'],
          [25, 'Resolve 3 prepared conflicts.'],
          [10, 'Check: tests or the app still work after resolving.'],
          [5, 'Wrap-up and homework.'],
        ], 'Conflicts resolved correctly.', 'Push a project to GitHub.'),
        lesson(4, 'GitHub: pull requests and reviews', 'Open a pull request, review one and respond to feedback.', [
          [5, 'Look at the pushed project.'],
          [15, 'Remotes, push, pull; PR descriptions; review comments; respectful feedback.'],
          [25, 'Learner opens a PR on the practice repo; you review; they respond with new commits.'],
          [10, 'Check task: the learner reviews a PR you opened.'],
          [5, 'Wrap-up and homework.'],
        ], 'Useful, kind review comments.', 'Find 3 open-source projects you use or like.'),
        lesson(5, 'Open source: finding a first contribution', 'Find a suitable issue and read contribution guidelines.', [
          [5, 'Look at the projects.'],
          [15, 'Good first issues; README, CONTRIBUTING and code of conduct; asking to work on an issue.'],
          [25, 'Choose an issue for project 1 and comment politely on it.'],
          [10, 'Check: the learner explains the project’s contribution rules.'],
          [5, 'Wrap-up and homework.'],
        ], 'A suitable issue chosen.', 'Fork and set up the project locally.'),
        lesson(6, 'Project 1: starting the contribution', 'Set up the project, reproduce the issue and plan the change.', [
          [5, 'Check the set-up.'],
          [40, 'Run the project and its tests; reproduce the issue; plan and start the change on a branch.'],
          [10, 'Check: the learner explains the planned change.'],
          [5, 'Wrap-up and homework.'],
        ], 'Plan agreed.', 'Continue the change.'),
      ],
      commonMistakes: [
        { mistake: 'Huge commits', help: 'One idea per commit.' },
        { mistake: 'Working on main', help: 'Always branch first.' },
        { mistake: 'Force-pushing shared branches', help: 'Avoid it, or use --force-with-lease only on your own branch.' },
        { mistake: 'Taking review comments personally', help: 'Reviews are about the code; thank reviewers and ask questions.' },
      ],
    },
    {
      title: 'Using the terminal and setting up your tools',
      lessons: [
        lesson(7, 'Terminal basics', 'Move around and manage files in the terminal.', [
          [5, 'Contribution check-in.'],
          [15, 'pwd, ls, cd, mkdir, cp, mv, rm; paths; tab completion; history.'],
          [25, 'Terminal treasure hunt in a prepared folder.'],
          [10, 'Check task: create a project structure using only the terminal.'],
          [5, 'Wrap-up and homework.'],
        ], 'Structure created correctly.', 'Do everything in the terminal for one day.'),
        lesson(8, 'Pipes, search and scripts', 'Combine commands with pipes and write a small script.', [
          [5, 'How was the terminal day?'],
          [15, 'cat, less, grep, find, wc, pipes and redirection; a first shell script.'],
          [25, 'Search a code base and count things; write a script that sets up a project folder.'],
          [10, 'Check task: find every TODO in a project.'],
          [5, 'Wrap-up and homework.'],
        ], 'Correct command.', 'Write a script that automates something you do often.',
        'grep -rn "TODO" src/ | wc -l\nfind . -name "*.py" -newer README.md', 'bash'),
        lesson(9, 'Tools and environments', 'Use package managers, environment variables and editor set-up.', [
          [5, 'Look at the script.'],
          [15, 'npm or pip, virtual environments, .env files, PATH, editor extensions and settings.'],
          [25, 'Set up a clean development environment for the contribution project.'],
          [10, 'Check: the project runs from a fresh clone following the README.'],
          [5, 'Wrap-up and homework.'],
        ], 'Fresh-clone set-up works.', 'Note any step missing from the project’s README.'),
        lesson(10, 'Debugging and logs', 'Debug with a debugger, logs and a method.', [
          [5, 'Look at the README notes.'],
          [15, 'The method: reproduce, isolate, hypothesise, test. Debugger breakpoints; reading logs and stack traces.'],
          [25, 'Debug prepared bugs with the VS Code debugger.'],
          [10, 'Check task: explain a stack trace from the bottom up.'],
          [5, 'Wrap-up and homework.'],
        ], 'The method used out loud.', 'Continue the contribution.'),
      ],
      commonMistakes: [
        { mistake: 'rm -rf without checking', help: 'Run ls on the path first; never on a path you are unsure of.' },
        { mistake: 'Installing packages globally', help: 'Use a virtual environment or project-local packages.' },
        { mistake: 'Debugging by changing code randomly', help: 'Form a hypothesis and test it.' },
      ],
    },
    {
      title: 'Testing code and running automatic checks',
      lessons: [
        lesson(11, 'Why test: unit tests', 'Write unit tests with pytest or Jest.', [
          [5, 'Contribution check-in.'],
          [15, 'What tests prove; arrange-act-assert; good test names.'],
          [25, 'Write tests for a small module, including edge cases.'],
          [10, 'Check: break the code and see the tests fail.'],
          [5, 'Wrap-up and homework.'],
        ], 'Tests catch the break.', 'Add tests for a function in your own project.',
        'def test_discount_never_goes_below_zero():\n    assert apply_discount(price=5, percent=150) == 0', 'python'),
        lesson(12, 'Test-driven practice', 'Write a test first, then the code (a small kata).', [
          [5, 'Look at the tests.'],
          [15, 'Red, green, refactor.'],
          [25, 'A kata (for example a string calculator) test-first.'],
          [10, 'Check: refactor with tests still passing.'],
          [5, 'Wrap-up and homework.'],
        ], 'Tests pass after refactoring.', 'Read the contribution project’s tests.'),
        lesson(13, 'Linters and formatters', 'Set up a linter and formatter and fix what they find.', [
          [5, 'Talk about the project’s tests.'],
          [15, 'Ruff or ESLint, Black or Prettier; editor integration; pre-commit hooks.'],
          [25, 'Set them up on a project and fix the findings.'],
          [10, 'Check: a commit with bad formatting is fixed or blocked.'],
          [5, 'Wrap-up and homework.'],
        ], 'Tools run automatically.', 'Read the GitHub Actions quick start.'),
        lesson(14, 'GitHub Actions', 'Run tests and checks automatically on every push and pull request.', [
          [5, 'Talk about the reading.'],
          [15, 'Workflows, jobs, steps; triggers on push and pull_request; reading logs.'],
          [25, 'A workflow that installs dependencies, lints and tests.'],
          [10, 'Check: a failing test turns the PR red.'],
          [5, 'Wrap-up and homework.'],
        ], 'The check fails and passes as expected.', 'Add a status badge to the README.',
        'name: checks\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-python@v5\n        with:\n          python-version: "3.12"\n      - run: pip install -r requirements.txt\n      - run: ruff check .\n      - run: pytest', 'yaml'),
        lesson(15, 'Project 2: finish and show', 'Finish and present the test-and-check workflow.', [
          [5, 'Look at the badge.'],
          [25, 'Add a test coverage report and branch protection requiring checks.'],
          [20, 'Present: a PR that fails, is fixed and passes.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Read 3 READMEs you think are excellent.'),
      ],
      commonMistakes: [
        { mistake: 'Tests that test nothing', help: 'Break the code; a good test fails.' },
        { mistake: 'Secrets in workflow files', help: 'Use GitHub secrets.' },
        { mistake: 'Ignoring flaky tests', help: 'Fix or remove them; flaky tests destroy trust.' },
      ],
    },
    {
      title: 'Writing clear documentation',
      lessons: [
        lesson(16, 'README writing', 'Write a README that gets a new person running fast.', [
          [5, 'What made those READMEs good?'],
          [15, 'README structure: what, why, set-up, usage, contributing, licence.'],
          [25, 'Rewrite the README for one of the learner’s projects.'],
          [10, 'Check: you follow it from a fresh clone.'],
          [5, 'Wrap-up and homework.'],
        ], 'The README works from a fresh clone.', 'Comment and document one module of your code.'),
        lesson(17, 'Comments, docstrings and decision records', 'Write useful comments, docstrings and a decision record.', [
          [5, 'Look at the documented module.'],
          [15, 'Comment why, not what; docstrings; architecture decision records.'],
          [25, 'Improve comments and write a decision record for a real choice.'],
          [10, 'Check task: improve 3 poor comments.'],
          [5, 'Wrap-up and homework.'],
        ], 'Comments explain why.', 'Think of a software project to plan for project 3.'),
        lesson(18, 'Project 3: requirements', 'Write requirements and user stories for a software project.', [
          [5, 'Hear the idea.'],
          [15, 'Problem statement, users, user stories, acceptance criteria, out of scope.'],
          [25, 'Write the requirements section of the plan.'],
          [10, 'Check: every story has acceptance criteria.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 3 marking guide.', 'Draft the technical design.'),
        lesson(19, 'Project 3: design, estimates and risks', 'Finish and present the written project plan.', [
          [5, 'Look at the design draft.'],
          [25, 'Architecture diagram, data model, milestones, estimates and risks.'],
          [20, 'Present the plan as if to a team.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 3 meets every must-have item.', 'Update your CV and GitHub profile.'),
      ],
      commonMistakes: [
        { mistake: 'README with no set-up steps', help: 'Test the steps from a fresh clone.' },
        { mistake: 'Comments that repeat the code', help: 'Explain intent and reasons.' },
        { mistake: 'Plans without scope limits', help: 'Add an “out of scope” list.' },
      ],
    },
    {
      title: 'Preparing for developer job interviews',
      lessons: [
        lesson(20, 'CV and GitHub profile', 'Make the CV and GitHub profile show real work.', [
          [5, 'Look at the CV and profile.'],
          [15, 'What reviewers look for: impact, projects, clear writing; pinned repositories.'],
          [25, 'Improve the CV and pin the best projects with good READMEs.'],
          [10, 'Check: a 30-second skim shows the learner’s strengths.'],
          [5, 'Wrap-up and homework.'],
        ], 'Strengths visible in 30 seconds.', 'Contribution check-in: push the latest work.'),
        lesson(21, 'Coding interview approach', 'Solve problems out loud with a clear method.', [
          [5, 'Contribution check-in.'],
          [15, 'Clarify, examples, plan, code, test, complexity. Thinking aloud.'],
          [25, 'Two practice problems out loud.'],
          [10, 'Check: feedback on the method, not just the answer.'],
          [5, 'Wrap-up and homework.'],
        ], 'Method followed.', '3 practice problems, timed.'),
        lesson(22, 'Mock technical interview', 'Experience a realistic technical interview.', [
          [5, 'Set-up.'],
          [35, 'Mock interview: a coding problem and questions about the learner’s projects.'],
          [15, 'Detailed feedback.'],
          [5, 'Wrap-up and homework.'],
        ], 'Feedback recorded with 2 focus areas.', 'Prepare 5 STAR stories.'),
        lesson(23, 'Behavioural interviews', 'Answer behavioural questions with STAR stories.', [
          [5, 'Look at the stories.'],
          [15, 'STAR: situation, task, action, result. Common questions; questions to ask employers.'],
          [25, 'Practise answers and improve them.'],
          [10, 'Check: one polished answer.'],
          [5, 'Wrap-up and homework.'],
        ], 'A strong answer.', 'Prepare the showcase and finish the contribution.'),
        lesson(24, 'Showcase and next steps', 'Present the contribution and projects; agree next steps.', [
          [20, 'Showcase: the open-source contribution, the CI workflow and the project plan.'],
          [15, 'Final review across the track.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: applications, more contributions, Applied AI Engineering or a custom track.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Coding in silence', help: 'Think aloud; interviewers assess the process.' },
        { mistake: 'Jumping into code', help: 'Clarify and plan first.' },
        { mistake: 'Generic CV', help: 'Specific projects and results.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a contribution to an open-source project',
      when: 'Lessons 5–24',
      brief: 'A real contribution (code, tests or docs) to an open-source project, following its rules, submitted as a pull request.',
      mustHave: ['Follows the project’s contribution guidelines', 'A focused change on a branch', 'Tests or docs where the project expects them', 'A clear PR description, with review comments answered'],
      stretch: ['Merged', 'A second contribution'],
      rubric: [
        { criterion: 'Quality', secure: 'Clean, focused and tested.', developing: 'Messy or untested.' },
        { criterion: 'Communication', secure: 'Clear PR and respectful replies.', developing: 'Unclear or unresponsive.' },
      ],
    },
    {
      title: 'Project 2: an automatic test-and-check workflow on GitHub',
      when: 'Lessons 11–15',
      brief: 'A repository with tests, linting and a GitHub Actions workflow required to pass before merging.',
      mustHave: ['Meaningful unit tests', 'Linter and formatter', 'GitHub Actions on push and PR', 'Branch protection requiring checks'],
      stretch: ['Coverage report', 'Matrix testing across versions'],
      rubric: [
        { criterion: 'Tests', secure: 'Catch real bugs.', developing: 'Trivial tests.' },
        { criterion: 'Automation', secure: 'Checks block bad merges.', developing: 'Checks optional.' },
      ],
    },
    {
      title: 'Project 3: a written plan for a software project',
      when: 'Lessons 16–19',
      brief: 'A plan with requirements, design, milestones, estimates and risks, presented as to a team.',
      mustHave: ['Problem statement and users', 'User stories with acceptance criteria', 'Architecture diagram and data model', 'Milestones, estimates and risks', 'Out-of-scope list'],
      stretch: ['Turned into GitHub issues and a project board'],
      rubric: [
        { criterion: 'Clarity', secure: 'A developer could start from it.', developing: 'Vague.' },
        { criterion: 'Realism', secure: 'Sensible scope and risks.', developing: 'Over-ambitious.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 16–17', advice: 'Focus on portfolio, open source and internships; agree account set-up with a parent.' },
    { learner: 'Career changers', advice: 'Tailor interview practice to target roles; emphasise transferable experience.' },
    { learner: 'Windows users', advice: 'Use Git Bash or WSL so terminal lessons match.' },
    { learner: 'Learners with interviews soon', advice: 'Bring module 5 forward and add more mock interviews.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items (the contribution submitted, not necessarily merged)',
      'Uses branches, pull requests and reviews confidently',
      'Completed a mock interview and acted on the feedback',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', false),
  safeguarding: [
    ...ADULT_SAFEGUARDING,
    'Public GitHub profiles: help learners keep personal contact details private (use GitHub’s private email setting).',
  ],
  resources: [
    { label: 'Pro Git book', note: 'Free, complete Git reference', url: 'https://git-scm.com/book' },
    { label: 'Learn Git Branching', note: 'Interactive branching practice', url: 'https://learngitbranching.js.org/' },
    { label: 'GitHub Docs: GitHub Actions', note: 'Workflow quick start', url: 'https://docs.github.com/actions' },
    { label: 'Good First Issue', note: 'Beginner-friendly open-source issues', url: 'https://goodfirstissue.dev/' },
    { label: 'The Missing Semester (MIT)', note: 'Terminal, Git and tools', url: 'https://missing.csail.mit.edu/' },
  ],
};
