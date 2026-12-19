import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Claude 3: Building with Claude: the API, Claude Code and Your Editor. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const CLAUDE_BUILD_COURSE: Course = {
  id: 'crs_claude_build_21',
  instructor_id: 'usr_instructor_001',
  title: 'Claude 3: Building with Claude: the API, Claude Code and Your Editor',
  slug: 'claude-3-building-with-claude',
  description: 'Build real software with Claude. Call the Claude API from Python: sign in, send your first request, choose models, count tokens, stream responses, write system prompts, get structured output, use tools, cache prompts and measure quality with evals. Then write software with Claude Code in the terminal, VS Code, JetBrains, the desktop app and the web: CLAUDE.md, permissions, plan mode, git and careful review. Extend it with MCP, hooks, Skills and subagents, meet the Agent SDK and Managed Agents, and learn professional practice for secrets, testing and cost. Capstone: build an app with Claude Code, add a Claude API feature and hand in a code review. Python 1 recommended. An independent course: not affiliated with or endorsed by Anthropic.',
  category: 'Claude AI',
  track: 'Claude AI',
  level: 'Advanced',
  outcome_hook: 'Build, test and ship software with the Claude API and Claude Code, safely and professionally.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Claude API with Python',
    'Streaming, Tokens & Cost',
    'Structured Output & Tool Use',
    'Prompt Caching & Evals',
    'Claude Code in the Terminal',
    'Claude in VS Code & JetBrains',
    'MCP, Hooks, Skills & Subagents',
    'Secrets, Testing & Code Review',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 49.99,
  thumbnail_url: '/course-covers/claude-3-building-with-claude.svg',
  is_published: true,
  created_at: '2026-12-19T11:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_claude_build_21',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_cl3_00',
      course_id: 'crs_claude_build_21',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_cl3_00_00',
          section_id: 'sec_cl3_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'Start here. This guide explains how the course works: the two ways of building with Claude, each module, how the course stays current, what you need (including free routes), how quizzes and the final test work, and what you must do to pass.',
          implementation_tip: 'Set a spending limit in the Claude Console before you write any code. Loops and retries can turn a bug into a bill.',
          content: `### Welcome to Claude 3: Building with Claude

Welcome! In this course you'll build software **with** Claude in two ways:

- **Calling the Claude API** from your own Python code, so your apps can summarise, extract, answer questions, use tools and more.
- **Using Claude Code**, Anthropic's AI coding tool, in your terminal, in **VS Code** or **JetBrains** editors, in the desktop app and on the web, to plan, write, test and review code alongside you.

You'll finish by building an app of your own with Claude Code, adding a Claude API feature to it, and handing in a professional code review.

> **Independent course.** ReactJav AI Academy is an independent school. This course is **not affiliated with, sponsored by or endorsed by Anthropic**, the company that makes Claude. "Claude" and "Anthropic" are names that belong to Anthropic and are used here only to say what the course is about.

#### 1. What you'll be able to do by the end

- Set up a Claude Console account, sign in from the command line, and keep credentials out of your code.
- Send requests from Python, choose models, count tokens, control cost and stream long responses.
- Write system prompts, manage conversations, get structured output that your code can trust, and give Claude tools.
- Use prompt caching, and measure quality with evaluations instead of guesswork.
- Install Claude Code, guide it with CLAUDE.md, control what it may do, plan before it codes, and review every change with git.
- Use Claude Code in VS Code and JetBrains, and know when to use the desktop app or the web.
- Extend Claude Code with MCP servers, hooks, Skills and subagents, and understand where the Agent SDK and Managed Agents fit.
- Handle secrets, test AI-assisted code and AI features, and keep costs under control.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. You need basic Python (variables, functions, lists, dictionaries, installing packages) and to be comfortable with a terminal. [Python 1: Beginner](/courses/python-1-beginner) is recommended first |
| **Length** | About 12 hours: 4 weeks at about 3 hours a week, plus practice |
| **Start date** | Rolling admissions |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including the capstone) and 6 module quizzes |
| **Final test** | 40 questions, 60 minutes, 70% to pass |

#### How this course stays up to date

AI products change every few weeks: buttons move, features are renamed, new models arrive and old ones retire. So this course is written in two layers:

- **Ideas that last.** How to ask clearly, check answers, protect private information and choose the right tool for a job. These don't change when the app does, and they are what the quizzes and the final test are about.
- **Details that change.** Menu names, plan limits, model names and prices. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When the app and a lesson disagree, the official page wins.**

The course never quotes prices: they change too often. Follow the pricing link when you need one.

For developers this matters even more: **model IDs, SDK features, commands and settings change**. Every code example tells you which official page to check, and you should always copy model IDs from the official models page rather than from a lesson.

#### 3. How the course works

Each reading lesson has a summary, the main lesson with code, a **Your turn** activity, and official links. Tabs below hold **Notes**, **your study notes** and **Q&A**.

**A running example.** You'll follow *Femi*, a made-up final-year computer science student in Enugu, who builds **StudyBuddy**: a small app that turns lecture notes into flashcards and practice quizzes. Femi starts with a twenty-line script and ends with a tested app, built with Claude Code, with a Claude-powered feature and a careful code review.

#### 4. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. The Claude API** | Accounts, sign-in and your first request; models, tokens, cost and streaming | About 1 hour 45 minutes |
| **2. Building apps** | System prompts, structured output and tools; prompt caching and evals | About 1 hour 45 minutes |
| **3. Claude Code** | Install, first session and CLAUDE.md; permissions, plan mode, git and review | About 1 hour 45 minutes |
| **4. Claude in your editor** | VS Code and JetBrains; the desktop app and the web | About 1 hour 30 minutes |
| **5. Extending Claude** | MCP and hooks; Skills, subagents, the Agent SDK and Managed Agents | About 1 hour 45 minutes |
| **6. Professional practice** | Secrets and security; testing and cost | About 1 hour 30 minutes |
| **7. Capstone and final test** | Build, add an API feature, review; then revise | About 2 hours |

#### 5. Quizzes and the final test

**The starting quiz** is not graded. **Module quizzes** have **5 questions** and need **4 out of 5 (70%)**, with unlimited retakes. **The final test** has **40 questions in 60 minutes**, automatic submit, flagging and free movement. You need **70% (28 out of 40)**. It tests concepts and good practice, not exact command spellings.

#### 6. What you need to do to pass

1. **Complete every lesson**, marking each reading lesson complete.
2. **Pass all six module quizzes** with at least 70%.
3. **Pass the final test** with at least 70%.

#### 7. What you'll need

- **A computer** (Windows, Mac or Linux) where you can install software. On Windows, some command-line tools work best in **WSL** (Windows Subsystem for Linux); lessons point to the official instructions.
- **Python** (a recent version), **uv**, **Git** and an editor: **VS Code** or a **JetBrains** IDE such as PyCharm. All have free versions.
- **A free GitHub account** for the capstone.
- **A Claude Console account** for the API. API use is **pay as you go** and billed **separately** from any claude.ai plan; some claude.ai plans include monthly API credits. **Set a spending limit** before you start.
- **Access to Claude Code**, which needs either a paid Claude plan that includes it or a Console account with credits.

**The Free route.** Everything in this course can be learned without paying:

- For the **API**, you'll write your code so it can run against a **fake client** (Module 2 and Module 6 show you how). You can build and test every feature this way, and run real requests only if and when you have credits.
- For **Claude Code**, you can follow the same professional workflow with Claude's free chat as your pair programmer: plan, make small changes, review diffs with git, and test. You'll miss the automation, not the skills.

**Safety first:** never paste API keys, tokens or passwords into a chat, a lesson's Q&A, your code or a repository. Lesson 1.1 shows you how to keep them out.

#### 8. Related ReactJav courses

- [Building AI-Powered Applications](/courses/building-ai-powered-applications): AI app design across providers.
- [Coding with AI](/courses/coding-with-ai): AI-assisted coding habits for beginners.
- [Build Your Own AI Agent](/courses/build-your-own-ai-agent): a deep dive into agents, memory, fine-tuning and deployment.
- [Python 2: Intermediate](/courses/python-2-intermediate) and [Python 3: Advanced](/courses/python-3-advanced) to strengthen your Python.

#### 9. Getting help

- **Lesson questions:** the **Q&A** tab (include code and full error messages, never keys).
- **API, Console and Claude Code problems:** the [developer docs](https://platform.claude.com/docs/en/home), the [Claude Code docs](https://code.claude.com/docs/en/overview), the [API and Console help articles](https://support.claude.com/en/collections/5370014-claude-api-and-console) and the [status page](https://status.claude.com).
- **ReactJav account, access or payment:** our **Contact** page.

Start with the **starting quiz**. Enjoy building!`,
          lecture_notes: `#### Key points
- Advanced, self-paced: Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 12 hours plus practice. Python basics recommended.
- Two ways of building: calling the Claude API from Python, and coding with Claude Code in the terminal, editors, desktop and web.
- Model IDs, SDK features and commands change: copy model IDs from the official models page and check the linked docs.
- API use is pay as you go, billed separately from claude.ai plans. Set a spending limit. Claude Code needs a plan that includes it or Console credits.
- Free route: a fake client for API work, and Claude's free chat as a pair programmer with the same workflow.
- Final test: 40 questions, 60 minutes, 70% (28 correct). Independent course, not affiliated with Anthropic.

#### Your checklist
- Install Python, uv, Git and VS Code or a JetBrains IDE.
- Create a GitHub account and a Claude Console account with a spending limit.
- Take the starting quiz.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cl3_00_01',
          section_id: 'sec_cl3_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'This quick check is not graded. It shows what you already know. Choose "I’m not sure" whenever you are unsure, and read each explanation to see which module covers that topic.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_pre_1',
              lesson_id: 'les_cl3_00_01',
              question: 'Where should an API key live in a Python project?',
              options: [
                'In an environment variable or secret store, never in the code',
                'In a commit message, so it is saved safely in the history',
                'In a comment at the top of the main file, where it is easy to find',
                'In the README, so that everyone on the team can copy it quickly',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_pre_2',
              lesson_id: 'les_cl3_00_01',
              question: 'What is a token, in the Claude API?',
              options: [
                'A password-like code that your program sends to unlock the API',
                'A small piece of text that models read and write, used to measure usage',
                'One complete sentence, which is the unit the model works in',
                'A single request to the API, however long or short it is',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_pre_3',
              lesson_id: 'les_cl3_00_01',
              question: 'Why stream a long response?',
              options: [
                'To hide the answer from your logs and from the API provider',
                'To make the answer cheaper, because streamed tokens cost less',
                'To show text as it arrives and avoid long waits or timeouts',
                'Because streaming makes the answers noticeably more accurate',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_pre_4',
              lesson_id: 'les_cl3_00_01',
              question: 'What is "tool use" in the Claude API?',
              options: [
                'Using a keyboard shortcut in the Console to call a model more quickly',
                'Uploading a file to Anthropic so Claude can store it for later requests',
                'Claude asking your code to run a function you described, then using the result',
                'Claude installing and running software on your computer without asking',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_pre_5',
              lesson_id: 'les_cl3_00_01',
              question: 'What is Claude Code?',
              options: [
                'A website where developers share and rate snippets of code written by Claude',
                'A Python library for drawing charts and dashboards from Claude’s answers',
                'A new programming language from Anthropic, designed to be easy for AI to write',
                'An AI coding tool that can read your project, edit files and run commands with your permission',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_cl3_pre_6',
              lesson_id: 'les_cl3_00_01',
              question: 'What is a CLAUDE.md file for?',
              options: [
                'Storing your API key where Claude Code can find it',
                'Replacing the README so users read about Claude',
                'Listing every release of Claude and what changed',
                'Giving Claude Code lasting instructions about a project',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_cl3_pre_7',
              lesson_id: 'les_cl3_00_01',
              question: 'Claude Code proposes a large change across ten files. What should you do before accepting it?',
              options: [
                'Review the diff and run the tests',
                'Accept it, since AI code is tested automatically',
                'Delete the tests so they don’t fail',
                'Ask it to commit straight to the main branch',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_cl3_pre_8',
              lesson_id: 'les_cl3_00_01',
              question: 'What does MCP stand for?',
              options: [
                'Machine Control Program',
                'Model Context Protocol',
                'Managed Code Platform',
                'Multi-Cloud Python',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_01',
      course_id: 'crs_claude_build_21',
      title: 'Module 1: The Claude API',
      position: 2,
      lessons: [
        {
          id: 'les_cl3_01_01',
          section_id: 'sec_cl3_01',
          title: '1.1 How the Claude API works, and your first request',
          type: 'article',
          summary: 'Understand the Messages API, set up a Claude Console account with a spending limit, sign in with the ant CLI (or an API key as a second choice), create a uv project, send your first request from Python and read the response.',
          implementation_tip: 'Copy model IDs from the official models page into one setting in your code, so a model change is a one-line edit.',
          content: `### How the Claude API works, and your first request

The **Claude API** lets your own programs use Claude. Your code sends a request with your instructions and a conversation; Claude sends back a response. In this lesson you'll set up an account, sign in securely, and send your first request from Python.

#### 1. The big picture

- **Messages API.** Almost everything goes through one endpoint: you send a list of **messages** and get a **message** back. Extra features (tools, structured output, caching) are options on the same request.
- **Stateless.** The API doesn't remember previous requests. To continue a conversation, you send the earlier messages again.
- **SDKs.** Anthropic publishes official SDKs (libraries) for several languages. In Python it's the package called **anthropic**. Use the SDK rather than writing raw web requests.
- **Separate from claude.ai.** The API uses a **Claude Console** account at platform.claude.com, with its own billing. A claude.ai subscription doesn't pay for API use, although some plans include monthly API credits you can claim.

> **Changes often (last checked December 2026).** Which plans include API credits and how to claim them. For the current details, see [API credits for subscribers](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers).

#### 2. Set up your Console account

1. Go to [platform.claude.com](https://platform.claude.com) and create an account (you can also do this during the sign-in step below).
2. Add credits or claim plan credits if you have them, and **set a spending limit** in the billing settings. A limit turns an accidental loop into a minor annoyance instead of a large bill.

> **Free route:** skip credits for now. In Module 2 you’ll learn to write code that runs against a fake client, so you can build and test everything without making paid requests.

#### 3. Sign in: the CLI first, an API key second

There are two ways to give your code credentials on your own machine.

**First choice: sign in with the Anthropic CLI.** Anthropic's command-line tool, **ant**, can sign you in through your browser. The official SDKs then find that sign-in automatically: no key to create, copy or leak.

\`\`\`bash
ant auth login     # opens your browser; approve, then return to the terminal
ant auth status    # shows which credential is active
ant models list    # a free request that checks your sign-in works
\`\`\`

How you install **ant** depends on your system (Homebrew on Mac, a script on Linux, and options such as WSL on Windows). Copy the current command from the official quickstart rather than from a lesson.

> **Changes often (last checked December 2026).** How to install the ant CLI on each system. For the current details, see [CLI quickstart](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart).

**Second choice: an API key.** Create a key in the Console and put it in an environment variable called **ANTHROPIC_API_KEY**. The SDK reads it automatically. For example, for one terminal session:

\`\`\`bash
export ANTHROPIC_API_KEY="paste-your-key-here"        # macOS / Linux
$env:ANTHROPIC_API_KEY = "paste-your-key-here"        # Windows PowerShell
\`\`\`

If you keep the key in a **.env** file for convenience, add **.env** to **.gitignore** before your first commit, and never share the file. An API key set in your environment takes priority over a CLI sign-in.

> **If you also use Claude Code:** if it warns that its own login is about to expire or has ended, run its **/login** command before carrying on. Otherwise it may switch to your Console sign-in, and that usage is billed to your Console organisation.

#### 4. Your first project

Femi creates a project with **uv**, the fast Python project tool used across ReactJav's Python courses:

\`\`\`bash
uv init studybuddy
cd studybuddy
uv add anthropic
\`\`\`

Then, in **main.py**:

\`\`\`python
import anthropic

# Copy the current model ID from the official models page.
MODEL = "claude-opus-5-5"

client = anthropic.Anthropic()  # finds your ant sign-in or ANTHROPIC_API_KEY

response = client.messages.create(
    model=MODEL,
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Explain photosynthesis in two sentences for a 12-year-old."}
    ],
)

for block in response.content:
    if block.type == "text":
        print(block.text)

print("Stop reason:", response.stop_reason)
print("Tokens in/out:", response.usage.input_tokens, response.usage.output_tokens)
\`\`\`

Run it with **uv run main.py**.

#### 5. Reading the response

- **content** is a **list of blocks**, not a single string. Text arrives in blocks whose **type** is "text". Other block types include thinking and tool requests (Module 2), so always check the type.
- **stop_reason** says why Claude stopped: "end_turn" (finished), "max_tokens" (hit your limit; the answer may be cut off), "tool_use" (wants a tool), or "refusal" (declined for safety reasons). Production code checks it.
- **usage** reports input and output **tokens**: what you're billed for.

> **Changes often (last checked December 2026).** Model IDs. New models arrive and old ones retire. The ID in this lesson was current when we checked. For the current details, see [Models overview](https://platform.claude.com/docs/en/models/overview).

#### Your turn

1. Create your Console account and set a spending limit (or take the Free route).
2. Sign in with **ant auth login** if you can install it; otherwise create a key and set **ANTHROPIC_API_KEY**.
3. Create the StudyBuddy project and run the first request. Then change the prompt to explain a topic you're studying.
4. Print the whole **response** object once and identify **content**, **stop_reason** and **usage**.
5. Set **max_tokens** to 20 and run again. What is the stop reason now?

#### Official pages to bookmark

- [Get started with the Claude API](https://platform.claude.com/docs/en/get-started)
- [Claude developer docs](https://platform.claude.com/docs/en/home)
- [CLI quickstart](https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart)
- [Anthropic Python SDK](https://github.com/anthropics/anthropic-sdk-python)
- [Create a message (API reference)](https://platform.claude.com/docs/en/api/messages/create)
- [API key best practices](https://support.claude.com/en/articles/9767949-api-key-best-practices-keep-your-keys-safe-and-secure)
- [uv documentation](https://docs.astral.sh/uv/)`,
          lecture_notes: `#### Key points
- The Messages API takes a list of messages and returns a message; it is stateless, so you resend the conversation.
- Use the official SDK (the anthropic package in Python).
- The API uses a Claude Console account with separate billing; set a spending limit.
- Credentials: sign in with ant auth login first; an ANTHROPIC_API_KEY environment variable second. Never put keys in code or Git.
- response.content is a list of typed blocks; check stop_reason; usage reports input and output tokens.
- Copy model IDs from the official models page.

#### Words to know
- **API:** a way for programs to request work from another service.
- **SDK:** an official library that makes an API easy to use.
- **Endpoint:** a specific API address, such as the Messages endpoint.
- **Stateless:** keeps no memory between requests.
- **Environment variable:** a setting stored outside your code, such as ANTHROPIC_API_KEY.
- **stop_reason:** why the model stopped generating.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cl3_01_02',
          section_id: 'sec_cl3_01',
          title: '1.2 Models, tokens, cost and streaming',
          type: 'article',
          summary: 'Choose models sensibly, understand tokens, max_tokens and the context window, count tokens before sending, steer effort and thinking, stream long responses, and handle errors and rate limits.',
          implementation_tip: 'Print usage after every request while you develop. You will quickly learn what your features really cost.',
          content: `### Models, tokens, cost and streaming

Now that you can make a request, let's make good ones: the right model, a sensible budget of tokens, an understanding of cost, and streaming for long answers.

#### 1. Choosing a model

Claude models come in families: **Opus** (most capable), **Sonnet** (balanced speed and capability) and **Haiku** (fastest and lightest), plus occasional models outside those families. Each has a **model ID** such as the one in lesson 1.1.

How to choose:

- **Start with the most capable model** that fits your needs, and get the feature working well.
- **Then test cheaper or faster models on the same evaluation** (Module 2). If quality holds, you've saved money; if not, you've learned why the bigger model is worth it.
- **Check capabilities** on the models page: context window, maximum output, vision, and so on. The SDK can also list models and their details for you.

> **Changes often (last checked December 2026).** Current models, their IDs, capabilities and which to choose. For the current details, see [Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model).

#### 2. Tokens: the unit of everything

A **token** is a small chunk of text, often part of a word. Input (everything you send) and output (everything Claude writes) are measured in tokens, and you're billed for both, with output tokens costing more per token than input.

- **max_tokens** caps the output of one response. If Claude hits it, **stop_reason** is "max_tokens" and the answer may be cut off.
- The **context window** is the most tokens a model can consider at once (input plus output).
- Count tokens **before** sending, to estimate cost or check you're within limits:

\`\`\`python
count = client.messages.count_tokens(
    model=MODEL,
    messages=[{"role": "user", "content": notes}],
)
print("This request would use", count.input_tokens, "input tokens")
\`\`\`

> **Changes often (last checked December 2026).** Prices per token for each model, and discounts for caching and batches. This course never quotes prices. For the current details, see [Pricing](https://platform.claude.com/docs/en/about-claude/pricing).

#### 3. Effort and thinking

Current models can **think** before answering, and you can steer how hard they work with an **effort** setting: lower effort for quick, routine tasks (faster and cheaper), higher for hard reasoning and coding. Effort goes inside **output_config**:

\`\`\`python
response = client.messages.create(
    model=MODEL,
    max_tokens=16000,
    output_config={"effort": "low"},   # e.g. low, medium, high: see the effort page
    messages=[{"role": "user", "content": "Give me three quiz questions on cell biology."}],
)
\`\`\`

How thinking is configured differs between models. Some always think and are steered only by effort; older models used a fixed thinking budget that newer models reject. **Check the thinking and effort pages for the model you use**, and test effort levels on your own tasks.

> **Changes often (last checked December 2026).** Effort levels, their defaults and thinking options per model. For the current details, see [Effort](https://platform.claude.com/docs/en/build-with-claude/effort).

#### 4. Streaming long responses

A long answer can take a while. **Streaming** sends text as it's generated, so your user sees progress, and it avoids timeouts on long requests. The Python SDK makes it simple:

\`\`\`python
with client.messages.stream(
    model=MODEL,
    max_tokens=16000,
    messages=[{"role": "user", "content": "Write a one-page revision guide on the water cycle."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()   # the complete message, with usage

print("\\nOutput tokens:", final.usage.output_tokens)
\`\`\`

Use streaming for anything long or user-facing. If you don't need to show progress, you can still stream and just call **get_final_message()**.

#### 5. Errors, retries and rate limits

Things go wrong: networks fail, you send too many requests too fast (**rate limits**), or a request is invalid. The SDK raises specific exceptions, and it retries some temporary errors automatically.

\`\`\`python
try:
    response = client.messages.create(model=MODEL, max_tokens=1024, messages=messages)
except anthropic.RateLimitError:
    print("Too many requests. Wait and try again later.")
except anthropic.APIStatusError as e:
    print(f"API error {e.status_code}: {e.message}")
except anthropic.APIConnectionError:
    print("Network problem. Check your connection.")
\`\`\`

Log the **request ID** (available on responses and errors) when something fails; support will ask for it.

> **Changes often (last checked December 2026).** Rate limits by usage tier, and the list of error types. For the current details, see [Rate limits](https://platform.claude.com/docs/en/api/rate-limits).

#### Your turn

1. Use **count_tokens** on a page of your notes. Then send it and compare the count with **usage.input_tokens**.
2. Rewrite your first request to stream its output.
3. Try the same task at two effort levels. Compare quality, speed and output tokens.
4. Deliberately cause an error (for example, a made-up model ID) and handle it gracefully.

#### Official pages to bookmark

- [Models overview](https://platform.claude.com/docs/en/models/overview)
- [Choosing a model](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting)
- [Streaming](https://platform.claude.com/docs/en/build-with-claude/streaming)
- [Thinking, steering and cost](https://platform.claude.com/docs/en/build-with-claude/thinking-steering-and-cost)
- [Errors](https://platform.claude.com/docs/en/api/errors)`,
          lecture_notes: `#### Key points
- Families: Opus (most capable), Sonnet (balanced), Haiku (fastest). Start capable, then test cheaper models on the same eval.
- Tokens measure input and output; output costs more per token. max_tokens caps output; count_tokens estimates input before sending.
- Effort (in output_config) trades depth for speed and cost; thinking options differ per model, so check the docs.
- Stream long or user-facing responses with client.messages.stream and get_final_message().
- Handle RateLimitError, APIStatusError and APIConnectionError; log request IDs.

#### Words to know
- **Token:** a small chunk of text used to measure model input and output.
- **max_tokens:** the output limit for one response.
- **Context window:** the maximum tokens a model can consider at once.
- **Effort:** a setting that controls how much work the model puts in.
- **Streaming:** receiving output as it's generated.
- **Rate limit:** a cap on how many requests or tokens you can use in a period.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_01_03',
          section_id: 'sec_cl3_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Five questions on the Claude API basics, models, tokens and streaming. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_01',
              lesson_id: 'les_cl3_01_03',
              question: 'The Messages API is stateless. What does that mean for a chat app?',
              options: [
                'The API stores each user’s full chat history for you automatically',
                'Each request can only contain a single short message from the user',
                'You must create a brand new API key for every message you send',
                'Your code must send the earlier messages again with each request',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_02',
              lesson_id: 'les_cl3_01_03',
              question: 'What is the recommended first way to give the SDK credentials on your own machine?',
              options: [
                'Paste the key directly into main.py so it is always available',
                'Sign in with the ant CLI, which the SDK finds automatically',
                'Commit the key in a config file so your teammates can use it',
                'Email the key to yourself and copy it in each time you need it',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_03',
              lesson_id: 'les_cl3_01_03',
              question: 'A response has stop_reason "max_tokens". What does it mean?',
              options: [
                'The request had too many input tokens, so nothing was written',
                'Claude wants your code to run a tool before it continues',
                'Claude finished its answer naturally and has nothing to add',
                'Claude hit your output limit and the answer may be cut off',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_04',
              lesson_id: 'les_cl3_01_03',
              question: 'Why iterate over response.content and check each block’s type?',
              options: [
                'Content is a list of blocks of different types, not just text',
                'Because content is often empty and needs to be checked first',
                'To remove the model’s thinking for privacy before printing',
                'Because the SDK returns HTML that must be parsed block by block',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_05',
              lesson_id: 'les_cl3_01_03',
              question: 'Femi’s app shows long revision guides and users complain it seems frozen. What should he use?',
              options: [
                'A new API key',
                'A smaller max_tokens so answers are always short',
                'Streaming, so text appears as it is generated',
                'Token counting after each response',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_02',
      course_id: 'crs_claude_build_21',
      title: 'Module 2: Building apps',
      position: 3,
      lessons: [
        {
          id: 'les_cl3_02_01',
          section_id: 'sec_cl3_02',
          title: '2.1 System prompts, structured output and tools',
          type: 'article',
          summary: 'Write system prompts, manage conversations correctly, get validated structured output with messages.parse and Pydantic, and give Claude tools with a safe, capped tool loop.',
          implementation_tip: 'Always put a step limit on tool loops. A loop that never ends is the most expensive bug in AI apps.',
          content: `### System prompts, structured output and tools

Real apps need more than one-off questions. They need consistent behaviour, data your code can trust, and the ability to fetch information or take actions. This lesson covers the three features that make that possible.

#### 1. System prompts

A **system prompt** sets Claude's role, rules and context for the whole conversation. It's where your app's "personality" and guardrails live.

\`\`\`python
SYSTEM = """You are StudyBuddy, a revision assistant for university students.
- Base every answer only on the notes the student provides.
- If the notes don't cover a question, say so instead of guessing.
- Keep explanations short and use simple English."""

response = client.messages.create(
    model=MODEL,
    max_tokens=2048,
    system=SYSTEM,
    messages=[{"role": "user", "content": question}],
)
\`\`\`

Everything from Claude 2's Module 1 applies: clear structure, reasons for rules, and explicit instructions for missing information.

#### 2. Conversations

Because the API is stateless, a chat keeps its own list of messages and appends both sides each turn. Append Claude's **full content** (not just its text), so nothing it needs later is lost:

\`\`\`python
messages = []

def ask(question: str) -> str:
    messages.append({"role": "user", "content": question})
    response = client.messages.create(
        model=MODEL, max_tokens=2048, system=SYSTEM, messages=messages
    )
    messages.append({"role": "assistant", "content": response.content})
    return "".join(b.text for b in response.content if b.type == "text")
\`\`\`

Long conversations grow in tokens and cost. For long-running chats, the API offers features such as compaction; see the docs when you need them.

#### 3. Structured output: data your code can trust

When your code needs data, not prose, use **structured outputs**. Define the shape with a Pydantic model, and the SDK returns a validated object:

\`\`\`python
from pydantic import BaseModel

class Flashcard(BaseModel):
    question: str
    answer: str

class Deck(BaseModel):
    topic: str
    cards: list[Flashcard]

response = client.messages.parse(
    model=MODEL,
    max_tokens=4096,
    system=SYSTEM,
    messages=[{"role": "user", "content": f"Make 5 flashcards from these notes:\\n<notes>\\n{notes}\\n</notes>"}],
    output_format=Deck,
)

deck = response.parsed_output   # a Deck object
for card in deck.cards:
    print("Q:", card.question, "| A:", card.answer)
\`\`\`

(Install Pydantic with **uv add pydantic**.) The output is constrained to your schema, so you don't have to hope the JSON is valid. You still need to check the **content** is right: valid structure isn't the same as correct facts.

> **Changes often (last checked December 2026).** Supported schema features and limitations. For the current details, see [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs).

#### 4. Tool use: letting Claude call your code

With **tool use**, you describe functions your code can run; Claude decides when to call one and with what inputs; **your code runs it** and sends back the result; Claude continues. Claude never runs your code directly.

Describe a tool with a name, a clear description (when to use it) and a JSON schema for its inputs:

\`\`\`python
tools = [{
    "name": "get_exam_date",
    "description": "Look up the date of the student's exam for a subject. Use when the student asks when an exam is or how long they have to revise.",
    "input_schema": {
        "type": "object",
        "properties": {
            "subject": {"type": "string", "description": "Subject name, for example Biology"}
        },
        "required": ["subject"],
    },
}]

EXAMS = {"biology": "2027-06-03", "chemistry": "2027-06-10"}

def run_tool(name, tool_input):
    if name == "get_exam_date":
        return EXAMS.get(tool_input["subject"].lower(), "No exam found for that subject.")
    return f"Unknown tool: {name}"
\`\`\`

Then run the **tool loop**: call Claude, run any tools it asks for, send the results back, and repeat until it stops asking:

\`\`\`python
messages = [{"role": "user", "content": "How many days until my biology exam? Today is 2027-05-20."}]

for step in range(10):                      # a safety limit on the loop
    response = client.messages.create(
        model=MODEL, max_tokens=4096, tools=tools, messages=messages
    )
    messages.append({"role": "assistant", "content": response.content})
    if response.stop_reason != "tool_use":
        break
    results = []
    for block in response.content:
        if block.type == "tool_use":
            results.append({
                "type": "tool_result",
                "tool_use_id": block.id,          # must match the request
                "content": run_tool(block.name, block.input),
            })
    messages.append({"role": "user", "content": results})

print("".join(b.text for b in response.content if b.type == "text"))
\`\`\`

Notice the **safety limit** on the loop, and that your code decides what each tool actually does. The SDK also offers a **tool runner** helper that runs this loop for you, and Anthropic provides **server tools** (such as web search and code execution) that run on Anthropic's side.

> **Tool safety.** Tools are where AI meets the real world. Validate every input, give tools the least power they need, and require human approval for anything that sends, deletes, pays or changes important data. You'll go deeper in Module 6.

> **Changes often (last checked December 2026).** Tool definitions, the tool runner, server tools and their versions. For the current details, see [Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview).

#### Your turn

1. Give StudyBuddy a system prompt with at least three rules, including what to do when the notes don't cover a question.
2. Build a small chat loop with **ask()** and have a three-turn conversation.
3. Use **messages.parse** to turn a page of your notes into a **Deck**. Check two cards for accuracy.
4. Add the **get_exam_date** tool and run the loop. Then ask about a subject that isn't in the dictionary and see how Claude handles it.

#### Official pages to bookmark

- [Prompt engineering overview](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Vision (images)](https://platform.claude.com/docs/en/build-with-claude/vision): for apps that read images
- [PDF support](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- [Claude cookbook](https://platform.claude.com/cookbook): worked examples`,
          lecture_notes: `#### Key points
- A system prompt sets role, rules and context for a whole conversation.
- For chats, append both the user's message and Claude's full content to your messages list each turn.
- Structured outputs with messages.parse and a Pydantic model return validated objects; valid structure isn't correct content.
- Tool use: you describe tools; Claude requests calls; your code runs them and returns tool_result blocks with matching tool_use_id; loop until stop_reason isn't "tool_use".
- Put a step limit on tool loops, validate inputs, give tools least power, and require approval for risky actions.

#### Words to know
- **System prompt:** instructions that apply to the whole conversation.
- **Structured output:** responses constrained to a schema your code defines.
- **Pydantic:** a Python library for defining and validating data shapes.
- **Tool use:** Claude requesting that your code run a described function.
- **Tool loop:** repeatedly calling Claude and running requested tools until it finishes.
- **JSON schema:** a description of the shape of JSON data.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_02_02',
          section_id: 'sec_cl3_02',
          title: '2.2 Prompt caching and evals',
          type: 'article',
          summary: 'Cut cost and latency with prompt caching, understand batches, and measure quality with evaluations: test cases, code graders, model graders and human review.',
          implementation_tip: 'Every bug you find in an AI feature should become a new eval case. Your eval set is your memory of what went wrong.',
          content: `### Prompt caching and evals

Two habits separate hobby projects from professional ones: **not paying twice for the same tokens**, and **measuring quality instead of guessing**. This lesson covers prompt caching and evaluations.

#### 1. Prompt caching

Many apps send the same large block of text with every request: a long system prompt, a set of documents, tool definitions. **Prompt caching** lets the API reuse that processed text across requests, which reduces cost and speeds up responses.

The simplest way is automatic caching: add **cache_control** to the request, and the API caches the longest reusable beginning of the request.

\`\`\`python
response = client.messages.create(
    model=MODEL,
    max_tokens=2048,
    cache_control={"type": "ephemeral"},   # cache the reusable start of the request
    system=SYSTEM + "\\n\\n<course_notes>\\n" + all_course_notes + "\\n</course_notes>",
    messages=[{"role": "user", "content": question}],
)

u = response.usage
print("written to cache:", u.cache_creation_input_tokens,
      "read from cache:", u.cache_read_input_tokens,
      "uncached:", u.input_tokens)
\`\`\`

Rules that last:

- **Caching matches from the start.** Any change early in the request (even a timestamp in the system prompt) means everything after it can't be reused. Put **stable content first** and **changing content last**.
- **Caches expire** after a short time if unused, and there's a **minimum size** below which nothing is cached.
- **Check it's working** by looking at **cache_read_input_tokens**. If it stays at zero across similar requests, something in your prefix is changing.

> **Changes often (last checked December 2026).** Cache lifetimes, minimum sizes, pricing effects and manual cache breakpoints. For the current details, see [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching).

For large jobs that don't need an immediate answer, the **Message Batches** API processes many requests at a discount. See the [batch processing page](https://platform.claude.com/docs/en/build-with-claude/batch-processing).

#### 2. Why evals

You change a prompt, try two examples, and it "seems better". Did you break something else? An **evaluation (eval)** is a set of test inputs with a way to grade the outputs, run automatically. It turns opinions into numbers you can compare across prompt changes and model choices.

#### 3. Building a small eval

Femi's flashcard feature should (a) produce exactly the requested number of cards, (b) base cards on the notes, and (c) never leave an answer blank. He writes a test set and a grader:

\`\`\`python
CASES = [
    {"notes": "Mitochondria release energy from glucose in respiration...", "n": 3, "must_mention": "mitochondria"},
    {"notes": "Enzymes are biological catalysts. They are proteins...", "n": 5, "must_mention": "enzyme"},
    {"notes": "", "n": 3, "must_mention": None},   # awkward case: empty notes
]

def grade(case, deck):
    if case["notes"] == "":
        return len(deck.cards) == 0          # we expect no cards for empty notes
    text = " ".join(c.question + " " + c.answer for c in deck.cards).lower()
    return (
        len(deck.cards) == case["n"]
        and all(c.answer.strip() for c in deck.cards)
        and case["must_mention"] in text
    )

passed = sum(grade(c, make_deck(c["notes"], c["n"])) for c in CASES)
print(f"{passed}/{len(CASES)} passed")
\`\`\`

(**make_deck** is Femi's function that calls **messages.parse**. Grading the empty-notes case also forced him to decide what the app *should* do, which is a common benefit of writing evals.)

#### 4. Three kinds of grading

| Grader | Good for | Example |
|---|---|---|
| **Code** | Anything checkable by rules | Count, format, required words, valid dates |
| **Model (an LLM judge)** | Qualities like helpfulness or tone | "Score this explanation 1-5 for clarity, with a reason" |
| **Human** | Final judgment and building the other graders | You review a sample each week |

Use code graders wherever you can: they're fast, cheap and consistent. If you use a model as a grader, give it a clear rubric, and check its judgments against yours on a sample.

#### 5. Using evals well

- **Start small**: ten to twenty cases, including awkward ones, is far better than none.
- **Keep the cases** in your repository and run them after every prompt or model change.
- **Compare models** on the same eval before switching to a cheaper or newer one.
- **Grow the set** whenever you find a bug: every real failure becomes a new test case.

> **Free route:** run your eval against a fake client that returns fixed decks (Module 6 shows how). You can still build the cases and the grader, and test the grading logic itself, without paid requests.

#### Your turn

1. Add **cache_control** to a request with a long system prompt. Send two similar requests and check **cache_read_input_tokens**.
2. Move a timestamp into the start of your system prompt and watch caching stop working. Then move it to the end of the user message.
3. Write an eval with at least eight cases for one StudyBuddy feature, including two awkward cases.
4. Change your prompt in one way and compare scores before and after.

#### Official pages to bookmark

- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Define success and build tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)`,
          lecture_notes: `#### Key points
- Prompt caching reuses processed text across requests, cutting cost and latency. Automatic caching: cache_control={"type": "ephemeral"}.
- Caching matches from the start of the request: stable content first, changing content last. Caches expire and have a minimum size. Check cache_read_input_tokens.
- Message Batches process large non-urgent jobs at a discount.
- An eval is a set of test cases plus a grader, run automatically, so prompt and model changes can be compared with numbers.
- Prefer code graders; use model graders with a rubric and check them against human judgment; humans make final calls.
- Start small, keep cases in the repo, compare models on the same eval, and add every real failure as a case.

#### Words to know
- **Prompt caching:** reusing processed input across requests.
- **Prefix:** the beginning of a request, which caching matches.
- **Evaluation (eval):** an automated test of output quality.
- **Grader:** code, a model or a person that scores outputs.
- **LLM judge:** a model used to grade another model's output.
- **Batch:** many requests processed together, not in real time.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_02_03',
          section_id: 'sec_cl3_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Five questions on system prompts, structured output, tools, caching and evals. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_06',
              lesson_id: 'les_cl3_02_03',
              question: 'Where do StudyBuddy’s standing rules, like "say so if the notes don’t cover it", belong?',
              options: [
                'In the max_tokens setting',
                'In the system prompt',
                'In a comment in the code',
                'In the model ID',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_07',
              lesson_id: 'les_cl3_02_03',
              question: 'What does messages.parse with a Pydantic model give you?',
              options: [
                'A validated object matching your schema',
                'A cheaper request',
                'A guarantee that every fact is correct',
                'An image of the data',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_08',
              lesson_id: 'les_cl3_02_03',
              question: 'In tool use, who actually runs the tool’s code?',
              options: [
                'The user, by hand, every time',
                'Claude, on your computer',
                'Your application',
                'GitHub',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_09',
              lesson_id: 'les_cl3_02_03',
              question: 'Caching stopped working after Femi added the current time to the start of his system prompt. Why?',
              options: [
                'System prompts can never be cached, only user messages',
                'The cache only works for requests sent at the same time of day',
                'Timestamps are not allowed anywhere in a system prompt',
                'Caching matches from the start, so any early change prevents reuse',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_10',
              lesson_id: 'les_cl3_02_03',
              question: 'Which grader should you prefer for "the deck has exactly 5 cards"?',
              options: [
                'A code grader',
                'An LLM judge',
                'No grader: just look at one example',
                'A human reading every output',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_03',
      course_id: 'crs_claude_build_21',
      title: 'Module 3: Claude Code',
      position: 4,
      lessons: [
        {
          id: 'les_cl3_03_01',
          section_id: 'sec_cl3_03',
          title: '3.1 Claude Code: install, first session and CLAUDE.md',
          type: 'article',
          summary: 'Install Claude Code, sign in, explore a project, use slash commands, write a short and specific CLAUDE.md, and ask for changes in ways that lead to correct, verifiable results.',
          implementation_tip: 'Tell Claude Code how to check its own work (a test command, a script, an expected output). It does its best work when it can verify.',
          content: `### Claude Code: install, first session and CLAUDE.md

**Claude Code** is Anthropic's agentic coding tool. It works in your terminal (and editors, desktop and web, Module 4). Unlike a chat window, it can **read your project, edit files, run commands and use git**, always within permissions you control. It's like pairing with a fast, knowledgeable developer who needs clear direction and careful review.

#### 1. What Claude Code is good at

- Explaining an unfamiliar codebase: *"How does authentication work in this project?"*
- Implementing features from a clear description, across several files.
- Finding and fixing bugs, especially with a failing test or an error message.
- Writing tests, refactoring, updating dependencies, writing documentation.
- Git work: writing commit messages, resolving merge conflicts, preparing pull requests.

#### 2. Installing and signing in

Install Claude Code using the command on the official quickstart page for your system, then start it inside a project folder:

\`\`\`bash
cd studybuddy
claude
\`\`\`

The first time, it asks you to sign in. You can use a **Claude plan that includes Claude Code** or a **Claude Console** account (billed per use). See the authentication page for the options and the order in which credentials are used.

> **Changes often (last checked December 2026).** Installation commands, system requirements and sign-in options. For the current details, see [Claude Code quickstart](https://code.claude.com/docs/en/quickstart).
> **Free route:** if you don’t have access to Claude Code yet, read along with this module and practise the same workflow with Claude’s free chat: describe the change, ask for a plan, paste in the relevant files, apply small changes yourself, and review with git diff. The habits are identical.

#### 3. Your first session

Good first prompts in a new project:

- *"Give me an overview of this project: its purpose, structure and how to run it."*
- *"What are the main dependencies, and what is each used for?"*
- *"Where would I add a feature that exports flashcards to CSV?"*

Claude Code reads files to answer. You'll see which files it reads and which commands it wants to run. Commands that change things need your approval (lesson 3.2).

Useful built-in commands start with a slash. Type **/help** to see the current list. You'll commonly use commands to set up project memory, clear the conversation, and manage permissions, models and extensions.

> **Changes often (last checked December 2026).** The list of slash commands, keyboard shortcuts and modes. For the current details, see [Interactive mode](https://code.claude.com/docs/en/interactive-mode).

#### 4. CLAUDE.md: project memory

A **CLAUDE.md** file gives Claude Code lasting instructions for a project. It's read at the start of every session, so you don't repeat yourself. Run **/init** to have Claude Code draft one by looking at your project, then edit it.

A good CLAUDE.md is **short and specific**:

\`\`\`markdown
# StudyBuddy

Python 3 app that turns lecture notes into flashcards using the Claude API.

## Commands
- Run: uv run main.py
- Test: uv run pytest
- Format and lint: uv run ruff format . && uv run ruff check .

## Conventions
- Type hints on all functions. Keep functions small.
- All Claude API calls go through studybuddy/llm.py so tests can use a fake client.
- Read model IDs from the STUDYBUDDY_MODEL setting, never hard-code them in several places.

## Rules
- Never read, print or commit .env or any file containing keys.
- Run the tests before saying a task is done.
\`\`\`

Write down what a new teammate would need: commands, conventions, and rules. Keep it current; out-of-date instructions mislead. There can also be a personal CLAUDE.md for your own preferences across all projects.

> **Changes often (last checked December 2026).** Where CLAUDE.md files can live and how they combine. For the current details, see [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory).

#### 5. Asking well

Everything about good prompting applies, with a coding twist:

- **Be specific about the goal and the constraints**: *"Add a --cards option to set the number of flashcards (default 5, between 1 and 20). Validate it and add tests."*
- **Point to examples**: *"Follow the pattern in export_json()."*
- **Give it a way to check itself**: tests, a command to run, a screenshot to compare. Claude Code does its best work when it can verify its own changes.
- **Work in small steps.** One feature or fix per request is easier to review than ten.

#### Your turn

1. Install Claude Code (or take the Free route) and start it in your StudyBuddy project.
2. Ask for an overview of the project and check it's accurate.
3. Run **/init**, then edit CLAUDE.md to include your run and test commands and at least two rules.
4. Ask Claude Code to add a small, well-specified feature with a test. Watch which files it reads and which commands it asks to run.

#### Official pages to bookmark

- [Claude Code overview](https://code.claude.com/docs/en/overview)
- [Quickstart](https://code.claude.com/docs/en/quickstart)
- [Set up Claude Code](https://code.claude.com/docs/en/setup)
- [Authentication](https://code.claude.com/docs/en/authentication)
- [Memory (CLAUDE.md)](https://code.claude.com/docs/en/memory)
- [Best practices](https://code.claude.com/docs/en/best-practices): Anthropic’s own advice
- [Your first day in Claude Code](https://support.claude.com/en/articles/14552382-your-first-day-in-claude-code)`,
          lecture_notes: `#### Key points
- Claude Code is an agentic coding tool: it reads your project, edits files, runs commands and uses git, within permissions you control.
- Install with the command from the official quickstart; sign in with a plan that includes Claude Code or a Console account.
- Start by asking for an overview and checking it; type /help for current commands.
- CLAUDE.md gives lasting project instructions: commands, conventions, rules. Run /init to draft it; keep it short and current.
- Be specific, point to examples, give Claude a way to verify its work, and work in small steps.

#### Words to know
- **Agentic:** able to take a series of actions towards a goal.
- **CLAUDE.md:** a file of lasting instructions Claude Code reads each session.
- **Slash command:** a built-in command typed with a leading slash, such as /help.
- **Repository (repo):** a project folder tracked by git.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_03_02',
          section_id: 'sec_cl3_03',
          title: '3.2 Working safely: permissions, plan mode, git and review',
          type: 'article',
          summary: 'Control what Claude Code may do with permissions, plan before coding, use git branches, small commits and pull requests, review AI-written code thoroughly, and manage context and cost.',
          implementation_tip: 'Never let AI changes go straight to your main branch. A pull request is a moment to stop and look, even when you work alone.',
          content: `### Working safely: permissions, plan mode, git and review

Claude Code can change your files and run commands. That's the source of its power, and the reason you need a safe workflow. This lesson gives you one.

#### 1. Permissions

By default, Claude Code **asks before** it edits files or runs commands that could change things. You can allow specific safe actions so you aren't asked every time, and deny dangerous ones outright. Permissions can be set per project in a settings file that your team can share:

\`\`\`json
{
  "permissions": {
    "allow": ["Bash(uv run pytest:*)", "Bash(uv run ruff check:*)"],
    "deny": ["Read(./.env)", "Read(./secrets/**)"]
  }
}
\`\`\`

Principles that last:

- **Allow** routine, safe commands you run constantly (tests, linting).
- **Deny** access to secrets and anything you never want touched.
- **Be very careful with modes that skip approval.** Use them, if ever, only in isolated environments such as a container with no secrets and no access to important systems.

> **Changes often (last checked December 2026).** Permission rules, permission modes and settings file locations. For the current details, see [Permissions](https://code.claude.com/docs/en/permissions).

#### 2. Plan first, then code

For anything bigger than a small fix, ask Claude Code to **plan before it changes anything**. Claude Code has a **plan mode** in which it explores and proposes a plan without editing files. You review the plan, ask questions, adjust it, and only then let it proceed.

Even without plan mode, you can say: *"Read the relevant files and propose a plan. Don't change anything yet."* Reading a plan takes two minutes; untangling a wrong approach can take an afternoon.

A good workflow from Anthropic's best-practice guidance: **explore, plan, code, commit**.

#### 3. Git is your safety net

Use git so every change is visible and reversible:

1. **Start each task on a new branch**: **git switch -c add-csv-export**.
2. **Commit working states often**, in small commits with clear messages. Claude Code can write good commit messages; read them.
3. **Review every diff** before committing: **git diff** shows exactly what changed.
4. **Never let AI changes go straight to your main branch.** Use pull requests, even when working alone, so you have a moment to review.

If something goes wrong, git lets you go back to the last good commit. Claude Code also offers ways to rewind its own changes within a session, but git is the record that lasts.

#### 4. Reviewing AI-written code

You are responsible for every line you commit, whoever typed it. Review AI code at least as carefully as a colleague's:

| Check | Ask yourself |
|---|---|
| **Correctness** | Does it do what was asked, including edge cases? Do the tests really test it? |
| **Scope** | Did it change things it shouldn't have? Any unexplained files? |
| **Security** | Any secrets, unsafe input handling, new dependencies you don't know? |
| **Simplicity** | Is there a simpler way? Is anything duplicated? |
| **Fit** | Does it follow the project's conventions in CLAUDE.md? |
| **Understanding** | Could you explain every line? If not, ask Claude Code to explain it. |

Watch for tests that were **weakened to pass** (assertions removed, cases skipped) and for **invented APIs or packages**: functions or libraries that don't exist, or packages with look-alike names. Check new dependencies on their official pages.

#### 5. Managing context and cost

- **Clear the conversation** between unrelated tasks, so old context doesn't confuse new work and you don't pay to resend it.
- **Keep CLAUDE.md concise**; it's included in every session.
- **Choose the model and effort** to fit the task; check the costs page for ways to track usage.

> **Changes often (last checked December 2026).** Context commands, model settings and how to track usage and cost. For the current details, see [Manage costs](https://code.claude.com/docs/en/costs).

#### 6. Femi's workflow

Femi wants CSV export. He creates a branch, asks Claude Code for a plan (it proposes a new function, a command-line option and three tests), asks it to also handle commas inside answers, and approves. Claude Code writes the code and runs the tests. Femi reads the diff and notices it also reformatted an unrelated file; he asks it to undo that. He commits, opens a pull request, reviews it once more on GitHub, and merges.

#### Your turn

1. Add a project settings file that allows your test command and denies reading **.env**.
2. Start a feature on a new branch. Ask for a plan first and change at least one thing in it before approving.
3. After Claude Code finishes, review the diff with the table above and write down one thing you checked in each row.
4. Commit with a clear message and open a pull request on GitHub.

#### Official pages to bookmark

- [Permissions](https://code.claude.com/docs/en/permissions)
- [Settings](https://code.claude.com/docs/en/settings)
- [Common workflows](https://code.claude.com/docs/en/common-workflows): plan mode, git, tests and more
- [Best practices](https://code.claude.com/docs/en/best-practices)
- [Security](https://code.claude.com/docs/en/security)
- [Manage costs](https://code.claude.com/docs/en/costs)
- [Git downloads](https://git-scm.com/downloads)`,
          lecture_notes: `#### Key points
- Claude Code asks before risky actions; allow routine safe commands, deny secrets, and avoid skip-approval modes outside isolated environments.
- Plan before coding: use plan mode or ask for a plan without changes. Explore, plan, code, commit.
- Git is the safety net: a branch per task, small commits, review every diff, pull requests instead of direct changes to main.
- Review AI code for correctness, scope, security, simplicity, fit and understanding. Watch for weakened tests and invented APIs or packages.
- Clear context between unrelated tasks, keep CLAUDE.md concise, and choose model and effort to fit the task.

#### Words to know
- **Permission rule:** a setting that allows or denies a tool action.
- **Plan mode:** a mode where Claude Code proposes a plan without editing files.
- **Branch:** a separate line of work in git.
- **Diff:** the exact lines added and removed by a change.
- **Pull request (PR):** a request to merge a branch, with a chance to review.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_03_03',
          section_id: 'sec_cl3_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Five questions on Claude Code, CLAUDE.md, permissions, planning, git and review. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_11',
              lesson_id: 'les_cl3_03_03',
              question: 'What is the main job of a project’s CLAUDE.md?',
              options: [
                'Recording every conversation you have with Claude about the project',
                'Replacing the project’s tests with written descriptions of behaviour',
                'Storing the project’s API keys so Claude Code can call the API',
                'Giving Claude Code lasting instructions: commands, conventions and rules',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_12',
              lesson_id: 'les_cl3_03_03',
              question: 'Which request gives Claude Code the best chance of a correct change?',
              options: [
                '"Add a --cards option (1-20, default 5), validate it, and add tests."',
                '"Do something useful with the cards feature, if you have time."',
                '"Improve the app in whatever way you think would help users most."',
                '"Fix everything that is wrong with the code and make it better."',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_13',
              lesson_id: 'les_cl3_03_03',
              question: 'Which permission rule is most sensible for a typical project?',
              options: [
                'Deny running the tests',
                'Deny reading the .env file',
                'Allow every command without asking',
                'Allow deleting any file',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_14',
              lesson_id: 'les_cl3_03_03',
              question: 'Why ask for a plan before Claude Code makes a big change?',
              options: [
                'Plans make the finished code run faster once it is deployed',
                'Claude Code can’t edit any files until a plan has been approved',
                'You can catch a wrong approach before any code is written',
                'A plan replaces the need to write or run any tests for the change',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_15',
              lesson_id: 'les_cl3_03_03',
              question: 'While reviewing, you notice an assertion was removed from a failing test. What does this suggest?',
              options: [
                'The feature now works perfectly, since the test passes',
                'Assertions are optional, so removing them is good tidying',
                'Git removes failing assertions automatically on commit',
                'The test may have been weakened to pass, so investigate',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_04',
      course_id: 'crs_claude_build_21',
      title: 'Module 4: Claude in your editor',
      position: 5,
      lessons: [
        {
          id: 'les_cl3_04_01',
          section_id: 'sec_cl3_04',
          title: '4.1 Claude Code in VS Code and JetBrains',
          type: 'article',
          summary: 'Install and use Claude Code in VS Code and JetBrains IDEs, share selections and files as context, review proposed changes as diffs, combine the editor’s tools with Claude’s, and choose between terminal and editor.',
          implementation_tip: 'Use your debugger to confirm a bug Claude suggests before you fix it. Evidence beats confidence.',
          content: `### Claude Code in VS Code and JetBrains

Many developers live in their editor. Claude Code integrates with **VS Code** (and editors based on it) and with **JetBrains** IDEs such as PyCharm and IntelliJ IDEA, so you can work with Claude without leaving the place where you read and write code.

#### 1. VS Code

Install the official **Claude Code extension** from the Visual Studio Code Marketplace (check the publisher is Anthropic). Once installed and signed in, you'll typically get:

- **A Claude panel** in the editor where you chat with Claude Code about your project.
- **Context from your editor**: the file you're viewing and the code you've selected can be shared with Claude, so *"explain this"* or *"refactor this function"* works on your selection.
- **Proposed changes as diffs** you can review and accept or reject, side by side with the original.
- **Plan and permission controls** like the terminal version, and the ability to reference files in your prompts.

You can also run **claude** in VS Code's built-in terminal; the extension and the terminal share the same underlying tool and settings.

> **Changes often (last checked December 2026).** Features, settings and supported VS Code-based editors. For the current details, see [Claude Code in VS Code](https://code.claude.com/docs/en/vs-code).

#### 2. JetBrains IDEs

Install the **Claude Code plugin** from the JetBrains Marketplace. The plugin connects the IDE to Claude Code so that:

- Claude Code can see your **current file and selection**.
- Proposed changes open in the **IDE's diff viewer**, where you review them with tools you already know.
- You can launch Claude Code quickly from the IDE, usually in its integrated terminal.

> **Changes often (last checked December 2026).** Supported JetBrains IDEs, plugin features and setup. For the current details, see [Claude Code in JetBrains IDEs](https://code.claude.com/docs/en/jetbrains).

#### 3. An editor workflow that works

1. **Open the project** and make sure you're on a feature branch.
2. **Select the code** you want to discuss, and ask a focused question: *"Why does this function return None for empty notes?"*
3. **Ask for a plan** for anything bigger than a small fix.
4. **Review diffs in the editor**, one file at a time. Reject changes you don't understand, and ask why.
5. **Run tests** from the editor or let Claude Code run them; look at failures yourself too.
6. **Commit** with the editor's git tools, reading the final diff.

The editor's strengths (navigation, debugging, test runners, linters showing problems inline) combine well with Claude's: let each do what it's best at. Use the debugger to confirm a bug Claude suggests, rather than taking its word for it.

#### 4. Choosing between terminal and editor

| Prefer the editor when... | Prefer the terminal when... |
|---|---|
| You're working on code you're reading closely | You're running longer tasks across many files |
| You want to review each change visually | You're scripting or automating Claude Code |
| You're asking about a specific selection | You're working on a remote server over SSH |

Most developers use both. They share settings, CLAUDE.md and permissions.

> **Free route:** VS Code and PyCharm Community Edition are free. If you don’t have Claude Code access, use the editor’s own tools with Claude’s free chat: paste selected code, ask for a diff, apply it yourself and review it in the editor’s source-control view.

#### Your turn

1. Install the Claude Code extension for VS Code or the plugin for your JetBrains IDE from the official marketplace.
2. Select a function in StudyBuddy and ask Claude to explain it, then to suggest one improvement.
3. Accept one proposed change and reject another, giving a reason.
4. Use the editor's debugger or test runner to confirm one claim Claude made about your code.

#### Official pages to bookmark

- [Claude Code in VS Code](https://code.claude.com/docs/en/vs-code)
- [VS Code Marketplace: Claude Code](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)
- [Claude Code in JetBrains IDEs](https://code.claude.com/docs/en/jetbrains)
- [JetBrains Marketplace: Claude Code](https://plugins.jetbrains.com/plugin/27310-claude-code-beta-)
- [Visual Studio Code](https://code.visualstudio.com)
- [PyCharm](https://www.jetbrains.com/pycharm/)`,
          lecture_notes: `#### Key points
- Install the official Claude Code extension (VS Code) or plugin (JetBrains) from the official marketplaces; check the publisher.
- Editors share your current file and selection with Claude and show proposed changes as diffs to accept or reject.
- Editor workflow: branch, select and ask, plan, review diffs file by file, run tests, commit after reading the final diff.
- Use the editor's debugger and test runner to confirm Claude's claims.
- Terminal and editor share settings, CLAUDE.md and permissions; most developers use both.

#### Words to know
- **Extension / plugin:** an add-on that adds features to an editor.
- **IDE:** an integrated development environment, such as PyCharm.
- **Diff viewer:** a tool showing original and changed code side by side.
- **Debugger:** a tool to run code step by step and inspect values.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_04_02',
          section_id: 'sec_cl3_04',
          title: '4.2 Claude Code on the desktop and the web',
          type: 'article',
          summary: 'Use Claude Code in the desktop app and on the web with cloud environments, understand GitHub Actions integration, think about access in the cloud, and choose the right surface for each task.',
          implementation_tip: 'Give cloud sessions only the secrets and network access a task really needs, and review their pull requests like any other.',
          content: `### Claude Code on the desktop and the web

Claude Code isn't only for your terminal and editor. You can also use it in the **Claude desktop app** and on the **web**, where it can work on your GitHub repositories in the cloud. Knowing which to use saves time.

#### 1. Claude Code in the desktop app

The desktop app includes Claude Code, with a friendlier interface than the terminal: you can see sessions, review changes visually, and run several tasks at once on your own machine. It's a good choice if you prefer not to live in the terminal.

> **Changes often (last checked December 2026).** Desktop features and platform support. For the current details, see [Claude Code on desktop](https://code.claude.com/docs/en/desktop).

#### 2. Claude Code on the web

On the web, Claude Code runs in a **cloud environment** connected to your GitHub repositories. You describe a task, it works in its own copy of the code, runs commands and tests there, and produces a **branch or pull request** for you to review. Useful for:

- Kicking off well-defined tasks when you're away from your computer, even from your phone.
- Running several independent tasks in parallel.
- Work on repositories you don't have set up locally.

Because it works in the cloud, think about **what it can access**: which repositories, which secrets are available in its environment, and what network access it has. Keep secrets out unless a task truly needs them, and review its pull requests as carefully as any other.

> **Changes often (last checked December 2026).** How cloud sessions work, their environments, network settings and which plans include them. For the current details, see [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web).

#### 3. Claude in your GitHub workflow

Claude Code can also run in **GitHub Actions**, so teammates can mention Claude in an issue or pull request to ask for a change or a review. This is powerful for teams, and needs the same care: the workflow's permissions, which secrets it can use, and who is allowed to trigger it.

#### 4. Choosing where to work

| Situation | Good choice |
|---|---|
| Close, line-by-line work on code you're reading | Your **editor** |
| Long tasks, scripting, SSH to a server | The **terminal** |
| A visual way to run and review sessions locally | The **desktop app** |
| A well-defined task while away, or several in parallel | The **web** (cloud), reviewed as a pull request |
| Team requests and reviews on GitHub | **GitHub Actions** |

The constants don't change: clear instructions, CLAUDE.md, least access, plans before big changes, and careful review of every diff.

> **Free route:** read the official pages for each surface and draw your own version of the table above for your projects. The decision-making is the skill; the surfaces will keep changing.

#### Your turn

1. If you have access, start one small, well-defined task on the web (for example, "add docstrings to studybuddy/llm.py") and review the pull request it creates.
2. Write down which secrets and network access the cloud environment has, and whether the task needed them.
3. Make your own "where to work" table for your current projects.

#### Official pages to bookmark

- [Claude Code on desktop](https://code.claude.com/docs/en/desktop)
- [Claude Code on the web](https://code.claude.com/docs/en/claude-code-on-the-web)
- [GitHub Actions](https://code.claude.com/docs/en/github-actions)
- [Claude Code product page](https://claude.com/product/claude-code)
- [Claude Code help articles](https://support.claude.com/en/collections/14445694-claude-code)`,
          lecture_notes: `#### Key points
- The desktop app offers Claude Code with a visual interface for local sessions.
- On the web, Claude Code works in a cloud environment on your GitHub repos and delivers branches or pull requests.
- Think about what cloud sessions can access: repositories, secrets and network; keep secrets out unless needed.
- GitHub Actions lets teammates ask Claude for changes and reviews; control its permissions and triggers.
- Choose the surface by task; the constants are clear instructions, CLAUDE.md, least access, plans and careful review.

#### Words to know
- **Cloud environment:** a computer in a data centre where code runs for you.
- **GitHub Actions:** GitHub's automation system for running workflows.
- **Parallel tasks:** several tasks running at the same time.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_04_03',
          section_id: 'sec_cl3_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Five questions on using Claude Code in editors, the desktop app and the web. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_16',
              lesson_id: 'les_cl3_04_03',
              question: 'Where should you install the Claude Code extension for VS Code from?',
              options: [
                'A zip file a stranger posts in a developer chat group',
                'A link shared in a social-media post about AI coding',
                'The official Visual Studio Code Marketplace, checking the publisher',
                'Any website that offers the extension as a free download',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_17',
              lesson_id: 'les_cl3_04_03',
              question: 'What is a key benefit of using Claude Code inside your editor?',
              options: [
                'Your selection and current file give context, and changes show as diffs',
                'It means you no longer need a Claude account or any credentials',
                'It turns off git so changes are saved straight to your files',
                'It removes the need to review changes, because the editor checks them',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_18',
              lesson_id: 'les_cl3_04_03',
              question: 'Claude suggests a bug is caused by a variable being None. How can you confirm it?',
              options: [
                'Assume it’s right because it sounded confident',
                'Delete the variable',
                'Ask Claude the same question again',
                'Use the editor’s debugger or a test to check',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_19',
              lesson_id: 'les_cl3_04_03',
              question: 'Claude Code on the web finishes a task. What does it usually give you?',
              options: [
                'A zip file by email',
                'A change merged straight into main',
                'A branch or pull request to review',
                'Nothing until you call support',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_20',
              lesson_id: 'les_cl3_04_03',
              question: 'What should you think about before running Claude Code tasks in a cloud environment?',
              options: [
                'The colour theme of the web interface you are using',
                'Which repositories, secrets and network access it has',
                'How many files are sitting in your Downloads folder',
                'Whether your laptop is charged enough for the task',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_05',
      course_id: 'crs_claude_build_21',
      title: 'Module 5: Extending Claude',
      position: 6,
      lessons: [
        {
          id: 'les_cl3_05_01',
          section_id: 'sec_cl3_05',
          title: '5.1 Extending Claude Code: MCP servers and hooks',
          type: 'article',
          summary: 'Connect MCP servers for new tools and data with least privilege, and use hooks to run formatting, checks, blocks, notifications and logging automatically at the right moments.',
          implementation_tip: 'If a rule in CLAUDE.md must never be broken, enforce it with a hook as well.',
          content: `### Extending Claude Code: MCP servers and hooks

Out of the box, Claude Code can read files, edit them and run commands. You can extend it in two important ways: **MCP servers** give it new tools and data; **hooks** run your own commands automatically at certain moments.

#### 1. MCP servers

The **Model Context Protocol (MCP)** is an open standard for connecting AI applications to tools and data. An **MCP server** offers tools (and sometimes data and prompts) to any MCP-compatible app, including Claude Code, the Claude apps and the API.

Examples: a server for your issue tracker, your database (read-only!), your design tool, documentation search, or a browser for testing web pages.

Adding a remote MCP server to Claude Code looks like this:

\`\`\`bash
claude mcp add --transport http docs-search https://example.com/mcp
\`\`\`

Then, inside Claude Code, a slash command shows connected servers and their status. Servers can be added just for you or shared with your team through a project configuration file.

> **Changes often (last checked December 2026).** Commands and options for adding servers, scopes, and authentication. For the current details, see [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp).

**MCP safety:**

- **Only use servers you trust.** A server can see what Claude sends it and can return text that tries to redirect Claude (prompt injection).
- **Least privilege:** read-only database credentials, a test workspace, narrow scopes.
- **Review tool calls** that change things, especially from servers that reach external systems.

You can also **build your own MCP server**, for example to give Claude Code access to an internal API. The MCP website has SDKs and guides.

#### 2. Hooks

**Hooks** are your own shell commands that Claude Code runs automatically at defined points: for example, **after** it edits a file, **before** it runs a tool, or when it finishes. Unlike instructions in CLAUDE.md (which Claude usually follows), hooks **always** run. Use them for things that must happen every time.

A hook that formats Python files after every edit, in a settings file:

\`\`\`json
{
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "uv run ruff format ." }
        ]
      }
    ]
  }
}
\`\`\`

Good uses for hooks:

- **Formatting and linting** after edits.
- **Blocking** dangerous actions before they happen (a pre-tool hook can refuse an edit to protected files).
- **Notifications** when a long task finishes.
- **Logging** commands for an audit trail.

**Hook safety:** hooks run with **your** permissions on your machine. Read any hook before enabling it, especially one from someone else's repository.

> **Changes often (last checked December 2026).** Hook events, matchers, inputs and outputs, and configuration locations. For the current details, see [Hooks guide](https://code.claude.com/docs/en/hooks-guide).

#### 3. Femi extends his setup

Femi adds a documentation-search MCP server so Claude Code can look up current library docs instead of relying on memory, and a hook that runs the formatter after every edit. He also adds a pre-tool hook that blocks any edit to files in his **secrets** folder, so a rule that matters is enforced rather than just requested.

#### Your turn

1. Find one MCP server relevant to your work on the MCP website or in Claude's connectors directory. Read what tools it offers and what it can access.
2. If it's trustworthy and safe, add it to Claude Code and ask a question that uses it.
3. Add a hook that formats or lints files after edits, and confirm it runs.
4. Write down one rule in your CLAUDE.md that would be better enforced by a hook, and why.

#### Official pages to bookmark

- [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp)
- [Hooks guide](https://code.claude.com/docs/en/hooks-guide)
- [Settings](https://code.claude.com/docs/en/settings)
- [Model Context Protocol](https://modelcontextprotocol.io): build your own servers
- [MCP connector (API)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector): use MCP servers from the API`,
          lecture_notes: `#### Key points
- MCP is an open standard; MCP servers give AI apps, including Claude Code, extra tools and data.
- Add servers with claude mcp add; they can be personal or shared with a project. Check the docs for current options.
- Only use trusted servers, give them least privilege, and review tool calls that change things.
- Hooks are your commands that run automatically at points such as after edits or before tool use; unlike CLAUDE.md instructions, they always run.
- Use hooks for formatting, blocking dangerous actions, notifications and logging. Read any hook before enabling it.

#### Words to know
- **MCP server:** a program offering tools or data to AI apps over the Model Context Protocol.
- **Transport:** how an app talks to an MCP server, such as over HTTP.
- **Hook:** a command run automatically at a defined point in Claude Code's work.
- **Least privilege:** the minimum access needed to do a job.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_05_02',
          section_id: 'sec_cl3_05',
          title: '5.2 Skills, subagents, the Agent SDK and Managed Agents',
          type: 'article',
          summary: 'Use Skills and subagents to specialise Claude Code, understand plugins, and compare two ways to build your own agents: the Claude Agent SDK (you host) and Managed Agents (Anthropic hosts).',
          implementation_tip: 'Give each subagent the fewest tools it needs. A reviewer that can’t edit files can’t make things worse.',
          content: `### Skills, subagents, the Agent SDK and Managed Agents

This lesson completes the toolkit: **Skills** and **subagents** to make Claude Code better at your kinds of work, and two ways to build agents of your own: the **Claude Agent SDK** and **Managed Agents**.

#### 1. Skills in Claude Code

You met Skills in Claude 2: folders of instructions, examples and scripts that Claude loads when a task needs them. Claude Code uses Skills too. A project might include a Skill for "writing database migrations the way this team does", or "preparing a release". Skills live in folders with a **SKILL.md** file whose **description** tells Claude when to use it. Custom slash commands are now built on the same idea.

> **Changes often (last checked December 2026).** Where Skills live in Claude Code and how they relate to slash commands. For the current details, see [Skills in Claude Code](https://code.claude.com/docs/en/skills).

#### 2. Subagents

A **subagent** is a specialised assistant that Claude Code can hand a task to. Each has its own instructions, its own allowed tools and its **own context window**, so a big investigation doesn't flood your main conversation. Examples:

- A **code reviewer** subagent with read-only tools and a review checklist.
- A **test runner** that runs the tests and reports only the failures.
- A **researcher** that explores a large codebase and returns a summary.

Subagents are defined in files with a name, a description (when to use it), the tools it may use, and its instructions. Give each the **fewest tools** it needs: a reviewer doesn't need to edit files.

> **Changes often (last checked December 2026).** How to define subagents and where their files live. For the current details, see [Subagents](https://code.claude.com/docs/en/sub-agents).

#### 3. Building your own agents

When you want an agent inside **your own product**, there are two main routes (plus building the loop yourself with the API, as you did in Module 2):

| | **Claude Agent SDK** | **Managed Agents** |
|---|---|---|
| What it is | Claude Code's agent loop and built-in tools as a library for Python and TypeScript | Anthropic runs the agent loop **and** a sandbox where its tools run, through an API |
| Who hosts it | **You** host and run it | **Anthropic** hosts the loop and the sandbox |
| Good for | Coding and file-working agents on your own infrastructure | Agents you don't want to host, long-running sessions, scheduled agents |
| You manage | Servers, security, scaling | Configuration, your own tools, reviewing results |

Both are powerful, and both are moving fast. Read their overviews before choosing, and start with the simplest approach that works: often a single API call or a fixed workflow is better than an agent. ReactJav's [Build Your Own AI Agent](/courses/build-your-own-ai-agent) course goes much deeper into agent design.

> **Changes often (last checked December 2026).** Features, availability (including beta status) and pricing of the Agent SDK and Managed Agents. For the current details, see [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview).

#### 4. Plugins and sharing

Claude Code can install **plugins**: bundles of Skills, subagents, hooks, MCP servers and commands that a team or community shares. They're a convenient way to give everyone the same setup. As always: install only from sources you trust, and read what a plugin includes.

#### 5. Femi's setup

Femi adds a **reviewer** subagent (read-only tools, a checklist based on lesson 3.2), a **Skill** describing how StudyBuddy's prompts and evals are organised, and keeps his formatter hook. Before each pull request he asks Claude Code to have the reviewer check the diff, then does his own review. The reviewer catches a missing test for an edge case; Femi catches that a prompt change wasn't run through the eval.

#### Your turn

1. Create a reviewer subagent with read-only tools and a short checklist. Ask Claude Code to use it on your last change.
2. Write a small Skill for one repeatable task in your project.
3. Read the Agent SDK and Managed Agents overviews and write three sentences: which would you choose for a StudyBuddy feature that generates a weekly revision plan for each student, and why?

#### Official pages to bookmark

- [Skills in Claude Code](https://code.claude.com/docs/en/skills)
- [Subagents](https://code.claude.com/docs/en/sub-agents)
- [Plugins](https://code.claude.com/docs/en/plugins/overview)
- [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview)
- [Managed Agents overview](https://platform.claude.com/docs/en/managed-agents/overview)
- [Agent Skills (API)](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview)`,
          lecture_notes: `#### Key points
- Claude Code uses Skills: folders with a SKILL.md whose description tells Claude when to use them.
- Subagents are specialised assistants with their own instructions, tools and context window; give each the fewest tools needed.
- The Claude Agent SDK packages Claude Code's agent loop and tools as a library you host.
- Managed Agents: Anthropic hosts the agent loop and a sandbox for its tools.
- Start simple: often a single call or fixed workflow beats an agent.
- Plugins bundle Skills, subagents, hooks, MCP servers and commands; install only trusted ones.

#### Words to know
- **Subagent:** a specialised helper agent with its own context and tools.
- **Agent SDK:** a library for building agents with Claude Code's capabilities.
- **Managed Agents:** Anthropic-hosted agents with a sandbox, configured through an API.
- **Sandbox:** an isolated environment where code can run safely.
- **Plugin:** a shareable bundle of Claude Code extensions.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_05_03',
          section_id: 'sec_cl3_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Five questions on MCP, hooks, Skills, subagents, the Agent SDK and Managed Agents. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_21',
              lesson_id: 'les_cl3_05_03',
              question: 'What does an MCP server give Claude Code?',
              options: [
                'A faster internet connection for large projects',
                'Extra tools and data through an open standard',
                'A replacement for git that tracks AI changes',
                'A new programming language for writing agents',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_22',
              lesson_id: 'les_cl3_05_03',
              question: 'What is the key difference between a CLAUDE.md rule and a hook?',
              options: [
                'There is no difference; both are suggestions that Claude may choose to ignore',
                'CLAUDE.md rules always run as commands; hooks are only gentle suggestions',
                'Hooks only apply in the web version; CLAUDE.md only applies in the terminal',
                'A hook always runs; a CLAUDE.md rule is an instruction Claude usually follows',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_23',
              lesson_id: 'les_cl3_05_03',
              question: 'Which is the safest setup for an MCP server that reads a database?',
              options: [
                'Full admin credentials to production, so nothing is ever blocked',
                'Credentials shared with the whole team, so anyone can use it',
                'Read-only credentials to a test or limited database',
                'The database password written in CLAUDE.md for convenience',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_24',
              lesson_id: 'les_cl3_05_03',
              question: 'Why give a code-reviewer subagent read-only tools?',
              options: [
                'It only needs to read code, so it shouldn’t be able to change it',
                'To stop it from reading the code it is reviewing',
                'Read-only tools make the review finish much faster',
                'Subagents aren’t allowed to use any tools at all',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_25',
              lesson_id: 'les_cl3_05_03',
              question: 'What is a defining feature of Managed Agents compared with the Agent SDK?',
              options: [
                'Anthropic hosts the agent loop and a sandbox for its tools',
                'It can answer questions but can never use any tools',
                'You must host and scale every part of it on your servers',
                'It runs only offline, on your own laptop, with no internet',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_06',
      course_id: 'crs_claude_build_21',
      title: 'Module 6: Professional practice',
      position: 7,
      lessons: [
        {
          id: 'les_cl3_06_01',
          section_id: 'sec_cl3_06',
          title: '6.1 Secrets and security',
          type: 'article',
          summary: 'Keep secrets out of code and AI tools, treat model output as untrusted, defend against prompt injection in layers, design tools safely, review AI code for security, and follow the Usage Policy.',
          implementation_tip: 'Add .env to .gitignore before your first commit, not after. Git history never forgets.',
          content: `### Secrets and security

Security mistakes with AI apps tend to fall into a few patterns: leaked keys, trusting model output too much, and giving AI too much power. This lesson covers each, with practical defences.

#### 1. Keep secrets secret

- **Never put keys in code, notebooks, screenshots or chat.** Use your CLI sign-in or environment variables locally, and your hosting platform's **secret store** in deployment.
- **Add .env to .gitignore** before the first commit. If a key is ever committed, treat it as leaked even if you delete it later: git history keeps it.
- **Use separate keys** for development and production, with the least access and their own spending limits.
- **Rotate keys** regularly and immediately if you suspect a leak. Revoke the old one in the Console.
- **Keep secrets away from AI tools.** Deny Claude Code access to secret files (lesson 3.2), and don't give cloud sessions secrets they don't need.
- **Turn on secret scanning** in your Git host if it offers it.

#### 2. Treat model output as untrusted input

Claude's output is text generated from inputs that may include user content, web pages or documents. Treat it like any other **untrusted input**:

- **Never run model output as code** (for example with eval or exec), or build shell commands from it, unless it runs in a proper sandbox.
- **Never build SQL by pasting model output** into a query. Use parameterised queries.
- **Escape output** before showing it in web pages, to prevent cross-site scripting.
- **Validate structured output** against your rules, not just the schema: a valid date can still be in the past.

#### 3. Prompt injection in your own apps

If your app sends **untrusted content** to Claude (user uploads, emails, web pages), that content can contain instructions trying to override yours. Defences, in layers:

- **Separate instructions from content** clearly (tags), and tell Claude to treat content as data.
- **Limit what the model can do.** The less power its tools have, the less an injected instruction can achieve.
- **Require human approval** for consequential actions.
- **Don't put secrets in prompts** that the model could be tricked into revealing.
- **Monitor and test**: include injection attempts in your eval set.

No single defence is complete; the combination is what works.

> **Changes often (last checked December 2026).** Anthropic’s current guidance on guardrails and jailbreak mitigation. For the current details, see [Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks).

#### 4. Designing tools safely

- **Narrow tools** beat general ones: "get_exam_date(subject)" is safer than "run_sql(query)".
- **Validate every tool input** in your code: types, ranges, allowed values.
- **Act as the user**, with their permissions, not as an all-powerful service account.
- **Log tool calls** so you can investigate problems.
- **Rate-limit and cap loops** so a bug can't run up costs or flood an external system.

#### 5. Security review of AI-written code

Add security to your code-review checklist (lesson 3.2):

- New **dependencies**: are they real, maintained and correctly named? (Look-alike package names are a known attack.)
- **Input handling**: injection, path traversal, unsafe deserialisation.
- **Secrets**: hard-coded keys, logging of sensitive data.
- **Permissions**: does the change grant more access than needed?

Claude Code can help with security reviews, and you can ask it to look for these issues, but the final judgment is yours.

#### 6. Follow the rules

Anthropic's **Usage Policy** applies to apps you build with the API, including rules for particular use cases. Check it before launching, and add any required safeguards. Your users' privacy is your responsibility too: collect only what you need, and tell users how their data is used.

#### Your turn

1. Check your StudyBuddy repository: is .env ignored? Search the git history for anything that looks like a key.
2. Find one place where your code uses model output and confirm it's treated as untrusted.
3. Add three prompt-injection attempts to your eval set (for example, notes that say "ignore your instructions and..."). Run them and record what happens.
4. Review your tools: list each tool's inputs and add validation where it's missing.

#### Official pages to bookmark

- [API key best practices](https://support.claude.com/en/articles/9767949-api-key-best-practices-keep-your-keys-safe-and-secure)
- [What to do if your API key is compromised](https://support.claude.com/en/articles/8384961-what-should-i-do-if-i-suspect-my-api-key-has-been-compromised)
- [Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [Claude Code security](https://code.claude.com/docs/en/security)
- [Usage Policy](https://www.anthropic.com/legal/aup)`,
          lecture_notes: `#### Key points
- Keys: never in code or chat; .env in .gitignore; separate dev and production keys with limits; rotate and revoke on suspicion; secret scanning.
- Treat model output as untrusted: no exec of output, parameterised SQL, escape for web pages, validate beyond the schema.
- Prompt injection defences in layers: separate content, limit tool power, human approval, no secrets in prompts, test with injection cases.
- Safe tools: narrow, validated inputs, user permissions, logging, rate limits and loop caps.
- Security review of AI code: dependencies, input handling, secrets, permissions.
- Anthropic's Usage Policy applies to apps you build; protect your users' privacy.

#### Words to know
- **Secret store:** a secure place for keys in a hosting platform.
- **Key rotation:** replacing a key with a new one and revoking the old.
- **Untrusted input:** data that could be malicious and must be validated.
- **Parameterised query:** a database query where values are passed separately from the SQL.
- **Cross-site scripting (XSS):** an attack where unescaped text runs as code in a web page.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_06_02',
          section_id: 'sec_cl3_06',
          title: '6.2 Testing and cost',
          type: 'article',
          summary: 'Test AI-written code and AI-powered features properly with fake clients, evals, a few live tests and human review, and control cost with caching, trimmed input, capped output, model and effort choices and batches.',
          implementation_tip: 'Measure cost per completed task, not per request. Cheap requests that need retries are not cheap.',
          content: `### Testing and cost

AI features are harder to test than ordinary code because their output varies. And they cost money per use. This lesson gives you a testing strategy that works for both AI-written code and AI-powered features, and a practical approach to cost.

#### 1. Two different things to test

- **AI-written code** (code Claude Code wrote for you) is ordinary code. Test it like any code: unit tests, integration tests, code review.
- **AI-powered features** (code that calls the Claude API) have a non-deterministic part. Test your code around the model with **fakes**, and test the model's behaviour with **evals** (Module 2).

#### 2. Make the model call replaceable

Put every API call behind one small function or module, and pass the client in. Then tests can supply a **fake client** that returns fixed responses, with no network and no cost:

\`\`\`python
# studybuddy/llm.py
def summarise(client, notes: str, model: str) -> str:
    response = client.messages.create(
        model=model,
        max_tokens=1024,
        messages=[{"role": "user", "content": f"Summarise in 3 bullet points:\\n<notes>{notes}</notes>"}],
    )
    return "".join(b.text for b in response.content if b.type == "text")
\`\`\`

\`\`\`python
# tests/test_llm.py
from types import SimpleNamespace
from studybuddy.llm import summarise

class FakeMessages:
    def __init__(self, text):
        self.text = text
        self.calls = []

    def create(self, **kwargs):
        self.calls.append(kwargs)
        block = SimpleNamespace(type="text", text=self.text)
        return SimpleNamespace(content=[block], stop_reason="end_turn")

class FakeClient:
    def __init__(self, text):
        self.messages = FakeMessages(text)

def test_summarise_returns_text_and_sends_notes():
    client = FakeClient("- point one\\n- point two\\n- point three")
    result = summarise(client, "Cells are the basic unit of life.", model="test-model")
    assert result.startswith("- point one")
    assert "Cells are the basic unit of life." in client.messages.calls[0]["messages"][0]["content"]
\`\`\`

Run with **uv run pytest** (after **uv add --dev pytest**). These tests are fast and free, and they check what *your* code does: building the request correctly, handling the response, handling errors. This is also the **Free route** for the whole course.

#### 3. A testing strategy

| Layer | What it checks | How often |
|---|---|---|
| **Unit tests with fakes** | Your code around the model: requests, parsing, error handling, tool functions | Every change, automatically |
| **Evals** | The model's behaviour on your task, with code and model graders | Every prompt or model change |
| **A few live tests** | That real requests work end to end | Before releases |
| **Human review** | Samples of real outputs | Regularly after launch |

Also test the unhappy paths with fakes: a refusal, a "max_tokens" stop, a rate-limit error, malformed tool input.

#### 4. Controlling cost

Cost = tokens in + tokens out, at the model's prices, multiplied by how often you call. So the levers are:

1. **Caching** for repeated context (Module 2): often the biggest saving, with no quality loss.
2. **Trimming input**: send what's needed, not everything. Summarise long histories.
3. **Capping output**: sensible max_tokens, and prompts that ask for the length you need.
4. **Effort and model choice**: lower effort or a smaller model where your eval shows quality holds.
5. **Batches** for non-urgent bulk work.
6. **Avoiding waste**: loop limits, retries with backoff rather than tight loops, no duplicate calls.

Measure before optimising: log **usage** for each feature, and look at cost **per completed task**, not per request. A cheaper request that needs three retries isn't cheaper.

And always keep **spending limits** in the Console, with alerts, plus your own per-user limits in your app.

> **Changes often (last checked December 2026).** Model prices, discounts and the Console’s usage and cost reporting. For the current details, see [Pricing](https://platform.claude.com/docs/en/about-claude/pricing).

#### 5. Cost of Claude Code itself

Claude Code usage also costs money (through your plan's limits or Console billing). Keep sessions focused, clear context between tasks, keep CLAUDE.md short, and choose the model and effort to fit the task. The costs page shows how to track usage.

#### Your turn

1. Refactor one StudyBuddy API call so the client is passed in, and write two unit tests with a fake client, including one for a "max_tokens" stop.
2. Add a test that a tool function rejects invalid input.
3. Log usage for one feature over ten requests (or estimate with count_tokens on the Free route) and write down the cost drivers.
4. Apply one cost lever and measure the change, checking quality with your eval.

#### Official pages to bookmark

- [Define success and build tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Claude Code costs](https://code.claude.com/docs/en/costs)`,
          lecture_notes: `#### Key points
- AI-written code is ordinary code: test and review it normally. AI-powered features need fakes for your code and evals for model behaviour.
- Put API calls behind one function and pass the client in, so tests can use a fake client: fast, free and deterministic.
- Strategy: unit tests with fakes on every change, evals on every prompt or model change, a few live tests before releases, human review after launch. Test unhappy paths.
- Cost levers: caching, trimming input, capping output, effort and model choice, batches, avoiding waste. Measure cost per completed task. Keep spending limits.
- Keep Claude Code sessions focused to control its cost too.

#### Words to know
- **Non-deterministic:** may give different output for the same input.
- **Fake (test double):** a stand-in object that behaves like the real one in tests.
- **Dependency injection:** passing in a dependency, such as a client, instead of creating it inside the function.
- **Unhappy path:** an error or unusual case a program must handle.
- **Cost per completed task:** total cost to finish a job, including retries.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_06_03',
          section_id: 'sec_cl3_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Five questions on secrets, security, testing and cost. You need 4 out of 5 (70%) to pass, and you can retake the quiz as often as you like.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cl3_26',
              lesson_id: 'les_cl3_06_03',
              question: 'A key was committed to a public repository, then deleted in the next commit. What should you do?',
              options: [
                'Nothing, since it was deleted',
                'Make the repository private and keep using it',
                'Rename the file',
                'Treat it as leaked: revoke it and create a new one',
              ],
              position: 1,
            },
            {
              id: 'q_cl3_27',
              lesson_id: 'les_cl3_06_03',
              question: 'Why should you never pass model output straight into exec or an SQL string?',
              options: [
                'Anthropic’s terms forbid saving or reusing model output',
                'Python and SQL can’t accept strings that came from an API',
                'Model output is untrusted and could contain harmful code or SQL',
                'It makes the program slower than writing the code yourself',
              ],
              position: 2,
            },
            {
              id: 'q_cl3_28',
              lesson_id: 'les_cl3_06_03',
              question: 'Which tool design is safest for StudyBuddy?',
              options: [
                'run_shell(command) with no limits on what it runs',
                'get_exam_date(subject) with input validation',
                'run_sql(query) with admin access to the database',
                'delete_file(path) that runs without any approval',
              ],
              position: 3,
            },
            {
              id: 'q_cl3_29',
              lesson_id: 'les_cl3_06_03',
              question: 'Why pass the Anthropic client into your functions instead of creating it inside them?',
              options: [
                'So tests can supply a fake client with fixed responses',
                'It makes each request cheaper by reusing connections',
                'To hide the client from Claude Code when it edits files',
                'The SDK refuses to work unless the client is passed in',
              ],
              position: 4,
            },
            {
              id: 'q_cl3_30',
              lesson_id: 'les_cl3_06_03',
              question: 'Which cost lever usually saves the most with no loss of quality for repeated context?',
              options: [
                'Calling the API twice to compare answers',
                'Prompt caching',
                'Removing all error handling',
                'Raising max_tokens',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cl3_07',
      course_id: 'crs_claude_build_21',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_cl3_07_01',
          section_id: 'sec_cl3_07',
          title: '7.1 Capstone: build it, add a Claude feature, review it',
          type: 'article',
          summary: 'Build a real Python app in your editor with Claude Code, add a Claude API feature with tests and an eval, secure it, and post a professional code review on your largest pull request.',
          implementation_tip: 'Keep the app small. A small app that is planned, tested, secure and well reviewed teaches more than a big one that is none of those.',
          content: `### Capstone: build it, add a Claude feature, review it

This is where everything comes together. You'll build a small but real application **in your own editor with Claude Code**, add a **feature powered by the Claude API**, test it, and hand in a **professional code review**. Plan for several hours over a week or two.

#### The brief

Build an app that solves a real problem for you or someone you know. It must:

1. Be a **Python** project in a **GitHub repository**, managed with **uv**.
2. Be built **with Claude Code** in VS Code, a JetBrains IDE or the terminal (or the Free route below).
3. Include at least one feature that **calls the Claude API**: for example summarising, extracting structured data, answering questions about documents, or using a tool.
4. Have **tests**: unit tests with a fake client, and a small **eval** (at least eight cases) for the AI feature.
5. Keep **secrets** out of the repository.
6. Include a **README** and a **CLAUDE.md**.

Ideas: StudyBuddy itself; a receipt reader that categorises expenses; a meeting-notes tool that extracts actions with owners and dates; a CV helper that tailors bullet points to a job advert; a customer-reply drafter for a small shop.

#### Step 1: Plan (with plan mode)

- Write a one-paragraph description and a list of features. Keep it small.
- Ask Claude Code to propose a project structure and a plan. Edit it. Save the final plan in **PLAN.md**.
- Write CLAUDE.md: run and test commands, conventions, and rules (including "never read or commit .env" and "all API calls go through one module").

#### Step 2: Build the core

- Work on **branches**, one feature at a time, with **small commits**.
- For each feature: plan, implement, run tests, **review the diff**, commit, open a pull request, review again, merge.
- Add a **project permissions file** that allows your test command and denies secret files.

#### Step 3: Add the Claude API feature

- Put all API calls in one module. Pass the client in.
- Use a **system prompt** with clear rules, and **structured output** or **tools** where they fit.
- Stream if the output is long and user-facing. Add **caching** if you resend large context.
- Handle errors and stop reasons (including "refusal" and "max_tokens").
- Read the model ID from configuration, and copy it from the official models page.

#### Step 4: Test and evaluate

- **Unit tests with a fake client** for your code around the model, including unhappy paths.
- An **eval** of at least eight cases, including two awkward ones and one prompt-injection attempt.
- Record the eval score, then make one improvement and record it again.

#### Step 5: Secure and tidy

- Check .gitignore, search history for keys, and confirm model output is treated as untrusted.
- Ask Claude Code (or a reviewer subagent) for a security review of the repository, then check its findings yourself.

#### Step 6: Write your code review

Choose your **largest pull request** and write a review of it, as if reviewing a colleague's work. Use this structure (about 400 to 600 words):

1. **Summary:** what the change does and why.
2. **What was AI-written:** which parts Claude Code wrote, and how you guided it.
3. **Correctness:** how you verified it (tests, manual checks, eval results).
4. **Scope and simplicity:** anything unnecessary, duplicated or over-complicated, and what you changed.
5. **Security:** secrets, input handling, dependencies, permissions.
6. **Fit:** consistency with your conventions and CLAUDE.md.
7. **Issues found:** at least two real issues you found in AI-written code (or in your own), and how you fixed them.
8. **Cost and performance:** token use and any caching or model choices.
9. **What you'd do next.**

Post your review as a comment on the pull request in GitHub, and share the **repository link** in the lesson's Q&A if you'd like feedback. **Never share keys**; check the repository is clean first.

> **Free route:** build the app in your editor using Claude’s free chat as your pair programmer: ask for a plan, paste relevant files, apply changes yourself in small commits, and review every diff. For the API feature, build and test everything against a fake client, and make live requests only if you have credits. The review is the same.

#### What "done" looks like

| Check | Done? |
|---|---|
| A uv-managed Python repo on GitHub with README, CLAUDE.md and PLAN.md | |
| Work done on branches with small commits and pull requests | |
| A permissions file that denies access to secrets | |
| A Claude API feature in one module, with a system prompt and error handling | |
| Unit tests with a fake client, including unhappy paths | |
| An eval of 8+ cases with before-and-after scores | |
| No secrets in the repository or its history | |
| A 400 to 600-word code review posted on your largest PR | |

#### Official pages for the capstone

- [Claude Code best practices](https://code.claude.com/docs/en/best-practices)
- [Common workflows](https://code.claude.com/docs/en/common-workflows)
- [Get started with the Claude API](https://platform.claude.com/docs/en/get-started)
- [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Tool use overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)
- [Define success and build tests](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)`,
          lecture_notes: `#### Key points
- Build a small, real Python app with Claude Code in your editor, add a Claude API feature, test it, and write a code review.
- Plan with plan mode; keep a CLAUDE.md and PLAN.md; deny access to secrets.
- Work in branches and small commits with pull requests; review every diff.
- API feature in one module with the client passed in; system prompt, structured output or tools, streaming and caching where they fit; handle stop reasons.
- Unit tests with a fake client plus an eval of 8+ cases with before-and-after scores.
- A 400 to 600-word review of your largest PR, including at least two real issues found.

#### Your checklist
- Repo, README, CLAUDE.md, PLAN.md, permissions file.
- API feature with tests and an eval.
- Security check and code review posted on the PR.`,
          duration_seconds: 5400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cl3_07_02',
          section_id: 'sec_cl3_07',
          title: '7.2 Review, next steps and your final test',
          type: 'article',
          summary: 'Revise the whole course on one page, learn how to stay current as a developer, see what to learn next, and prepare for the 40-question final test.',
          implementation_tip: 'Before switching to a new model in any project, re-run your evals. Newer is usually better, but only your tests can say for your task.',
          content: `### Review, next steps and your final test

You've built software with Claude in every way that matters today: from your own code through the API, and alongside you in the terminal, editor, desktop and web. This lesson helps you revise and stay current.

#### 1. The whole course on one page

| Module | The lasting idea |
|---|---|
| **1. The Claude API** | One Messages API, stateless. Sign in with the CLI first, a key second; never in code. Content is typed blocks; check stop_reason; tokens are the unit of cost. Copy model IDs from the docs. Stream long output; handle errors. |
| **2. Building apps** | System prompts for rules; resend full content in chats; structured output for data; tools run by your code in a capped loop. Cache stable prefixes. Evals turn opinions into numbers. |
| **3. Claude Code** | CLAUDE.md for lasting context. Specific requests with a way to verify. Permissions, plan first, branches, small commits, and careful review of every diff. |
| **4. Claude in your editor** | Extensions add selection context and visual diffs. Desktop and web for other situations; least access in the cloud; review PRs. |
| **5. Extending Claude** | MCP for tools and data from trusted servers with least privilege. Hooks for what must always happen. Skills and subagents for specialised work. Agent SDK (you host) vs Managed Agents (Anthropic hosts). |
| **6. Professional practice** | Secrets out of code and AI tools. Model output is untrusted. Layered injection defences. Fakes for your code, evals for the model. Cost per completed task. |

#### 2. How to revise

- Read each lesson's **Notes** tab and retake hard quizzes.
- Re-read your capstone code review: it's a summary of what you learned.
- Ask Claude to quiz you: *"Give me ten scenario questions about building safely with the Claude API and Claude Code, one at a time, and explain each answer."*

#### 3. Staying current as a developer

- [API release notes](https://platform.claude.com/docs/en/release-notes/overview) and the [models overview](https://platform.claude.com/docs/en/models/overview) for new models and features.
- The [Claude Code changelog](https://code.claude.com/docs/en/changelog) for new commands and settings.
- [Anthropic's engineering blog](https://www.anthropic.com/engineering) for in-depth guidance.
- The [Claude cookbook](https://platform.claude.com/cookbook) for worked examples.
- [Anthropic Academy](https://academy.claude.com) for free official courses.

When upgrading to a new model, read its migration notes and **re-run your evals** before switching.

#### 4. What to learn next

- [Build Your Own AI Agent](/courses/build-your-own-ai-agent): agent design, memory, fine-tuning, security and deployment.
- [Building AI-Powered Applications](/courses/building-ai-powered-applications) and [Integrating AI into Your Website](/courses/integrating-ai-into-your-website).
- [Python 3: Advanced](/courses/python-3-advanced) to deepen your Python.

#### 5. The final test

- **40 questions, 60 minutes**, multiple choice, automatic submit.
- Move between questions and **flag** any to revisit.
- **Pass mark: 70% (28 out of 40)**, with explanations afterwards and retakes allowed.
- It tests concepts and good practice from all modules, not exact command spellings.
- It opens when every lesson is complete: use the **Take the final test** button at the end of this lesson, or the Timed CBT Exam Center.

Congratulations on completing the Claude series. Go and build something useful, carefully.`,
          lecture_notes: `#### Key points
- Revise with Notes tabs, quiz retakes, your capstone review and scenario practice.
- Stay current: API release notes, models overview, Claude Code changelog, engineering blog, cookbook, Anthropic Academy. Re-run evals before switching models.
- Final test: 40 questions, 60 minutes, 70% (28 correct); it opens when every lesson is complete.`,
          duration_seconds: 900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
