import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Git, GitHub and Teamwork. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const GIT_GITHUB_COURSE: Course = {
  id: 'crs_git_github_58',
  instructor_id: 'usr_instructor_001',
  title: 'Git, GitHub and Teamwork',
  slug: 'git-github-and-teamwork',
  description: 'Learn the tools every software team uses to save, share and combine work. Track changes with Git: commits, history, undoing mistakes, branches and merge conflicts. Then work with others on GitHub: push and pull, write a good README, keep secrets out of your code, open pull requests, review code kindly, plan work with issues and projects, contribute to open source, and automate checks and publishing with GitHub Actions and GitHub Pages. Ends with a team project and a 30-question final test. You only need to be comfortable editing files on a computer; basic HTML or JavaScript helps.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Save, share and combine code with Git and GitHub, and work confidently in a software team.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Git Commits & History',
    'Undoing Mistakes Safely',
    'Branches & Merging',
    'Resolving Merge Conflicts',
    'GitHub Repositories & Remotes',
    'Pull Requests & Code Review',
    'Issues, Projects & Open Source',
    'GitHub Actions & GitHub Pages',
    'Team Workflows',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/git-github-and-teamwork.svg',
  is_published: true,
  created_at: '2026-12-27T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_git_github_58',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_ggt_00',
      course_id: 'crs_git_github_58',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_ggt_00_00',
          section_id: 'sec_ggt_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Install Git and VS Code before Module 1.',
          content: `### Welcome to Git, GitHub and Teamwork

Almost every software team in the world uses **Git** to keep track of changes to their code and **GitHub** (or a similar service) to share it, review each other's work and combine everything safely. Employers expect developers, data analysts and even designers to know the basics, and open-source projects use the same tools.

This course teaches you those tools step by step, starting from your very first save point and ending with a real team workflow: branches, pull requests, code review, automated checks and a published website.

![How the pieces fit together: you save snapshots of your work with Git on your own computer, push them to GitHub to back them up and share them, and teammates pull, review and combine changes through pull requests.](/lesson-images/git-github/git-overview.svg)

#### 1. What you'll be able to do by the end

- Explain what version control is and why teams rely on it.
- Create a repository and save your work as commits with clear messages.
- See what changed, undo mistakes safely and keep secrets out of your history.
- Use branches to try ideas, merge them back and resolve merge conflicts.
- Put your work on GitHub, push and pull changes, and write a helpful README.
- Open pull requests, review code kindly and respond to feedback.
- Plan work with issues and projects, and contribute to open-source projects.
- Automate checks with GitHub Actions and publish a website with GitHub Pages.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. Comfortable using files and folders; basic HTML or JavaScript helps |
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

**A running example.** You'll follow **Tolu**, who built the website for **Chop Corner**, a small restaurant in Ibadan, in ReactJav's JavaScript and React courses. The site is growing, and **Kemi**, a new developer, is joining to help. Until now, Tolu has kept copies like \`index-final-v2-REAL.html\` and emailed zip files. In this course they move the site to Git and GitHub and learn to work as a team.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Git basics** | What version control is; setting up Git; your first repository and commits | About 1 hour 15 minutes |
| **2. Changes and mistakes** | Seeing changes, good commit messages, ignoring files; undoing mistakes safely | About 1 hour 30 minutes |
| **3. Branches** | Creating and merging branches; resolving merge conflicts | About 1 hour 30 minutes |
| **4. GitHub** | Remotes, push, pull and clone; READMEs, licences and keeping secrets safe | About 1 hour 30 minutes |
| **5. Collaboration** | Pull requests and code review; issues, projects, forks and open source | About 1 hour 30 minutes |
| **6. Automation and teamwork** | GitHub Actions and Pages; team habits and AI assistants | About 1 hour 30 minutes |
| **7. Capstone and final test** | A team project for Chop Corner, then revision | About 2 hours 30 minutes |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 | 3 hours |
| **Week 2** | Modules 3 and 4 | 3 hours |
| **Week 3** | Modules 5 and 6 | 3 hours |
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

- **A computer** running Windows, macOS or Linux. Git doesn't run on phones, so this course needs a laptop or desktop.
- **Git**, free from the official website (Lesson 1 shows how).
- **A code editor.** We use Visual Studio Code (free), which has Git built in.
- **A free GitHub account** from Module 4 onwards. GitHub requires users to be at least 13 years old.
- **A friend or classmate** for the capstone is ideal but not essential: you can play both roles.

> **Free route:** Git, VS Code, a GitHub account, public repositories, GitHub Pages for public sites and a monthly allowance of GitHub Actions minutes are all free.

#### 6. Related ReactJav courses

- [JavaScript Fundamentals](/courses/javascript-fundamentals) and [React for Beginners](/courses/react-for-beginners): the Chop Corner site you'll put on GitHub.
- [Cybersecurity Fundamentals](/courses/cybersecurity-fundamentals): passwords, MFA and keeping secrets safe.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Git saves snapshots of your work on your own computer; GitHub is where teams share, review and combine that work.
- The course covers commits, undoing mistakes, branches, conflicts, GitHub, pull requests, issues, Actions and Pages.
- You need a computer, Git, a code editor and (from Module 4) a free GitHub account.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Git:** a free tool that records changes to files over time.
- **GitHub:** a website for storing Git projects online and working on them with others.
- **Repository (repo):** a project folder that Git is tracking.
- **Commit:** a saved snapshot of your project with a message.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ggt_00_01',
          section_id: 'sec_ggt_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_pre_1',
              lesson_id: 'les_ggt_00_01',
              question: 'What is Git mainly used for?',
              options: [
                'Tracking changes to files so you can go back',
                'Designing graphics and logos for your websites',
                'Sending marketing emails to customers',
                'Hosting video calls with your whole team',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_pre_2',
              lesson_id: 'les_ggt_00_01',
              question: 'What is a commit?',
              options: [
                'A type of password for signing in to GitHub',
                'A short video tutorial about your code',
                'A file that has been deleted from the project folder',
                'A saved snapshot of your project with a message',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_pre_3',
              lesson_id: 'les_ggt_00_01',
              question: 'What is the difference between Git and GitHub?',
              options: [
                'Git only works on phones; GitHub only works on laptops',
                'They are two names for exactly the same program',
                'Git tracks changes locally; GitHub hosts them online',
                'GitHub is a programming language and Git is an editor',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_pre_4',
              lesson_id: 'les_ggt_00_01',
              question: 'Why do developers use branches?',
              options: [
                'To encrypt their code so nobody can read it',
                'To work on an idea without disturbing main',
                'To make the project’s files smaller',
                'To delete old work they no longer need',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_pre_5',
              lesson_id: 'les_ggt_00_01',
              question: 'What is a merge conflict?',
              options: [
                'Your password is wrong when you try to push',
                'GitHub is offline, so your changes can’t be uploaded',
                'A file is too large for Git to store safely',
                'Two changes edit the same lines, so you choose',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_ggt_pre_6',
              lesson_id: 'les_ggt_00_01',
              question: 'What is a pull request?',
              options: [
                'A request to download GitHub to your laptop',
                'A command that deletes an old repository',
                'A proposal to merge changes after review',
                'An email asking a teammate for their password',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_ggt_pre_7',
              lesson_id: 'les_ggt_00_01',
              question: 'Is it safe to commit a file containing a password or API key to a public repository?',
              options: [
                'No: anyone can see it, and it stays in history',
                'Yes, as long as the repository has a README file',
                'Yes, as long as the file is small enough to ignore',
                'Yes, as long as you delete it again the next day',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_ggt_pre_8',
              lesson_id: 'les_ggt_00_01',
              question: 'What does GitHub Actions do?',
              options: [
                'Translates your website into other languages',
                'Runs automatic tasks, like checks, on changes',
                'Designs a logo and colour scheme for your project',
                'Writes all of your code for you automatically',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_01',
      course_id: 'crs_git_github_58',
      title: 'Module 1: Git basics',
      position: 2,
      lessons: [
        {
          id: 'les_ggt_01_01',
          section_id: 'sec_ggt_01',
          title: '1.1 What version control is, and setting up Git',
          type: 'article',
          summary: 'Why copies of folders fail, snapshots, Git versus GitHub, installing Git and first-time setup.',
          implementation_tip: 'Use the same email as your GitHub account, or GitHub’s noreply address.',
          content: `### What version control is, and setting up Git

Before Git, Tolu saved the Chop Corner site by copying folders: \`site-old\`, \`site-new\`, \`site-final\`, \`site-final-v2\`. Nobody could remember which was the latest, and when something broke there was no easy way to see what had changed. **Version control** solves this. In this lesson you'll learn what it is, why teams depend on it, and how to install and set up Git.

#### 1. The problem with copies

![Saving copies versus using Git: copies pile up with confusing names and no record of what changed, while Git keeps one folder with a clear history of who changed what, when and why.](/lesson-images/git-github/copies-vs-git.svg)

**Version control** is a system that records changes to files over time, so you can see what changed, who changed it and why, and go back to any earlier version. **Git** is by far the most widely used version control system. It was created in 2005 by Linus Torvalds for the Linux project, and it's free and open source.

#### 2. How Git thinks: snapshots

Every time you **commit**, Git saves a snapshot of your whole project, with a message describing the change. The snapshots form a history you can read, compare and return to.

![Git history as a line of snapshots: each commit saves the whole project with a message, so the site can be returned to any earlier point.](/lesson-images/git-github/snapshots.svg)

Git is **distributed**: every copy of a project contains the full history, so you can work offline and nothing is lost if one computer breaks. It's also fast, and it's designed for many people working at the same time.

#### 3. Git and GitHub are different

- **Git** is the tool on your computer that records snapshots.
- **GitHub** is a website (owned by Microsoft) where you store Git projects online, share them and work on them with others. Similar services include GitLab and Bitbucket; what you learn transfers to them.

You'll use Git on its own in Modules 1 to 3, then add GitHub in Module 4.

#### 4. Installing Git

- **Windows:** download **Git for Windows** from the official Git website. The default options are fine. It also installs **Git Bash**, a terminal, and **Git Credential Manager**, which helps you sign in to GitHub later.
- **macOS:** open Terminal and type \`git --version\`. If Git isn't installed, macOS offers to install the Command Line Tools. You can also use the official installer options listed on the Git website.
- **Linux:** use your package manager, for example \`sudo apt install git\` on Ubuntu.

Check it worked by opening a terminal (Git Bash, Terminal, or the terminal inside VS Code) and typing:

\`\`\`
git --version
\`\`\`

You should see a version number such as \`git version 2.x\`.

#### 5. Telling Git who you are

Every commit records an author name and email. Set them once:

![Setting up Git once: set your name and email for commits, and make main the default branch name, then check the settings with git config --list.](/lesson-images/git-github/git-config.svg)

- Use the **same email as your GitHub account**, or GitHub's private "noreply" address if you don't want your email to be public (Module 4 shows where to find it).
- \`init.defaultBranch main\` makes new projects start on a branch called \`main\`, the name GitHub uses.

#### 6. The terminal and VS Code

You'll type Git commands in a **terminal**. Don't worry if you haven't used one: you'll only need a handful of commands, and each is explained. **VS Code** also shows Git changes visually in its **Source Control** panel. We teach the commands first because they work everywhere and make the ideas clear; then you can use whichever you prefer.

A few terminal basics: \`cd folder-name\` moves into a folder, \`cd ..\` goes up one level, \`ls\` (or \`dir\` on Windows Command Prompt) lists files, and \`pwd\` shows where you are.

#### A real example

Tolu installs Git for Windows, opens Git Bash and sets their name, email and default branch. In VS Code they open the Chop Corner folder and notice the Source Control icon, ready for the next lesson.

#### Your turn

1. Install Git and run \`git --version\`.
2. Set your name, email and default branch with \`git config --global\`.
3. Run \`git config --global --list\` and check the settings.
4. Install VS Code if you don't have it, and find the Source Control panel.

#### Official pages

- [Git: Downloads](https://git-scm.com/downloads/)
- [Pro Git book: What is Git?](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F): the free official book
- [Pro Git book: First-time Git setup](https://git-scm.com/book/en/v2/Getting-Started-First-Time-Git-Setup)
- [VS Code: Source control](https://code.visualstudio.com/docs/sourcecontrol/overview)`,
          lecture_notes: `#### Key points
- Version control records changes over time so you can see history and go back; Git is the most widely used.
- Each commit is a snapshot of the whole project with a message.
- Git runs on your computer; GitHub hosts Git projects online for sharing and teamwork.
- Install Git, then set user.name, user.email and init.defaultBranch once with git config --global.
- You can use Git in a terminal or through VS Code’s Source Control panel.

#### Words to know
- **Version control:** a system that records changes to files over time.
- **Distributed:** every copy of the project has the full history.
- **Terminal:** a window where you type commands.
- **git config:** the command that stores your Git settings.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ggt_01_02',
          section_id: 'sec_ggt_01',
          title: '1.2 Your first repository and commits',
          type: 'article',
          summary: 'git init, the three areas, git status, git add, git commit and git log, and how often to commit.',
          implementation_tip: 'Run git status often; it’s always safe.',
          content: `### Your first repository and commits

Time to put the Chop Corner site under version control. In this lesson you'll create a **repository**, learn Git's three areas, and make your first commits with \`git status\`, \`git add\`, \`git commit\` and \`git log\`.

#### 1. Creating a repository

A **repository** (or **repo**) is a folder that Git is tracking. Inside the project folder, run \`git init\`:

![Creating a repository: git init sets up tracking in a new hidden .git folder, and git status shows the branch, that there are no commits yet, and that index.html is untracked.](/lesson-images/git-github/git-init.svg)

\`git init chop-corner-site\` creates the folder and starts tracking it; inside an existing folder, just \`git init\`. Git stores everything in a hidden \`.git\` folder. **Don't edit or delete it**: it *is* your history.

#### 2. The three areas

Git has three places your changes move through:

![Git’s three areas: you edit files in the working folder, git add puts chosen changes in the staging area, and git commit saves them as a snapshot in the repository.](/lesson-images/git-github/three-areas.svg)

1. **Working folder:** the files you see and edit.
2. **Staging area** (also called the *index*): the changes you've chosen for your next commit.
3. **Repository:** the saved history of commits.

The staging area lets you commit only some changes. If you fixed a typo and also started a new page, you can commit the typo fix on its own.

#### 3. The everyday cycle

![The everyday Git cycle: git add index.html stages the file, git commit -m saves it with a message, and Git replies with the branch, a short commit ID and the number of changes.](/lesson-images/git-github/first-commit.svg)

- \`git status\` tells you what's changed and what's staged. Run it often; it's always safe.
- \`git add index.html\` stages one file. \`git add .\` stages every change in the current folder (check \`git status\` first so you don't add something by accident).
- \`git commit -m "message"\` saves the staged changes as a commit. Git shows a short **commit ID** (here \`43b1b36\`), a unique code for that snapshot; yours will be different.

Without \`-m\`, Git opens a text editor for the message. If you're unexpectedly in an editor called Vim, type \`:wq\` and press Enter to save and exit.

#### 4. Looking at the history

After a few commits, \`git log\` shows the history, newest first:

\`\`\`
git log --oneline
0b6b6f2 Add opening hours
43b1b36 Add home page
\`\`\`

Plain \`git log\` shows the full details: commit ID, author, date and message. Press \`q\` to leave a long log.

#### 5. Doing the same in VS Code

In VS Code's **Source Control** panel you'll see changed files. The **+** next to a file stages it, the message box at the top is for your commit message, and the **Commit** button commits. It's the same three areas, shown visually.

#### 6. How often to commit

Commit whenever you've finished a small, sensible piece of work that you might want to return to or explain: "Add opening hours", "Fix menu prices". Small commits make history easy to read and mistakes easy to undo. Don't wait until the end of the day.

#### A real example

Tolu runs \`git init\` in the Chop Corner folder, stages \`index.html\` and commits "Add home page". After adding the opening hours they commit again. \`git log --oneline\` now shows two clear save points instead of a folder of confusing copies.

#### Your turn

1. Create a practice folder with an \`index.html\` file and run \`git init\`.
2. Run \`git status\`, then \`git add index.html\`, then \`git status\` again and compare.
3. Commit with a clear message.
4. Change the file, commit again, and view the history with \`git log --oneline\`.

#### Official pages

- [Pro Git book: Recording changes to the repository](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
- [Pro Git book: Viewing the commit history](https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History)
- [VS Code: Source control](https://code.visualstudio.com/docs/sourcecontrol/overview)`,
          lecture_notes: `#### Key points
- git init starts tracking a folder; history lives in the hidden .git folder, which you shouldn’t touch.
- Changes move from the working folder, to the staging area (git add), to the repository (git commit).
- git status is always safe and shows what’s changed and staged.
- git log --oneline shows a short history, newest first; each commit has a unique ID.
- Commit small, finished pieces of work with clear messages.

#### Words to know
- **Repository (repo):** a folder Git is tracking, with its full history.
- **Staging area:** changes chosen for the next commit.
- **Commit ID:** a unique code that identifies a commit.
- **Untracked file:** a file Git can see but isn’t tracking yet.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_ggt_01_03',
          section_id: 'sec_ggt_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of version control and your first commits.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_01',
              lesson_id: 'les_ggt_01_03',
              question: 'What is the main benefit of version control?',
              options: [
                'It replaces the need for a code editor entirely',
                'It designs your web pages for you automatically',
                'It makes every file in your project much smaller',
                'You can see what changed and why, and go back',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_02',
              lesson_id: 'les_ggt_01_03',
              question: 'Which statement about Git and GitHub is correct?',
              options: [
                'Git only works inside a web browser such as Chrome',
                'Git records changes locally; GitHub hosts projects online',
                'GitHub must be installed on your laptop before Git works',
                'They are simply two names for the same program',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_03',
              lesson_id: 'les_ggt_01_03',
              question: 'What does git add do?',
              options: [
                'Uploads the file straight to GitHub',
                'Deletes a file from your project folder',
                'Stages changes for the next commit',
                'Creates a brand-new empty repository',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_04',
              lesson_id: 'les_ggt_01_03',
              question: 'Which command shows what has changed and what is staged?',
              options: [
                'git status',
                'git config',
                'git init',
                'git delete',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_05',
              lesson_id: 'les_ggt_01_03',
              question: 'What should you never edit or delete in a repository?',
              options: [
                'Any file you created yourself',
                'The README.md file at the top',
                'Your index.html home page file',
                'The hidden .git folder',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_02',
      course_id: 'crs_git_github_58',
      title: 'Module 2: Changes and mistakes',
      position: 3,
      lessons: [
        {
          id: 'les_ggt_02_01',
          section_id: 'sec_ggt_02',
          title: '2.1 Seeing changes, good commits and ignoring files',
          type: 'article',
          summary: 'git diff, writing clear commit messages, .gitignore and keeping secrets out.',
          implementation_tip: 'Put .env in .gitignore before your first commit.',
          content: `### Seeing changes, good commits and ignoring files

A useful history needs clear commits, and some files should never be in it at all. In this lesson you'll compare changes with \`git diff\`, write commit messages your team will thank you for, and use a \`.gitignore\` file to keep secrets and clutter out.

#### 1. What exactly changed? git diff

Before committing, check your changes:

![Reading git diff: lines starting with a minus were removed, lines starting with a plus were added, and unchanged lines give context.](/lesson-images/git-github/git-diff.svg)

- Lines starting with **+** were added; lines starting with **-** were removed; other lines are context.
- \`git diff\` shows changes you **haven't staged** yet. \`git diff --staged\` shows what **is** staged and about to be committed.
- \`git status --short\` gives a compact list: \`M\` means modified, \`??\` means untracked, and \`A\` means added (staged new file).
- VS Code shows the same comparison side by side when you click a changed file in Source Control.

#### 2. Writing good commit messages

Your commit history is a story your teammates (and future you) will read. A widely used style:

![Good and poor commit messages: good ones are short, specific, in the imperative such as Add opening hours to home page, and explain why when needed; poor ones say things like update, stuff or fixed it.](/lesson-images/git-github/commit-messages.svg)

- **A short summary line** (around 50 characters), written as a command: "Add", "Fix", "Remove", as if completing *"This commit will…"*.
- **One change per commit.** If the message needs "and", it might be two commits.
- **Add a body when the reason isn't obvious.** Leave a blank line after the summary, then explain *why*:

\`\`\`
Fix wrong price for zobo

The menu showed ₦500 but the till charges ₦600.
Mrs Ade confirmed ₦600 is correct.
\`\`\`

Some teams also use **Conventional Commits** prefixes such as \`feat:\`, \`fix:\` and \`docs:\`. Follow whatever style your team agrees.

#### 3. Ignoring files with .gitignore

Some files should never be committed:

- **Secrets:** passwords, API keys and \`.env\` files.
- **Things that can be rebuilt:** \`node_modules/\`, build folders such as \`dist/\`.
- **Personal and system clutter:** \`.DS_Store\` on Macs, \`Thumbs.db\` on Windows, editor settings.

List them in a file called \`.gitignore\` at the top of the repository:

![A .gitignore file lists files and folders Git should ignore, such as .env secrets and node_modules; afterwards git status no longer shows them and only the .gitignore file itself appears.](/lesson-images/git-github/gitignore.svg)

- Commit the \`.gitignore\` file itself, so the whole team shares it.
- GitHub publishes ready-made \`.gitignore\` templates for many languages and tools.
- \`.gitignore\` only affects files that **aren't already tracked**. If you committed a file by mistake, ignoring it later doesn't remove it from history.

#### 4. Never commit secrets

A password or API key committed to a repository stays in the history even if you delete the file in a later commit, and public repositories are scanned by criminals within minutes. If a secret is ever committed and pushed:

1. **Revoke or change the secret immediately** (create a new API key, change the password). This is the step that actually protects you.
2. Then remove it from the code and history, with help if needed.

Keep secrets in a \`.env\` file that's listed in \`.gitignore\`, and share an example file (such as \`.env.example\` with fake values) so teammates know which settings they need.

#### A real example

Tolu's site now uses a delivery-map service with an API key. They put the key in \`.env\`, add \`.env\` and \`node_modules/\` to \`.gitignore\`, and commit a \`.env.example\` file containing \`MAP_API_KEY=your-key-here\`. \`git status\` no longer shows the real key file.

#### Your turn

1. Change a file in your practice repository and run \`git diff\`, then stage it and run \`git diff --staged\`.
2. Rewrite three vague commit messages from your own work as clear, imperative summaries.
3. Create a \`.gitignore\` with \`.env\` and \`node_modules/\`, add a fake \`.env\` file and confirm \`git status\` ignores it.
4. Browse GitHub's \`.gitignore\` templates and find the one for Node.

#### Official pages

- [Git: gitignore documentation](https://git-scm.com/docs/gitignore)
- [GitHub Docs: Ignoring files](https://docs.github.com/en/get-started/git-basics/ignoring-files)
- [GitHub: gitignore templates](https://github.com/github/gitignore)
- [How to write a Git commit message](https://cbea.ms/git-commit/): a popular guide
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/): an optional team style`,
          lecture_notes: `#### Key points
- git diff shows unstaged changes; git diff --staged shows what will be committed. + means added, - means removed.
- Good commit messages are short, specific, imperative summaries, with a body explaining why when needed.
- One change per commit makes history easy to read and undo.
- .gitignore keeps secrets, rebuildable folders and clutter out; it only affects untracked files.
- If a secret is committed and pushed, revoke it immediately, then remove it.

#### Words to know
- **Diff:** a comparison showing lines added and removed.
- **.gitignore:** a file listing what Git should ignore.
- **Imperative mood:** writing like a command, such as “Add menu page”.
- **Secret:** a password, key or token that gives access to something.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_02_02',
          section_id: 'sec_ggt_02',
          title: '2.2 Undoing mistakes safely',
          type: 'article',
          summary: 'git restore, git restore --staged, git commit --amend, git revert and the rule about shared history.',
          implementation_tip: 'When in doubt on a shared branch, use git revert.',
          content: `### Undoing mistakes safely

Everyone makes mistakes: editing the wrong file, staging too much, a typo in a commit message, or a commit that breaks the site. Git gives you ways to undo almost anything. In this lesson you'll learn which undo to use when, and the one rule that keeps teammates safe.

#### 1. Which undo do I need?

![Choosing an undo: git restore discards unsaved edits to a file, git restore --staged unstages a file, git commit --amend fixes the last commit before pushing, and git revert safely undoes a commit that has already been shared.](/lesson-images/git-github/undo-guide.svg)

#### 2. Throwing away edits: git restore

If you've made changes to a file that you don't want, and haven't staged them:

\`\`\`
git restore index.html
\`\`\`

This puts the file back to how it was at the last commit. **Be careful: those edits are gone for good**, because they were never committed. VS Code's "Discard changes" button does the same thing.

#### 3. Unstaging: git restore --staged

Staged a file you didn't mean to?

\`\`\`
git restore --staged notes.txt
\`\`\`

The file leaves the staging area, but **your edits stay** in the working folder. Git even suggests this command in \`git status\` output.

#### 4. Fixing the last commit: git commit --amend

Made a typo in the message, or forgot to add a file to the commit you just made?

![Fixing the last commit: after a typo in the message, git commit --amend with a new message replaces the last commit, which is safe only if it has not been pushed yet.](/lesson-images/git-github/amend.svg)

To add a forgotten file, stage it and run \`git commit --amend --no-edit\`. Amend **replaces** the last commit with a new one (notice the new ID), so **only amend commits you haven't shared yet**.

#### 5. Undoing a shared commit: git revert

If a commit is already pushed and teammates may have it, don't rewrite history. Instead, \`git revert\` makes a **new commit that does the opposite**:

![git revert undoes a commit safely: instead of deleting history, it adds a new commit that reverses the changes, so teammates’ copies stay consistent.](/lesson-images/git-github/revert.svg)

\`\`\`
git revert 9198e8f
\`\`\`

Git creates a commit called *Revert "Add basic styles"*. Everyone can see what happened and why, and nobody's copy breaks.

#### 6. The golden rule: don't rewrite shared history

Commands like \`git reset --hard\` and **force pushing** (\`git push --force\`) rewrite history. On your own unshared work they can be useful, but on a branch others use they can wipe out teammates' work. Many teams **protect** the main branch on GitHub so this can't happen (Module 5). When in doubt, use \`git revert\`.

**Finding lost work:** if you think you've lost commits, \`git reflog\` lists where your branch has pointed recently, and you can usually get them back. Ask for help before trying anything drastic.

#### 7. Going back to look at an old version

To look around an old snapshot without changing anything, you can \`git switch --detach <commit-id>\`, then \`git switch main\` to come back. Git calls this a "detached HEAD"; it's safe as long as you switch back before making new work (or create a branch for it).

#### A real example

Kemi accidentally stages a personal \`notes.txt\` file and unstages it with \`git restore --staged\`. Later, a style change that was already pushed breaks the menu on phones. Instead of deleting history, Tolu runs \`git revert\` on that commit, pushes, and the site is fixed while everyone's history stays in step.

#### Your turn

1. Edit a file, then throw the edit away with \`git restore\`.
2. Stage a file, then unstage it with \`git restore --staged\`.
3. Make a commit with a typo and fix it with \`git commit --amend\`.
4. Make a commit you don't want, then undo it with \`git revert\` and look at \`git log --oneline\`.

#### Official pages

- [Pro Git book: Undoing things](https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things)
- [Git: git-restore documentation](https://git-scm.com/docs/git-restore)
- [Git: git-revert documentation](https://git-scm.com/docs/git-revert)`,
          lecture_notes: `#### Key points
- git restore file discards unstaged edits (they’re gone for good).
- git restore --staged file unstages but keeps your edits.
- git commit --amend fixes the last commit, but only before pushing.
- git revert makes a new commit that undoes a shared commit safely.
- Don’t rewrite shared history with reset --hard or force push; git reflog can help find lost work.

#### Words to know
- **Revert:** a new commit that reverses an earlier one.
- **Amend:** replace the last commit with a corrected one.
- **Force push:** overwriting the history on GitHub; dangerous on shared branches.
- **Reflog:** a record of where your branches have recently pointed.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_02_03',
          section_id: 'sec_ggt_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of diffs, commits, .gitignore and undoing mistakes.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_06',
              lesson_id: 'les_ggt_02_03',
              question: 'In git diff output, what does a line starting with + mean?',
              options: [
                'The line is a comment',
                'The line has an error',
                'The line was deleted',
                'The line was added',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_07',
              lesson_id: 'les_ggt_02_03',
              question: 'Which commit message is clearest?',
              options: [
                'Fix wrong price for zobo',
                'stuff and some other fixes',
                'update',
                'fixed it (finally!!)',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_08',
              lesson_id: 'les_ggt_02_03',
              question: 'What is a .gitignore file for?',
              options: [
                'Storing your passwords and API keys safely',
                'Listing files to delete automatically each night',
                'Listing files Git should not track, such as .env',
                'Recording who ignored a pull request review',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_09',
              lesson_id: 'les_ggt_02_03',
              question: 'You staged a file by mistake but want to keep your edits. Which command?',
              options: [
                'git reset --hard HEAD',
                'git push --force origin main',
                'git restore file',
                'git restore --staged file',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_10',
              lesson_id: 'les_ggt_02_03',
              question: 'A bad commit has already been pushed and teammates have it. What is the safest way to undo it?',
              options: [
                'Force push an older version over it',
                'git revert, which adds an undoing commit',
                'Delete the repository and start again',
                'git commit --amend, then push it again quickly',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_03',
      course_id: 'crs_git_github_58',
      title: 'Module 3: Branches',
      position: 4,
      lessons: [
        {
          id: 'les_ggt_03_01',
          section_id: 'sec_ggt_03',
          title: '3.1 Branches and merging',
          type: 'article',
          summary: 'What branches are, git switch, fast-forward and merge commits, and cleaning up.',
          implementation_tip: 'Create a new branch for every feature or fix.',
          content: `### Branches and merging

Kemi wants to build a menu filter, but the live site must keep working while the feature is half-finished. **Branches** let you work on an idea separately and merge it in only when it's ready. In this lesson you'll create, switch between and merge branches.

#### 1. What a branch is

A **branch** is a separate line of work. The \`main\` branch holds the stable version; a new branch starts as a copy of it, and commits on the branch don't affect \`main\` until you merge.

![A feature branch: main has two commits, a branch called menu-filter splits off and gets two commits of its own, and then it merges back into main.](/lesson-images/git-github/branch-diagram.svg)

Behind the scenes a branch is just a lightweight label pointing at a commit, so branches are quick to create and cheap to keep. Teams typically make a new branch for every feature or fix.

#### 2. Creating and switching branches

![Creating and switching branches: git switch -c menu-filter creates a branch and moves to it, git branch lists branches with a star on the current one, and git switch main goes back.](/lesson-images/git-github/switch-branch.svg)

- \`git switch -c name\` **creates** a branch and switches to it.
- \`git switch name\` moves to an existing branch. Your files change to match that branch.
- \`git branch\` lists branches; the \`*\` marks the one you're on. \`git status\` also shows it.
- Older tutorials use \`git checkout -b name\` and \`git checkout name\`; they do the same job.

**Commit or put away your changes before switching.** If you have uncommitted edits that clash with the other branch, Git refuses to switch to protect them. \`git stash\` can put work aside temporarily, and \`git stash pop\` brings it back.

**Branch names:** short, lowercase and descriptive, with hyphens: \`menu-filter\`, \`fix-zobo-price\`. Some teams add prefixes like \`feature/\` or \`fix/\`.

#### 3. Merging

When the feature is ready, switch to the branch you want to merge **into** (usually \`main\`) and merge:

![Merging a branch: on main, git merge menu-filter brings in the branch’s commits; because main had not changed, Git does a fast-forward, then the finished branch can be deleted with git branch -d.](/lesson-images/git-github/merge-ff.svg)

There are two kinds of merge:

- **Fast-forward:** if \`main\` hasn't changed since the branch was made, Git simply moves \`main\` forward to the branch's latest commit. No extra commit is needed.
- **Merge commit:** if both branches have new commits, Git combines them and creates a **merge commit** with two parents.

![A merge commit: while new-hours was being built, main also got a commit, so merging creates a merge commit that joins the two lines of work.](/lesson-images/git-github/merge-commit.svg)

\`git log --oneline --graph\` draws the branches and merges as lines in the terminal, which helps you picture what happened.

#### 4. Cleaning up

After merging, delete the branch with \`git branch -d name\`. The commits are safe in \`main\`; only the label is removed. Git refuses if the branch hasn't been merged, to protect your work (\`-D\` forces it, so use it only when you really mean to throw the work away).

#### 5. Keeping branches short-lived

Long-running branches drift away from \`main\` and become hard to merge. Good habits:

- Keep each branch focused on **one** feature or fix.
- Merge (or open a pull request, Module 5) within days, not weeks.
- Bring the latest \`main\` into your branch regularly if it lives longer.

#### A real example

Kemi runs \`git switch -c menu-filter\`, makes two commits and switches back to \`main\` to check the live version is untouched. When the filter works, they merge it into \`main\` with a fast-forward and delete the branch.

#### Your turn

1. Create a branch called \`about-page\`, add an \`about.html\` file and commit it.
2. Switch back to \`main\` and notice that \`about.html\` disappears; switch back to see it return.
3. Merge \`about-page\` into \`main\` and delete the branch.
4. Run \`git log --oneline --graph\` and read the result.

#### Official pages

- [Pro Git book: Branches in a nutshell](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Pro Git book: Basic branching and merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- [Git: git-switch documentation](https://git-scm.com/docs/git-switch)
- [Learn Git Branching](https://learngitbranching.js.org/): an interactive visual practice site`,
          lecture_notes: `#### Key points
- A branch is a separate line of work; main stays stable until you merge.
- git switch -c name creates and switches; git switch name moves; git branch lists branches.
- Commit or stash changes before switching branches.
- Merging is a fast-forward if main hasn’t changed, or creates a merge commit if both have.
- Delete merged branches with git branch -d, and keep branches short and focused.

#### Words to know
- **Branch:** a movable label for a separate line of commits.
- **Merge:** combining the work of one branch into another.
- **Fast-forward:** a merge that just moves the branch label forward.
- **Merge commit:** a commit that joins two lines of history.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_03_02',
          section_id: 'sec_ggt_03',
          title: '3.2 Resolving merge conflicts',
          type: 'article',
          summary: 'Why conflicts happen, reading conflict markers, resolving and aborting, and avoiding conflicts.',
          implementation_tip: 'Ask your teammate when you’re not sure which version is right.',
          content: `### Resolving merge conflicts

Usually Git combines changes automatically. But when two branches change **the same lines** of the same file, Git can't know which version is right, so it stops and asks you. That's a **merge conflict**. It sounds scary, but it's normal and quick to fix once you know how.

#### 1. How a conflict happens

Tolu changed the opening hours on \`main\` to close on Sundays. Meanwhile, Kemi changed the same line on the \`new-hours\` branch to open earlier and close later. When Tolu merges:

![A merge conflict: git merge new-hours reports CONFLICT in index.html because both branches changed the same line, and git status lists index.html under unmerged paths as both modified.](/lesson-images/git-github/conflict-start.svg)

Nothing is broken or lost. Git has paused the merge and marked the conflicting lines in the file.

#### 2. Reading conflict markers

Open the file and you'll see:

![Conflict markers in a file: the lines between the arrows labelled HEAD show your current branch’s version, the lines after the equals signs show the incoming branch’s version, and you replace the whole block with the correct final text.](/lesson-images/git-github/conflict-markers.svg)

- Between \`<<<<<<< HEAD\` and \`=======\` is the version on the branch you're on.
- Between \`=======\` and \`>>>>>>> new-hours\` is the incoming version.

#### 3. Resolving it

1. **Decide the correct result.** Sometimes you keep one side, sometimes both, often a mix. If you're not sure, **ask your teammate**: they know why they made the change. Tolu checks with Mrs Ade: keep Sunday closing, but use the new times.
2. **Edit the file** so it contains only the final text, and **delete all three marker lines**:

\`\`\`
<p>Open Monday to Saturday 9am to 10pm</p>
\`\`\`

3. **Stage and commit** to finish the merge:

\`\`\`
git add index.html
git commit -m "Merge new-hours: keep Sunday closing, use new times"
\`\`\`

![Resolving a conflict in five steps: open the file, decide the right result with your teammate, edit it and remove the markers, test the page, then git add and git commit to finish the merge.](/lesson-images/git-github/resolve-steps.svg)

**VS Code helps:** it highlights conflicts with buttons such as *Accept Current Change*, *Accept Incoming Change* and *Accept Both Changes*, and offers a merge editor. Always read the result before committing.

**Changed your mind?** \`git merge --abort\` cancels the merge and returns everything to how it was before.

#### 4. Common mistakes

- **Leaving markers in the file.** A page that shows \`<<<<<<< HEAD\` to customers is embarrassing. Search for \`<<<<<<<\` before committing (Module 6 shows how to check automatically).
- **Keeping both sides blindly.** "Accept both" can duplicate code or produce nonsense.
- **Not testing.** Open the page or run the tests after resolving.

#### 5. Avoiding conflicts

You can't avoid conflicts completely, but you can make them rare and small:

- **Pull the latest work** before you start and regularly while you work (Module 4).
- **Keep branches short** and merge often.
- **Talk to your team** about who is working on which files.
- **Make focused commits**: avoid reformatting a whole file in the same change as a real fix.

#### A real example

Tolu sees the conflict, opens \`index.html\`, checks with Kemi and Mrs Ade, writes the agreed line, removes the markers, reloads the page in the browser, then stages and commits. \`git log --oneline --graph\` shows the two lines of work joined by the merge commit.

#### Your turn

1. In your practice repository, create a branch and change one line of a file; commit.
2. Switch to \`main\`, change the same line differently and commit.
3. Merge the branch, read the conflict markers, resolve the conflict and commit.
4. Repeat, but this time cancel with \`git merge --abort\`.

#### Official pages

- [GitHub Docs: About merge conflicts](https://docs.github.com/en/pull-requests/reference/merge-conflicts)
- [GitHub Docs: Resolving a merge conflict using the command line](https://docs.github.com/en/pull-requests/how-tos/merge-and-close-pull-requests/resolving-a-merge-conflict-using-the-command-line)
- [Pro Git book: Basic branching and merging](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)`,
          lecture_notes: `#### Key points
- A conflict happens when two branches change the same lines; Git pauses and marks them.
- Between <<<<<<< HEAD and ======= is your version; between ======= and >>>>>>> is theirs.
- Decide the right result (ask your teammate), delete the markers, test, then git add and git commit.
- git merge --abort cancels a merge.
- Pull often, keep branches short and talk to your team to keep conflicts small.

#### Words to know
- **Merge conflict:** changes Git can’t combine automatically.
- **Conflict markers:** the <<<<<<<, ======= and >>>>>>> lines Git adds.
- **HEAD:** the commit and branch you currently have checked out.
- **Abort:** cancel the merge and go back to before it started.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_03_03',
          section_id: 'sec_ggt_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of branches, merging and conflicts.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_11',
              lesson_id: 'les_ggt_03_03',
              question: 'Why do teams create a new branch for each feature?',
              options: [
                'So unfinished work doesn’t affect main',
                'Because commits are not allowed on main',
                'To make the repository take up less space',
                'Because Git allows only one file per branch',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_12',
              lesson_id: 'les_ggt_03_03',
              question: 'What does git switch -c menu-filter do?',
              options: [
                'Creates menu-filter and switches to it',
                'Merges menu-filter into the main branch',
                'Deletes the menu-filter branch for good',
                'Uploads the menu-filter branch to GitHub',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_13',
              lesson_id: 'les_ggt_03_03',
              question: 'When does Git do a fast-forward merge?',
              options: [
                'When you have a slow internet connection',
                'When the target branch has no new commits',
                'When there is a merge conflict to fix',
                'Only after you delete the branch first',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_14',
              lesson_id: 'les_ggt_03_03',
              question: 'In a conflict, what is between <<<<<<< HEAD and =======?',
              options: [
                'The commit ID and the author’s name',
                'A warning message sent by GitHub',
                'The version from the incoming branch',
                'The version from your current branch',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_15',
              lesson_id: 'les_ggt_03_03',
              question: 'You started a merge, got conflicts and want to cancel. Which command?',
              options: [
                'git delete merge',
                'git revert --all',
                'git merge --abort',
                'git branch -d main',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_04',
      course_id: 'crs_git_github_58',
      title: 'Module 4: GitHub',
      position: 5,
      lessons: [
        {
          id: 'les_ggt_04_01',
          section_id: 'sec_ggt_04',
          title: '4.1 GitHub, remotes, push and pull',
          type: 'article',
          summary: 'Creating a repository, remotes, push, pull, fetch, signing in, cloning and a daily rhythm.',
          implementation_tip: 'Pull before you start work each day.',
          content: `### GitHub, remotes, push and pull

So far the Chop Corner history lives only on Tolu's laptop. If the laptop is stolen, it's gone, and Kemi can't get the code. In this lesson you'll put the repository on **GitHub**, connect it as a **remote**, and use \`push\`, \`pull\` and \`clone\` to share work.

#### 1. Create a GitHub account and repository

1. Sign up for a free account at github.com. Choose a professional username: employers will see it. Turn on **two-factor authentication** (GitHub requires it for most accounts that contribute code).
2. Click **New repository**, give it a name such as \`chop-corner-site\`, and choose **Public** (anyone can see it) or **Private** (only people you invite).
3. If you already have a local repository, **don't** tick "Add a README" or other files; you'll push your existing history.

#### 2. Remotes, push and pull

A **remote** is a copy of the repository somewhere else, usually on GitHub. By convention the main one is called \`origin\`.

![How push and pull work: git push sends your new commits from your laptop to GitHub, git pull brings teammates’ new commits from GitHub to your laptop, and git clone makes a full first copy.](/lesson-images/git-github/push-pull.svg)

![Connecting and pushing: git remote add origin with the repository address links your local repository to GitHub, git branch -M main names the branch, and git push -u origin main uploads it and remembers the link.](/lesson-images/git-github/first-push.svg)

- \`git remote add origin <address>\` connects your local repository to the GitHub one. \`git remote -v\` shows remotes.
- \`git push -u origin main\` uploads your commits. \`-u\` remembers the link, so next time \`git push\` is enough.
- \`git pull\` downloads teammates' new commits and merges them into your current branch.
- \`git fetch\` downloads new commits **without** merging, so you can look first.

#### 3. Signing in to GitHub from Git

GitHub doesn't accept your account password for Git commands. Use one of these:

- **Git Credential Manager** (installed with Git for Windows, available for Mac and Linux): the first time you push, a browser window opens to sign in, and the credential is stored securely.
- **GitHub CLI:** install \`gh\`, run \`gh auth login\` and follow the prompts.
- **SSH keys:** create a key pair on your computer and add the public key to GitHub. Useful once you're comfortable; GitHub's guide walks you through it.

Never paste tokens or keys into chats, emails or code.

#### 4. Cloning: getting a copy

When Kemi joins, they don't need to copy files: they **clone** the repository, which downloads the files and the whole history and sets up \`origin\` automatically:

\`\`\`
git clone https://github.com/your-username/chop-corner-site.git
\`\`\`

For a private repository, Tolu first invites Kemi as a **collaborator** under the repository's **Settings → Collaborators**.

#### 5. A daily rhythm

1. **Start:** \`git switch main\` and \`git pull\` to get the latest work.
2. **Work:** create a branch, commit small changes.
3. **Share:** \`git push\` (the first time on a new branch: \`git push -u origin branch-name\`).
4. **Combine:** open a pull request (Module 5).

If \`git push\` is **rejected** because GitHub has commits you don't have, Git isn't broken: run \`git pull\` first, resolve any conflicts, then push again. **Don't force push** to get round it on a shared branch.

#### 6. Your commit email and privacy

Commits on public repositories show the author email. To keep yours private, GitHub gives you a **noreply** address in your email settings; set it with \`git config --global user.email\` and tick "Keep my email addresses private".

#### A real example

Tolu creates a private \`chop-corner-site\` repository, adds it as \`origin\`, signs in through the browser window from Git Credential Manager, and pushes. They invite Kemi, who clones the repository. Each morning both run \`git pull\` before starting work.

#### Your turn

1. Create a GitHub account with two-factor authentication.
2. Create an empty repository and push your practice repository to it.
3. Make a change directly on GitHub (edit the file in the browser), then \`git pull\` it to your laptop.
4. Clone your repository into a different folder and look at \`git log\`.

#### Official pages

- [GitHub Docs: Hello World](https://docs.github.com/en/get-started/using-github/hello-world): a first walkthrough
- [Pro Git book: Working with remotes](https://git-scm.com/book/en/v2/Git-Basics-Working-with-Remotes)
- [GitHub Docs: Caching your GitHub credentials in Git](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git)
- [GitHub Docs: Connecting to GitHub with SSH](https://docs.github.com/en/authentication/connecting-to-github-with-ssh)
- [GitHub CLI](https://cli.github.com/)
- [GitHub Docs: Setting your commit email address](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)`,
          lecture_notes: `#### Key points
- A remote is another copy of the repository, usually on GitHub, named origin by convention.
- git push sends commits; git pull fetches and merges teammates’ commits; git fetch downloads without merging.
- Sign in with Git Credential Manager, GitHub CLI (gh auth login) or SSH keys, never your account password.
- git clone copies the files and full history; invite collaborators for private repositories.
- If a push is rejected, pull first, resolve conflicts, then push. Don’t force push shared branches.

#### Words to know
- **Remote:** a copy of the repository stored elsewhere.
- **origin:** the usual name for the main remote.
- **Clone:** download a full copy of a repository.
- **Collaborator:** a person given access to a repository.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_04_02',
          section_id: 'sec_ggt_04',
          title: '4.2 READMEs, licences and keeping secrets safe',
          type: 'article',
          summary: 'Writing a README in Markdown, public and private repositories, licences, push protection and secret scanning.',
          implementation_tip: 'Assume everything in a public repository is visible to the world.',
          content: `### READMEs, licences and keeping secrets safe

A repository is often the first thing a teammate, employer or user sees. In this lesson you'll write a helpful **README** in Markdown, understand **public, private and licensed** repositories, and use GitHub's protections to keep secrets out.

#### 1. The README

A file called \`README.md\` at the top of a repository is shown on its GitHub page. A good README answers:

![What a good README includes: what the project is, a screenshot or link, how to run it, how to contribute, and the licence and contact details.](/lesson-images/git-github/readme-parts.svg)

#### 2. Markdown basics

READMEs, issues and pull requests on GitHub use **Markdown**, a simple way to format text:

![Markdown basics: a hash makes a heading, double asterisks make bold text, dashes make a list, square brackets and round brackets make a link, and three backticks make a code block.](/lesson-images/git-github/markdown.svg)

Other useful pieces: \`## Smaller heading\`, \`*italics*\`, \`1.\` for numbered lists, and code blocks between three backticks. GitHub's preview tab shows the result before you save.

#### 3. Public, private and licences

- **Public** repositories can be seen (and copied) by anyone. Great for portfolios and open source. **Assume everything in a public repository, including its full history, is visible to the world.**
- **Private** repositories are visible only to people you invite. Use them for client work and anything confidential.
- **Licences:** without a licence, others have no legal permission to reuse your code, even if it's public. Open-source licences such as **MIT** (very permissive), **Apache 2.0** or **GPL** (requires shared changes to stay open) say what's allowed. The site *choosealicense.com* explains the options. Client work belongs to whoever the contract says; ask before making it public.

#### 4. GitHub's protections against leaked secrets

![How GitHub helps stop leaked secrets: .gitignore keeps secret files out, push protection blocks pushes that contain known secret formats, secret scanning alerts you to secrets already in a repository, and if one leaks you revoke it immediately.](/lesson-images/git-github/secret-protection.svg)

- **Push protection** checks pushes for many known key formats (such as cloud and payment API keys) and blocks them before they reach GitHub. It's on by default for pushes to public repositories on many accounts; check your settings.
- **Secret scanning** alerts you if secrets are found in a repository's history.
- These are safety nets, not a replacement for \`.gitignore\` and good habits, and they don't catch every kind of secret (an ordinary password, for example).

#### 5. Profile and portfolio

Your GitHub profile can show pinned repositories, each with a clear README and, for websites, a live link (GitHub Pages, Module 6). A few tidy projects with honest READMEs impress employers more than many half-finished ones.

#### A real example

Tolu writes a README for \`chop-corner-site\` with a description, screenshot, setup steps and contact details. Because it's client work, the repository stays private and has no open-source licence. Tolu also publishes a separate public portfolio copy of the menu filter, with the client's permission, under the MIT licence.

#### Your turn

1. Write a README for your practice repository with a heading, description, list and link; check GitHub's preview.
2. Look up the MIT and GPL licences on choosealicense.com and note one difference.
3. Check your repository's security settings for secret scanning and push protection.
4. Pin your best repository on your GitHub profile.

#### Official pages

- [GitHub Docs: About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [GitHub Docs: Basic writing and formatting syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- [Choose a License](https://choosealicense.com/)
- [GitHub Docs: Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [GitHub Docs: Secret scanning](https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning)`,
          lecture_notes: `#### Key points
- README.md explains what the project is, how to see and run it, how to contribute, the licence and contact.
- Markdown formats text: # headings, **bold**, - lists, [links](address), code blocks.
- Public repositories and their history are visible to everyone; use private for confidential work.
- Without a licence, others may not reuse your code; MIT, Apache 2.0 and GPL are common choices.
- Push protection and secret scanning are safety nets; .gitignore and revoking leaked secrets come first.

#### Words to know
- **README:** the introduction file shown on a repository’s page.
- **Markdown:** a simple text formatting language.
- **Licence:** permission that says how others may use your code.
- **Push protection:** a GitHub check that blocks pushes containing known secrets.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_04_03',
          section_id: 'sec_ggt_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of GitHub, remotes, READMEs and secrets.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_16',
              lesson_id: 'les_ggt_04_03',
              question: 'What does git push do?',
              options: [
                'Downloads your teammates’ newest commits',
                'Creates a new branch on your laptop only',
                'Deletes the copy of the repository on GitHub',
                'Sends your new commits to the remote',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_17',
              lesson_id: 'les_ggt_04_03',
              question: 'Your push is rejected because GitHub has commits you don’t have. What should you do?',
              options: [
                'Force push to overwrite what’s on GitHub',
                'Pull, resolve any conflicts, then push again',
                'Delete your local repository and clone it again',
                'Wait a day and then try the push once more',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_18',
              lesson_id: 'les_ggt_04_03',
              question: 'How should you sign in to GitHub when pushing from Git?',
              options: [
                'Email your password to a teammate',
                'Put your token in the README',
                'Git Credential Manager, GitHub CLI or an SSH key',
                'Type your GitHub account password into every commit message',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_19',
              lesson_id: 'les_ggt_04_03',
              question: 'What does git clone do?',
              options: [
                'Makes a second GitHub account for you to use',
                'Merges two branches into one new branch',
                'Downloads a repository and its full history',
                'Copies only the most recent file you changed',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_20',
              lesson_id: 'les_ggt_04_03',
              question: 'A public repository has no licence. What does that mean for others?',
              options: [
                'They have no legal right to reuse it',
                'GitHub becomes the owner of the code',
                'They may use it for anything they like',
                'The code is automatically under MIT',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_05',
      course_id: 'crs_git_github_58',
      title: 'Module 5: Collaboration',
      position: 6,
      lessons: [
        {
          id: 'les_ggt_05_01',
          section_id: 'sec_ggt_05',
          title: '5.1 Pull requests and code review',
          type: 'article',
          summary: 'The GitHub flow, opening a good pull request, reviewing kindly, responding to feedback and merging.',
          implementation_tip: 'Keep pull requests small and focused.',
          content: `### Pull requests and code review

Merging straight into \`main\` works alone, but teams want a second pair of eyes before changes go live. A **pull request** (PR) proposes merging a branch, shows the changes, runs checks and lets teammates review and discuss. In this lesson you'll follow the **GitHub flow**, open a pull request and learn to give and receive reviews well.

#### 1. The GitHub flow

![The GitHub flow: create a branch, make commits, open a pull request, discuss and review, then merge into main and delete the branch.](/lesson-images/git-github/github-flow.svg)

It's simple and used by many teams: \`main\` always works, every change happens on a branch, and branches reach \`main\` through pull requests.

#### 2. Opening a pull request

After pushing a branch (\`git push -u origin menu-filter\`), GitHub shows a **Compare & pull request** button. A good pull request has:

![A good pull request: a clear title, a summary of what changed and why, how it was tested, a screenshot for visual changes, and a link to the issue it closes.](/lesson-images/git-github/pr-description.svg)

- Keep pull requests **small and focused**; they're reviewed faster and more carefully.
- Writing \`Closes #12\` links the issue and closes it automatically when merged (Module 5, next lesson).
- Open a **draft pull request** to share early work and get feedback before it's ready.
- You can keep pushing commits to the branch; the pull request updates automatically.

#### 3. Reviewing code

Reviewers look at the **Files changed** tab, comment on specific lines, and finish with one of: **Comment**, **Approve** or **Request changes**.

What to look for:

- Does it do what the description says? Did you try it?
- Is anything missing, such as error handling, phone layout or accessibility?
- Is it clear enough for the next person to understand?
- Any secrets, leftover debugging code or conflict markers?

**Be kind and specific.** Review the code, not the person, and explain why:

![A kind, useful code review: the reviewer praises what works, asks a specific question about a missing case, and suggests a fix; the author thanks them and pushes a change.](/lesson-images/git-github/review-chat.svg)

#### 4. Receiving feedback

- Assume good intent; reviews make the code (and you) better.
- Reply to each comment, push fixes, and explain if you disagree, politely and with reasons.
- Don't take it personally. Even senior developers get plenty of review comments.

#### 5. Merging the pull request

When it's approved and checks pass, click **Merge**. GitHub offers three options:

- **Create a merge commit:** keeps every commit plus a merge commit.
- **Squash and merge:** combines all the branch's commits into one tidy commit on \`main\`. Popular for small features.
- **Rebase and merge:** replays the commits onto \`main\` without a merge commit.

Use whichever your team agrees. Then **delete the branch** (GitHub offers a button) and run \`git switch main\` and \`git pull\` on your laptop.

#### A real example

Kemi pushes \`menu-filter\` and opens a pull request with a screenshot and testing notes. Tolu tries it on a phone, spots the empty-category case and requests a change. Kemi fixes it, Tolu approves, and Kemi squashes and merges, then deletes the branch.

#### Your turn

1. Create a branch, make a small change, push it and open a pull request with a clear description.
2. Review your own pull request's **Files changed** tab and leave a line comment.
3. Merge it with **Squash and merge** and delete the branch.
4. On your laptop, switch to \`main\`, pull, and check \`git log --oneline\`.

#### Official pages

- [GitHub Docs: GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [GitHub Docs: Pull requests](https://docs.github.com/en/pull-requests/reference/pull-requests)
- [GitHub Docs: Pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)`,
          lecture_notes: `#### Key points
- GitHub flow: branch, commit, open a pull request, review, merge, delete the branch.
- Good pull requests are small, with a clear title, what and why, how tested, screenshots and linked issues.
- Reviewers comment, approve or request changes; be kind, specific and explain why.
- Respond to feedback politely and push fixes to the same branch.
- Merge options: merge commit, squash and merge, rebase and merge; follow your team’s choice.

#### Words to know
- **Pull request:** a proposal to merge a branch, with review and discussion.
- **Code review:** teammates checking changes before they’re merged.
- **Draft pull request:** an early pull request not yet ready to merge.
- **Squash and merge:** combining a branch’s commits into one on main.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_05_02',
          section_id: 'sec_ggt_05',
          title: '5.2 Issues, projects, forks and open source',
          type: 'article',
          summary: 'Issues and bug reports, project boards, branch protection, forks and contributing to open source.',
          implementation_tip: 'Read CONTRIBUTING.md before contributing to a project.',
          content: `### Issues, projects, forks and open source

Teams need to agree what to work on, track bugs and protect the main branch. In this lesson you'll use **issues** and **projects** to plan work, **branch protection** to keep \`main\` safe, and **forks** to contribute to open-source projects.

#### 1. Issues: one place for every task and bug

An **issue** describes a bug, feature or task. Each gets a number (such as #12), and can have labels, an assignee and comments.

![A useful bug report issue: a clear title, steps to reproduce, what was expected and what happened, the device and browser, a screenshot, and labels such as bug.](/lesson-images/git-github/issue-example.svg)

Good issues are specific enough that someone else could pick them up. Mention a pull request with \`Closes #18\` and the issue closes when it's merged.

#### 2. Projects: a board for the team

**GitHub Projects** turns issues and pull requests into a board or table, with columns such as *To do*, *In progress* and *Done*. Everyone sees who is working on what, which helps avoid two people editing the same file (and conflicts).

![A simple project board: issues move from To do, to In progress with an assigned person, to In review as a pull request, and finally to Done when merged.](/lesson-images/git-github/project-board.svg)

#### 3. Protecting the main branch

In the repository's settings, **branch protection rules** (or *rulesets*) can require that changes to \`main\`:

- come through a **pull request**,
- get at least **one approval**,
- pass **automatic checks** (Module 6),
- and can't be **force pushed** or deleted.

This turns good habits into rules, so nobody can accidentally break the live site. Some protection features need a paid plan for private repositories; they're available for public repositories on free accounts.

#### 4. Forks and open source

**Open-source** projects publish their code so anyone can use and improve it. You can't push to someone else's repository, so you **fork** it: GitHub makes your own copy, you change your copy, and then open a pull request back to the original.

![Contributing to open source with a fork: fork the project to your account, clone your fork, create a branch and commit, push to your fork, then open a pull request to the original project.](/lesson-images/git-github/fork-flow.svg)

Before contributing:

- **Read the README and CONTRIBUTING file**, and the code of conduct.
- **Start small:** fix a typo in documentation, or look for issues labelled \`good first issue\`.
- **Comment on the issue first** to say you'd like to work on it, so effort isn't wasted.
- **Be patient:** maintainers are often volunteers.

Contributions to open source are a great way to learn and to show employers you can work with a team.

#### A real example

Tolu sets up a project board with *To do, In progress, In review, Done*, turns customer complaints into issues, and protects \`main\` so every change needs a pull request and one approval. Kemi, meanwhile, fixes a typo in the documentation of an open-source map library the site uses, through a fork and pull request, and it's accepted.

#### Your turn

1. Open two issues in your practice repository: a bug report and a feature request.
2. Create a project board and add the issues.
3. Fix one issue with a pull request that says \`Closes #\` and the issue number, and watch it close.
4. Find an open-source project you use and look at its issues labelled \`good first issue\`.

#### Official pages

- [GitHub Docs: About issues](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issues)
- [GitHub Docs: About Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects)
- [GitHub Docs: About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Docs: Fork a repository](https://docs.github.com/en/pull-requests/how-tos/work-with-forks/fork-a-repo)
- [Open Source Guides: How to contribute to open source](https://opensource.guide/how-to-contribute/)`,
          lecture_notes: `#### Key points
- Issues track bugs, features and tasks; good ones are specific, with steps, expected and actual results.
- “Closes #number” in a pull request closes the issue when merged.
- Projects show the team’s work on a board: to do, in progress, in review, done.
- Branch protection can require pull requests, approvals and checks, and block force pushes.
- To contribute to open source, fork, branch, push to your fork and open a pull request; read CONTRIBUTING first.

#### Words to know
- **Issue:** a tracked bug, feature or task.
- **Project board:** a view of issues and pull requests by status.
- **Branch protection:** rules that control changes to important branches.
- **Fork:** your own copy of someone else’s repository.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_05_03',
          section_id: 'sec_ggt_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of pull requests, reviews, issues and forks.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_21',
              lesson_id: 'les_ggt_05_03',
              question: 'In the GitHub flow, how do changes reach main?',
              options: [
                'Through a reviewed pull request',
                'By emailing changed files to the owner',
                'Everyone commits directly to main',
                'Only by force pushing to the main branch',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_22',
              lesson_id: 'les_ggt_05_03',
              question: 'Which makes a pull request easier to review?',
              options: [
                'Including many unrelated changes at once',
                'Keeping it small, with a clear description',
                'Waiting until the whole project is finished',
                'Leaving the description box completely empty',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_23',
              lesson_id: 'les_ggt_05_03',
              question: 'Which review comment is most helpful?',
              options: [
                '“Empty categories show a blank list; add a message?”',
                '“Redo it. I don’t have time to explain why.”',
                '“Why would anyone ever write code like this?”',
                '“This is bad, and honestly you really should know better.”',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_24',
              lesson_id: 'les_ggt_05_03',
              question: 'What does writing “Closes #18” in a pull request do?',
              options: [
                'Deletes 18 files from the repository',
                'Locks the repository for the next 18 hours',
                'Assigns 18 reviewers to the pull request',
                'Closes issue 18 when the PR is merged',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_25',
              lesson_id: 'les_ggt_05_03',
              question: 'You want to fix a bug in an open-source project you can’t push to. What do you do?',
              options: [
                'Ask the owner to share their account password with you',
                'Copy the code into a new project and claim it',
                'Fork it, fix it on a branch, open a pull request',
                'Force push your fix to the original repository',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_06',
      course_id: 'crs_git_github_58',
      title: 'Module 6: Automation and teamwork',
      position: 7,
      lessons: [
        {
          id: 'les_ggt_06_01',
          section_id: 'sec_ggt_06',
          title: '6.1 GitHub Actions, GitHub Pages and releases',
          type: 'article',
          summary: 'A first Actions workflow, publishing with GitHub Pages, and tags and releases.',
          implementation_tip: 'Keep secrets in repository settings, never in workflow files.',
          content: `### GitHub Actions, GitHub Pages and releases

Teams automate repetitive checks so mistakes are caught before they reach customers. In this lesson you'll write a simple **GitHub Actions** workflow, publish the Chop Corner site with **GitHub Pages**, and mark versions with **releases**.

#### 1. What GitHub Actions does

**GitHub Actions** runs tasks automatically when something happens in your repository, such as a push or a new pull request. Common uses: running tests, checking code style, building the site and deploying it. Results appear as ticks or crosses on commits and pull requests.

![How GitHub Actions works: an event such as a push or pull request triggers a workflow, GitHub starts a fresh computer called a runner, the job runs its steps, and a tick or cross appears on the pull request.](/lesson-images/git-github/actions-flow.svg)

#### 2. Your first workflow

Workflows are **YAML** files in the folder \`.github/workflows/\`. This one checks that the home page exists and that no conflict markers were left behind:

![A simple GitHub Actions workflow: it runs on every push and pull request, uses the latest Ubuntu runner, checks out the code, and runs two checks, one for index.html and one for leftover conflict markers.](/lesson-images/git-github/workflow-yaml.svg)

- **\`on:\`** says when to run: here, on every push and pull request.
- **\`runs-on:\`** chooses the runner, a fresh virtual computer GitHub provides.
- **\`steps:\`** run in order. \`uses:\` runs a ready-made action (here, \`actions/checkout\`, which downloads your code); \`run:\` runs a command.
- **Indentation matters in YAML.** Use spaces, not tabs.

Commit the file, push, and open the **Actions** tab to watch it run. For a JavaScript project, a typical workflow also sets up Node.js and runs \`npm ci\` and \`npm test\`.

**Cost:** Actions is free for public repositories, and private repositories get a monthly allowance of free minutes; check your plan's current limits. **Security:** never put secrets in workflow files; store them in the repository's **Settings → Secrets and variables**, and be careful with ready-made actions from unknown publishers.

#### 3. Publishing a site with GitHub Pages

**GitHub Pages** hosts static websites (HTML, CSS, JavaScript) straight from a repository, free for public repositories.

![Publishing with GitHub Pages: open Settings then Pages, choose Deploy from a branch, pick main and the root folder, save, and the site appears at your-username.github.io/repository-name.](/lesson-images/git-github/pages-steps.svg)

- Every push to \`main\` updates the live site after a minute or two.
- Pages is for **static** sites. Sites that need a server or database (like a full ordering system with payments) need other hosting, such as Vercel, Netlify or a cloud provider.
- You can use your own domain name in the Pages settings.
- A Pages site is **public on the internet**. Publishing from a private repository needs a paid plan, and the site is still public, so **never publish anything confidential**.

For a React or Vite project, the build output (for example the \`dist\` folder) is what gets published; GitHub's documentation and the Vite guide show how to deploy it with an Actions workflow.

#### 4. Tags and releases

A **tag** marks a specific commit, often with a version number such as \`v1.0.0\`. A **release** on GitHub adds notes and downloadable files to a tag.

\`\`\`
git tag v1.0.0
git push origin v1.0.0
\`\`\`

Many projects use **semantic versioning**: MAJOR.MINOR.PATCH, where a patch is a bug fix, minor adds features and major contains breaking changes.

#### A real example

Tolu adds the \`check.yml\` workflow and turns on branch protection so the check must pass before merging. A pull request that accidentally left conflict markers shows a red ✗ and can't be merged until it's fixed. The public menu demo is published with GitHub Pages, and Tolu tags \`v1.0.0\` when the new menu goes live.

#### Your turn

1. Add the workflow above to your practice repository, push it and watch it in the Actions tab.
2. Break it on purpose (add \`<<<<<<<\` to a page), push, and see the red ✗; then fix it.
3. Publish your practice site with GitHub Pages and open the live link.
4. Create a tag \`v0.1.0\` and a release with short notes.

#### Official pages

- [GitHub Docs: Quickstart for GitHub Actions](https://docs.github.com/en/actions/get-started/quickstart)
- [GitHub Docs: Quickstart for GitHub Pages](https://docs.github.com/en/pages/quickstart)
- [GitHub Docs: Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [GitHub Docs: About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)`,
          lecture_notes: `#### Key points
- GitHub Actions runs workflows on events like pushes and pull requests; results show as ✓ or ✗.
- Workflows are YAML files in .github/workflows with on, runs-on and steps (uses for actions, run for commands).
- Store secrets in repository settings, never in workflow files.
- GitHub Pages hosts static sites from a branch; Pages sites are public.
- Tags and releases mark versions, often with semantic versioning (MAJOR.MINOR.PATCH).

#### Words to know
- **Workflow:** an automated process defined in a YAML file.
- **Runner:** the computer that runs a workflow’s jobs.
- **GitHub Pages:** free hosting for static websites from a repository.
- **Tag:** a named marker on a commit, such as v1.0.0.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_06_02',
          section_id: 'sec_ggt_06',
          title: '6.2 Team habits and AI coding assistants',
          type: 'article',
          summary: 'Team agreements, habits that prevent pain, asynchronous teamwork, AI assistants and your GitHub profile.',
          implementation_tip: 'You’re responsible for every line you commit.',
          content: `### Team habits and AI coding assistants

Tools only help if the team uses them well. In this lesson you'll put together the habits that make teams work smoothly, learn how to use AI coding assistants responsibly, and see how Git skills help in job applications.

#### 1. Team agreements

Successful teams write down a few simple agreements, often in \`CONTRIBUTING.md\`:

![Team agreements worth writing down: branch names, commit message style, pull request size and reviewers, the merge method, who protects main, and how quickly reviews happen.](/lesson-images/git-github/team-agreements.svg)

#### 2. Habits that prevent pain

- **Pull before you start**, and bring \`main\` into long-running branches regularly.
- **Small, frequent commits and pull requests.**
- **Talk:** say in the issue or team chat what you're working on.
- **Never commit secrets**, and never force push shared branches.
- **Write things down:** clear READMEs, issues and pull request descriptions save hours of questions.
- **Leave the code better than you found it**, but in separate, focused changes.

#### 3. Remote and asynchronous teamwork

Many teams work across time zones. GitHub suits this well: issues, pull requests and reviews are written, so people can contribute when they're online. Write messages that make sense without a call: what you did, what you need, and by when.

#### 4. AI coding assistants

Tools such as **GitHub Copilot** and other AI assistants can suggest code, write tests, explain errors and draft commit messages or pull request descriptions. They can save time, but:

![Using AI coding assistants well: helpful for suggesting code, explaining errors, drafting tests and descriptions; risky when you accept code you don’t understand, paste secrets or confidential code, skip testing, or ignore licences.](/lesson-images/git-github/ai-assistants.svg)

- **You're responsible for every line you commit**, whoever (or whatever) wrote it.
- AI can produce code that looks right but has bugs or security problems. Test it and get it reviewed.
- Follow your team's or client's rules about which AI tools may see their code.
- Treat AI-written pull request descriptions as drafts; check they describe what actually changed.

#### 5. Git skills and your career

Employers often look at candidates' GitHub profiles. Make yours count:

- A few **finished projects** with clear READMEs and live links.
- A **history of sensible commits**, not one giant "upload" commit.
- **Pull requests and reviews**, including open-source contributions, show you can work in a team.

In interviews you may be asked to explain branching, how you'd resolve a conflict or how you review code. You'll be able to answer from experience after this course.

#### A real example

Tolu and Kemi write a short \`CONTRIBUTING.md\`. Kemi uses an AI assistant to draft tests for the basket, reads each one, finds that one test checks the wrong total, fixes it, and mentions in the pull request that AI drafted the first version. Tolu reviews it like any other change.

#### Your turn

1. Write a five-line \`CONTRIBUTING.md\` for your practice repository.
2. If you use an AI coding assistant, check your settings: is your code used for training or kept?
3. Ask an AI assistant to explain one Git command from this course, then check its answer against the Pro Git book.
4. Tidy your GitHub profile: pin your best repository and improve its README.

#### Official pages

- [GitHub Docs: About GitHub Copilot](https://docs.github.com/en/copilot/get-started/about-github-copilot)
- [GitHub Docs: GitHub flow](https://docs.github.com/en/get-started/using-github/github-flow)
- [GitHub Skills](https://skills.github.com/): free interactive courses
- [Pro Git book](https://git-scm.com/book/en/v2)`,
          lecture_notes: `#### Key points
- Write team agreements for branches, commits, pull requests, merging, main and reviews.
- Pull often, keep changes small, communicate, never commit secrets or force push shared branches.
- Written issues and pull requests make remote, asynchronous teamwork work.
- You’re responsible for every line you commit, including AI suggestions: read, test and review them.
- A tidy GitHub profile with finished projects and sensible history helps job applications.

#### Words to know
- **CONTRIBUTING.md:** a file explaining how to contribute to a project.
- **Asynchronous work:** collaborating without being online at the same time.
- **AI coding assistant:** a tool that suggests or explains code.
- **Portfolio:** projects you show to employers or clients.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_06_03',
          section_id: 'sec_ggt_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of GitHub Actions, Pages and team habits.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_ggt_26',
              lesson_id: 'les_ggt_06_03',
              question: 'Where do GitHub Actions workflow files live?',
              options: [
                'Inside the hidden .git folder',
                'Only on your own laptop, never on GitHub',
                'In the .github/workflows folder',
                'Inside the README.md file',
              ],
              position: 1,
            },
            {
              id: 'q_ggt_27',
              lesson_id: 'les_ggt_06_03',
              question: 'What does the on: line in a workflow control?',
              options: [
                'Which events start it, such as push',
                'Who owns and can edit the repository',
                'How many files the repository may hold',
                'Which colour the tick or cross is',
              ],
              position: 2,
            },
            {
              id: 'q_ggt_28',
              lesson_id: 'les_ggt_06_03',
              question: 'Where should a workflow get secret values such as API keys?',
              options: [
                'From a comment on a public issue thread',
                'Typed directly into the YAML file itself',
                'From a section at the end of the README',
                'From the repository’s secrets settings',
              ],
              position: 3,
            },
            {
              id: 'q_ggt_29',
              lesson_id: 'les_ggt_06_03',
              question: 'What can GitHub Pages host?',
              options: [
                'Databases holding your customer records',
                'Static websites: HTML, CSS and JavaScript',
                'Email accounts for your whole team',
                'Mobile apps for Android and iPhone stores',
              ],
              position: 4,
            },
            {
              id: 'q_ggt_30',
              lesson_id: 'les_ggt_06_03',
              question: 'An AI assistant writes code for your pull request. Who is responsible for it?',
              options: [
                'The AI company that made the coding tool',
                'Nobody, because a machine wrote the code',
                'Only the reviewer who approves the change',
                'You are: read, test and get it reviewed',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_ggt_07',
      course_id: 'crs_git_github_58',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_ggt_07_01',
          section_id: 'sec_ggt_07',
          title: '7.1 Capstone: a team project for Chop Corner',
          type: 'article',
          summary: 'Set up, plan with issues, build on branches, review pull requests, resolve a conflict, and automate and publish.',
          implementation_tip: 'Work with a friend if you can, each with your own account.',
          content: `### Capstone: a team project for Chop Corner

Time to put everything together in a realistic team workflow. Work with a friend or classmate if you can, each with your own GitHub account. If you're on your own, play both roles: use a second GitHub account (one personal account per person is allowed) or simply review your own pull requests.

![The capstone in six parts: set up the repository, plan with issues and a board, build features on branches, review through pull requests, resolve a conflict, and automate and publish.](/lesson-images/git-github/capstone-steps.svg)

#### Part 1: Set up

1. Person A creates a public repository \`chop-corner-team\` with a \`README.md\`, a \`.gitignore\` (including \`.env\` and \`node_modules/\`) and a simple \`index.html\` for Chop Corner.
2. Invite Person B as a collaborator. Person B clones it.
3. Protect \`main\`: require a pull request and one approval before merging.

#### Part 2: Plan

Open three issues and add them to a project board:

- **#1** Add a menu section with three dishes and prices.
- **#2** Add opening hours.
- **#3** Add a contact section with the WhatsApp number.

Assign #1 to Person A and #2 and #3 to Person B.

#### Part 3: Build on branches

Each person creates a branch per issue (\`menu-section\`, \`opening-hours\`, \`contact\`), makes small commits with clear messages, and pushes.

#### Part 4: Review through pull requests

Open a pull request for each branch with a description, a screenshot and \`Closes #\` plus the issue number. Review each other's pull requests: leave at least one specific, kind comment each, then approve and squash and merge.

#### Part 5: Make and resolve a conflict

1. Both people create branches from the latest \`main\`.
2. Each changes the **same line**, such as the page heading, differently, and opens a pull request.
3. Merge the first. The second now has a conflict: pull \`main\` into the branch, resolve it together, push, and merge.

#### Part 6: Automate and publish

1. Add the \`check.yml\` workflow from Module 6 and make it a required check.
2. Turn on GitHub Pages from \`main\` and share the live link.
3. Tag \`v1.0.0\` and publish a release with notes listing the merged pull requests.

#### Check your work

![Capstone checklist: a README and .gitignore, protected main, three closed issues, three reviewed and merged pull requests, one resolved conflict, a passing check, a live GitHub Pages link and a v1.0.0 release.](/lesson-images/git-github/capstone-check.svg)

**Add it to your portfolio:** pin the repository, add the live link to the README and write two sentences on what you each did. In interviews, talk through the conflict you resolved and a review comment that improved the code.

#### Your turn

1. Complete all six parts.
2. Run \`git log --oneline --graph\` and explain the history to someone.
3. Write a short reflection: what would you do differently on a real team?`,
          lecture_notes: `#### Key points
- The capstone practises the full team workflow: set up, plan, build, review, resolve a conflict and ship.
- Protect main, use one branch per issue and close issues through pull requests.
- Reviews should be kind and specific; squash and merge keeps main tidy.
- A required check, GitHub Pages and a release finish the project.
- Show it in your portfolio and be ready to explain it in interviews.

#### Words to know
- **Required check:** an automated check that must pass before merging.
- **Collaborator:** a teammate with access to the repository.
- **Release:** a published version with notes.
- **Portfolio project:** work you can show employers.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_ggt_07_02',
          section_id: 'sec_ggt_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've learned the tools and habits that software teams use every day. This lesson sums up the big ideas from every module and gives you ten questions to test yourself before the final test.

![The course in six steps: Git basics, changes and undo, branches and conflicts, GitHub, collaboration, and automation and teamwork.](/lesson-images/git-github/course-map.svg)

#### The big ideas

**Module 1: Git basics.** Version control records history so you can see changes and go back. Git runs on your computer; GitHub hosts repositories online. Set your name, email and default branch once. \`git init\` starts a repository; changes move from the working folder, to the staging area (\`git add\`), to the history (\`git commit\`). \`git status\` is always safe; \`git log --oneline\` shows history.

**Module 2: Changes and mistakes.** \`git diff\` shows unstaged changes; \`git diff --staged\` shows staged ones. Commit messages are short, specific and imperative. \`.gitignore\` keeps secrets and clutter out. If a secret is pushed, revoke it first. \`git restore\` discards edits; \`git restore --staged\` unstages; \`git commit --amend\` fixes the last unpushed commit; \`git revert\` safely undoes shared commits. Don't rewrite shared history.

**Module 3: Branches.** Branches keep work separate; \`git switch -c\` creates one. Merges are fast-forwards or merge commits. Conflicts happen when the same lines change: read the markers, decide with your teammate, remove the markers, test, add and commit, or \`git merge --abort\`.

**Module 4: GitHub.** Remotes (usually \`origin\`), \`push\`, \`pull\`, \`fetch\` and \`clone\`. Sign in with Git Credential Manager, GitHub CLI or SSH. If a push is rejected, pull first. READMEs, Markdown, licences, public versus private, push protection and secret scanning.

**Module 5: Collaboration.** GitHub flow: branch, commit, pull request, review, merge, delete. Small, well-described pull requests; kind, specific reviews. Issues, projects and \`Closes #\`. Branch protection. Forks for open source.

**Module 6: Automation and teamwork.** GitHub Actions workflows in \`.github/workflows\`, triggered by events, with secrets kept in settings. GitHub Pages for static sites. Tags and releases. Team agreements, and responsible use of AI assistants: you're responsible for every line you commit.

#### Ten questions to test yourself

1. What are Git's three areas?
2. What's the difference between \`git restore file\` and \`git restore --staged file\`?
3. When is \`git commit --amend\` safe to use?
4. How do you safely undo a commit teammates already have?
5. What does \`git switch -c fix-prices\` do?
6. What do the lines between \`=======\` and \`>>>>>>> branch\` show in a conflict?
7. What should you do if \`git push\` is rejected?
8. What makes a good pull request?
9. Where do GitHub Actions workflows live, and where should their secrets go?
10. What's the first thing to do if you push an API key to GitHub?

*Answers: 1. working folder, staging area, repository. 2. the first throws away edits; the second only unstages and keeps them. 3. only before the commit is pushed. 4. \`git revert\`. 5. creates a branch called fix-prices and switches to it. 6. the incoming branch's version. 7. pull, resolve any conflicts, then push. 8. small and focused, with a clear title, what and why, how it was tested and linked issues. 9. in \`.github/workflows\`; secrets in the repository's secrets settings. 10. revoke or replace the key immediately.*

#### Final test tips

- The test has **30 questions** and **45 minutes**; you need **70%** to pass.
- Many questions are short scenarios: ask yourself *which command or habit keeps teammates' work safe?*
- Watch for the difference between commands that keep your edits and ones that throw them away.
- You can retake the test if you don't pass first time.

#### Keep learning

- [Backend and full-stack courses](/courses) on ReactJav, and the [Web Developer career path](/career-paths/web-developer-ai).
- Practise branching visually on *Learn Git Branching*, and try GitHub's free *GitHub Skills* courses.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Commit small, clear changes; keep secrets out; undo safely with restore, amend (unpushed) and revert (shared).
- Branch for every change, merge through reviewed pull requests, resolve conflicts calmly.
- Automate checks and publishing, and agree team habits.
- The final test has 30 questions in 45 minutes; 70% passes, and you can retake it.

#### Words to know
- **GitHub flow:** branch, commit, pull request, review, merge.
- **Revert:** a safe undo for shared commits.
- **Pull request:** a reviewed proposal to merge a branch.
- **Workflow:** an automated GitHub Actions process.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
