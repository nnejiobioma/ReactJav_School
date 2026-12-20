import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Running and Fine-Tuning Open Models. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const OPEN_MODELS_COURSE: Course = {
  id: 'crs_open_models_41',
  instructor_id: 'usr_instructor_001',
  title: 'Running and Fine-Tuning Open Models',
  slug: 'running-and-fine-tuning-open-models',
  description: 'Run open-weight language models on your own computer or server, and adapt them to your tasks. Learn to read model cards and licences, estimate memory and choose quantised formats, run models locally, use Hugging Face Transformers, prepare instruction data, fine-tune efficiently with LoRA and QLoRA, evaluate fairly against a baseline, and serve models with an API. Covers privacy, security of model files, safety and responsible release. For developers and data practitioners in any country. Free routes throughout, including free notebook GPUs. Ends with a fine-tuning project plan and a 30-question final test.',
  category: 'Large Language Models',
  track: 'Large Language Models',
  level: 'Advanced',
  outcome_hook: 'Run, adapt and serve open models with clear evidence that your changes help.',
  duration_weeks: 5,
  weekly_hours: '4 hrs/week',
  skills: [
    'Open Model Selection',
    'Licences and Model Cards',
    'Quantisation and Memory',
    'Local Inference',
    'Hugging Face Transformers',
    'Dataset Preparation',
    'LoRA and QLoRA Fine-Tuning',
    'Model Evaluation and Serving',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 54.99,
  thumbnail_url: '/course-covers/running-and-fine-tuning-open-models.svg',
  is_published: true,
  created_at: '2026-12-22T13:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_open_models_41',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_opm_00',
      course_id: 'crs_open_models_41',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_opm_00_00',
          section_id: 'sec_opm_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set up Python, a free Hugging Face account and a free notebook GPU before Module 1.',
          content: `### Welcome to Running and Fine-Tuning Open Models

**Open-weight models** are language models whose trained weights you can download and run yourself. They let you keep data on your own machines, work offline, control costs at scale, and adapt a model to your own task or style through **fine-tuning**.

They also come with responsibility: you choose the model, check its licence, provide the hardware, keep it secure, test it, and decide how it's used. This course teaches you to do all of that with evidence, not guesswork.

It's for **developers and data practitioners** comfortable with Python and the command line, in any country. You don't need your own GPU: free notebook GPUs and small models are enough for every exercise.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

> **Not legal, tax or financial advice.** This course explains general ideas so you can ask better questions. Laws and rules differ by country and change over time. For a decision that matters, check the official source linked in the lesson or ask a qualified professional.

![The open model journey: choose a model and licence, run it locally, measure a baseline, fine-tune with LoRA, evaluate against the baseline, and serve it.](/lesson-images/open-models/journey.svg)

#### 1. What you'll be able to do by the end

- Choose an open model by task, size, language and licence, and read its model card.
- Estimate memory needs and choose quantised formats.
- Run models locally and call them from code.
- Decide when fine-tuning is the right tool (and when prompting or retrieval is better).
- Prepare instruction datasets and fine-tune with LoRA or QLoRA.
- Evaluate fine-tuned models fairly and serve them through an API.
- Handle privacy, model file security, safety and licensing responsibly.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. Python, the command line and basic machine learning ideas |
| **Length** | About 18 hours: 5 weeks at about 4 hours a week |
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

**About model names.** New open models appear every month, so this course uses placeholders like \`<model-id>\` instead of naming specific versions. Pick current models from the Hugging Face Hub or your runtime's library, and check their licences.

**A running example.** You'll follow *Kofi*, a developer at *Savanna Legal Aid*, a made-up nonprofit in Nairobi that wants a private assistant to summarise case notes in English and Swahili without sending data to outside services. You'll also meet *Ingrid*, a data scientist at a made-up logistics company in Oslo fine-tuning a small model to turn delivery emails into structured records.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Foundations** | The open model landscape; licences and model cards | About 2 hours |
| **2. Running models** | Hardware, memory and quantisation; running models locally | About 2 hours 30 minutes |
| **3. Working in code** | Hugging Face Transformers; when to fine-tune | About 2 hours 30 minutes |
| **4. Fine-tuning** | Preparing datasets; LoRA and QLoRA in practice | About 3 hours 30 minutes |
| **5. Evaluation and serving** | Evaluating fine-tuned models; serving and scaling | About 2 hours 30 minutes |
| **6. Responsibility** | Privacy and security; safety, bias and release | About 2 hours |
| **7. Capstone and final test** | A fine-tuning project plan, then revision | About 2 hours 30 minutes |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Modules 1 and 2 (first lesson) | 4 hours |
| **Week 2** | Module 2 (second lesson) and Module 3 | 4 hours |
| **Week 3** | Module 4 | 4 hours |
| **Week 4** | Modules 5 and 6 | 4 hours |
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

- **A computer** with 8 GB of memory or more for small local models.
- **Python 3** and a terminal.
- **A free notebook GPU** (such as Google Colab or Kaggle notebooks) for fine-tuning exercises, or your own GPU.
- A free **Hugging Face account** to download some models and datasets.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

**Golden rules for this whole course:** read the licence before you build; measure a baseline before you fine-tune; keep test data separate from training data; load model files only in safe formats from trusted sources; and never train on personal data without a lawful basis and permission.

#### 6. Related ReactJav courses

- [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals): evaluation in depth.
- [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming): securing AI systems.
- [Build Your Own AI Agent](/courses/build-your-own-ai-agent): putting models to work with tools.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- For developers and data practitioners comfortable with Python, in any country; no GPU needed thanks to free notebooks.
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 18 hours in total.
- Placeholders like \`<model-id>\` are used because model versions change monthly.
- Golden rules: read licences; baseline first; separate test data; safe model files; lawful data.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Install Python and create a free Hugging Face account.
- Open a free notebook with a GPU and check it runs.
- Pick a task you'd like a small model to do better.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_opm_00_01',
          section_id: 'sec_opm_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_pre_1',
              lesson_id: 'les_opm_00_01',
              question: 'What makes a model “open-weight”?',
              options: [
                'It has no licence terms of any kind',
                'Its training data is always fully published',
                'It can be used only through a company’s website',
                'Its trained weights can be downloaded and run',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_opm_pre_2',
              lesson_id: 'les_opm_00_01',
              question: 'Where should you check what you may do with a model?',
              options: [
                'Its licence and model card',
                'The size of the model file on disk',
                'A social media post about the model',
                'The number of downloads it has had',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_opm_pre_3',
              lesson_id: 'les_opm_00_01',
              question: 'What does quantisation do?',
              options: [
                'Removes the need for any GPU or CPU',
                'Translates the model into another language',
                'Stores weights with fewer bits to save memory',
                'Adds new knowledge to the model from documents',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_opm_pre_4',
              lesson_id: 'les_opm_00_01',
              question: 'Roughly how much memory do 7 billion parameters need at 16-bit precision?',
              options: [
                'About 70 GB',
                'About 14 GB',
                'About 1 GB',
                'About 700 GB',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_opm_pre_5',
              lesson_id: 'les_opm_00_01',
              question: 'Which is often better than fine-tuning for answering questions about changing documents?',
              options: [
                'Using a larger font in the prompt',
                'Training a new model from scratch every single week',
                'Retrieval: giving the model relevant documents',
                'Removing the system prompt',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_opm_pre_6',
              lesson_id: 'les_opm_00_01',
              question: 'What does LoRA train?',
              options: [
                'Only the tokenizer’s vocabulary',
                'Small added matrices, keeping the original weights frozen',
                'Every weight in the model from scratch',
                'The GPU drivers on the machine',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_opm_pre_7',
              lesson_id: 'les_opm_00_01',
              question: 'Why keep a test set separate from training data?',
              options: [
                'To make training finish faster',
                'So the licence does not apply to it',
                'Because test data is always lower quality',
                'To measure performance on examples the model hasn’t seen',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_opm_pre_8',
              lesson_id: 'les_opm_00_01',
              question: 'Why prefer safetensors files over pickle-based files?',
              options: [
                'They can’t run hidden code when loaded',
                'They are the only format GPUs can read',
                'They remove the need for a licence',
                'They always make models more accurate',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_01',
      course_id: 'crs_open_models_41',
      title: 'Module 1: Foundations',
      position: 2,
      lessons: [
        {
          id: 'les_opm_01_01',
          section_id: 'sec_opm_01',
          title: '1.1 The open model landscape',
          type: 'article',
          summary: 'Open-weight and open-source AI, benefits, trade-offs, families, sizes and finding models.',
          implementation_tip: 'Start with the smallest model that might work.',
          content: `### The open model landscape

There are thousands of open models, from tiny ones that run on a phone to very large ones that need several GPUs. Knowing the landscape helps you choose well.

#### 1. Open-weight, open-source and closed

- **Closed models** are used through an API or app; you can't download the weights.
- **Open-weight models** publish weights for download, usually under a licence with conditions.
- **Open-source AI**, as defined by the Open Source Initiative, goes further: weights, code and enough information about training data for others to study and rebuild the system, under terms that allow use, study, modification and sharing. Few models meet the full definition.

![A spectrum of openness: closed API models, open-weight models with use restrictions, open-weight models with permissive licences, and fully open-source AI with data information and code.](/lesson-images/open-models/openness.svg)

#### 2. Why choose open models

- **Privacy and control:** data stays on your machines.
- **Offline and edge use:** no internet needed.
- **Customisation:** fine-tune for your task, style or language.
- **Cost at scale:** for steady, high volumes, self-hosting can cost less (but includes hardware and staff time).
- **Transparency:** you can inspect and test the exact model you deploy.

#### 3. Trade-offs

The strongest closed models are often more capable, especially at complex reasoning. Self-hosting brings **operational work**: hardware, updates, security, monitoring. Many teams use both: closed models for hard tasks, open models for private, high-volume or offline ones.

![Comparison of hosted closed models and self-hosted open models: hosted gives top capability and no hardware; self-hosted gives control, privacy, offline use and customisation but needs operations.](/lesson-images/open-models/open-vs-closed.svg)

#### 4. Model families and sizes

Open models come in **families** with several sizes (for example 1B, 8B and 70B parameters), and variants: **base** models (predict text), **instruct** or **chat** models (follow instructions), and specialist models (code, embeddings, vision, speech). Start with the **smallest instruct model** that might work, then move up only if needed.

#### 5. Finding models

The Hugging Face Hub hosts most open models, with model cards, files and community discussion. Runtimes such as Ollama also have curated libraries. Public **leaderboards** give rough comparisons, but test on your own task.

![A static table of model size classes: around 1 billion parameters for phones and simple tasks, 7 to 9 billion for laptops and general tasks, 30 billion and up for workstations and harder tasks, 70 billion and up for servers.](/lesson-images/open-models/size-ladder.svg)

> **Changes often (last checked December 2026).** New open models and families are released every month; leaderboards change constantly. For the current details, see [the Hugging Face Hub documentation and the OSI open-source AI definition](https://huggingface.co/docs/hub/).

#### 6. Kofi's shortlist

Kofi needs Swahili and English, privacy, and a modest budget. He shortlists three instruct models around 8B parameters that list Swahili support, with permissive licences, and plans to test each on 30 anonymised case notes.

#### Your turn

1. Choose a task and decide whether open, closed or both suit it, with reasons.
2. Shortlist three open models from the Hub that fit your task, size and language.
3. Note each model's family, size, variant and licence.
4. Write three tests you'll use to compare them.

> **Free route:** browsing the Hugging Face Hub and model cards is free.

#### Official pages to bookmark

- [Hugging Face Hub documentation](https://huggingface.co/docs/hub/)
- [Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)
- [Ollama (open-source local runtime)](https://github.com/ollama/ollama)`,
          lecture_notes: `#### Key points
- Closed, open-weight and open-source AI differ; few models are fully open source.
- Open models give privacy, offline use, customisation, cost control at scale and transparency.
- Trade-offs: capability gaps and operational work; many teams use both.
- Families come in sizes and variants; start with the smallest instruct model that might work.

#### Words to know
- **Open-weight model:** a model whose weights you can download.
- **Parameters:** the numbers a model learns; size is often given in billions (B).
- **Base / instruct model:** text predictor vs instruction follower.
- **Leaderboard:** a public ranking on benchmark tests.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_opm_01_02',
          section_id: 'sec_opm_01',
          title: '1.2 Licences and model cards',
          type: 'article',
          summary: 'Kinds of licence, model and dataset cards, and keeping records.',
          implementation_tip: 'Read the licence before you build.',
          content: `### Licences and model cards

Before you build on a model, find out what you're allowed to do with it and what it was built for. Licences and model cards answer those questions.

#### 1. Kinds of licence

- **Permissive open licences** (such as Apache 2.0 or MIT): broad use, modification and redistribution, with attribution.
- **Custom community licences:** allow many uses but may add **acceptable use policies**, limits for very large companies, naming rules for derived models, or attribution requirements.
- **Non-commercial or research-only licences:** forbid commercial use.

Licences may also cover **outputs** and **fine-tuned derivatives**. Read the actual licence text, not a summary, and ask a legal adviser for commercial projects.

![A licence check flow: find the licence file, check commercial use, check acceptable use rules, check derivative and naming rules, check attribution, and record the decision.](/lesson-images/open-models/licence-check.svg)

#### 2. Model cards

A **model card** is the model's documentation. Look for:

- **Intended uses** and out-of-scope uses.
- **Training data** summary, languages and cut-off.
- **Evaluation results** and on which benchmarks.
- **Limitations, biases and risks.**
- **Prompt format** (chat template) and recommended settings.
- **Licence** and citation.

Missing or vague cards are a warning sign.

![A static model card summary: model, licence, languages, intended uses, out-of-scope uses, known limitations, and chat template, with a missing evaluation section flagged.](/lesson-images/open-models/model-card.svg)

#### 3. Datasets have licences too

Datasets on the Hub also have **dataset cards** and licences. Training on data you don't have rights to can break licences, copyright or privacy law, and the fine-tuned model may inherit restrictions.

#### 4. Keep a record

For each model and dataset you use, record the name, version (commit hash), licence, link, and the decision you made. This helps with audits, updates and questions later.

> **Changes often (last checked December 2026).** Model licences are updated, and new licence types appear regularly. For the current details, see [the Hugging Face model card documentation and each model’s licence file](https://huggingface.co/docs/hub/model-cards).

#### 5. Ingrid's licence surprise

Ingrid's best-scoring candidate has a non-commercial licence. Her company is commercial, so she drops it and uses the second-best model under Apache 2.0, after confirming with her legal team. Her record shows why.

#### Your turn

1. Read the licence of each shortlisted model and record commercial use, restrictions and attribution.
2. Read each model card and note intended uses, limitations and chat template.
3. Find one dataset for your task and check its licence.
4. Start a model and data record for your project.

> **Free route:** licences and model cards are free to read on the Hub.

#### Official pages to bookmark

- [Hugging Face: model cards](https://huggingface.co/docs/hub/model-cards)
- [Hugging Face Hub documentation](https://huggingface.co/docs/hub/)
- [Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)`,
          lecture_notes: `#### Key points
- Licences range from permissive to custom community to non-commercial; read the actual text.
- Licences can cover outputs and fine-tuned derivatives.
- Model cards: intended uses, training data, evaluations, limitations, chat template, licence.
- Datasets have licences and cards too.
- Record model, version, licence and decisions.

#### Words to know
- **Model card:** documentation describing a model.
- **Acceptable use policy:** rules on how a model may be used.
- **Derivative:** a model created by modifying another, such as by fine-tuning.
- **Commit hash:** an exact version identifier.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_01_03',
          section_id: 'sec_opm_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of open model foundations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_01',
              lesson_id: 'les_opm_01_03',
              question: 'What does the Open Source AI Definition require beyond downloadable weights?',
              options: [
                'Only a permissive licence for the published weights',
                'A public leaderboard score above a set threshold',
                'Code and enough training data information to study and rebuild',
                'Approval from a national AI regulator',
              ],
              position: 1,
            },
            {
              id: 'q_opm_02',
              lesson_id: 'les_opm_01_03',
              question: 'Which is a key benefit of self-hosting an open model?',
              options: [
                'Data stays on your own machines',
                'It is always more capable than every closed model',
                'It never needs testing before use',
                'It needs no hardware, updates or security work',
              ],
              position: 2,
            },
            {
              id: 'q_opm_03',
              lesson_id: 'les_opm_01_03',
              question: 'Which model should you usually try first?',
              options: [
                'The smallest instruct model that might work',
                'The model with the most social media posts',
                'The largest base model you can download',
                'Whichever model has the newest release date',
              ],
              position: 3,
            },
            {
              id: 'q_opm_04',
              lesson_id: 'les_opm_01_03',
              question: 'A model’s licence forbids commercial use. Your company is commercial. What should you do?',
              options: [
                'Use it as long as you don’t tell anyone',
                'Use it anyway if you fine-tune it first',
                'Use it if you remove the licence file',
                'Choose a different model with a suitable licence',
              ],
              position: 4,
            },
            {
              id: 'q_opm_05',
              lesson_id: 'les_opm_01_03',
              question: 'What should you record for each model you use?',
              options: [
                'Only the name and download size',
                'Name, version, licence, link and your decision',
                'Only the leaderboard rank',
                'Nothing, since the Hub keeps records',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_02',
      course_id: 'crs_open_models_41',
      title: 'Module 2: Running models',
      position: 3,
      lessons: [
        {
          id: 'les_opm_02_01',
          section_id: 'sec_opm_02',
          title: '2.1 Hardware, memory and quantisation',
          type: 'article',
          summary: 'Memory estimates, the KV cache, where models run, quantisation formats and speed.',
          implementation_tip: 'Estimate memory before you download.',
          content: `### Hardware, memory and quantisation

The most common question with open models is "Will it fit?". A quick memory estimate and the right quantised format answer it.

#### 1. Estimating memory for running a model

Weights need roughly **parameters × bytes per parameter**:

| Precision | Bytes per parameter | 8B model weights |
|---|---|---|
| 16-bit (FP16/BF16) | 2 | about 16 GB |
| 8-bit | 1 | about 8 GB |
| 4-bit | about 0.5 | about 4 to 5 GB |

Add room for the **KV cache** (memory that grows with context length and the number of simultaneous requests) and runtime overhead: often 10–30% more, and much more for long contexts or many users.

![A bar chart of approximate weight memory for an 8 billion parameter model: 16-bit about 16 GB, 8-bit about 8 GB, 4-bit about 4.5 GB.](/lesson-images/open-models/memory-bars.svg)

#### 2. Where models run

- **GPU memory (VRAM)** gives the best speed.
- **Apple silicon** shares memory between CPU and GPU, so laptops with lots of memory can run larger models.
- **CPU only** works for small or quantised models, more slowly.
- **Split** placement: runtimes can put some layers on the GPU and the rest on the CPU.

#### 3. Quantisation

**Quantisation** stores weights with fewer bits. 8-bit is usually close to full quality; 4-bit saves much more memory with a small, task-dependent quality loss; lower than 4 bits often hurts noticeably. Common formats:

- **GGUF:** used by llama.cpp and tools built on it (such as Ollama); offers many quantisation levels, labelled like Q4 or Q8 variants.
- **GPU-oriented formats** (such as AWQ or GPTQ) for fast GPU serving.
- **On-the-fly quantisation** with libraries like bitsandbytes when loading in Transformers.

![A static comparison table of quantisation levels: 16-bit best quality and largest; 8-bit near full quality; 4-bit small quality loss and a quarter of the memory; 3-bit and below noticeable loss.](/lesson-images/open-models/quant-trade.svg)

#### 4. Speed

Speed is measured as **time to first token** and **tokens per second**. Memory bandwidth matters a lot for generation speed. Batch processing many requests together (on a server) raises total throughput.

> **Changes often (last checked December 2026).** Quantisation formats, hardware and runtime support change quickly. For the current details, see [the llama.cpp repository and the Transformers quantisation documentation](https://github.com/ggml-org/llama.cpp).

#### 5. Kofi's estimate

Kofi's office server has a GPU with 16 GB of memory. An 8B model at 16-bit won't fit with room for context; a 4-bit version fits comfortably. He tests both the 4-bit and 8-bit versions (the 8-bit one partly on the CPU) and finds the 4-bit summaries almost identical for his task.

#### Your turn

1. Estimate memory for your shortlisted models at 16-bit, 8-bit and 4-bit.
2. Check your available memory (GPU, unified or system).
3. Decide which precision to try first.
4. Plan a quality comparison between two precisions on 20 examples.

> **Free route:** free notebook GPUs and your own laptop are enough for small models.

#### Official pages to bookmark

- [llama.cpp repository](https://github.com/ggml-org/llama.cpp)
- [Hugging Face Transformers documentation](https://huggingface.co/docs/transformers)
- [Ollama repository](https://github.com/ollama/ollama)`,
          lecture_notes: `#### Key points
- Weight memory ≈ parameters × bytes per parameter (2 for 16-bit, 1 for 8-bit, about 0.5 for 4-bit).
- Add room for the KV cache, which grows with context and users.
- GPUs, Apple silicon, CPUs and split placement all work, at different speeds.
- 8-bit is near full quality; 4-bit saves more with small loss; test on your task.
- GGUF for llama.cpp-based tools; GPU formats for serving; on-the-fly quantisation in Transformers.

#### Words to know
- **VRAM:** GPU memory.
- **KV cache:** stored attention data that grows with context length.
- **Quantisation:** storing weights with fewer bits.
- **GGUF:** a model file format used by llama.cpp.`,
          duration_seconds: 3900,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_02_02',
          section_id: 'sec_opm_02',
          title: '2.2 Running models locally',
          type: 'article',
          summary: 'Local runtimes, calling local APIs, settings, security and baselines.',
          implementation_tip: 'Save baseline outputs before changing anything.',
          content: `### Running models locally

You can have an open model answering questions on your own computer in minutes. This lesson shows two common routes and how to call a local model from code.

#### 1. Route one: a local runtime

Tools like **Ollama** (built on llama.cpp) download, manage and run quantised models with simple commands:

\`\`\`bash
# install from the official site, then:
ollama pull <model>          # download a model from the library
ollama run <model>           # chat in the terminal
ollama list                  # see downloaded models
\`\`\`

It also runs a local server you can call from code. Other options include llama.cpp directly and desktop apps that wrap these engines.

![The local stack: a model file, a runtime engine, a local API server, and your apps calling it.](/lesson-images/open-models/local-stack.svg)

#### 2. Calling a local model from code

Many local runtimes offer an **OpenAI-compatible** or similar HTTP API. With Ollama's own API:

\`\`\`python
import requests

resp = requests.post(
    "http://localhost:11434/api/chat",
    json={
        "model": "<model>",
        "messages": [{"role": "user", "content": "Summarise in two sentences: ..."}],
        "stream": False,
    },
    timeout=120,
)
print(resp.json()["message"]["content"])
\`\`\`

Check your runtime's documentation for the current API shape, as these change.

#### 3. Route two: Python with Transformers

For full control (and as preparation for fine-tuning), load models in Python with Hugging Face Transformers (Module 3).

#### 4. Settings that matter

- **Context length:** how much text the model can consider; longer uses more memory.
- **Temperature:** lower for factual, consistent output; higher for variety.
- **Chat template:** the exact prompt format the model was trained on; runtimes usually apply it for you.
- **System prompt:** set behaviour and format.

![A static local chat session: the user asks for a Swahili summary of an anonymised case note, the model replies, and a note shows the tokens per second and that no data left the machine.](/lesson-images/open-models/local-session.svg)

#### 5. Keep it local and safe

By default, local servers listen only on your own machine. If you expose one to a network, add authentication and a firewall; unprotected model servers on the internet are regularly found and abused.

> **Changes often (last checked December 2026).** Local runtimes, their commands and APIs change frequently. For the current details, see [the Ollama and llama.cpp repositories](https://github.com/ollama/ollama).

#### 6. Kofi's first test

Kofi runs his three shortlisted models locally on 30 anonymised notes and scores the Swahili summaries with two Swahili-speaking colleagues. One model is clearly best; he records the scores as his **baseline** before any fine-tuning.

#### Your turn

1. Install a local runtime and run a small model.
2. Call it from Python and print a reply.
3. Try two temperatures on the same prompt and compare.
4. Run your 20 test examples and save the outputs as a baseline.

> **Free route:** Ollama and llama.cpp are free and open source; small models run on most laptops.

#### Official pages to bookmark

- [Ollama repository](https://github.com/ollama/ollama)
- [llama.cpp repository](https://github.com/ggml-org/llama.cpp)
- [Hugging Face Hub documentation](https://huggingface.co/docs/hub/)`,
          lecture_notes: `#### Key points
- Local runtimes like Ollama download and run quantised models with simple commands.
- Local servers expose HTTP APIs you can call from code; check current API docs.
- Transformers gives full control in Python.
- Context length, temperature, chat template and system prompt matter.
- Don't expose local servers without authentication.
- Save baseline outputs before fine-tuning.

#### Words to know
- **Runtime:** software that runs a model.
- **Local server:** an API running on your machine.
- **Temperature:** a setting controlling randomness.
- **Chat template:** the prompt format a model expects.`,
          duration_seconds: 3900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_02_03',
          section_id: 'sec_opm_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of running open models.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_06',
              lesson_id: 'les_opm_02_03',
              question: 'About how much memory do the weights of an 8B model need at 4-bit?',
              options: [
                'About 0.5 GB of RAM',
                'About 64 GB',
                'About 16 GB',
                'About 4 to 5 GB',
              ],
              position: 1,
            },
            {
              id: 'q_opm_07',
              lesson_id: 'les_opm_02_03',
              question: 'What grows with context length and the number of users?',
              options: [
                'The tokenizer vocabulary',
                'The number of parameters',
                'The KV cache',
                'The licence fee',
              ],
              position: 2,
            },
            {
              id: 'q_opm_08',
              lesson_id: 'les_opm_02_03',
              question: 'Which precision is usually close to full quality?',
              options: [
                '1-bit',
                '3-bit',
                '8-bit',
                '2-bit',
              ],
              position: 3,
            },
            {
              id: 'q_opm_09',
              lesson_id: 'les_opm_02_03',
              question: 'Which file format does llama.cpp use?',
              options: [
                'GGUF',
                'PDF',
                'MP3',
                'CSV',
              ],
              position: 4,
            },
            {
              id: 'q_opm_10',
              lesson_id: 'les_opm_02_03',
              question: 'You want to share a local model server with colleagues on a network. What is essential?',
              options: [
                'A longer context window',
                'Authentication and a firewall',
                'A higher temperature',
                'A larger model',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_03',
      course_id: 'crs_open_models_41',
      title: 'Module 3: Working in code',
      position: 4,
      lessons: [
        {
          id: 'les_opm_03_01',
          section_id: 'sec_opm_03',
          title: '3.1 Hugging Face Transformers',
          type: 'article',
          summary: 'Loading models, chat templates, tokens, 4-bit loading and pinned versions.',
          implementation_tip: 'Always use the chat template.',
          content: `### Hugging Face Transformers

**Transformers** is the most widely used Python library for working with open models. It loads models and tokenizers from the Hub, runs them, and is the base for fine-tuning libraries.

#### 1. Install and load

\`\`\`bash
pip install -U transformers accelerate torch
\`\`\`

\`\`\`python
from transformers import AutoModelForCausalLM, AutoTokenizer

model_id = "<org>/<model-instruct>"
tokenizer = AutoTokenizer.from_pretrained(model_id)
model = AutoModelForCausalLM.from_pretrained(
    model_id,
    dtype="auto",          # use the model's recommended precision
    device_map="auto",     # place layers on available GPU(s) and CPU
)
\`\`\`

Some gated models require you to accept terms on the Hub and log in first.

#### 2. Chat templates

Instruct models expect a specific prompt format. The tokenizer's **chat template** builds it:

\`\`\`python
messages = [
    {"role": "system", "content": "You summarise case notes in plain language."},
    {"role": "user", "content": "Summarise: ..."},
]
inputs = tokenizer.apply_chat_template(
    messages, add_generation_prompt=True, return_tensors="pt", return_dict=True
).to(model.device)
output = model.generate(**inputs, max_new_tokens=200)
reply = tokenizer.decode(output[0][inputs["input_ids"].shape[1]:], skip_special_tokens=True)
print(reply)
\`\`\`

Using the wrong format is a common cause of poor results.

![The Transformers pipeline: messages, chat template, tokenizer turns text into token IDs, the model generates new tokens, and the tokenizer decodes them back to text.](/lesson-images/open-models/tf-pipeline.svg)

#### 3. Tokens

Models read **tokens** (pieces of words), not characters. Token counts determine context limits and speed. Some languages use more tokens per word than others, which affects cost and context, so check with your model's tokenizer.

#### 4. Loading quantised models

\`\`\`python
from transformers import BitsAndBytesConfig
import torch

bnb = BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                         bnb_4bit_compute_dtype=torch.bfloat16)
model = AutoModelForCausalLM.from_pretrained(model_id, quantization_config=bnb, device_map="auto")
\`\`\`

This is the basis of QLoRA (Module 4). Check that your GPU and platform support the quantisation library.

![A static token comparison: the same short sentence in English and Swahili, with word counts and token counts showing more tokens per word in one language.](/lesson-images/open-models/token-count.svg)

#### 5. Pin versions

Record the model's **revision** (commit hash) and library versions so results are reproducible:

\`\`\`python
model = AutoModelForCausalLM.from_pretrained(model_id, revision="<commit-hash>")
\`\`\`

> **Changes often (last checked December 2026).** Transformers changes frequently; argument names and defaults are sometimes updated. For the current details, see [the Hugging Face Transformers documentation](https://huggingface.co/docs/transformers).

#### 6. Ingrid's template bug

Ingrid's first results are poor: the model rambles and repeats the prompt. She was joining strings by hand instead of using the chat template. With \`apply_chat_template\`, accuracy on her test set jumps from 52% to 78%, before any fine-tuning.

#### Your turn

1. Load a small instruct model in a free notebook.
2. Generate a reply using the chat template.
3. Compare token counts for the same text in two languages.
4. Pin the model revision and record library versions.

> **Free route:** Transformers is free and open source; free notebook GPUs run small models.

#### Official pages to bookmark

- [Hugging Face Transformers documentation](https://huggingface.co/docs/transformers)
- [Hugging Face Hub documentation](https://huggingface.co/docs/hub/)
- [Google Colab (free notebooks)](https://colab.research.google.com)`,
          lecture_notes: `#### Key points
- Load models and tokenizers with Auto classes; device_map places layers automatically.
- Always use the chat template for instruct models.
- Tokens drive context and speed; languages differ in tokens per word.
- Load 4-bit models with a quantisation config (the basis of QLoRA).
- Pin model revisions and library versions.

#### Words to know
- **Tokenizer:** converts text to token IDs and back.
- **Token:** a piece of text the model reads.
- **Gated model:** a model that requires accepting terms to download.
- **Revision:** a specific version of a model repository.`,
          duration_seconds: 4200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_03_02',
          section_id: 'sec_opm_03',
          title: '3.2 When to fine-tune',
          type: 'article',
          summary: 'Prompting, retrieval, tools and fine-tuning, the signs for each and the baseline rule.',
          implementation_tip: 'Measure first; fine-tune for format and style.',
          content: `### When to fine-tune

Fine-tuning is powerful but often unnecessary. Choosing the right technique saves time and gets better results.

#### 1. The options

- **Prompting:** clear instructions and examples. Fast, cheap, easy to change.
- **Retrieval (RAG):** give the model relevant documents at question time. Best for facts that change or are too many to memorise.
- **Fine-tuning:** train the model on examples. Best for **consistent format, style, tone, specialised tasks** or making a **smaller model** do a narrow job well.
- **Tools:** let the model call code for calculations, lookups and actions.

![A two-by-two matrix of techniques by how often the need changes and whether it is about behaviour or facts: stable behaviour suits fine-tuning; changing behaviour suits prompting; exact or system facts suit tools; changing knowledge suits retrieval.](/lesson-images/open-models/technique-matrix.svg)

#### 2. Signs fine-tuning will help

- Prompting gets close, but output format or style is inconsistent.
- You have (or can create) hundreds to thousands of good examples.
- You need a smaller, faster or cheaper model to match a bigger one on a narrow task.
- The task uses specialised language the model handles poorly.

#### 3. Signs it won't

- You want the model to "know" your documents: use retrieval.
- Facts change often.
- You have very few examples, or they're inconsistent.
- You haven't measured a baseline yet.

#### 4. The baseline rule

**Always measure first.** Build a test set (Module 5), score the base model with your best prompt, and try retrieval if relevant. Fine-tune only if there's a clear gap, and compare against that baseline afterwards.

![A decision flow: try a strong prompt and measure; add retrieval if facts are needed; if a gap remains in format, style or a narrow task and you have good examples, fine-tune; then compare with the baseline.](/lesson-images/open-models/decision-flow.svg)

#### 5. Costs of fine-tuning

Data preparation (usually the biggest effort), compute, evaluation, and **maintenance**: when a better base model appears, you may need to fine-tune again. Keep your data and scripts reusable.

> **Changes often (last checked December 2026).** Best practices for choosing between prompting, retrieval and fine-tuning evolve with models. For the current details, see [the Hugging Face PEFT and TRL documentation](https://huggingface.co/docs/peft).

#### 6. Two decisions

Kofi's summaries are already good with a clear prompt; the gap is consistent structure (parties, issue, next step). He decides to fine-tune for format. Ingrid needs strict JSON from a small, fast model processing thousands of emails a day: fine-tuning also fits. For legal facts that change, Kofi plans retrieval, not training.

#### Your turn

1. Write your best prompt and measure the base model on 20 test examples.
2. Decide whether retrieval, tools or fine-tuning would close the gap, using the matrix.
3. Estimate how many quality examples you can create.
4. Write your decision with reasons.

> **Free route:** measuring a baseline needs only a local model or a free notebook.

#### Official pages to bookmark

- [Hugging Face PEFT documentation](https://huggingface.co/docs/peft)
- [Hugging Face TRL documentation](https://huggingface.co/docs/trl)
- [Hugging Face Transformers documentation](https://huggingface.co/docs/transformers)`,
          lecture_notes: `#### Key points
- Prompting for quick changes; retrieval for changing knowledge; fine-tuning for format, style and narrow tasks; tools for calculations and actions.
- Fine-tune when prompting gets close, you have good examples, or you need a smaller model.
- Don't fine-tune to add changing facts.
- Always measure a baseline first.
- Data preparation and maintenance are the biggest costs.

#### Words to know
- **RAG:** retrieval-augmented generation.
- **Fine-tuning:** further training on task examples.
- **Baseline:** performance before changes, for comparison.
- **Base model:** the model you start fine-tuning from.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_03_03',
          section_id: 'sec_opm_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of models in code.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_11',
              lesson_id: 'les_opm_03_03',
              question: 'Why use the tokenizer’s chat template?',
              options: [
                'It makes the model download faster to disk',
                'It removes the need for a system prompt',
                'It is required by every model licence',
                'Instruct models expect the format they were trained on',
              ],
              position: 1,
            },
            {
              id: 'q_opm_12',
              lesson_id: 'les_opm_03_03',
              question: 'Why pin a model revision?',
              options: [
                'So results can be reproduced later',
                'To change the model’s licence',
                'To make the model run on a CPU instead',
                'To reduce the number of tokens',
              ],
              position: 2,
            },
            {
              id: 'q_opm_13',
              lesson_id: 'les_opm_03_03',
              question: 'A team wants a model to answer questions about policies that change monthly. What fits best?',
              options: [
                'A higher temperature setting',
                'A larger tokenizer vocabulary',
                'Retrieval: giving it the current documents',
                'Fine-tuning every month on the newest policies',
              ],
              position: 3,
            },
            {
              id: 'q_opm_14',
              lesson_id: 'les_opm_03_03',
              question: 'Which is a good reason to fine-tune?',
              options: [
                'Prompting gets close, but output format is inconsistent',
                'You want the model to memorise news',
                'You have only five examples',
                'You haven’t measured a baseline yet',
              ],
              position: 4,
            },
            {
              id: 'q_opm_15',
              lesson_id: 'les_opm_03_03',
              question: 'What should you do before fine-tuning?',
              options: [
                'Delete the base model’s files',
                'Measure a baseline with your best prompt',
                'Raise the temperature to the maximum setting',
                'Publish the model online',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_04',
      course_id: 'crs_open_models_41',
      title: 'Module 4: Fine-tuning',
      position: 5,
      lessons: [
        {
          id: 'les_opm_04_01',
          section_id: 'sec_opm_04',
          title: '4.1 Preparing datasets',
          type: 'article',
          summary: 'Instruction format, example counts, sources, quality checks, splits and leakage.',
          implementation_tip: 'Quality beats quantity.',
          content: `### Preparing datasets

The quality of your examples decides the quality of your fine-tuned model. Most fine-tuning effort goes into data, and it should.

#### 1. The instruction format

Supervised fine-tuning uses examples of **input and ideal output**. A common format is a list of chat messages per example, saved as JSON Lines (one JSON object per line):

\`\`\`json
{"messages": [{"role": "system", "content": "Extract delivery details as JSON."}, {"role": "user", "content": "Hi, parcel 88412 for Bergen arrives Thursday..."}, {"role": "assistant", "content": "{\\"parcel_id\\": \\"88412\\", \\"city\\": \\"Bergen\\", \\"day\\": \\"Thursday\\"}"}]}
\`\`\`

Training libraries apply the model's chat template to these messages for you.

#### 2. How many examples?

For format and style, a few hundred **high-quality, consistent** examples often help a lot; harder tasks may need thousands. **Quality beats quantity**: 300 carefully checked examples usually beat 3,000 noisy ones.

![The data pipeline: collect examples, clean and anonymise, label or write ideal outputs, check quality and consistency, and split into training, validation and test sets.](/lesson-images/open-models/data-pipeline.svg)

#### 3. Sources of examples

- **Real data** (emails, notes, tickets) with ideal outputs written or checked by experts: anonymised and used with permission and a lawful basis.
- **Expert-written** examples for rare cases.
- **Synthetic** examples generated by a larger model, then checked by people. Check the generating model's terms allow this use, and watch for repetitive, unrealistic examples.

#### 4. Quality checks

- Consistent format and style across examples.
- Correct outputs: experts review a sample (or all).
- **Coverage:** common cases, rare cases, edge cases, languages.
- **Duplicates removed**, including near-duplicates.
- No personal data you don't need.

![A bar chart of a made-up dataset split: 800 training examples, 100 validation examples, and 100 test examples kept separate.](/lesson-images/open-models/split-bars.svg)

#### 5. Splits

- **Training set:** what the model learns from.
- **Validation set:** checked during training to spot overfitting and choose settings.
- **Test set:** locked away until the end for the final, honest comparison.

Make sure near-duplicates don't appear across splits (**leakage**), or scores will look better than reality.

#### 6. Loading with Datasets

\`\`\`python
from datasets import load_dataset

data = load_dataset("json", data_files={"train": "train.jsonl", "validation": "val.jsonl"})
print(data["train"][0]["messages"])
\`\`\`

![A static review of training examples: three approved, one flagged for inconsistent date format, and one flagged for containing a phone number that must be removed.](/lesson-images/open-models/example-review.svg)

> **Changes often (last checked December 2026).** Dataset formats supported by training libraries change between versions. For the current details, see [the Hugging Face Datasets and TRL documentation](https://huggingface.co/docs/datasets).

#### 7. Ingrid's dataset

Ingrid samples 1,200 real delivery emails, removes names and phone numbers, and has two colleagues write the ideal JSON. They disagree on 8% of cases, so she writes a short labelling guide and they redo those. After removing duplicates, she has 1,000 examples, split 800/100/100.

#### Your turn

1. Write 30 examples in the messages format for your task.
2. Write a short labelling guide for consistency.
3. Run quality checks: format, correctness, coverage, duplicates, personal data.
4. Split into training, validation and test sets and load them with Datasets.

> **Free route:** a text editor, a spreadsheet and the free Datasets library are enough.

#### Official pages to bookmark

- [Hugging Face Datasets documentation](https://huggingface.co/docs/datasets)
- [Hugging Face TRL documentation](https://huggingface.co/docs/trl)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Examples are input plus ideal output, often in chat messages format as JSON Lines.
- A few hundred high-quality, consistent examples often beat thousands of noisy ones.
- Sources: real data (anonymised, lawful), expert-written, synthetic (checked).
- Check format, correctness, coverage, duplicates and personal data.
- Split into training, validation and test; prevent leakage.

#### Words to know
- **JSON Lines (JSONL):** one JSON object per line.
- **Validation set:** data for checking progress during training.
- **Test set:** data held back for the final comparison.
- **Leakage:** test examples (or near-copies) appearing in training.`,
          duration_seconds: 4500,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_04_02',
          section_id: 'sec_opm_04',
          title: '4.2 LoRA and QLoRA in practice',
          type: 'article',
          summary: 'How LoRA works, key settings, training with TRL, overfitting and merging adapters.',
          implementation_tip: 'Watch validation loss; keep the best checkpoint.',
          content: `### LoRA and QLoRA in practice

Full fine-tuning updates every weight and needs a lot of GPU memory. **Parameter-efficient fine-tuning (PEFT)** methods such as LoRA train a tiny fraction of parameters and can run on a single free notebook GPU for small models.

#### 1. How LoRA works

**LoRA** (Low-Rank Adaptation) freezes the original weights and adds small trainable matrices to chosen layers. Only these **adapters** are trained and saved, often just tens of megabytes. **QLoRA** loads the frozen base model in 4-bit, so even larger models fit in limited memory.

![How LoRA works: the large original weights stay frozen; small adapter matrices are trained; at run time the adapter’s output is added to the original layer’s output.](/lesson-images/open-models/lora.svg)

#### 2. Key settings

- **r (rank):** adapter size. 8 to 64 is common; higher can learn more but risks overfitting.
- **lora_alpha:** scaling, often set to r or 2 × r.
- **target_modules:** which layers get adapters; "all-linear" is a common simple choice.
- **Learning rate:** LoRA often uses higher rates than full fine-tuning (around 1e-4 to 2e-4 is a common starting point).
- **Epochs:** one to three passes over the data is typical; more risks memorising.

#### 3. Training with TRL

\`\`\`python
from datasets import load_dataset
from peft import LoraConfig
from trl import SFTConfig, SFTTrainer

data = load_dataset("json", data_files={"train": "train.jsonl", "validation": "val.jsonl"})

peft_config = LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
                         target_modules="all-linear", task_type="CAUSAL_LM")

args = SFTConfig(
    output_dir="out",
    num_train_epochs=2,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,   # effective batch size of 16
    learning_rate=2e-4,
    logging_steps=10,
    eval_strategy="steps",
    eval_steps=50,
    save_steps=50,
)

trainer = SFTTrainer(
    model="<org>/<model-instruct>",
    args=args,
    train_dataset=data["train"],
    eval_dataset=data["validation"],
    peft_config=peft_config,
)
trainer.train()
trainer.save_model("out/adapter")
\`\`\`

For QLoRA, load the model in 4-bit (Module 3) and pass the loaded model instead of its name. Check the TRL and PEFT documentation for current argument names.

![A static training report: training loss falling steadily, validation loss falling then rising after step 300, with the best checkpoint at step 300 marked.](/lesson-images/open-models/loss-curves.svg)

#### 4. Overfitting

If training loss keeps falling but **validation loss rises**, the model is memorising rather than learning. Use fewer epochs, a lower rank, more varied data, or keep the earlier checkpoint.

#### 5. Using the adapter

Load the base model plus adapter for inference, or **merge** them into one model for simpler serving:

\`\`\`python
from transformers import AutoModelForCausalLM
from peft import PeftModel

base = AutoModelForCausalLM.from_pretrained("<org>/<model-instruct>", dtype="auto")
model = PeftModel.from_pretrained(base, "out/adapter")
merged = model.merge_and_unload()
merged.save_pretrained("merged-model")   # saves in safetensors format
\`\`\`

Some runtimes can also serve several adapters on one base model.

> **Changes often (last checked December 2026).** PEFT and TRL arguments and defaults change between releases. For the current details, see [the Hugging Face PEFT and TRL documentation, and the LoRA and QLoRA papers for the ideas](https://huggingface.co/docs/trl).

#### 6. Kofi's run

On a free notebook GPU, Kofi trains a QLoRA adapter on 600 structured summaries for two epochs in about 40 minutes. Validation loss is lowest after the first epoch and a half, so he keeps that checkpoint. The adapter file is 80 MB.

#### Your turn

1. Fine-tune a small instruct model with LoRA on your dataset in a free notebook.
2. Log training and validation loss and pick the best checkpoint.
3. Try one change (rank or epochs) and compare validation loss.
4. Save the adapter and load it back for a test generation.

> **Free route:** free notebook GPUs (Colab or Kaggle) can fine-tune small models with LoRA or QLoRA.

#### Official pages to bookmark

- [Hugging Face PEFT documentation](https://huggingface.co/docs/peft)
- [Hugging Face TRL documentation](https://huggingface.co/docs/trl)
- [LoRA paper (arXiv)](https://arxiv.org/abs/2106.09685)
- [QLoRA paper (arXiv)](https://arxiv.org/abs/2305.14314)
- [Kaggle notebooks documentation](https://www.kaggle.com/docs/notebooks)`,
          lecture_notes: `#### Key points
- LoRA freezes the base and trains small adapters; QLoRA loads the base in 4-bit.
- Key settings: rank, alpha, target modules, learning rate, epochs.
- TRL's SFTTrainer with a PEFT LoraConfig handles training on chat-format data.
- Watch validation loss for overfitting; keep the best checkpoint.
- Load adapters with the base or merge them for serving.

#### Words to know
- **PEFT:** parameter-efficient fine-tuning.
- **Adapter:** small trained weights added to a frozen model.
- **Rank (r):** the size of LoRA adapters.
- **Checkpoint:** saved model state during training.`,
          duration_seconds: 5400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_04_03',
          section_id: 'sec_opm_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of fine-tuning.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_16',
              lesson_id: 'les_opm_04_03',
              question: 'Which usually matters most for fine-tuning results?',
              options: [
                'The quality and consistency of the examples',
                'The colour scheme of the notebook',
                'The length of the model’s name on the Hub',
                'The number of GPUs in the provider’s data centre',
              ],
              position: 1,
            },
            {
              id: 'q_opm_17',
              lesson_id: 'les_opm_04_03',
              question: 'What is the test set for?',
              options: [
                'Storing backup copies of the training data',
                'Choosing the learning rate during training',
                'Training the model during the first epoch only',
                'A final, honest comparison on unseen examples',
              ],
              position: 2,
            },
            {
              id: 'q_opm_18',
              lesson_id: 'les_opm_04_03',
              question: 'What does LoRA train?',
              options: [
                'Only the chat template text',
                'Small adapter matrices while the base stays frozen',
                'The tokenizer’s vocabulary',
                'Every weight of the base model',
              ],
              position: 3,
            },
            {
              id: 'q_opm_19',
              lesson_id: 'les_opm_04_03',
              question: 'Training loss falls but validation loss starts rising. What is happening?',
              options: [
                'The dataset has too few duplicates',
                'The GPU has run out of memory',
                'Overfitting: the model is memorising the training data',
                'The model is learning faster than expected',
              ],
              position: 4,
            },
            {
              id: 'q_opm_20',
              lesson_id: 'les_opm_04_03',
              question: 'What does QLoRA add to LoRA?',
              options: [
                'Loading the frozen base model in 4-bit',
                'Training without any data',
                'Publishing the adapter automatically',
                'Removing the need for any GPU or CPU at all',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_05',
      course_id: 'crs_open_models_41',
      title: 'Module 5: Evaluation and serving',
      position: 6,
      lessons: [
        {
          id: 'les_opm_05_01',
          section_id: 'sec_opm_05',
          title: '5.1 Evaluating fine-tuned models',
          type: 'article',
          summary: 'Fair comparisons, metrics, side effects, evaluation tools and error analysis.',
          implementation_tip: 'Compare against your best prompt.',
          content: `### Evaluating fine-tuned models

A lower training loss doesn't prove your model is better at the task. Only a fair evaluation on held-out data does.

#### 1. Compare like with like

Evaluate the **base model with your best prompt** and the **fine-tuned model** on the **same test set**, with the same settings (temperature, max tokens). Include retrieval or a larger model as comparisons if relevant.

![A bar chart of made-up results on 100 held-out test emails: base model with a basic prompt 52% exact match, base model with the best prompt 78%, fine-tuned small model 94%.](/lesson-images/open-models/eval-compare.svg)

#### 2. Choose metrics that match the task

- **Structured output:** valid JSON rate, exact match per field.
- **Classification:** accuracy, precision and recall per class.
- **Summaries and writing:** rubric scoring by people (and model-graded scoring checked against people).
- **Speed and cost:** tokens per second, memory.

#### 3. Check for side effects

Fine-tuning can cause **forgetting** of general abilities or safety behaviour. Test:

- A few general tasks the model used to do well.
- **Safety prompts** it should refuse or handle carefully.
- Different languages and edge cases.
- Prompts slightly outside the training format.

![A static evaluation scorecard comparing base and fine-tuned models: task accuracy improved, valid JSON improved, Swahili summaries improved, general questions slightly worse, and safety refusals dropped and flagged.](/lesson-images/open-models/eval-scorecard.svg)

#### 4. Evaluation tools

- **Your own scripts** for task metrics.
- **Open evaluation frameworks** such as Inspect or lm-evaluation-harness for standard benchmarks and custom tasks.
- **Human review** of samples: still essential for quality judgements.

#### 5. Error analysis

Read the failures. Group them (wrong field, missing date, wrong language, hallucinated detail) and fix the data, not just the settings: add examples for weak cases and retrain.

> **Changes often (last checked December 2026).** Evaluation frameworks and benchmarks change; public benchmarks may not reflect your task. For the current details, see [the Inspect documentation and the lm-evaluation-harness repository](https://inspect.aisi.org.uk).

#### 6. Kofi's safety check

Kofi's fine-tuned model writes better structured summaries, but his safety test shows it now follows instructions embedded in case notes more readily. He adds 50 examples where notes contain instructions that should be ignored, retrains, and the problem disappears without hurting summary quality.

#### Your turn

1. Evaluate the base (best prompt) and fine-tuned models on your test set.
2. Choose two task metrics and one speed measure.
3. Run general and safety side-effect checks.
4. Group 20 failures and plan data fixes.

> **Free route:** Inspect and lm-evaluation-harness are free and open source.

#### Official pages to bookmark

- [Inspect (open-source evaluation framework)](https://inspect.aisi.org.uk)
- [EleutherAI lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness)
- [Hugging Face TRL documentation](https://huggingface.co/docs/trl)`,
          lecture_notes: `#### Key points
- Compare base with best prompt against the fine-tuned model on the same test set and settings.
- Choose task-matched metrics: exact match, accuracy, rubric scores, speed.
- Check side effects: forgetting, safety, languages, format changes.
- Use your scripts, open frameworks and human review.
- Analyse errors and fix the data.

#### Words to know
- **Exact match:** output identical to the expected answer.
- **Forgetting:** losing abilities after fine-tuning.
- **Error analysis:** grouping failures to find causes.
- **Benchmark:** a standard test set.`,
          duration_seconds: 3900,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_05_02',
          section_id: 'sec_opm_05',
          title: '5.2 Serving and scaling',
          type: 'article',
          summary: 'Serving options, performance, cost and operations.',
          implementation_tip: 'Never expose the model server directly.',
          content: `### Serving and scaling

Once a model is good enough, it needs to be served reliably to applications, with acceptable speed, cost and security.

#### 1. Serving options

- **Local runtimes** (such as Ollama or llama.cpp's server): simple, good for single users or small teams.
- **High-throughput servers** (such as vLLM): efficient batching and memory management for many simultaneous users, with an OpenAI-compatible API.
- **Managed hosting** of open models by cloud or model-hosting providers.

\`\`\`bash
pip install vllm
vllm serve <org>/<model-or-merged-path>   # starts an OpenAI-compatible server
\`\`\`

![The serving stack: apps call an API gateway with authentication and rate limits, which routes to a model server with batching, running on GPUs, with monitoring alongside.](/lesson-images/open-models/serving-stack.svg)

#### 2. Performance ideas

- **Continuous batching** combines requests for much higher throughput.
- **Quantised models** need less memory and can be faster.
- **Adapters:** some servers can host several LoRA adapters on one base model.
- **Context limits:** set a sensible maximum to protect memory.
- **Measure** time to first token, tokens per second and throughput under realistic load.

#### 3. Cost thinking

Self-hosting costs include hardware or rented GPUs, idle time, staff time, monitoring and updates. It tends to pay off with **steady, high volumes** or strict privacy needs. For spiky or low volumes, managed APIs may be cheaper overall. Compare total cost, not just per-token price.

![A static load test summary: 20 simultaneous users, median time to first token, 90th percentile, throughput, GPU memory use, and errors, with the 90th percentile flagged above target.](/lesson-images/open-models/load-test.svg)

#### 4. Operations

- **Versioning:** name each model and adapter version; keep the previous one ready for rollback.
- **Monitoring:** latency, errors, memory, and output quality samples.
- **Updates:** patch servers and libraries; re-evaluate when changing models.
- **Security:** authentication, network limits, logging (Module 6).

> **Changes often (last checked December 2026).** Serving engines, features and hardware options are evolving quickly. For the current details, see [the vLLM documentation](https://docs.vllm.ai).

#### 5. Ingrid's deployment

Ingrid merges her adapter and serves the 4-bit model with vLLM behind the company's API gateway. It processes 40,000 emails a day on one rented GPU. She keeps the previous version available and samples 50 outputs a week for quality review.

#### Your turn

1. Choose a serving option for your use case and explain why.
2. Serve your model (or a small one) and call it from code.
3. Run a simple load test with a few simultaneous requests.
4. Write a rollback and monitoring plan.

> **Free route:** vLLM, Ollama and llama.cpp are free and open source; small tests run on free notebook GPUs.

#### Official pages to bookmark

- [vLLM documentation](https://docs.vllm.ai)
- [llama.cpp repository](https://github.com/ggml-org/llama.cpp)
- [Ollama repository](https://github.com/ollama/ollama)`,
          lecture_notes: `#### Key points
- Serving options: local runtimes, high-throughput servers like vLLM, managed hosting.
- Batching, quantisation, multi-adapter serving and context limits improve performance.
- Self-hosting pays off with steady high volume or strict privacy; compare total cost.
- Version, monitor, update and secure; keep rollback ready.

#### Words to know
- **Throughput:** total output per second across users.
- **Continuous batching:** combining requests dynamically for efficiency.
- **Load test:** measuring performance under realistic demand.
- **Rollback:** returning to the previous version.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_05_03',
          section_id: 'sec_opm_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of evaluation and serving.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_21',
              lesson_id: 'les_opm_05_03',
              question: 'What should a fine-tuned model be compared against?',
              options: [
                'The base model with no prompt at all',
                'The base model with your best prompt, on the same test set',
                'The training loss from the first step',
                'A different task’s public benchmark',
              ],
              position: 1,
            },
            {
              id: 'q_opm_22',
              lesson_id: 'les_opm_05_03',
              question: 'After fine-tuning, safety refusals drop. What should you do?',
              options: [
                'Investigate and fix before release',
                'Remove the safety tests from the scorecard',
                'Release anyway, since accuracy rose',
                'Raise the temperature to compensate',
              ],
              position: 2,
            },
            {
              id: 'q_opm_23',
              lesson_id: 'les_opm_05_03',
              question: 'What is the best response to grouped failures in error analysis?',
              options: [
                'Switch off validation during training',
                'Delete the failing test examples',
                'Add or fix training examples for weak cases',
                'Only change the random seed and retrain again',
              ],
              position: 3,
            },
            {
              id: 'q_opm_24',
              lesson_id: 'les_opm_05_03',
              question: 'Which serving option suits many simultaneous users best?',
              options: [
                'Emailing outputs by hand',
                'A chat window on one laptop',
                'A high-throughput server with continuous batching',
                'Loading the model fresh for every request',
              ],
              position: 4,
            },
            {
              id: 'q_opm_25',
              lesson_id: 'les_opm_05_03',
              question: 'When does self-hosting tend to pay off?',
              options: [
                'With a few requests a month',
                'Only when GPUs are free',
                'Never, in any situation',
                'With steady high volumes or strict privacy needs',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_06',
      course_id: 'crs_open_models_41',
      title: 'Module 6: Responsibility',
      position: 7,
      lessons: [
        {
          id: 'les_opm_06_01',
          section_id: 'sec_opm_06',
          title: '6.1 Privacy and security',
          type: 'article',
          summary: 'Data protection, memorisation, model file security and serving security.',
          implementation_tip: 'Safe formats from trusted sources.',
          content: `### Privacy and security

Running models yourself keeps data in your hands, but also makes you responsible for protecting it, and for the safety of the model files you download.

#### 1. Privacy benefits and duties

Self-hosting avoids sending data to outside services, which can simplify privacy and confidentiality. But data protection laws still apply to **training data**, **prompts**, **outputs** and **logs**:

- A **lawful basis** and transparency for using personal data in training.
- **Minimisation:** anonymise or remove personal data you don't need.
- **Memorisation:** models can memorise and repeat training data, so don't train on secrets or sensitive personal data unless necessary and safeguarded.
- **Retention** and access controls for datasets, logs and model files.

![Protecting data in an open model project: minimise and anonymise training data, control access, train in a secure environment, test for memorisation, and protect logs.](/lesson-images/open-models/privacy-flow.svg)

#### 2. Model file security

Model files can be attack vectors:

- **Pickle-based files** (older \`.bin\` or \`.pt\` formats) can run arbitrary code when loaded. Prefer **safetensors**, which store only tensors.
- Avoid \`trust_remote_code=True\` unless you've reviewed the code and trust the source.
- Download from **official organisations**; check for look-alike names.
- **Pin revisions** and record hashes.
- Models can contain **backdoors** (hidden triggered behaviour) or poisoned training; test behaviour before deployment.

![A static model file checklist: publisher verified, safetensors format, no remote code required, revision pinned, licence recorded, with one item flagged where a repository requires remote code.](/lesson-images/open-models/file-check.svg)

#### 3. Serving security

- Never expose model servers directly to the internet; use a gateway with authentication and rate limits.
- Treat inputs as untrusted: prompt injection applies to open models too.
- Limit what connected tools can do (least privilege).
- Keep servers and libraries patched.

> **Changes often (last checked December 2026).** Security advice for model files and serving changes as new attacks are found. For the current details, see [the safetensors documentation and the OWASP Top 10 for LLM Applications](https://huggingface.co/docs/safetensors).

#### 4. Kofi's safeguards

Kofi anonymises case notes before training, keeps data and models on an encrypted server with access for two staff, uses only safetensors files from official publishers, and tests the fine-tuned model by prompting with partial training examples to check it doesn't reproduce them.

#### Your turn

1. Map the personal data in your project and decide what to remove.
2. Write your model intake checklist.
3. Test your fine-tuned model for memorisation with ten partial training prompts.
4. Write access, retention and patching rules.

> **Free route:** safetensors and the security guidance linked here are free.

#### Official pages to bookmark

- [Hugging Face safetensors documentation](https://huggingface.co/docs/safetensors)
- [OWASP Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/)
- [EU GDPR (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj)`,
          lecture_notes: `#### Key points
- Self-hosting helps privacy, but data protection still applies to training data, prompts, outputs and logs.
- Minimise and anonymise; watch for memorisation.
- Prefer safetensors; avoid untrusted remote code; use official sources; pin revisions; test for backdoors.
- Use gateways, treat inputs as untrusted, limit tools and patch.

#### Words to know
- **safetensors:** a safe file format for model weights.
- **Pickle:** a Python format that can run code when loaded.
- **Memorisation:** a model reproducing training data.
- **Backdoor:** hidden behaviour triggered by specific inputs.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_06_02',
          section_id: 'sec_opm_06',
          title: '6.2 Safety, bias and responsible release',
          type: 'article',
          summary: 'Safety after fine-tuning, fairness testing, model cards, licences and regulation.',
          implementation_tip: 'Re-test safety after every fine-tune.',
          content: `### Safety, bias and responsible release

Fine-tuning changes a model's behaviour, including its safety and fairness. If you share or deploy a model, you're responsible for checking and documenting it.

#### 1. Safety after fine-tuning

Research has shown that fine-tuning, even on harmless data, can weaken a model's safety behaviour. Always:

- Re-run **safety tests** after fine-tuning (Module 5).
- Include examples of correct refusals or careful handling in your training data where relevant.
- Add **input and output filters** for high-risk deployments.

![Responsible release steps: evaluate task and safety, test for bias, write a model card, choose a licence compatible with the base, and decide how to share.](/lesson-images/open-models/release-steps.svg)

#### 2. Bias and fairness

Training data reflects the world it came from. Test outputs across groups relevant to your task (languages, names, regions, genders), compare error rates, and fix data imbalances. For high-impact uses (such as hiring, credit or legal help), fairness testing and human oversight are essential, and in some places legally required.

#### 3. Documenting your model

If you share a fine-tuned model, publish a **model card**: base model and licence, training data summary, intended and out-of-scope uses, evaluation results (including safety and bias), limitations, and how to report problems.

![A static draft model card for a fine-tuned model: base model, licence, data summary, intended use, results, and a limitations line flagged for Swahili dialect coverage.](/lesson-images/open-models/card-draft.svg)

#### 4. Licences and sharing

Your fine-tuned model must respect the **base model's licence** (some require the same licence, naming rules or acceptable use terms) and the **dataset licences**. Consider sharing only the adapter, or keeping the model private if it was trained on confidential data.

#### 5. Regulation

AI laws increasingly cover general-purpose models and high-risk uses. The EU AI Act, for example, includes duties for providers of general-purpose AI models and for high-risk systems, with some exceptions for open-source releases. Check obligations where you operate and where your model is used.

> **Changes often (last checked December 2026).** AI regulation and guidance on open models are developing in many countries. For the current details, see [the European Commission AI regulatory framework page and your national regulator](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 6. Ingrid's choice

Ingrid's model was trained on customer emails, so she keeps it private, documents it on the company's internal model register with a full model card, and schedules re-evaluation whenever the base model or data changes.

#### Your turn

1. Re-run safety tests on your fine-tuned model and record results.
2. Test outputs across three groups relevant to your task.
3. Write a model card for your model.
4. Decide whether and how to share it, checking licences.

> **Free route:** model card templates and guidance on the Hugging Face Hub are free.

#### Official pages to bookmark

- [Hugging Face: model cards](https://huggingface.co/docs/hub/model-cards)
- [European Commission: AI regulatory framework](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [Open Source Initiative: Open Source AI Definition](https://opensource.org/ai/open-source-ai-definition)`,
          lecture_notes: `#### Key points
- Fine-tuning can weaken safety; re-test and add filters for high-risk uses.
- Test for bias across relevant groups; fairness matters most for high-impact uses.
- Publish model cards with data, uses, results and limitations.
- Respect base model and dataset licences; consider sharing only adapters or keeping models private.
- Check AI regulations for general-purpose models and high-risk uses.

#### Words to know
- **Responsible release:** checking and documenting a model before sharing.
- **Fairness testing:** comparing performance across groups.
- **Output filter:** a check that blocks harmful outputs.
- **General-purpose AI model:** a model usable for many tasks, with specific duties in some laws.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_06_03',
          section_id: 'sec_opm_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of responsible open models.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_opm_26',
              lesson_id: 'les_opm_06_03',
              question: 'Why prefer safetensors files?',
              options: [
                'They are smaller than any quantised format',
                'They always make models more accurate',
                'They remove the need to check licences',
                'They store only tensors and can’t run hidden code',
              ],
              position: 1,
            },
            {
              id: 'q_opm_27',
              lesson_id: 'les_opm_06_03',
              question: 'A model repository requires trust_remote_code=True. What should you do?',
              options: [
                'Convert the code to a PDF first',
                'Rename the repository and load it',
                'Review the code and trust the source before enabling it',
                'Enable it immediately for every model',
              ],
              position: 2,
            },
            {
              id: 'q_opm_28',
              lesson_id: 'les_opm_06_03',
              question: 'How can you check whether a fine-tuned model memorised training data?',
              options: [
                'Read the base model’s licence',
                'Prompt it with partial training examples and look for copies',
                'Count the number of epochs used',
                'Check the size of the adapter file',
              ],
              position: 3,
            },
            {
              id: 'q_opm_29',
              lesson_id: 'les_opm_06_03',
              question: 'What can fine-tuning on harmless data do to safety behaviour?',
              options: [
                'Weaken it, so safety tests must be re-run',
                'Always strengthen it automatically',
                'Have no effect in any case',
                'Remove the model’s licence',
              ],
              position: 4,
            },
            {
              id: 'q_opm_30',
              lesson_id: 'les_opm_06_03',
              question: 'Your model was trained on confidential customer emails. What is the safest sharing choice?',
              options: [
                'Share the training data alongside it',
                'Upload it under a different name',
                'Publish it publicly with no model card',
                'Keep it private and document it internally',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_opm_07',
      course_id: 'crs_open_models_41',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_opm_07_01',
          section_id: 'sec_opm_07',
          title: '7.1 Capstone: a fine-tuning project plan',
          type: 'article',
          summary: 'Plan a complete open model project with evidence and responsibility built in.',
          implementation_tip: 'Licence first, baseline first, data quality, fair evaluation.',
          content: `### Capstone: a fine-tuning project plan

Bring the course together by planning (and, if you can, running) a complete open model project.

![The capstone plan: model and licence, hardware and runtime, baseline, dataset, fine-tuning, evaluation, serving, and responsibility.](/lesson-images/open-models/capstone-plan.svg)

#### 1. Requirements

1. **Model choice:** three candidates with family, size, licence and model card notes (Module 1).
2. **Licence record:** commercial use, restrictions and your decision (Module 1).
3. **Memory plan:** estimates at two precisions and your hardware (Module 2).
4. **Baseline:** base model outputs on 20 or more test examples with your best prompt (Modules 2 and 3).
5. **Decision:** prompting, retrieval, tools or fine-tuning, with reasons (Module 3).
6. **Dataset:** at least 30 examples (more if running), a labelling guide, quality checks and splits (Module 4).
7. **Training plan or run:** LoRA settings, loss tracking and checkpoint choice (Module 4).
8. **Evaluation:** a scorecard comparing base and fine-tuned on task, side effects and safety (Module 5).
9. **Serving plan:** option, load expectations, monitoring and rollback (Module 5).
10. **Responsibility:** privacy, model intake checklist, bias tests and a model card (Module 6).

> **Free route:** a free notebook GPU, small models and the free Hugging Face libraries cover everything.

#### 2. Self-check rubric

| Area | Strong work |
|---|---|
| **Choice** | Fit-for-task model with a checked licence |
| **Evidence** | Baseline first; fair comparison on held-out data |
| **Data** | Consistent, checked, lawful, leak-free splits |
| **Training** | Sensible settings; overfitting watched |
| **Operations** | Realistic serving, monitoring and rollback |
| **Responsibility** | Privacy, safe files, safety and bias tested, documented |

#### 3. Share it (optional)

Share your evaluation scorecard and model card (no confidential data) in the lesson's **Q&A** tab, and review another learner's plan.

#### Your turn

Write your plan. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: model choice, licence, memory, baseline, decision, dataset, training, evaluation, serving, responsibility.
- Strong projects are evidence-led, data-focused and responsibly documented.

#### Your checklist
- Model chosen and licence recorded.
- Baseline measured and decision made.
- Dataset built and training planned or run.
- Evaluation, serving and responsibility documented.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_opm_07_02',
          section_id: 'sec_opm_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

![A static timeline of the course modules: foundations, running models, working in code, fine-tuning, evaluation and serving, and responsibility.](/lesson-images/open-models/review-timeline.svg)

#### 1. The big ideas, module by module

**Module 1: Foundations.** Closed, open-weight and open-source AI; benefits and trade-offs; families, sizes and variants; start small. Licences from permissive to non-commercial; read the text; model and dataset cards; keep records.

**Module 2: Running models.** Memory ≈ parameters × bytes; KV cache; GPUs, unified memory, CPUs; quantisation trade-offs; GGUF. Local runtimes and APIs; settings; secure local servers; baseline outputs.

**Module 3: Working in code.** Transformers Auto classes; chat templates; tokens; 4-bit loading; pinned revisions. Prompting, retrieval, tools or fine-tuning; fine-tune for format, style and narrow tasks; baseline first.

**Module 4: Fine-tuning.** Messages-format JSONL; quality over quantity; anonymise; checks; train, validation and test splits; leakage. LoRA and QLoRA; rank, alpha, targets, learning rate, epochs; TRL SFTTrainer; overfitting; merging adapters.

**Module 5: Evaluation and serving.** Fair comparison with the best prompt; task metrics; side effects and safety; error analysis. Local runtimes vs vLLM vs managed hosting; batching; total cost; versioning, monitoring and rollback.

**Module 6: Responsibility.** Data protection still applies; memorisation; safetensors; remote code; official sources; gateways. Safety re-testing, bias tests, model cards, licence compliance, regulation.

#### 2. Ten questions to test yourself

1. What is the difference between open-weight and open-source AI?
2. What should you check in a model licence?
3. Estimate the 4-bit weight memory for a 14B model.
4. Why use the chat template?
5. When is retrieval better than fine-tuning?
6. Why keep a separate test set, and what is leakage?
7. What do LoRA's rank and alpha control?
8. How do you spot overfitting?
9. What should a fine-tuned model be compared with?
10. Why prefer safetensors over pickle-based files?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: licence first, baseline first, data quality, fair evaluation, safe files, documentation.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow** the Transformers, PEFT, TRL and vLLM release notes, and the model cards of models you use.
- **Next steps at ReactJav:** [Evaluating AI Systems (LLM Evals)](/courses/evaluating-ai-systems-llm-evals), [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming) and [Build Your Own AI Agent](/courses/build-your-own-ai-agent).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: foundations, running models, code, fine-tuning, evaluation and serving, responsibility.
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
