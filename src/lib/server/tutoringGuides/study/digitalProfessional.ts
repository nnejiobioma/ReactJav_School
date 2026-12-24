import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Professional Developer Skills guide (track
 * id digital-professional: Git, terminal, testing, docs, interviews), keyed
 * by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const GIT = 'https://git-scm.com/book/en/v2';
const GH = 'https://docs.github.com/en';

const PRO_GIT = s('Pro Git book (free, official)', `${GIT}`, 'The complete, free Git book. Chapters 2 and 3 cover everyday work and branching.');
const LGB = s('Learn Git Branching', 'https://learngitbranching.js.org/', 'Interactive visual exercises for branches, merges and rebases.');
const PR_DOCS = s('About pull requests (GitHub Docs)', `${GH}/pull-requests/reference/pull-requests`, 'What pull requests are and how they work.');
const SHELL = s('The Unix Shell (Software Carpentry)', 'https://swcarpentry.github.io/shell-novice/', 'Free, well-taught lessons on the terminal.');
const TIH = s('Tech Interview Handbook', 'https://www.techinterviewhandbook.org/', 'Free, practical guide to developer job applications and interviews.');

export const DIGITAL_PROFESSIONAL_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Teams build software with version control (Git): every change is saved as a commit with a message, work happens on branches, and changes are reviewed in pull requests before joining the main branch. Automatic checks run on each change.',
      'A good commit is one logical change with a clear message: a short summary in the imperative (“Add login form validation”), then a blank line and a body explaining why, if needed.',
    ],
    keyTerms: [
      { term: 'Git', meaning: 'A tool that records the history of changes to files.' },
      { term: 'Commit', meaning: 'A saved snapshot of changes with a message.' },
      { term: 'Repository', meaning: 'A project tracked by Git.' },
      { term: 'Staging', meaning: 'Choosing which changes go into the next commit (git add).' },
    ],
    misconceptions: [
      { idea: 'Git and GitHub are the same.', correction: 'Git is the tool on your computer; GitHub is a website that hosts Git repositories.' },
      { idea: 'Commit once at the end of the day.', correction: 'Small, focused commits make history easy to understand and undo.' },
    ],
    questions: ['What changed in this commit, and why?', 'What does git status show?'],
    sources: [s('Recording changes (Pro Git)', `${GIT}/Git-Basics-Recording-Changes-to-the-Repository`, 'add, commit, status and diff explained.'), s('How to write a Git commit message (Chris Beams)', 'https://cbea.ms/git-commit/', 'The widely used seven rules for commit messages.'), PRO_GIT],
  },
  2: {
    notes: ['A branch is a separate line of work. Create one for each feature (git switch -c feature-name), commit there, then merge it into main. Drawing the history as a graph helps learners see what merge does.', 'git log --oneline --graph shows the history in the terminal.'],
    keyTerms: [{ term: 'Branch', meaning: 'An independent line of development.' }, { term: 'Merge', meaning: 'Combining changes from one branch into another.' }, { term: 'main', meaning: 'The primary branch that holds finished work.' }],
    misconceptions: [{ idea: 'Branches copy the whole project.', correction: 'A branch is just a pointer to a commit; it is cheap and fast.' }],
    questions: ['Which branch are you on?', 'What will main look like after the merge?'],
    sources: [s('Basic branching and merging (Pro Git)', `${GIT}/Git-Branching-Basic-Branching-and-Merging`, 'Branching explained with diagrams.'), LGB, PRO_GIT],
  },
  3: {
    notes: ['A merge conflict happens when two branches change the same lines. Git marks the conflict with <<<<<<<, ======= and >>>>>>>. Decide what the final code should be, remove the markers, test, then commit.', 'Conflicts are normal in teams; stay calm and talk to whoever made the other change if unsure.'],
    keyTerms: [{ term: 'Merge conflict', meaning: 'When Git cannot combine changes automatically.' }, { term: 'Conflict markers', meaning: 'The <<<<<<<, ======= and >>>>>>> lines showing both versions.' }],
    misconceptions: [{ idea: 'Pick one side and delete the other.', correction: 'Often the right result combines both changes. Understand each first.' }],
    questions: ['What did each branch try to do?', 'Have you tested after resolving?'],
    sources: [s('Basic merge conflicts (Pro Git)', `${GIT}/Git-Branching-Basic-Branching-and-Merging`, 'See the “Basic Merge Conflicts” section.'), s('Resolving a merge conflict on GitHub', `${GH}/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-on-github`, 'Resolving in the browser.'), LGB],
  },
  4: {
    notes: ['A pull request (PR) proposes merging a branch, with a description of what changed and why, and how it was tested. Reviewers comment on lines, ask questions or approve.', 'Good reviews are kind and specific; responding to feedback well (thanking, explaining, fixing) is a professional skill.'],
    keyTerms: [{ term: 'Pull request', meaning: 'A request to merge changes, with discussion and review.' }, { term: 'Code review', meaning: 'Another developer checking changes before merge.' }],
    misconceptions: [{ idea: 'Review comments are personal criticism.', correction: 'Reviews are about the code and help everyone improve.' }],
    questions: ['What should the PR description include?', 'How would you reply to this comment?'],
    sources: [PR_DOCS, s('About pull request reviews (GitHub Docs)', `${GH}/pull-requests/reference/pull-request-reviews`, 'How reviews work.'), s('Contributing to a project (GitHub Docs)', `${GH}/get-started/exploring-projects-on-github/contributing-to-a-project`, 'Fork, branch, PR walkthrough.')],
  },
  5: {
    notes: ['Open source projects welcome contributions. Look for issues labelled “good first issue”, read the README, CONTRIBUTING file and code of conduct, and comment on the issue before starting work.', 'Documentation fixes and tests are valuable first contributions.'],
    keyTerms: [{ term: 'Open source', meaning: 'Software whose code anyone can read, use and improve.' }, { term: 'Issue', meaning: 'A reported bug or requested feature.' }, { term: 'Fork', meaning: 'Your own copy of someone else’s repository.' }],
    misconceptions: [{ idea: 'Only big code changes count.', correction: 'Docs, tests and small fixes are real, welcome contributions.' }],
    questions: ['What do the contribution guidelines require?', 'Is anyone already working on this issue?'],
    sources: [s('How to contribute to open source (Open Source Guides)', 'https://opensource.guide/how-to-contribute/', 'GitHub’s friendly guide for first-time contributors.'), s('Good First Issue', 'https://goodfirstissue.dev/', 'Curated beginner-friendly issues.'), s('Contributing to a project (GitHub Docs)', `${GH}/get-started/exploring-projects-on-github/contributing-to-a-project`, 'The fork-and-PR process.')],
  },
  6: {
    notes: ['Set up the project locally following its README, reproduce the issue (see it happen yourself), then write a short plan of the change. Ask maintainers if anything is unclear.'],
    keyTerms: [{ term: 'Reproduce', meaning: 'Make the bug happen on your own computer.' }, { term: 'Maintainer', meaning: 'A person who looks after an open source project.' }],
    misconceptions: [{ idea: 'Start coding immediately.', correction: 'Reproducing and planning first avoids wasted work.' }],
    questions: ['Can you make the bug happen?', 'What is your plan for the change?'],
    sources: [s('How to contribute to open source (Open Source Guides)', 'https://opensource.guide/how-to-contribute/', 'Etiquette and process.'), PR_DOCS, PRO_GIT],
  },
  7: {
    notes: ['The terminal runs commands by typing: pwd (where am I), ls (list), cd (change directory), mkdir (make folder), cp, mv, rm (copy, move, remove). Paths can be absolute (from the root) or relative (from here).', 'rm deletes without a recycle bin; double-check before using it.'],
    keyTerms: [{ term: 'Terminal / shell', meaning: 'A text interface for running commands.' }, { term: 'Path', meaning: 'The location of a file or folder.' }, { term: 'Working directory', meaning: 'The folder you are currently in.' }],
    misconceptions: [{ idea: 'Deleted files go to the recycle bin.', correction: 'rm deletes permanently.' }],
    questions: ['Where are you now?', 'What is the relative path to that file?'],
    sources: [SHELL, s('Linux Journey', 'https://labex.io/linuxjourney', 'Free beginner lessons on the command line.'), s('Pro Git: getting started', `${GIT}`, 'Git is used from the terminal.')],
  },
  8: {
    notes: ['Pipes (|) send one command’s output into another: cat log.txt | grep ERROR | wc -l counts error lines. Redirects (>, >>) save output to files. A shell script saves commands in a file to rerun.'],
    keyTerms: [{ term: 'Pipe', meaning: 'Passes output of one command to the next.' }, { term: 'grep', meaning: 'Searches text for a pattern.' }, { term: 'Script', meaning: 'A file of commands that runs together.' }],
    misconceptions: [{ idea: '> adds to a file.', correction: '> overwrites; >> appends.' }],
    questions: ['What does each part of this pipeline do?', 'Should this use > or >>?'],
    sources: [s('Pipes and filters (Software Carpentry)', 'https://swcarpentry.github.io/shell-novice/', 'See the pipes and filters and shell scripts episodes.'), SHELL, s('Linux Journey', 'https://labex.io/linuxjourney', 'Text-processing lessons.')],
  },
  9: {
    notes: ['Package managers (pip, npm) install libraries; virtual environments (python -m venv) keep each project’s packages separate. Environment variables hold configuration and secrets outside code; .env files are listed in .gitignore.', 'A good editor set-up: format on save, a linter and the debugger configured.'],
    keyTerms: [{ term: 'Package manager', meaning: 'A tool that installs and tracks libraries.' }, { term: 'Virtual environment', meaning: 'An isolated set of packages for one project.' }, { term: 'Environment variable', meaning: 'A setting provided by the system, not the code.' }],
    misconceptions: [{ idea: 'Committing .env is fine in a private repo.', correction: 'Secrets leak easily; keep them out of Git entirely.' }],
    questions: ['Which environment is active?', 'Is .env in .gitignore?'],
    sources: [s('Config (The Twelve-Factor App)', 'https://12factor.net/config', 'Why configuration belongs in the environment.'), s('Installing packages (Python Packaging Guide)', 'https://packaging.python.org/en/latest/tutorials/installing-packages/', 'pip and virtual environments.'), s('python-dotenv', 'https://pypi.org/project/python-dotenv/', 'Loading .env files.')],
  },
  10: {
    notes: ['Debugging method: reproduce, form a hypothesis, test it (debugger breakpoints or logs), fix, then add a test so it stays fixed. A debugger pauses code and lets you inspect variables line by line.', 'Logging records what a program did; use levels (debug, info, warning, error) instead of scattered prints.'],
    keyTerms: [{ term: 'Breakpoint', meaning: 'A place where the debugger pauses the program.' }, { term: 'Log', meaning: 'A record of what the program did.' }, { term: 'Hypothesis', meaning: 'Your best guess at the cause, to test.' }],
    misconceptions: [{ idea: 'Random changes will eventually fix it.', correction: 'A method finds the cause faster and teaches you the code.' }],
    questions: ['What is your hypothesis?', 'What does the variable hold at the breakpoint?'],
    sources: [s('Debugging (VS Code docs)', 'https://code.visualstudio.com/docs/debugtest/debugging', 'Using the debugger.'), s('Logging how-to (Python docs)', 'https://docs.python.org/3/howto/logging.html', 'Using logging properly.'), s('The Python debugging handbook (freeCodeCamp)', 'https://www.freecodecamp.org/news/python-debugging-handbook/', 'A practical guide to debugging methods and tools.')],
  },
  11: {
    notes: ['Unit tests check small pieces of code automatically: call a function with known inputs and assert the expected output. pytest (Python) and Jest (JavaScript) find and run tests and report failures clearly.', 'Tests let you change code with confidence: if something breaks, a test fails.'],
    keyTerms: [{ term: 'Unit test', meaning: 'An automated check of one small piece of code.' }, { term: 'Assertion', meaning: 'A statement that must be true for the test to pass.' }, { term: 'Test runner', meaning: 'A tool that runs tests and reports results.' }],
    misconceptions: [{ idea: 'Tests slow you down.', correction: 'They save time by catching bugs early and making changes safe.' }],
    questions: ['What are the edge cases for this function?', 'What does the failure message tell you?'],
    sources: [s('Get started with pytest', 'https://docs.pytest.org/en/stable/getting-started.html', 'Official quick start.'), s('Getting started with Jest', 'https://jestjs.io/docs/getting-started', 'Official quick start.'), s('Test-driven development (Martin Fowler)', 'https://martinfowler.com/bliki/TestDrivenDevelopment.html', 'Short explanation of TDD.')],
  },
  12: {
    notes: ['Test-driven development (TDD): write a failing test (red), write just enough code to pass (green), then tidy the code (refactor), and repeat. A kata is a small practice problem done this way.'],
    keyTerms: [{ term: 'Red–green–refactor', meaning: 'The TDD cycle of failing test, passing code, tidy-up.' }, { term: 'Kata', meaning: 'A small practice exercise.' }, { term: 'Refactor', meaning: 'Improve code without changing what it does.' }],
    misconceptions: [{ idea: 'Write all the tests first.', correction: 'One small test at a time drives the design step by step.' }],
    questions: ['What is the smallest next test?', 'Is it safe to refactor now?'],
    sources: [s('Test-driven development (Martin Fowler)', 'https://martinfowler.com/bliki/TestDrivenDevelopment.html', 'The cycle explained.'), s('Coding Dojo kata catalogue', 'https://codingdojo.org/kata/', 'Practice problems for TDD.'), s('Exercism', 'https://exercism.org/', 'Free exercises with tests and mentoring.')],
  },
  13: {
    notes: ['A linter finds likely bugs and bad patterns; a formatter makes code style consistent automatically. Popular choices: Ruff (Python), ESLint and Prettier (JavaScript). Run them on save and in CI.'],
    keyTerms: [{ term: 'Linter', meaning: 'A tool that flags likely problems in code.' }, { term: 'Formatter', meaning: 'A tool that rewrites code into a consistent style.' }],
    misconceptions: [{ idea: 'Formatting is a matter of taste to argue about.', correction: 'A formatter ends style debates so reviews focus on logic.' }],
    questions: ['Is this warning a real bug?', 'Does the formatter run on save?'],
    sources: [s('Ruff (Python linter and formatter)', 'https://docs.astral.sh/ruff/', 'Fast Python linting and formatting.'), s('ESLint getting started', 'https://eslint.org/docs/latest/use/getting-started', 'JavaScript linting.'), s('Prettier docs', 'https://prettier.io/docs/', 'Code formatting.')],
  },
  14: {
    notes: ['GitHub Actions runs workflows defined in .github/workflows/*.yml on events such as push and pull_request: install dependencies, lint and run tests. A failing check blocks a bad merge.'],
    keyTerms: [{ term: 'CI', meaning: 'Continuous integration: automatically checking every change.' }, { term: 'Workflow', meaning: 'A YAML file describing automated jobs.' }],
    misconceptions: [{ idea: 'If it passes on my computer, CI is unnecessary.', correction: 'CI checks a clean environment and protects the team.' }],
    questions: ['Which events trigger this workflow?', 'Why did the check fail?'],
    sources: [s('GitHub Actions quickstart', `${GH}/actions/get-started/quickstart`, 'First workflow.'), PR_DOCS, s('Get started with pytest', 'https://docs.pytest.org/en/stable/getting-started.html', 'Tests for CI to run.')],
  },
  15: {
    notes: ['Finish and present the test-and-check workflow: tests, linter, formatter and a GitHub Action running on pull requests, with a PR that shows the checks passing.'],
    keyTerms: [{ term: 'Status check', meaning: 'A pass/fail result shown on a pull request.' }],
    misconceptions: [{ idea: 'More checks are always better.', correction: 'Fast, meaningful checks are better than slow, noisy ones.' }],
    questions: ['What does each check protect against?', 'How long does the workflow take?'],
    sources: [s('GitHub Actions quickstart', `${GH}/actions/get-started/quickstart`, 'Workflow reference.'), s('Ruff', 'https://docs.astral.sh/ruff/', 'Linting.'), PR_DOCS],
  },
  16: {
    notes: ['A README gets a new person running fast: what the project does, how to install, how to run, how to test, how to contribute and the licence. Test it by following it on a clean machine.'],
    keyTerms: [{ term: 'README', meaning: 'The main documentation file at the top of a repository.' }, { term: 'Licence', meaning: 'The terms for using the code.' }],
    misconceptions: [{ idea: 'The code explains itself.', correction: 'Newcomers need setup steps and context the code cannot give.' }],
    questions: ['Could a stranger run this from the README alone?', 'What is missing?'],
    sources: [s('Make a README', 'https://www.makeareadme.com/', 'Template and advice.'), s('How to contribute to open source', 'https://opensource.guide/how-to-contribute/', 'What contributors look for in docs.'), PR_DOCS],
  },
  17: {
    notes: ['Good comments explain why, not what. Docstrings describe what a function does, its inputs and outputs. A decision record (ADR) captures an important decision, the options considered and the reasons.'],
    keyTerms: [{ term: 'Docstring', meaning: 'Documentation inside a function or class.' }, { term: 'ADR', meaning: 'Architecture decision record: a short note on a key decision.' }],
    misconceptions: [{ idea: 'More comments are always better.', correction: 'Comments that repeat the code go stale; explain intent instead.' }],
    questions: ['Does this comment explain why?', 'What decision should be recorded?'],
    sources: [s('PEP 257: docstring conventions', 'https://peps.python.org/pep-0257/', 'Python docstring standard.'), s('Architectural decision records', 'https://adr.github.io/', 'ADR templates and examples.'), s('Make a README', 'https://www.makeareadme.com/', 'Docs structure.')],
  },
  18: {
    notes: ['Requirements say what the software must do; user stories put them from the user’s view: “As a [user], I want [goal] so that [reason]”, with acceptance criteria that define done.'],
    keyTerms: [{ term: 'User story', meaning: 'A short description of a need from the user’s point of view.' }, { term: 'Acceptance criteria', meaning: 'Conditions that must be true for a story to be done.' }],
    misconceptions: [{ idea: 'Requirements describe the code.', correction: 'They describe what users need; design decides the code.' }],
    questions: ['Who is the user, and why do they want this?', 'How will we know it is done?'],
    sources: [s('User stories (Atlassian)', 'https://www.atlassian.com/agile/project-management/user-stories', 'Clear guide with examples.'), s('User stories (Mountain Goat Software)', 'https://www.mountaingoatsoftware.com/agile/user-stories', 'From a leading agile author.'), s('Architectural decision records', 'https://adr.github.io/', 'For design decisions next lesson.')],
  },
  19: {
    notes: ['Finish the written project plan: design overview, task breakdown with estimates (ranges are honest), risks with mitigations and a timeline. Present it as you would to a team lead.'],
    keyTerms: [{ term: 'Estimate', meaning: 'A best guess of effort, often given as a range.' }, { term: 'Risk', meaning: 'Something that might go wrong, with a plan to reduce it.' }],
    misconceptions: [{ idea: 'Estimates are promises.', correction: 'They are best guesses; update them as you learn.' }],
    questions: ['What is the biggest risk?', 'Why this estimate range?'],
    sources: [s('User stories (Atlassian)', 'https://www.atlassian.com/agile/project-management/user-stories', 'Breaking work down.'), s('Architectural decision records', 'https://adr.github.io/', 'Recording design choices.'), PR_DOCS],
  },
  20: {
    notes: ['A developer CV leads with projects and results (what you built, the tools, the outcome), not just a list of technologies. The GitHub profile should pin the best repositories, each with a clear README.'],
    keyTerms: [{ term: 'Portfolio', meaning: 'Work samples that show your skills.' }, { term: 'Pinned repositories', meaning: 'Projects highlighted at the top of a GitHub profile.' }],
    misconceptions: [{ idea: 'Lots of tiny repos impress.', correction: 'A few well-documented, finished projects impress more.' }],
    questions: ['Which project best shows your skills?', 'Does each pinned repo have a clear README?'],
    sources: [s('About your profile (GitHub Docs)', `${GH}/account-and-profile/concepts/personal-profile`, 'Setting up a GitHub profile.'), TIH, s('Make a README', 'https://www.makeareadme.com/', 'For project READMEs.')],
  },
  21: {
    notes: ['Coding interview method: clarify the problem and examples, talk through a simple approach, improve it, code it while explaining, then test with examples and edge cases and discuss complexity.'],
    keyTerms: [{ term: 'Time complexity', meaning: 'How running time grows with input size (e.g. O(n)).' }, { term: 'Edge case', meaning: 'An unusual input such as an empty list.' }],
    misconceptions: [{ idea: 'Silence while thinking is best.', correction: 'Interviewers want to hear your reasoning.' }],
    questions: ['What questions would you ask first?', 'What is the complexity?'],
    sources: [s('Coding interview prep (Tech Interview Handbook)', 'https://www.techinterviewhandbook.org/coding-interview-prep/', 'Method and practice plan.'), s('NeetCode roadmap', 'https://neetcode.io/roadmap', 'A structured list of practice problems.'), s('Exercism', 'https://exercism.org/', 'Practice with feedback.')],
  },
  22: {
    notes: ['Run a realistic mock interview: timed, one or two problems, the learner talks through their thinking, then honest feedback on communication, approach, code and testing.'],
    keyTerms: [{ term: 'Mock interview', meaning: 'A practice interview under realistic conditions.' }],
    misconceptions: [{ idea: 'Only the final answer is judged.', correction: 'Communication, approach and testing are judged too.' }],
    questions: ['What went well?', 'What one thing will you practise next?'],
    sources: [TIH, s('Coding interview prep (Tech Interview Handbook)', 'https://www.techinterviewhandbook.org/coding-interview-prep/', 'Practice approach.'), s('NeetCode roadmap', 'https://neetcode.io/roadmap', 'Practice problems.')],
  },
  23: {
    notes: ['Behavioural questions (“Tell me about a time…”) are answered with STAR: Situation, Task, Action, Result. Prepare five or six stories from projects, school or work that can fit many questions.'],
    keyTerms: [{ term: 'STAR method', meaning: 'Situation, Task, Action, Result: a structure for stories.' }, { term: 'Behavioural question', meaning: 'A question about how you acted in the past.' }],
    misconceptions: [{ idea: 'Say “we” throughout.', correction: 'Explain what you did, while crediting the team.' }],
    questions: ['What was your specific action?', 'What was the measurable result?'],
    sources: [s('Behavioural interviews (Tech Interview Handbook)', 'https://www.techinterviewhandbook.org/behavioral-interview/', 'Common questions and how to prepare.'), s('The STAR method (The Muse)', 'https://www.themuse.com/advice/star-interview-method', 'STAR explained with examples.'), TIH],
  },
  24: {
    notes: ['Present the open source contribution and projects, and agree next steps: more contributions, applications, or a specialist track such as Applied AI Engineering or Web Development.'],
    keyTerms: [{ term: 'Professional practice', meaning: 'The habits that make developers effective in teams.' }],
    misconceptions: [{ idea: 'Professional skills matter less than coding.', correction: 'Git, testing, docs and communication are what teams hire for.' }],
    questions: ['Which skill grew most?', 'What is your next application or contribution?'],
    sources: [s('How to contribute to open source', 'https://opensource.guide/how-to-contribute/', 'For further contributions.'), TIH, PRO_GIT],
  },
};
