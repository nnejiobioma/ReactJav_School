import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Deploying AI Apps to the Cloud (MLOps Basics). Generated from the course outline; edit the outline and regenerate, or edit here. */
export const AI_CLOUD_DEPLOY_COURSE: Course = {
  id: 'crs_ai_cloud_deploy_28',
  instructor_id: 'usr_instructor_001',
  title: 'Deploying AI Apps to the Cloud (MLOps Basics)',
  slug: 'deploying-ai-apps-to-the-cloud-mlops-basics',
  description: 'Take an AI app from your laptop to a reliable cloud service. Prepare a Python app for production, package it with Docker, deploy it to a serverless container platform, automate testing and releases with CI/CD, serve your own machine learning model, track experiments and versions, and run it safely with monitoring, cost controls, scaling and security. Uses FastAPI, Docker, GitHub Actions, MLflow and the official Claude SDK, with free routes for every activity. For graduates of Building AI-Powered Applications or Claude 3, and any Python developer. Ends with an end-to-end deployment capstone and a 30-question final test.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Intermediate',
  outcome_hook: 'Ship AI apps that stay up: containers, CI/CD, model serving, monitoring and cost control.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Production-Ready Python APIs',
    'Docker & Containers',
    'Cloud Deployment (Serverless Containers)',
    'CI/CD with GitHub Actions',
    'Model Serving & Registry (MLflow)',
    'Monitoring & Evaluation',
    'Cost, Scaling & Security',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 49.99,
  thumbnail_url: '/course-covers/deploying-ai-apps-to-the-cloud.svg',
  is_published: true,
  created_at: '2026-12-20T10:10:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_ai_cloud_deploy_28',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_mlo_00',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_mlo_00_00',
          section_id: 'sec_mlo_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set a budget alert on every cloud account before deploying anything.',
          content: `### Welcome to Deploying AI Apps to the Cloud (MLOps Basics)

Building an AI app that works on your laptop is the first half of the job. The second half is making it work for real users: reachable on the internet, safe with secrets and data, tested automatically, updated without breaking, watched for problems, and affordable. That second half is what employers increasingly ask for when they list **MLOps**, **cloud** and **DevOps** skills.

This course takes you through it step by step. You'll prepare a Python AI service for production, package it in a container, deploy it to the cloud, automate testing and releases, serve your own machine learning model, and run it with monitoring, cost controls and security.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

#### 1. What you'll be able to do by the end

- Explain what deployment and MLOps involve, and choose between the main ways to run apps in the cloud.
- Prepare a Python API for production: configuration, secrets, validation, health checks, logging and timeouts.
- Package an app with Docker using production best practices.
- Deploy a container to a serverless cloud platform, with secrets, scaling limits and HTTPS.
- Automate testing and deployment with CI/CD, and release changes safely with rollbacks.
- Package and serve your own machine learning model, and track experiments and model versions.
- Monitor an AI service, evaluate its quality, control costs, scale it and secure it.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. You should be comfortable with Python and the command line |
| **Length** | About 16 hours: 5 weeks at about 3 to 4 hours a week |
| **Start date** | Rolling admissions: start whenever you like and go at your own pace |
| **Modules** | Getting started, then 7 modules |
| **Lessons** | This guide, a starting quiz, 14 reading lessons (including a capstone) and 6 module quizzes |
| **Final test** | 30 questions, 45 minutes, 70% to pass (at least 21 correct) |

#### How this course stays up to date

AI tools change every few weeks: new apps launch, features are renamed, prices move and some tools disappear. So this course is written in two layers:

- **Skills that last.** How to plan the work, give clear instructions, check the results, protect people's privacy and stay honest with the people you work for. These don't change when an app does, and they are what the quizzes and the final test are about.
- **Details that change.** Tool names, features, plan limits and rules. You'll find these in boxes marked **Changes often**, each with the date we last checked it and a link to the official page. **When a tool or rule and a lesson disagree, the official page wins.**

The course never quotes prices for tools: they change too often. Follow the official link when you need one.

**Cloud consoles, command flags and action versions change often.** The concepts in this course (containers, configuration, CI/CD, monitoring) are stable across providers and years. Exact commands are shown for one provider as an example, with a **Changes often** box and a link to the official documentation.

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**A running example.** You'll follow *Mei*, a junior developer at a made-up travel company in Singapore with customers across Asia, Europe and Australia. She has built **TripHelper**, a small Python service that answers customer questions using the Claude API, and her team has trained a model that predicts which bookings are likely to be cancelled. It all runs on her laptop. Her manager wants it live, reliable and affordable in five weeks.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. From laptop to cloud** | What deployment and MLOps are; preparing an app for production | About 2 hours |
| **2. Containers** | Docker essentials; production-ready images | About 2 hours 15 minutes |
| **3. Deploying to the cloud** | Choosing a platform; deploying a container step by step | About 2 hours 15 minutes |
| **4. CI/CD** | Continuous integration with GitHub Actions; safe releases | About 2 hours 15 minutes |
| **5. Serving your own models** | Packaging and serving a model; experiment tracking and registry | About 2 hours 15 minutes |
| **6. Running AI in production** | Monitoring and evaluation; cost, scaling, reliability and security | About 2 hours 15 minutes |
| **7. Capstone and final test** | Deploy an AI service end to end, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Module 1 | 2 to 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Module 4 | 2 to 3 hours |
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

- **A computer** that can run Docker (Windows, macOS or Linux), with **Python 3.11 or later** and **uv** (the Python project tool used across ReactJav's Python courses).
- **Docker Desktop or Docker Engine** (free for personal and education use; check the licence for company use).
- **A free GitHub account** for code and GitHub Actions.
- **A cloud account.** Most major providers offer a free tier or free credits, usually requiring a payment card to sign up. The course shows Google Cloud Run as its example; the Free route uses a platform with a free plan that may not need a card.
- **An AI API key** (optional). The example app calls the Claude API, which is billed by usage. Every lesson can be done with the **mock mode** shown in Module 1, which needs no key and costs nothing.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Set a budget alert on every cloud account you create**, before you deploy anything. Module 3 shows you how.

#### 6. Before you start

This course assumes you can write a small Python program, use a terminal, and use Git. If not, start with:

- [Python 1: Beginner](/courses/python-1-beginner) and [Python 2: Intermediate](/courses/python-2-intermediate).
- [Building AI-Powered Applications](/courses/building-ai-powered-applications) or [Claude 3: Building with Claude](/courses/claude-3-building-with-claude): how to build the AI apps you'll deploy here.
- [Machine Learning Essentials](/courses/machine-learning-essentials): helpful for Module 5.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- Intermediate; needs Python, the command line and Git.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 16 hours in total.
- Concepts are stable across providers; exact commands are in dated "Changes often" boxes.
- Set a budget alert on every cloud account before deploying.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Install Python, uv, Git and Docker.
- Create GitHub and cloud accounts (or choose the Free route) and set budget alerts.
- Work through the modules, then deploy your own service in the capstone.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mlo_00_01',
          section_id: 'sec_mlo_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_pre_1',
              lesson_id: 'les_mlo_00_01',
              question: 'Where should an API key for a deployed app be stored?',
              options: [
                'In the README so the team can find it',
                'In the Docker image, hard-coded for speed',
                'In a secret manager or environment variable, never in the code',
                'In a comment at the top of the main Python file',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_pre_2',
              lesson_id: 'les_mlo_00_01',
              question: 'What is a container image?',
              options: [
                'A packaged app with its dependencies that runs the same way anywhere',
                'A type of cloud database',
                'A full backup of the developer’s laptop and its settings',
                'A screenshot of the app’s user interface used in documentation',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_pre_3',
              lesson_id: 'les_mlo_00_01',
              question: 'What does “serverless” usually mean for a cloud service?',
              options: [
                'The app runs without any computers at all, anywhere',
                'The provider manages the servers and scales your app automatically',
                'The app can only run on a phone or tablet, not a server',
                'The app is free forever',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_pre_4',
              lesson_id: 'les_mlo_00_01',
              question: 'What does continuous integration (CI) do?',
              options: [
                'Deploys code to production once a year, after a long freeze',
                'Deletes old code automatically',
                'Merges every branch into main automatically, without any review',
                'Automatically builds and tests code each time changes are pushed',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_pre_5',
              lesson_id: 'les_mlo_00_01',
              question: 'What is a model registry for?',
              options: [
                'Storing and versioning trained models',
                'Listing every AI company in the world by country',
                'Registering the users who sign up to an AI app',
                'Recording the electricity a model uses',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_mlo_pre_6',
              lesson_id: 'les_mlo_00_01',
              question: 'What is “data drift”?',
              options: [
                'A database running out of space',
                'Data being copied between two cloud regions for backup',
                'Live data changing so it no longer looks like the training data',
                'Files slowly being deleted from a disk as it gets older',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_mlo_pre_7',
              lesson_id: 'les_mlo_00_01',
              question: 'Why add a health-check endpoint to a web service?',
              options: [
                'To make every request to the app run noticeably faster',
                'So the platform can tell whether the app is running and ready',
                'To store passwords',
                'To show users medical information about themselves',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_mlo_pre_8',
              lesson_id: 'les_mlo_00_01',
              question: 'What is a rollback?',
              options: [
                'Rewriting the app from scratch',
                'Deleting every version of an app so it can be rebuilt from scratch',
                'Scaling a service down to zero users overnight to save money',
                'Returning to the previous working version after a bad release',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_01',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 1: From laptop to cloud',
      position: 2,
      lessons: [
        {
          id: 'les_mlo_01_01',
          section_id: 'sec_mlo_01',
          title: '1.1 What deployment and MLOps are',
          type: 'article',
          summary: 'Development versus production, two kinds of AI app, what MLOps adds, cloud options and the parts of a deployed service.',
          implementation_tip: 'Start with serverless containers unless you have a clear reason not to.',
          content: `### What deployment and MLOps are

You've built an AI app that works on your laptop. Deployment is everything needed to make it work, reliably and safely, for other people. MLOps is the set of practices for doing that with AI and machine learning systems again and again.

#### 1. Development versus production

| On your laptop (development) | In production |
|---|---|
| One user: you | Many users, at unpredictable times |
| You restart it when it breaks | It must recover by itself |
| Keys in a local file | Secrets managed securely |
| "It works on my machine" | It must work the same everywhere |
| You see errors in the terminal | You need logs, metrics and alerts |
| Cost doesn't matter much | Every request costs money |

The gap between the two columns is where most projects stall. This course is about closing it.

#### 2. Two kinds of AI app

- **Apps that call a hosted model API.** Your code sends requests to a model provider (such as the Claude API) and uses the responses. You deploy *your app*, not the model. Most generative AI apps work this way.
- **Apps that serve your own model.** You train a model (for example, a scikit-learn classifier or a fine-tuned open model) and run it yourself. You deploy *both* the app and the model, and must manage model versions and their quality over time.

Many real systems combine both, as Mei's does.

#### 3. What MLOps adds to DevOps

**DevOps** joins development and operations with automation: version control, automated testing, continuous delivery, monitoring. **MLOps** applies the same ideas to machine learning, and adds:

- **Data and model versioning:** code alone doesn't determine behaviour; data and trained models do too.
- **Experiment tracking:** recording which data, settings and code produced which model.
- **Model evaluation and approval:** deciding whether a new model is good enough to release.
- **Monitoring for quality and drift,** not just errors and uptime.
- For generative AI (sometimes called **LLMOps**): managing prompts, model versions from providers, evaluations of output quality, token costs and safety.

#### 4. Ways to run apps in the cloud

| Option | You manage | Good for |
|---|---|---|
| **Virtual machines** | The operating system, updates, scaling | Full control; unusual requirements |
| **Platform as a service (PaaS)** | Your code; the platform runs it | Simple web apps, quick starts |
| **Serverless containers** | Your container image; the platform runs and scales it | Most AI APIs: scale to zero, pay per use |
| **Serverless functions** | Small functions triggered by events | Short tasks, glue code |
| **Kubernetes** | A cluster that runs many containers | Large systems with many services and a platform team |

The three largest cloud providers (Amazon Web Services, Google Cloud and Microsoft Azure) offer all of these, and many smaller platforms offer simpler PaaS options. For a single AI service, **serverless containers** are usually the best starting point; you'll use them in Module 3.

> **Changes often (last checked December 2026).** Cloud providers rename and retire services, and free tiers change. For the current details, see [the Google Cloud free program](https://cloud.google.com/free).

#### 5. The parts of a deployed AI service

1. **Code:** your app, in version control.
2. **Dependencies:** pinned versions of every library.
3. **Configuration:** settings that differ between environments (model name, log level).
4. **Secrets:** API keys and passwords, stored securely.
5. **Model:** a hosted model API, or your own model file and its version.
6. **Infrastructure:** where it runs, how it scales, its network address.
7. **Automation:** tests and deployment pipelines.
8. **Observability:** logs, metrics, traces and alerts.

#### 6. Mei's starting point

Mei's TripHelper is a single Python file with the API key pasted in, run with a command she types each morning. The cancellation model is a file called **model_final_v2_REAL.joblib** on a colleague's laptop. Nobody knows exactly which data trained it. Over the next five weeks, she'll turn this into a versioned, tested, containerised service that deploys automatically, with a registered model, monitoring and a budget.

#### Your turn

1. Choose the app you'll deploy in this course: an AI app you've built, a small FastAPI app from an earlier course, or Mei's TripHelper (the code is in the next lesson).
2. For your app, write one line for each of the eight parts in section 5, describing its current state.
3. Decide which kind of AI app it is (hosted API, own model, or both) and which cloud option you'd start with, and why.

#### Official pages to bookmark

- [The Twelve-Factor App](https://12factor.net): classic principles for deployable web apps
- [Google Cloud: MLOps continuous delivery and automation pipelines](https://cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning)
- [Google Cloud free program](https://cloud.google.com/free)
- [AWS Free Tier](https://aws.amazon.com/free/)
- [Azure free services](https://azure.microsoft.com/en-us/pricing/free-services)`,
          lecture_notes: `#### Key points
- Production differs from development in users, recovery, secrets, consistency, visibility and cost.
- Two kinds of AI app: calling a hosted model API, or serving your own model (often both).
- MLOps adds data and model versioning, experiment tracking, evaluation, and quality and drift monitoring to DevOps.
- Cloud options: VMs, PaaS, serverless containers, serverless functions, Kubernetes. Serverless containers suit most AI APIs.
- Eight parts of a deployed service: code, dependencies, configuration, secrets, model, infrastructure, automation, observability.

#### Words to know
- **Deployment:** making an app run for real users.
- **MLOps:** practices for reliably building, deploying and operating ML systems.
- **Serverless:** the provider manages servers and scaling; you pay for use.
- **Observability:** being able to understand a running system from its logs, metrics and traces.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_mlo_01_02',
          section_id: 'sec_mlo_01',
          title: '1.2 Preparing your app for production',
          type: 'article',
          summary: 'Configuration from the environment, secrets, locked dependencies and a production-ready FastAPI service.',
          implementation_tip: 'Add a mock mode so anyone can run your app without a key.',
          content: `### Preparing your app for production

Before you package or deploy anything, make the app itself ready: configured from the environment, free of secrets, validated, observable and resilient to slow or failing dependencies.

#### 1. Configuration from the environment

Settings that change between your laptop, a test environment and production belong in **environment variables**, not in code. This principle comes from the Twelve-Factor App and is used everywhere. Examples: the model name, log level, allowed origins, and whether to use a mock model.

#### 2. Secrets never go in code

API keys, database passwords and tokens must never be committed to Git, written in code, or baked into container images. Locally, keep them in a **.env** file listed in **.gitignore**; in the cloud, use the platform's **secret manager** (Module 3). If a key is ever committed, **revoke it immediately and create a new one**: removing it from the latest commit isn't enough, because it remains in history.

#### 3. Pin your dependencies

Use a lock file so every environment installs exactly the same versions. With uv:

\`\`\`bash
uv init triphelper
cd triphelper
uv add fastapi "uvicorn[standard]" anthropic
uv add --dev pytest ruff
\`\`\`

This creates **pyproject.toml** and **uv.lock**. Commit both.

#### 4. TripHelper, production-ready

\`\`\`python
# app/main.py
import logging
import os

import anthropic
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
log = logging.getLogger("triphelper")

MODEL = os.getenv("CLAUDE_MODEL", "claude-opus-5-5")
MOCK = os.getenv("MOCK_AI") == "1"

# Reads ANTHROPIC_API_KEY from the environment. Timeouts and retries are explicit.
client = None if MOCK else anthropic.Anthropic(timeout=30.0, max_retries=2)

app = FastAPI(title="TripHelper")


class Question(BaseModel):
    text: str = Field(min_length=1, max_length=2000)


class Answer(BaseModel):
    answer: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/ask", response_model=Answer)
def ask(q: Question):
    if MOCK:
        return Answer(answer="(mock) Check-in opens 24 hours before departure.")
    try:
        response = client.messages.create(
            model=MODEL,
            max_tokens=1024,
            system="You answer customer questions for a travel company. Be brief and accurate.",
            messages=[{"role": "user", "content": q.text}],
        )
    except anthropic.APIError as e:
        log.warning("model call failed: %s", type(e).__name__)
        raise HTTPException(status_code=502, detail="The assistant is unavailable. Please try again.")
    if response.stop_reason == "refusal":
        return Answer(answer="Sorry, I can't help with that request.")
    text = "".join(b.text for b in response.content if b.type == "text")
    log.info("ask ok tokens_in=%d tokens_out=%d",
             response.usage.input_tokens, response.usage.output_tokens)
    return Answer(answer=text)
\`\`\`

Run it locally with **MOCK_AI=1 uv run uvicorn app.main:app --reload** (no key needed), then open **http://127.0.0.1:8000/docs** to try it.

#### 5. What makes this production-ready

- **Configuration** (model, log level, mock mode) comes from the environment.
- **Validation:** Pydantic rejects empty or huge questions before they cost money.
- **Health endpoint:** platforms call **/health** to check the app is alive.
- **Timeouts and retries:** the SDK retries temporary failures with backoff, and a slow upstream can't hang a request forever.
- **Error handling:** users get a clear message; internal details stay in logs.
- **Stop reasons:** a "refusal" is handled deliberately. Production code always checks why the model stopped.
- **Logging without secrets or personal data:** token counts are logged, the question text is not.

> **Changes often (last checked December 2026).** Model IDs change as new models are released, and providers add features such as automatic fallbacks when a request is refused. Keep the model name in configuration so you can change it without a code change. For the current details, see [the Claude models overview](https://platform.claude.com/docs/en/about-claude/models/overview).

#### 6. Mei's checklist

Mei moves the key to a **.env** file, adds it to **.gitignore**, revokes the old key (it had been committed once), adds validation and the health endpoint, and introduces **MOCK_AI** so her teammates can run the app without a key.

#### Your turn

1. Create the TripHelper project (or prepare your own app) with uv, and commit **pyproject.toml** and **uv.lock**.
2. Move every setting and secret into environment variables; add **.env** to **.gitignore**.
3. Add a **/health** endpoint, input validation, timeouts and error handling.
4. Run it in mock mode and test **/ask** and **/health** from the **/docs** page.

> **Free route:** use MOCK_AI=1 throughout the course. Everything except real AI answers works without a key or any cost.

#### Official pages to bookmark

- [The Twelve-Factor App: config](https://12factor.net/config)
- [FastAPI documentation](https://fastapi.tiangolo.com/)
- [uv: projects and lock files](https://docs.astral.sh/uv/guides/projects/)
- [Anthropic Python SDK](https://github.com/anthropics/anthropic-sdk-python): timeouts, retries and errors
- [Claude API: errors](https://platform.claude.com/docs/en/api/errors)`,
          lecture_notes: `#### Key points
- Configuration in environment variables; secrets in .env locally and a secret manager in the cloud; revoke any leaked key.
- Pin dependencies with a lock file (uv.lock) and commit it.
- Production-ready API: validation, a health endpoint, timeouts and retries, clear errors, stop-reason handling, safe logging.
- A mock mode lets anyone run and test the app without a key.

#### Words to know
- **Environment variable:** a named setting provided to a program by its environment.
- **Secret manager:** a service that stores and controls access to secrets.
- **Lock file:** a file recording the exact version of every dependency.
- **Health check:** an endpoint the platform calls to see whether the app is working.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_01_03',
          section_id: 'sec_mlo_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of deployment, MLOps and production readiness.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_01',
              lesson_id: 'les_mlo_01_03',
              question: 'Which kind of AI app deploys only your own code, not the model?',
              options: [
                'One that serves a model you trained',
                'One that runs a model on a GPU you rent',
                'One that stores its model in a registry',
                'One that calls a hosted model API',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_02',
              lesson_id: 'les_mlo_01_03',
              question: 'What does MLOps add to standard DevOps practices?',
              options: [
                'Versioning of data and models, and monitoring of model quality and drift',
                'Removing the need for version control',
                'Replacing automated tests with manual checks before each release',
                'Writing all code in a single file',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_03',
              lesson_id: 'les_mlo_01_03',
              question: 'An API key was committed to Git last month. What should you do first?',
              options: [
                'Rename the variable that holds it',
                'Make the repository’s README mention the key',
                'Revoke the key and create a new one',
                'Delete the line in the next commit and carry on',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_04',
              lesson_id: 'les_mlo_01_03',
              question: 'Why validate input length in an AI API before calling the model?',
              options: [
                'To make the model’s answers longer',
                'To reject bad requests early, before they cost time and money',
                'Because validation encrypts the request',
                'Because language models can only read exactly 2,000 characters',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_05',
              lesson_id: 'les_mlo_01_03',
              question: 'What is the purpose of a mock mode in an AI app?',
              options: [
                'To make fun of the questions users send to the app',
                'To store secrets in the code',
                'To run and test the app without calling the paid model',
                'To speed up the real model by skipping its safety checks',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_02',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 2: Containers',
      position: 3,
      lessons: [
        {
          id: 'les_mlo_02_01',
          section_id: 'sec_mlo_02',
          title: '2.1 Docker essentials',
          type: 'article',
          summary: 'Images, containers, layers and registries; a Dockerfile for TripHelper; .dockerignore; building and running.',
          implementation_tip: 'Copy dependency files before code so rebuilds are fast.',
          content: `### Docker essentials

"It works on my machine" stops being a problem when your app runs in a **container**: a standard package holding your code, its dependencies and the instructions to start it, which runs the same way on your laptop and in the cloud.

#### 1. Key ideas

- **Image:** a read-only package built from instructions. Think of it as a template.
- **Container:** a running instance of an image. You can run many containers from one image.
- **Dockerfile:** the text file of instructions that builds an image.
- **Layers:** each instruction creates a layer. Docker caches layers, so unchanged steps are skipped on the next build.
- **Registry:** a place to store and share images (Docker Hub, GitHub Container Registry, or your cloud provider's registry).

Containers aren't virtual machines: they share the host's operating system kernel, so they start in seconds and use little overhead.

#### 2. A first Dockerfile for TripHelper

\`\`\`dockerfile
FROM python:3.12-slim

# Install uv from its official image
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

WORKDIR /app

# Dependencies first, so this layer is cached when only code changes
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project

# Then the application code
COPY app ./app

ENV PATH="/app/.venv/bin:$PATH" PORT=8080
EXPOSE 8080
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port \${PORT}"]
\`\`\`

Notice the **order**: dependencies are copied and installed before the code, so changing a line of Python doesn't reinstall every library. The app listens on **0.0.0.0** (all network interfaces), because 127.0.0.1 inside a container is unreachable from outside it. The port comes from the **PORT** variable, which many cloud platforms set.

#### 3. Keep things out of the image

A **.dockerignore** file stops files being copied into the build:

\`\`\`text
.venv
.git
.env
__pycache__
*.pyc
models/*.tmp
\`\`\`

The **.env** line matters most: your secrets must never end up inside an image.

#### 4. Build and run

\`\`\`bash
docker build -t triphelper:dev .
docker run --rm -p 8080:8080 -e MOCK_AI=1 triphelper:dev
\`\`\`

Open **http://localhost:8080/health**. To use the real model locally, pass your key from your environment rather than typing it into the command: **docker run --rm -p 8080:8080 --env-file .env triphelper:dev**.

#### 5. Useful commands

| Command | What it does |
|---|---|
| **docker ps** | List running containers |
| **docker logs <id>** | Show a container's output |
| **docker exec -it <id> sh** | Open a shell inside a running container |
| **docker images** | List images and their sizes |
| **docker stop <id>** | Stop a container |

> **Changes often (last checked December 2026).** Base image versions and uv’s recommended Docker patterns are updated regularly. For the current details, see [uv’s guide to using uv in Docker](https://docs.astral.sh/uv/guides/integration/docker/).

#### 6. Mei containerises TripHelper

Mei's first build takes four minutes. Changing one line of code and rebuilding takes eight seconds, thanks to layer caching. A teammate on Windows runs the same image and gets identical behaviour, ending a week-long argument about library versions.

#### Your turn

1. Install Docker and write a Dockerfile and .dockerignore for your app.
2. Build and run it in mock mode. Check **/health** and **/docs**.
3. Change a line of code and rebuild. Which steps were cached?
4. Run **docker images** and note the image size for the next lesson.

> **Free route:** Docker Desktop is free for personal use, education and small businesses (check its licence terms), and Docker Engine is free on Linux.

#### Official pages to bookmark

- [Docker: get started](https://docs.docker.com/get-started/)
- [Dockerfile reference](https://docs.docker.com/reference/dockerfile/)
- [uv in Docker](https://docs.astral.sh/uv/guides/integration/docker/)
- [FastAPI in containers](https://fastapi.tiangolo.com/deployment/docker/)`,
          lecture_notes: `#### Key points
- An image is a template; a container is a running instance; a Dockerfile builds an image in cached layers.
- Copy and install dependencies before code to benefit from caching.
- Listen on 0.0.0.0 and read the port from PORT.
- Use .dockerignore, especially to keep .env and secrets out.
- Pass secrets at run time (--env-file or -e), never in the image.

#### Words to know
- **Image:** a packaged, read-only template for containers.
- **Container:** a running instance of an image.
- **Layer:** a cached step in an image build.
- **Registry:** a service that stores images.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_02_02',
          section_id: 'sec_mlo_02',
          title: '2.2 Production-ready containers',
          type: 'article',
          summary: 'Small images with multi-stage builds, security, versioning, large model files, startup and shutdown.',
          implementation_tip: 'Tag every image with the commit SHA.',
          content: `### Production-ready containers

A container that runs is a start. A container fit for production is small, secure, versioned and quick to start.

#### 1. Small images

Smaller images build, upload and start faster, and contain fewer things that could have vulnerabilities.

- Use **slim** base images (such as python:3.12-slim) rather than full ones.
- Install only production dependencies (**--no-dev**).
- Use **multi-stage builds**: build in one stage with all the tools, then copy only the result into a clean final stage.

\`\`\`dockerfile
# Stage 1: build the virtual environment
FROM python:3.12-slim AS build
COPY --from=ghcr.io/astral-sh/uv:latest /uv /bin/
WORKDIR /app
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev --no-install-project
COPY app ./app

# Stage 2: a clean runtime image without uv or build tools
FROM python:3.12-slim
WORKDIR /app
COPY --from=build /app /app
RUN useradd --create-home appuser
USER appuser
ENV PATH="/app/.venv/bin:$PATH" PORT=8080
EXPOSE 8080
CMD ["sh", "-c", "uvicorn app.main:app --host 0.0.0.0 --port \${PORT}"]
\`\`\`

#### 2. Secure images

- **Run as a non-root user** (the **USER appuser** line). If an attacker breaks into the app, they get fewer powers.
- **Never put secrets in images,** including in build arguments; anyone with the image can extract them.
- **Pin base images** to a specific version, and rebuild regularly to pick up security patches.
- **Scan images** for known vulnerabilities with a scanner (many registries do this automatically, and free open-source scanners exist).

#### 3. Version your images properly

Avoid relying on the **latest** tag in production: it changes silently, so you can't tell what's running or roll back reliably. Tag each image with something unique and traceable, such as the **Git commit SHA**:

\`\`\`bash
docker build -t triphelper:$(git rev-parse --short HEAD) .
\`\`\`

#### 4. Large model files

If your image includes a model file (Module 5), it can become very large. Options: keep small models in the image (simple and reproducible), or download larger ones at startup from storage or a model registry (smaller images, but slower start and a runtime dependency). For large language models you serve yourself, use specialised serving images rather than building your own.

#### 5. Startup and shutdown

Cloud platforms start containers when traffic arrives and stop them when it falls. Make startup fast (load models once at startup, not per request) and shut down gracefully (finish in-flight requests when the platform sends a stop signal; uvicorn handles this for you).

> **Changes often (last checked December 2026).** Recommended base images, scanners and registry features change over time. For the current details, see [Docker’s building best practices](https://docs.docker.com/build/building/best-practices/).

#### 6. Mei's image goes on a diet

Mei's single-stage image was 610 MB and ran as root. The multi-stage, non-root version is 190 MB, starts in under two seconds, and is tagged with the commit SHA. A vulnerability scan flags an outdated library; she updates it and rebuilds.

#### Your turn

1. Convert your Dockerfile to a multi-stage build with a non-root user.
2. Compare the image size with the previous lesson's.
3. Tag the image with your current commit SHA.
4. Scan the image with a free scanner or your registry's built-in scanning, and fix one finding if there are any.

#### Official pages to bookmark

- [Docker: multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [Docker: building best practices](https://docs.docker.com/build/building/best-practices/)
- [Trivy: open-source vulnerability scanner](https://trivy.dev)
- [GitHub Container Registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry)`,
          lecture_notes: `#### Key points
- Small images: slim bases, production dependencies only, multi-stage builds.
- Secure images: non-root user, no secrets in images, pinned and regularly rebuilt bases, vulnerability scans.
- Tag images with a unique, traceable version such as the Git commit SHA; avoid relying on latest.
- Large models: in the image (simple) or downloaded at startup (smaller image, slower start).
- Load models once at startup; shut down gracefully.

#### Words to know
- **Multi-stage build:** a Dockerfile with separate build and runtime stages.
- **Non-root user:** an account without administrator powers inside the container.
- **Commit SHA:** the unique identifier of a Git commit.
- **Vulnerability scan:** a check of an image against known security problems.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_02_03',
          section_id: 'sec_mlo_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of containers.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_06',
              lesson_id: 'les_mlo_02_03',
              question: 'Why copy pyproject.toml and uv.lock before the application code in a Dockerfile?',
              options: [
                'Because Docker reads files in alphabetical order',
                'So the dependency layer is cached when only code changes',
                'Because the code must be smaller than the dependencies',
                'So the code is encrypted',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_07',
              lesson_id: 'les_mlo_02_03',
              question: 'Why must an app inside a container listen on 0.0.0.0 rather than 127.0.0.1?',
              options: [
                'Because 127.0.0.1 inside the container can’t be reached from outside it',
                'Because 0.0.0.0 encrypts traffic',
                'Because 127.0.0.1 is reserved for databases',
                'Because 0.0.0.0 is faster for every kind of network request',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_08',
              lesson_id: 'les_mlo_02_03',
              question: 'What is the main benefit of a multi-stage build?',
              options: [
                'It lets the image include several different apps',
                'It removes the need for a Dockerfile',
                'It makes the container run as root',
                'A smaller final image without build tools',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_09',
              lesson_id: 'les_mlo_02_03',
              question: 'Why avoid relying on the “latest” tag in production?',
              options: [
                'It changes silently, so rollbacks become unreliable',
                'It is always slower to download than images with other tags',
                'It is not allowed by any public or private registry',
                'It deletes older images automatically',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_10',
              lesson_id: 'les_mlo_02_03',
              question: 'Where should a container get its API key from?',
              options: [
                'From a comment in the code',
                'From a build argument baked into the image',
                'From the environment or a secret manager at run time',
                'From a line in the Dockerfile',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_03',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 3: Deploying to the cloud',
      position: 4,
      lessons: [
        {
          id: 'les_mlo_03_01',
          section_id: 'sec_mlo_03',
          title: '3.1 Choosing where to deploy',
          type: 'article',
          summary: 'Questions to ask, serverless containers, alternatives, regions and data residency, and budgets before deployments.',
          implementation_tip: 'Set maximum instances and API spending limits; alerts alone don’t cap cost.',
          content: `### Choosing where to deploy

There's no single best cloud platform. The right choice depends on your app's needs, your team's skills, your budget and where your users and data must be.

#### 1. Questions to ask

1. **Traffic pattern:** steady, or spiky with quiet periods? Spiky traffic suits platforms that scale to zero.
2. **Compute needs:** does the app only call hosted APIs (small CPU and memory), or run models that need GPUs?
3. **Request length:** most platforms limit how long a request may run; long AI tasks may need background jobs.
4. **Data location:** do laws or customers require data to stay in a region? Choose a region accordingly.
5. **Team skills and time:** a small team should avoid running clusters.
6. **Cost:** per-request pricing, minimum charges, data transfer and free tiers.
7. **Existing commitments:** your organisation may already use one provider, with security reviews and billing in place.

#### 2. Serverless containers: the usual starting point

Services such as **Google Cloud Run**, **Azure Container Apps** and **AWS** container services running on Fargate take your container image and handle servers, scaling, HTTPS and load balancing. Common features:

- **Scale to zero** when idle (no traffic, little or no cost), and scale out automatically under load.
- **Concurrency:** one container instance can handle several requests at once.
- **Revisions:** each deployment creates a new version you can roll back to or split traffic between.
- **Cold starts:** the first request after idling waits for a container to start. Keep images small and startup fast, or keep a minimum number of instances warm (at a cost).

#### 3. When to choose something else

- **A PaaS** with a free plan: for learning, demos and hobby projects.
- **Virtual machines:** for special software, long-running processes or GPUs on a budget, if you can manage updates and security yourself.
- **Kubernetes:** for many services, complex networking and a team to run it. Rarely the right first step.
- **Managed AI platforms:** for serving large models on GPUs, providers offer dedicated endpoints that handle scaling and hardware.

#### 4. Regions, latency and data residency

Deploy in a region **close to your users** for speed, and **where your data is allowed to be**. Calls to a hosted model API add their own latency, and some providers let you choose where data is processed. Mei's users are mostly in Asia, so she chooses a Singapore region, and checks that her model provider's data handling meets her company's privacy commitments.

#### 5. Budgets before deployments

Before deploying anything:

1. **Create a budget** in your cloud account with email alerts at, say, 50%, 90% and 100%.
2. **Set maximum instances** on services, so a traffic spike (or a bug in a loop) can't scale without limit.
3. **Set spending limits on AI APIs** in the provider's console.
4. **Delete what you're not using** after experiments.

A budget alert warns you; it doesn't stop spending by itself. Limits on instances and API spend do.

> **Changes often (last checked December 2026).** Free tiers, scaling features and limits differ by provider and change often. For the current details, see [the Cloud Run documentation (as one example)](https://cloud.google.com/run/docs).

#### 6. Mei's decision

TripHelper's traffic peaks in the Asian evening and is nearly zero overnight; it only calls a hosted API and a small model. Mei chooses a serverless container service in Singapore, with a maximum of five instances, a monthly budget with alerts, and a spending limit on her AI API key.

#### Your turn

1. Answer the seven questions in section 1 for your app.
2. Choose a platform and region, with a two-sentence justification.
3. Create a budget with alerts in your cloud account (or note the limits of your free plan).

> **Free route:** choose a platform with a free plan for web services, such as the free tier of a PaaS; free plans often sleep when idle and have usage limits, which is fine for learning.

#### Official pages to bookmark

- [Google Cloud Run documentation](https://cloud.google.com/run/docs)
- [Azure Container Apps overview](https://learn.microsoft.com/en-us/azure/container-apps/overview)
- [AWS Fargate](https://aws.amazon.com/fargate/)
- [Render: free instances](https://render.com/docs/free): an example of a platform with a free plan
- [Google Cloud: create a budget](https://cloud.google.com/billing/docs/how-to/budgets)`,
          lecture_notes: `#### Key points
- Choose by traffic, compute, request length, data location, team skills, cost and existing commitments.
- Serverless containers: scale to zero, autoscaling, concurrency, revisions, cold starts. The usual starting point.
- PaaS for learning; VMs for special needs; Kubernetes for large systems; managed endpoints for large models.
- Deploy near users and where data may legally be.
- Budget alerts warn; instance limits and API spending limits actually cap cost.

#### Words to know
- **Scale to zero:** running no instances (and paying little) when there's no traffic.
- **Cold start:** the delay while a new instance starts.
- **Concurrency:** how many requests one instance handles at once.
- **Data residency:** where data is stored and processed.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_03_02',
          section_id: 'sec_mlo_03',
          title: '3.2 Deploying a container step by step',
          type: 'article',
          summary: 'Storing a secret, deploying to a serverless container platform, testing, logs, revisions, domains and clean-up.',
          implementation_tip: 'Enter secrets in the secret manager, not in shell commands.',
          content: `### Deploying a container step by step

Now you'll put TripHelper on the internet. The example uses Google Cloud Run; the same steps apply to other serverless container platforms with different commands.

#### 1. The general flow

1. **Store the secret** in the platform's secret manager.
2. **Build the image** and push it to a registry (or let the platform build from source).
3. **Create the service** from the image, with configuration, secrets, limits and a region.
4. **Test** the public URL.
5. **Check logs and metrics.**
6. **Update** by deploying a new revision; **roll back** if needed.

#### 2. Store the API key as a secret

In the cloud console, open **Secret Manager**, create a secret named **anthropic-api-key**, and paste the key's value there (not in a terminal command that might be saved in your shell history). The service's identity will need permission to read it; the console usually offers to grant this when you connect the secret.

#### 3. Deploy

With the Google Cloud CLI installed and signed in, from your project folder:

\`\`\`bash
gcloud run deploy triphelper \\
  --source . \\
  --region asia-southeast1 \\
  --set-secrets ANTHROPIC_API_KEY=anthropic-api-key:latest \\
  --set-env-vars LOG_LEVEL=INFO \\
  --max-instances 5 \\
  --allow-unauthenticated
\`\`\`

What each part does:

- **--source .** builds your Dockerfile in the cloud and stores the image in a registry.
- **--set-secrets** injects the secret as an environment variable at run time; it never appears in the image.
- **--max-instances** caps scaling, and therefore cost.
- **--allow-unauthenticated** makes the URL public. Remove it for internal services, and add your own authentication for public APIs that cost money (Module 6).

The command prints a URL. Test it:

\`\`\`bash
curl https://YOUR-SERVICE-URL/health
curl -X POST https://YOUR-SERVICE-URL/ask \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Can I change my flight date?"}'
\`\`\`

> **Changes often (last checked December 2026).** Command names, flags and console screens change. Other providers use different commands for the same steps. For the current details, see [Cloud Run’s Python quickstart](https://cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-python-service).

#### 4. Logs and revisions

Everything your app logs appears in the platform's logging service. Look for your "ask ok" lines with token counts, and for warnings. Each deployment creates a **revision**; the console lets you send all traffic back to an earlier revision in seconds if a release goes wrong.

#### 5. Custom domains and HTTPS

Platforms give you a default HTTPS URL. To use your own domain, follow the platform's domain-mapping steps and update your DNS records. Certificates are usually managed automatically.

#### 6. Clean up

When you finish experimenting, delete services, images and secrets you no longer need. Idle services that scale to zero cost little, but stored images and some resources still incur charges.

#### 7. Mei goes live

Mei deploys to a test project first, finds the service can't read the secret (a missing permission), fixes it, and deploys again. The first request takes three seconds (a cold start); later ones are fast. Her manager tries the URL from a phone and asks whether anyone on the internet can now run up their AI bill. Good question: Module 6 answers it.

#### Your turn

1. Store your API key in your platform's secret manager (or deploy in mock mode with **MOCK_AI=1**).
2. Deploy your container with a region, maximum instances and the secret.
3. Test **/health** and **/ask** with curl or the **/docs** page.
4. Find your logs and your service's list of revisions.
5. Deploy a small change, then roll back to the previous revision.

> **Free route:** deploy in mock mode to a platform with a free plan by connecting your GitHub repository and choosing "Docker" as the runtime; set MOCK_AI=1 as an environment variable.

#### Official pages to bookmark

- [Cloud Run: deploy a Python service](https://cloud.google.com/run/docs/quickstarts/build-and-deploy/deploy-python-service)
- [Cloud Run: configure secrets](https://cloud.google.com/run/docs/configuring/services/secrets)
- [Google Cloud Secret Manager](https://cloud.google.com/secret-manager/docs)
- [Render: deploy with Docker](https://render.com/docs/docker): a free-plan alternative`,
          lecture_notes: `#### Key points
- Flow: store secret, build and push, create service, test, check logs, update or roll back.
- Enter secrets in the secret manager, not in shell commands; grant the service permission to read them.
- Inject secrets as environment variables at run time; cap instances; think before making a URL public.
- Each deployment is a revision; roll back by sending traffic to an earlier one.
- Clean up unused resources.

#### Words to know
- **Revision:** an immutable version of a deployed service.
- **Service identity:** the account a service runs as, which needs permissions such as reading secrets.
- **Domain mapping:** connecting your own domain to a service.`,
          duration_seconds: 4200,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_03_03',
          section_id: 'sec_mlo_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of choosing a platform and deploying.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_11',
              lesson_id: 'les_mlo_03_03',
              question: 'Which kind of platform is usually the best first choice for a single AI API that calls a hosted model?',
              options: [
                'A rack of physical servers in the office',
                'A serverless container platform',
                'A desktop computer left switched on',
                'A self-managed Kubernetes cluster',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_12',
              lesson_id: 'les_mlo_03_03',
              question: 'What is a cold start?',
              options: [
                'A server running in a data centre with very strong air conditioning',
                'The first time a developer uses Docker on a new laptop',
                'The delay while a new instance starts to serve a request',
                'An app that crashes when it starts',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_13',
              lesson_id: 'les_mlo_03_03',
              question: 'Which actually limits how much a cloud service can spend during a traffic spike?',
              options: [
                'A budget alert email to the team',
                'Choosing a region close to users',
                'A comment in the Dockerfile',
                'A maximum-instances setting on the service',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_14',
              lesson_id: 'les_mlo_03_03',
              question: 'How should a deployed service receive its API key?',
              options: [
                'As a secret injected into the environment at run time',
                'Written in the README',
                'Added to the Dockerfile',
                'Typed into the deploy command so it is saved in shell history',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_15',
              lesson_id: 'les_mlo_03_03',
              question: 'A new release is causing errors. What is the fastest safe response on a serverless container platform?',
              options: [
                'Edit the code directly on the server',
                'Wait for users to stop complaining',
                'Delete the service and start again',
                'Send traffic back to the previous revision',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_04',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 4: CI/CD',
      position: 5,
      lessons: [
        {
          id: 'les_mlo_04_01',
          section_id: 'sec_mlo_04',
          title: '4.1 Continuous integration with GitHub Actions',
          type: 'article',
          summary: 'Testing AI apps with fakes, a CI workflow, branch protection and secrets in CI.',
          implementation_tip: 'Fake the model in unit tests; evaluate it separately.',
          content: `### Continuous integration with GitHub Actions

**Continuous integration (CI)** means every change is automatically built and tested when it's pushed. Problems are caught in minutes, by a machine, before they reach users.

#### 1. Tests for an AI app

Tests for AI apps should be **fast, free and deterministic**. That means **not calling the real model** in ordinary tests: replace it with a fake that returns a fixed response. Test your code's behaviour: validation, error handling, how responses are processed.

\`\`\`python
# tests/test_main.py
from types import SimpleNamespace

from fastapi.testclient import TestClient

import app.main as main


def fake_create(**kwargs):
    return SimpleNamespace(
        stop_reason="end_turn",
        content=[SimpleNamespace(type="text", text="Check-in opens 24 hours before departure.")],
        usage=SimpleNamespace(input_tokens=12, output_tokens=9),
    )


def test_ask_returns_model_text(monkeypatch):
    monkeypatch.setattr(main.client.messages, "create", fake_create)
    r = TestClient(main.app).post("/ask", json={"text": "When does check-in open?"})
    assert r.status_code == 200
    assert "24 hours" in r.json()["answer"]


def test_rejects_empty_question():
    r = TestClient(main.app).post("/ask", json={"text": ""})
    assert r.status_code == 422


def test_health():
    assert TestClient(main.app).get("/health").json() == {"status": "ok"}
\`\`\`

The quality of the *model's* answers is tested separately, with **evaluations** (Module 6), because they cost money and vary between runs.

#### 2. A CI workflow

GitHub Actions runs workflows defined in YAML files in **.github/workflows/**:

\`\`\`yaml
# .github/workflows/ci.yml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    env:
      ANTHROPIC_API_KEY: not-a-real-key   # tests never call the real API
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v6
      - run: uv sync --locked
      - run: uv run ruff check .
      - run: uv run pytest -q
      - run: docker build -t triphelper:ci .
\`\`\`

Every pull request now runs a linter, the tests and a Docker build. If any step fails, the pull request shows a red cross.

#### 3. Protect the main branch

In the repository settings, add a **branch protection rule** (or ruleset) for **main**: require pull requests and require the CI check to pass before merging. This turns CI from a suggestion into a gate.

#### 4. Secrets in CI

Workflows that need real secrets (for example, to deploy) read them from the repository's or environment's **encrypted secrets**, referenced as **secrets.NAME** in the YAML. Never print secrets in logs; GitHub masks known secrets, but don't rely on it. Workflows triggered by pull requests from forks don't receive secrets, which protects you from untrusted code.

> **Changes often (last checked December 2026).** Action versions (such as actions/checkout@v4) are updated periodically; use the current major version shown in each action’s documentation. For the current details, see [the GitHub Actions documentation](https://docs.github.com/en/actions).

#### 5. Mei's first red cross

Mei's first pull request fails CI: a teammate's refactor broke the way text blocks are joined, so every answer came back empty. The test **test_ask_returns_model_text** catches it. Without CI, customers would have seen it.

#### Your turn

1. Write at least three tests for your app, faking the model call.
2. Add a CI workflow that lints, tests and builds the Docker image.
3. Open a pull request with a deliberately failing test, and watch CI fail; then fix it.
4. Protect your main branch so the CI check must pass before merging.

> **Free route:** GitHub Actions is free for public repositories and includes free minutes for private ones.

#### Official pages to bookmark

- [GitHub Actions documentation](https://docs.github.com/en/actions)
- [uv: using uv in GitHub Actions](https://docs.astral.sh/uv/guides/integration/github/)
- [GitHub: protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub: using secrets in Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions)
- [FastAPI: testing](https://fastapi.tiangolo.com/tutorial/testing/)`,
          lecture_notes: `#### Key points
- CI builds and tests every change automatically.
- Unit tests for AI apps fake the model: fast, free and deterministic. Model quality is tested with evaluations.
- A workflow file in .github/workflows/ runs lint, tests and a Docker build on pull requests and pushes.
- Branch protection makes passing CI a requirement for merging.
- CI secrets live in encrypted secrets; fork pull requests don't receive them.

#### Words to know
- **Continuous integration (CI):** automatically building and testing every change.
- **Workflow:** an automated process defined in a YAML file.
- **Mock or fake:** a stand-in for a real dependency in tests.
- **Branch protection:** rules that control how changes reach a branch.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_04_02',
          section_id: 'sec_mlo_04',
          title: '4.2 Continuous delivery and safe releases',
          type: 'article',
          summary: 'Deploying from CI with short-lived credentials, environments, release strategies, AI releases and rollbacks.',
          implementation_tip: 'Practise a rollback before you need one.',
          content: `### Continuous delivery and safe releases

**Continuous delivery (CD)** means every change that passes CI can be released automatically, safely and repeatably. The goal isn't to release recklessly; it's to make releasing so routine and reversible that it stops being scary.

#### 1. Deploy from CI

Add a deploy job that runs only on the main branch, after tests pass:

\`\`\`yaml
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    permissions:
      contents: read
      id-token: write          # lets GitHub prove its identity to the cloud
    steps:
      - uses: actions/checkout@v4
      - uses: google-github-actions/auth@v2
        with:
          workload_identity_provider: \${{ secrets.GCP_WIF_PROVIDER }}
          service_account: \${{ secrets.GCP_DEPLOY_SA }}
      - uses: google-github-actions/deploy-cloudrun@v2
        with:
          service: triphelper
          region: asia-southeast1
          source: .
\`\`\`

Notice the **id-token** permission and **workload identity**: instead of storing a long-lived cloud key in GitHub, the workflow gets short-lived credentials by proving it's your repository. This is the recommended approach on all major clouds (often called **OIDC federation**).

#### 2. Environments and approvals

Use at least two environments: **staging** (a copy of production for final checks) and **production**. GitHub **environments** can require a person to approve before a production deployment runs, and can hold different secrets for each environment.

#### 3. Safer release strategies

| Strategy | How it works | Benefit |
|---|---|---|
| **Rolling** | Replace instances gradually | Simple; no downtime |
| **Blue/green** | Run the new version alongside the old; switch traffic all at once | Instant switch and instant rollback |
| **Canary** | Send a small share of traffic (say 5%) to the new version, watch, then increase | Problems affect few users |
| **Feature flags** | Ship code switched off; turn features on by configuration | Separate deploying from releasing |

Serverless container platforms usually support **traffic splitting** between revisions, which makes canaries easy.

#### 4. Releasing AI changes

In AI apps, behaviour changes when you change **the prompt, the model or the model's settings**, not just code. Treat these as releases:

- Keep prompts in version control, not pasted into a console.
- Keep the model ID in configuration and change it deliberately.
- Run an **evaluation** (a fixed set of test questions with expected qualities) before releasing a prompt or model change, and compare scores with the current version (Module 6). Some teams run a small evaluation automatically in CD and block the release if scores drop.

#### 5. Rollbacks

Know how to roll back **before** you need to: send traffic to the previous revision, or redeploy the previous image tag. Practise it. Database changes need special care: make them backwards-compatible so the old version still works if you roll back.

> **Changes often (last checked December 2026).** Deployment actions, OIDC setup steps and traffic-splitting features change. Other clouds have equivalent actions. For the current details, see [Cloud Run: rollbacks, gradual rollouts and traffic migration](https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration).

#### 6. Mei's first canary

Mei's team wants to switch TripHelper to a newer model. They run their 60-question evaluation: scores improve on 51 questions and drop on 3 (about baggage rules). They fix the prompt, re-run the evaluation, then deploy as a canary with 10% of traffic for a day, watching error rates, latency and cost per request. Everything holds, so they move to 100%.

#### Your turn

1. Add a deploy job that runs after tests on the main branch (or use your platform's automatic deploy from GitHub).
2. Use short-lived credentials (OIDC/workload identity) if your cloud supports it; otherwise store a narrowly scoped deploy credential as an encrypted secret.
3. Create a production environment that requires approval.
4. Write a one-paragraph release plan for your next prompt or model change, including the evaluation and a canary.

> **Free route:** most free-plan platforms can deploy automatically on every push to main from a connected GitHub repository, which gives you continuous delivery without writing a deploy job.

#### Official pages to bookmark

- [GitHub: deployments and environments](https://docs.github.com/en/actions/deployment/targeting-different-environments/using-environments-for-deployment)
- [GitHub: OpenID Connect in Actions](https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect)
- [google-github-actions/deploy-cloudrun](https://github.com/google-github-actions/deploy-cloudrun)
- [Cloud Run: rollouts, rollbacks and traffic migration](https://cloud.google.com/run/docs/rollouts-rollbacks-traffic-migration)`,
          lecture_notes: `#### Key points
- CD deploys changes that pass CI, automatically and repeatably.
- Use OIDC/workload identity for short-lived cloud credentials instead of stored keys.
- Staging and production environments, with approvals for production.
- Release strategies: rolling, blue/green, canary, feature flags; traffic splitting makes canaries easy.
- Prompt, model and setting changes are releases: version them and evaluate before release.
- Plan and practise rollbacks; keep database changes backwards-compatible.

#### Words to know
- **Continuous delivery (CD):** automatically releasing changes that pass CI.
- **OIDC federation:** exchanging a signed identity token for short-lived credentials.
- **Canary release:** sending a small share of traffic to a new version first.
- **Feature flag:** a switch that turns a feature on or off without deploying.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_04_03',
          section_id: 'sec_mlo_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of CI/CD.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_16',
              lesson_id: 'les_mlo_04_03',
              question: 'Why should ordinary unit tests fake the AI model call?',
              options: [
                'Because faking makes the model smarter',
                'Because real models cannot answer test questions at all',
                'So tests are fast, free and give the same result every run',
                'So the tests never need updating again',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_17',
              lesson_id: 'les_mlo_04_03',
              question: 'What does branch protection add to CI?',
              options: [
                'It stores the API key safely inside the repository',
                'It makes every build and test in the pipeline run faster',
                'It deploys every branch to production',
                'It requires the CI check to pass before changes can be merged',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_18',
              lesson_id: 'les_mlo_04_03',
              question: 'Why use OIDC (workload identity) to deploy from GitHub Actions?',
              options: [
                'It lets anyone deploy without permission',
                'It uses short-lived credentials instead of a stored key',
                'It makes the container image smaller and faster to deploy',
                'It removes the need for tests before a deployment',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_19',
              lesson_id: 'les_mlo_04_03',
              question: 'In a canary release, what happens?',
              options: [
                'A small share of traffic goes to the new version first',
                'The old version is deleted before the new one starts',
                'All users get the new version at once',
                'Only developers can use the app',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_20',
              lesson_id: 'les_mlo_04_03',
              question: 'Which change to an AI app should be treated as a release and evaluated first?',
              options: [
                'Switching the model or rewriting the system prompt',
                'Reading the logs',
                'Renaming a local folder on a laptop',
                'Changing a comment in a test file',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_05',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 5: Serving your own models',
      position: 6,
      lessons: [
        {
          id: 'les_mlo_05_01',
          section_id: 'sec_mlo_05',
          title: '5.1 Packaging and serving your own model',
          type: 'article',
          summary: 'Training with a pipeline, serving with validation and versions, library versions, batch vs online, larger models.',
          implementation_tip: 'Return the model version with every prediction.',
          content: `### Packaging and serving your own model

So far TripHelper calls a hosted model. Mei's team also trained a model that predicts booking cancellations. Now it needs to run as part of the service, reliably and reproducibly.

#### 1. Train with a pipeline, save one artifact

Bundle preprocessing and the model into a single **pipeline**, so the same steps run in training and in production:

\`\`\`python
# train.py
import joblib
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

df = pd.read_csv("data/bookings_2026q3.csv")
X = df[["lead_time_days", "nights", "price", "channel"]]
y = df["cancelled"]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y)

model = Pipeline([
    ("prep", ColumnTransformer(
        [("channel", OneHotEncoder(handle_unknown="ignore"), ["channel"])],
        remainder="passthrough")),
    ("clf", RandomForestClassifier(n_estimators=200, random_state=42)),
])
model.fit(X_train, y_train)

auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
print(f"Test AUC: {auc:.3f}")
joblib.dump(model, "models/cancel_v1.joblib")
\`\`\`

**handle_unknown="ignore"** matters in production: a new booking channel that wasn't in the training data won't crash the service.

#### 2. Serve it in the API

Load the model **once at startup**, validate inputs, and return the model version with every prediction:

\`\`\`python
import joblib
import pandas as pd

MODEL_VERSION = os.getenv("CANCEL_MODEL_VERSION", "cancel_v1")
cancel_model = joblib.load(f"models/{MODEL_VERSION}.joblib")


class Booking(BaseModel):
    lead_time_days: int = Field(ge=0, le=730)
    nights: int = Field(ge=1, le=60)
    price: float = Field(gt=0)
    channel: str = Field(max_length=30)


@app.post("/predict-cancellation")
def predict_cancellation(b: Booking):
    row = pd.DataFrame([b.model_dump()])
    p = float(cancel_model.predict_proba(row)[0, 1])
    return {"cancel_probability": round(p, 3), "model_version": MODEL_VERSION}
\`\`\`

#### 3. Important details

- **Same library versions:** a model saved with one version of scikit-learn may not load correctly with another. Pin versions in **uv.lock** and train and serve with the same lock file.
- **Only load model files you trust:** joblib and pickle files can run code when loaded.
- **Online vs batch:** an API serves one prediction at a time (online). If you need predictions for every booking each night, a **batch job** that writes results to a database is simpler and cheaper.
- **Portable formats:** for some models, exporting to a standard format such as ONNX lets you serve them with fast, language-independent runtimes.

#### 4. Serving larger models

Serving your own large language model or deep learning model is different: it usually needs **GPUs**, specialised serving software that batches requests efficiently (such as vLLM for language models), and careful capacity planning. Many teams use **managed inference endpoints** from cloud or model-hosting providers instead. Ask first whether a hosted API would do the job more cheaply.

> **Changes often (last checked December 2026).** Model-serving tools, formats and managed endpoints evolve quickly. For the current details, see [scikit-learn’s guide to model persistence](https://scikit-learn.org/stable/model_persistence.html).

#### 5. Mei replaces the mystery file

Mei retrains the model with the pipeline above, from a dated dataset in the team's storage, using the project's lock file. The AUC is close to the mystery file's, but now the team knows exactly how it was made. The API returns **model_version** with every prediction, so the support team can tell which model produced a surprising result.

#### Your turn

1. Train a small model with a scikit-learn pipeline (use any public dataset, or the course's example columns with invented data).
2. Save it with a version in the file name, and serve it from your API with input validation and the model version in the response.
3. Add a test for the endpoint using a tiny model trained in the test itself.
4. Decide whether your use case needs online predictions, batch predictions, or both.

> **Free route:** everything in this lesson runs on your laptop and on free-plan platforms; small scikit-learn models need no GPU.

#### Official pages to bookmark

- [scikit-learn: model persistence](https://scikit-learn.org/stable/model_persistence.html): including security warnings
- [scikit-learn: pipelines and composite estimators](https://scikit-learn.org/stable/modules/compose.html)
- [ONNX](https://onnx.ai)
- [vLLM documentation](https://docs.vllm.ai): serving large language models`,
          lecture_notes: `#### Key points
- Bundle preprocessing and the model in one pipeline; handle unknown categories.
- Load once at startup, validate inputs, return the model version.
- Train and serve with the same pinned library versions; only load trusted model files.
- Online (API) vs batch (scheduled job) predictions.
- Large models need GPUs and specialised serving, or managed endpoints; consider a hosted API first.

#### Words to know
- **Pipeline:** a chain of preprocessing steps and a model treated as one object.
- **Artifact:** a file produced by training, such as a saved model.
- **Online inference:** predictions on request, one at a time.
- **Batch inference:** predictions for many records on a schedule.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_05_02',
          section_id: 'sec_mlo_05',
          title: '5.2 Experiment tracking and the model registry',
          type: 'article',
          summary: 'Tracking runs with MLflow, registry versions and aliases, data versioning, reproducibility and model cards.',
          implementation_tip: 'Promote models by moving an alias, after evaluation.',
          content: `### Experiment tracking and the model registry

Which data trained the model in production? Which settings? How did it score compared with last month's? Without records, nobody knows. **Experiment tracking** and a **model registry** answer these questions.

#### 1. Experiment tracking

Every training run should record: the **code version** (commit), the **data version**, the **parameters**, the **metrics**, and the **model artifact**. MLflow is a widely used open-source tool for this:

\`\`\`python
import mlflow
import mlflow.sklearn

mlflow.set_tracking_uri("sqlite:///mlflow.db")   # a local database to start
mlflow.set_experiment("cancellation")

with mlflow.start_run():
    mlflow.log_params({"n_estimators": 200, "data": "bookings_2026q3.csv"})
    model.fit(X_train, y_train)
    auc = roc_auc_score(y_test, model.predict_proba(X_test)[:, 1])
    mlflow.log_metric("auc", auc)
    mlflow.sklearn.log_model(model, name="model",
                             registered_model_name="cancellation")
\`\`\`

Run **uv run mlflow ui --backend-store-uri sqlite:///mlflow.db** and open the browser view to compare runs side by side.

#### 2. The model registry

The registry stores **versions** of each named model and lets you mark which one is in use with an **alias** such as **champion** (production) or **challenger** (being tested). Your service then loads "the champion", not a file name:

\`\`\`python
model = mlflow.pyfunc.load_model("models:/cancellation@champion")
\`\`\`

Promoting a new model becomes a deliberate, recorded step: evaluate the challenger, compare it with the champion, then move the alias. Rolling back means moving the alias back.

> **Changes often (last checked December 2026).** MLflow’s APIs and model-registry features change between major versions (for example, how artifacts are named and how stages and aliases work). For the current details, see [the MLflow documentation](https://mlflow.org/docs/latest/).

#### 3. Versioning data

A model is only reproducible if you can get back the exact data. Options: store dated, read-only snapshots in cloud storage; record a hash of the data file with each run; or use a data versioning tool (such as DVC) that works alongside Git.

#### 4. Reproducibility checklist

- Code committed, and the commit recorded with the run.
- Dependencies locked.
- Data snapshot identified.
- Random seeds set.
- Parameters and metrics logged.
- Model registered with a version and a short description.

#### 5. Documenting models

Write a short **model card** for each production model: what it's for and not for, the training data, evaluation results (including for different groups of users where relevant), known limitations, and who owns it. It helps future you, your colleagues and anyone reviewing the system for risk.

#### 6. Mei's promotion process

Mei's team now trains every model through MLflow. A new model trained on more recent data becomes the **challenger**; it beats the champion's AUC and performs similarly for bookings from every region. After a week of shadow testing (making predictions without using them), they move the **champion** alias. The service picks it up on its next deployment, and the model card is updated.

#### Your turn

1. Track two training runs with different parameters in MLflow and compare them in the UI.
2. Register the better model and give it the **champion** alias.
3. Change your service to load the model by alias (or record the registry version in your image tag).
4. Write a half-page model card for it.

> **Free route:** MLflow is free and open source and runs locally; the free tiers of some cloud platforms can host a small tracking server.

#### Official pages to bookmark

- [MLflow documentation](https://mlflow.org/docs/latest/)
- [DVC: data version control](https://dvc.org)
- [Model Cards for Model Reporting (paper)](https://arxiv.org/abs/1810.03993)`,
          lecture_notes: `#### Key points
- Track every run: code version, data version, parameters, metrics and artifact.
- A model registry stores versions; aliases such as champion and challenger mark which is in use.
- Promote and roll back by moving aliases, after evaluation.
- Version data with snapshots, hashes or a data versioning tool.
- Reproducibility: commit, lock, data snapshot, seeds, logged parameters and metrics, registered model.
- Write a model card for each production model.

#### Words to know
- **Experiment tracking:** recording the inputs and results of training runs.
- **Model registry:** a store of model versions and their status.
- **Alias:** a named pointer to a model version, such as champion.
- **Shadow testing:** running a new model alongside the live one without using its results.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_05_03',
          section_id: 'sec_mlo_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of serving and tracking models.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_21',
              lesson_id: 'les_mlo_05_03',
              question: 'Why put preprocessing and the model into one scikit-learn pipeline?',
              options: [
                'So exactly the same steps run in training and in production',
                'Because scikit-learn cannot save models without one',
                'Because pipelines always give higher accuracy',
                'So the model file is encrypted',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_22',
              lesson_id: 'les_mlo_05_03',
              question: 'Why load a model once at startup rather than on every request?',
              options: [
                'Loading per request makes predictions more accurate',
                'Models can only be loaded once in their lifetime',
                'Loading is slow, so doing it per request wastes time and resources',
                'Startup loading hides the model from attackers',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_23',
              lesson_id: 'les_mlo_05_03',
              question: 'Why is it risky to load a joblib or pickle file from an unknown source?',
              options: [
                'It deletes your training data',
                'It will always be too large to load',
                'It changes your Python version',
                'Loading it can run arbitrary code',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_24',
              lesson_id: 'les_mlo_05_03',
              question: 'What does a model registry alias such as “champion” do?',
              options: [
                'Encrypts the model for storage',
                'Marks the model with the highest file size',
                'Names the developer who trained the model',
                'Points to the model version currently used in production',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_25',
              lesson_id: 'les_mlo_05_03',
              question: 'Which records are needed to reproduce a training run?',
              options: [
                'Only the name of the person who ran it',
                'Code, data and dependency versions, seeds and parameters',
                'Only the saved model file and its size on disk',
                'Only the final accuracy score and the date the model was trained',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_06',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 6: Running AI in production',
      position: 7,
      lessons: [
        {
          id: 'les_mlo_06_01',
          section_id: 'sec_mlo_06',
          title: '6.1 Monitoring, logging and evaluation',
          type: 'article',
          summary: 'Golden signals, AI-specific signals and drift, structured safe logging, and evaluations.',
          implementation_tip: 'Choose alert thresholds before problems happen.',
          content: `### Monitoring, logging and evaluation

A deployed service is never finished. You need to know, quickly, when it's slow, failing, expensive, or giving poor answers.

#### 1. The four golden signals

Site reliability engineering suggests watching four signals for any service:

| Signal | Question | Example for TripHelper |
|---|---|---|
| **Latency** | How long do requests take? | 95% of /ask requests finish in under 6 seconds |
| **Traffic** | How much demand is there? | Requests per minute |
| **Errors** | How many requests fail? | Share of 5xx responses |
| **Saturation** | How close to capacity? | Instances in use vs maximum; memory use |

Most cloud platforms show these automatically. Set **alerts** on the ones that matter, with thresholds chosen before problems occur.

#### 2. AI-specific signals

- **Tokens and cost** per request and per day.
- **Stop reasons:** a rise in "max_tokens" means answers are being cut off; a rise in "refusal" deserves a look.
- **Upstream errors and rate limits** from the model provider.
- **Quality:** user feedback (thumbs up/down), escalations to human agents, and regular evaluations.
- **For your own models: drift.** **Data drift** is when the inputs change (for example, more bookings from a new channel); **concept drift** is when the relationship between inputs and outcomes changes (for example, a new refund policy changes who cancels). Compare live input distributions with training data, and compare predictions with real outcomes when they arrive.

#### 3. Structured, safe logging

Log in a structured format (key-value or JSON), so logs can be searched and counted. Include a **request ID**, the endpoint, latency, status, model, token counts and model version. **Don't log** secrets, full prompts containing personal data, or payment details. If you need examples of real conversations for quality work, store them separately with consent, access controls and a retention limit.

#### 4. Evaluations

An **evaluation (eval)** is a fixed set of test inputs with a way to score the outputs: exact checks ("does the answer mention the 24-hour rule?"), rubric scoring by people, or scoring by another model against a written rubric. Run evals:

- before releasing any prompt or model change (Module 4);
- regularly in production, on samples of real (anonymised) questions;
- when users report problems, adding the failing case to the eval set.

\`\`\`python
# evals/run_eval.py (simplified)
import json
from app.main import ask, Question

cases = [json.loads(line) for line in open("evals/cases.jsonl")]
passed = 0
for c in cases:
    answer = ask(Question(text=c["question"])).answer.lower()
    ok = all(term in answer for term in c["must_mention"])
    passed += ok
    if not ok:
        print("FAIL:", c["question"])
print(f"{passed}/{len(cases)} passed")
\`\`\`

Real evals use richer scoring, but even simple checks catch many regressions.

> **Changes often (last checked December 2026).** Monitoring tools and model-provider usage dashboards add features regularly. For the current details, see [OpenTelemetry documentation (an open standard for traces, metrics and logs)](https://opentelemetry.io/docs/).

#### 5. Mei's dashboard

Mei builds a dashboard with the four golden signals, daily token cost, stop reasons and the thumbs-down rate. A month later, an alert fires: the cancellation model's average predicted probability has risen sharply. A new budget airline partner has added bookings with very short lead times, unlike anything in the training data. The team retrains on recent data and promotes a new champion.

#### Your turn

1. Add structured logging with a request ID, latency and (for AI calls) model, tokens and stop reason.
2. Find the golden-signal charts for your service on your platform, and create one alert.
3. Write ten evaluation cases for your app and run them against the real model or, in the Free route, against your mock.
4. For your own model, write down how you would detect data drift and concept drift.

#### Official pages to bookmark

- [Google SRE book: monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/): the four golden signals
- [OpenTelemetry documentation](https://opentelemetry.io/docs/)
- [Claude API: define success criteria and build evaluations](https://platform.claude.com/docs/en/test-and-evaluate/develop-tests)
- [Evidently: open-source ML monitoring](https://www.evidentlyai.com): drift detection examples`,
          lecture_notes: `#### Key points
- Golden signals: latency, traffic, errors, saturation; set alerts in advance.
- AI signals: tokens and cost, stop reasons, upstream errors, quality feedback, and drift for your own models.
- Structured logs with request IDs; never log secrets or personal data.
- Evals: fixed cases with scoring; run before releases, regularly in production, and after reported problems.

#### Words to know
- **Golden signals:** latency, traffic, errors and saturation.
- **Data drift:** live inputs differ from training data.
- **Concept drift:** the relationship between inputs and outcomes changes.
- **Evaluation (eval):** a repeatable test of output quality.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_06_02',
          section_id: 'sec_mlo_06',
          title: '6.2 Cost, scaling, reliability and security',
          type: 'article',
          summary: 'Cost controls, scaling and rate limits, retries and graceful degradation, and securing an AI API.',
          implementation_tip: 'Never expose a paid AI endpoint without authentication and rate limits.',
          content: `### Cost, scaling, reliability and security

The final pieces of running AI in production: keeping costs predictable, handling load and failures gracefully, and keeping attackers out.

#### 1. Controlling cost

- **Measure cost per request** from token counts and your provider's pricing page.
- **Cap output** with a sensible **max_tokens**, and keep prompts concise.
- **Use prompt caching** for long, repeated instructions or documents, where the provider supports it.
- **Use batch processing** for work that doesn't need an instant answer (such as nightly summaries): providers often price it lower.
- **Choose the right model** for each task by testing; don't assume the biggest is always needed, or that the smallest is good enough.
- **Set limits** at every level: maximum instances, API spending limits, per-user quotas, and budget alerts.

#### 2. Scaling

Serverless platforms add instances as traffic grows. Tune **concurrency** (requests per instance), **minimum instances** (to avoid cold starts at a cost) and **maximum instances** (to cap cost and protect downstream services). Remember your model provider has **rate limits** too: scaling your service doesn't raise them. For high volumes, request higher limits or queue work.

#### 3. Reliability

- **Timeouts** on every external call.
- **Retries with exponential backoff** for temporary errors (the official SDKs do this by default, and respect "retry-after" on rate-limit responses). Don't retry errors that won't change, such as invalid requests.
- **Graceful degradation:** if the model is unavailable, show a helpful message, fall back to a simpler answer, or offer a human contact.
- **Long tasks:** move them to background jobs or queues rather than holding a web request open.
- **Multiple regions** for critical services, if the cost is justified.

#### 4. Securing an AI API

A public AI endpoint is an open wallet. Protect it:

1. **Authenticate callers:** require sign-in or an API key for your own users; don't expose a paid endpoint anonymously.
2. **Rate-limit per user** to stop abuse and runaway costs.
3. **Least privilege:** the service's identity gets only the permissions it needs (for example, read one secret).
4. **Rotate secrets** periodically and immediately after any suspected leak.
5. **Validate and limit inputs;** restrict CORS to your own website's origin.
6. **Treat model output as untrusted:** don't execute it, and escape it before showing it in a web page.
7. **Know the LLM-specific risks:** prompt injection, sensitive information disclosure, excessive agency (tools with too much power) and unbounded consumption appear in the OWASP Top 10 for LLM applications.
8. **Keep dependencies and images patched,** with automated update tools and scans.

> **Changes often (last checked December 2026).** Rate limits, prices, caching and batch features differ by provider and change often. For the current details, see [the Claude API rate limits page (as one example)](https://platform.claude.com/docs/en/api/rate-limits).

#### 5. Mei hardens TripHelper

Mei adds sign-in through the company website, so only customers with bookings can use the assistant, plus a limit of 30 questions per customer per hour. Long system instructions now use prompt caching, cutting input costs on most requests. A nightly batch job summarises the day's conversations for the support team at a lower price. Her manager's question from Module 3 has an answer.

#### Your turn

1. Estimate the cost of 1,000 requests to your app from your logged token counts and the provider's pricing page.
2. List three changes that would reduce cost without lowering quality, and test one.
3. Add authentication (even a simple API-key header for testing) and a per-user rate limit to your API.
4. Check your service against the eight security points and fix the most important gap.

#### Official pages to bookmark

- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [Claude API: rate limits](https://platform.claude.com/docs/en/api/rate-limits)
- [Claude API: prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Claude API: batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [Cloud Run: concurrency](https://cloud.google.com/run/docs/about-concurrency)`,
          lecture_notes: `#### Key points
- Cost: measure per request, cap output, cache prompts, batch non-urgent work, choose models by testing, set limits everywhere.
- Scaling: tune concurrency and minimum and maximum instances; provider rate limits don't scale with you.
- Reliability: timeouts, retries with backoff (not for permanent errors), graceful degradation, background jobs.
- Security: authenticate, rate-limit per user, least privilege, rotate secrets, validate inputs, treat output as untrusted, know OWASP LLM risks, patch.

#### Words to know
- **Exponential backoff:** waiting longer after each failed retry.
- **Graceful degradation:** still giving a useful response when part of the system fails.
- **Least privilege:** granting only the permissions needed.
- **Rate limit:** a cap on how many requests are allowed in a period.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_06_03',
          section_id: 'sec_mlo_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of running AI in production.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_mlo_26',
              lesson_id: 'les_mlo_06_03',
              question: 'Which is one of the four golden signals?',
              options: [
                'Latency',
                'The number of developers on the team',
                'The colour of the dashboard',
                'The size of the README file',
              ],
              position: 1,
            },
            {
              id: 'q_mlo_27',
              lesson_id: 'les_mlo_06_03',
              question: 'A rise in the “max_tokens” stop reason suggests what?',
              options: [
                'The API key has expired',
                'Prompt caching is working',
                'The service is getting fewer requests than usual',
                'Answers are being cut off before they finish',
              ],
              position: 2,
            },
            {
              id: 'q_mlo_28',
              lesson_id: 'les_mlo_06_03',
              question: 'What is concept drift?',
              options: [
                'The team gradually changing its coding style over the years',
                'The cloud provider renaming a service',
                'The relationship between inputs and outcomes changes over time',
                'A model file being moved to a new folder on the server',
              ],
              position: 3,
            },
            {
              id: 'q_mlo_29',
              lesson_id: 'les_mlo_06_03',
              question: 'Which errors should an app retry with backoff?',
              options: [
                'Every error, forever, without waiting',
                'No errors at all, ever',
                'Invalid requests that will fail the same way every time',
                'Temporary errors such as rate limits or brief outages',
              ],
              position: 4,
            },
            {
              id: 'q_mlo_30',
              lesson_id: 'les_mlo_06_03',
              question: 'What is the most important first step to protect a public AI endpoint from runaway costs?',
              options: [
                'Turn off logging so attackers can’t see it',
                'Require authentication and set per-user rate limits',
                'Use a larger model so answers are faster',
                'Make the endpoint’s URL longer and harder to guess',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_mlo_07',
      course_id: 'crs_ai_cloud_deploy_28',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_mlo_07_01',
          section_id: 'sec_mlo_07',
          title: '7.1 Capstone: deploy an AI service end to end',
          type: 'article',
          summary: 'Deploy a complete AI service with containers, CI/CD, optional model registry, monitoring, cost controls, security and a runbook.',
          implementation_tip: 'Write the runbook as if someone else will be on call.',
          content: `### Capstone: deploy an AI service end to end

Bring everything together by deploying a complete AI service: your own app, an app from an earlier course, or TripHelper with its cancellation model.

#### 1. Requirements

1. **Production-ready app:** configuration from the environment, no secrets in code, validation, health check, timeouts, error handling, stop-reason handling and safe logging (Module 1).
2. **Container:** multi-stage, non-root image with .dockerignore, tagged with the commit SHA, scanned (Module 2).
3. **Cloud deployment:** a chosen platform and region with a justification, secrets from a secret manager, a maximum-instances limit and a budget alert (Module 3).
4. **CI:** tests that fake the model, lint and Docker build on every pull request; protected main branch (Module 4).
5. **CD:** automatic deployment from main, with a staging environment or approval step, and a documented rollback (Module 4).
6. **Your own model (optional but recommended):** a pipeline trained and tracked in MLflow, registered with an alias, served with its version, with a model card (Module 5).
7. **Operations:** structured logs, golden-signal alerts, AI-specific signals, and an eval set of at least 15 cases (Module 6).
8. **Cost and security:** cost per 1,000 requests, authentication, per-user rate limiting and a security checklist (Module 6).
9. **Runbook:** a one-page guide for whoever is on call: how to check health, read logs, roll back, rotate the key and contact the model provider.
10. **Reflection** (200–300 words): what was hardest, what you'd do differently, and what you'd add next.

> **Free route:** use mock mode for the AI calls, a free-plan platform for hosting, free GitHub Actions minutes, and MLflow locally. Every requirement can be met without spending money.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **App** | Configured, validated, resilient and safe to log |
| **Container** | Small, non-root, versioned, scanned |
| **Deployment** | Justified choice; secrets managed; limits and budget set |
| **Automation** | CI gates merges; CD deploys safely with a tested rollback |
| **Models** | Reproducible, registered, versioned and documented |
| **Operations** | Meaningful alerts, AI signals and a working eval |
| **Cost and security** | Estimated cost; authenticated and rate-limited; least privilege |
| **Runbook** | Someone else could operate the service with it |

#### 3. Share it (optional)

Share your architecture diagram or runbook (never secrets or URLs to paid endpoints) in the lesson's **Q&A** tab and review another learner's.

#### Your turn

Complete the deployment and documents. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: production-ready app, container, cloud deployment, CI, CD, own model (recommended), operations, cost and security, runbook, reflection.
- Mock mode and free plans make every requirement achievable at no cost.
- Never share secrets or paid endpoint URLs.

#### Your checklist
- App, container and deployment.
- CI, CD and a tested rollback.
- Model tracking and registry (recommended).
- Monitoring, evals, cost, security and runbook.
- Reflection.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_mlo_07_02',
          section_id: 'sec_mlo_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: From laptop to cloud.** Production differs in users, recovery, secrets, consistency, visibility and cost. Hosted-API apps vs serving your own models. MLOps adds data and model versioning, tracking, evaluation and drift monitoring. Serverless containers suit most AI APIs. Configuration in the environment; secrets in a secret manager; lock dependencies; validation, health checks, timeouts, errors, stop reasons, safe logs.

**Module 2: Containers.** Images, containers, layers and registries. Dependencies before code for caching; listen on 0.0.0.0 and PORT; .dockerignore. Multi-stage, slim, non-root, scanned images; no secrets in images; tag with commit SHAs.

**Module 3: Deploying.** Choose by traffic, compute, request length, data location, skills and cost. Scale to zero, concurrency, revisions, cold starts. Budgets warn; limits cap. Secrets injected at run time; revisions for rollback.

**Module 4: CI/CD.** Fake the model in unit tests; lint, test and build on every pull request; branch protection. OIDC for short-lived credentials; environments and approvals; rolling, blue/green, canary and feature flags. Prompts and models are releases: evaluate first. Practise rollbacks.

**Module 5: Your own models.** Pipelines; load once; validate; return the version; pin libraries; trust only known model files; online vs batch. Track runs; register versions; champion and challenger aliases; version data; model cards.

**Module 6: Production.** Golden signals and AI signals; data and concept drift; structured, safe logs; evals. Cost controls; scaling and rate limits; retries with backoff for transient errors; graceful degradation; authentication, rate limits, least privilege, OWASP LLM risks.

#### 2. Ten questions to test yourself

1. Name the eight parts of a deployed AI service.
2. Why must secrets never be in code or images, and what do you do if one leaks?
3. Why order Dockerfile steps with dependencies before code?
4. Name three ways to make a container image production-ready.
5. What is the difference between a budget alert and a maximum-instances limit?
6. Why should unit tests fake the model?
7. Explain a canary release and when you'd use one.
8. What does a model registry alias do?
9. Name the four golden signals and two AI-specific signals.
10. Name five ways to secure a public AI endpoint.

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: reproducibility, least privilege, small reversible changes, measure before and after, and limits that actually cap risk.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow the official documentation** for your platform, Docker and the model provider; commands and features change.
- **Practise:** deploy something small every month.
- **Next steps at ReactJav:** [RAG: Chat with Your Documents](/courses/rag-chat-with-your-documents), [Build Your Own AI Agent](/courses/build-your-own-ai-agent) and [Computer Vision Essentials](/courses/computer-vision-essentials).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: production readiness; containers; deployment; CI/CD; own models and registry; monitoring, cost, scaling and security.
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
