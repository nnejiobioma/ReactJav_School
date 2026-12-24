import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Applied AI Engineering guide (track id
 * applied-ai-engineering: calling models, RAG, agents, evaluation,
 * deployment), keyed by lesson number. Staff only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const CL = 'https://platform.claude.com/docs/en';

const GET_STARTED = s('Get started with Claude (Anthropic docs)', `${CL}/get-started`, 'First API call, keys and SDK set-up.');
const PROMPTING = s('Prompting best practices (Anthropic docs)', `${CL}/build-with-claude/prompt-engineering/claude-prompting-best-practices`, 'Clear instructions, examples, XML tags and roles, with examples.');
const TOOL_USE = s('Tool use overview (Anthropic docs)', `${CL}/agents-and-tools/tool-use/overview`, 'How tools work and the request–result cycle.');
const AGENTS = s('Building effective agents (Anthropic)', 'https://www.anthropic.com/research/building-effective-agents', 'Widely cited guide to when and how to build agents; favours simple patterns.');
const PRICING = s('Pricing (Anthropic docs)', `${CL}/about-claude/pricing`, 'Per-token prices for each model.');
const OWASP_LLM = s('OWASP Top 10 for LLM applications', 'https://genai.owasp.org/llm-top-10/', 'The main security risks for AI apps, including prompt injection.');
const DEVELOP_TESTS = s('Create strong evaluations (Anthropic docs)', `${CL}/test-and-evaluate/develop-tests`, 'How to design test sets and grading for AI features.');

export const APPLIED_AI_ENGINEERING_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'An AI API lets code send text to a model and get text back. The SDK (pip install anthropic) wraps the HTTP calls. The client reads the API key from the ANTHROPIC_API_KEY environment variable, so the key never appears in code or in Git.',
      'Safety and cost from day one: set a monthly spending limit in the provider console, keep the key in an environment variable or a .env file listed in .gitignore, and never paste it into chat or screenshots. API accounts are for adults; for under-18s, a parent or guardian owns the account.',
      'A response contains content blocks (usually text), a stop reason and usage figures (input and output tokens), which are what you pay for.',
    ],
    keyTerms: [
      { term: 'API', meaning: 'A way for your code to use another service.' },
      { term: 'API key', meaning: 'A secret that identifies your account and is billed for use.' },
      { term: 'SDK', meaning: 'A library that makes calling an API easier.' },
      { term: 'Token', meaning: 'A small piece of text; models read and write tokens and are priced per token.' },
    ],
    walkthrough: ['Set the key in the environment (or .env loaded with python-dotenv).', 'Run the example and print message.content[0].text.', 'Print message.usage and estimate the cost from the pricing page.', 'Check git status to confirm .env is not tracked.'],
    misconceptions: [
      { idea: 'Putting the key in the script is fine for practice.', correction: 'Keys in code get committed and leaked. Always use environment variables.' },
      { idea: 'Each call costs the same.', correction: 'Cost depends on input and output tokens and the model chosen.' },
    ],
    questions: ['Where does the key live, and how do we know it is not in Git?', 'How many tokens did that call use?'],
    sources: [GET_STARTED, s('python-dotenv', 'https://pypi.org/project/python-dotenv/', 'Loading a .env file into environment variables.'), PRICING],
  },
  2: {
    notes: [
      'The Messages API is stateless: send the whole conversation (alternating user and assistant messages) on every call. The system prompt sets the model’s role, rules and context for the whole conversation.',
      'max_tokens caps the length of the answer (and the cost). Longer histories cost more because every message is sent again; summarise or trim long chats.',
    ],
    keyTerms: [
      { term: 'System prompt', meaning: 'Instructions that set the model’s role and rules.' },
      { term: 'Conversation history', meaning: 'The previous messages sent with each request.' },
      { term: 'max_tokens', meaning: 'The maximum length of the reply.' },
      { term: 'Stateless', meaning: 'The API remembers nothing between calls.' },
    ],
    misconceptions: [{ idea: 'The model remembers earlier calls.', correction: 'It only sees what you send in this request.' }],
    questions: ['What does the model see on the third turn?', 'How would cost change in a 50-message chat?'],
    sources: [s('Working with the Messages API (Anthropic docs)', `${CL}/build-with-claude/working-with-messages`, 'Multi-turn conversations and message structure.'), s('Messages API reference', `${CL}/api/messages`, 'Every request parameter.'), PRICING],
  },
  3: {
    notes: [
      'Good prompts give context (who, why), clear instructions (what to do, step by step), the output format and examples of good answers. Separating parts with XML-style tags (<document>…</document>) helps the model tell instructions from data.',
      'Prompt design is iterative: keep a few test inputs, change one thing at a time and compare outputs.',
    ],
    keyTerms: [
      { term: 'Few-shot examples', meaning: 'Sample inputs and ideal outputs included in the prompt.' },
      { term: 'Delimiters / tags', meaning: 'Markers that separate instructions from content.' },
    ],
    misconceptions: [{ idea: 'Clever tricks matter most.', correction: 'Clear, specific instructions and good examples matter most.' }],
    questions: ['What context is the model missing?', 'How will you know the new prompt is better?'],
    sources: [PROMPTING, s('Prompt engineering overview (Anthropic docs)', `${CL}/build-with-claude/prompt-engineering/overview`, 'When and how to improve prompts.'), DEVELOP_TESTS],
  },
  4: {
    notes: [
      'Programs need predictable data, so ask for JSON and validate it. Pydantic models describe the expected shape and raise ValidationError when data does not match. Structured outputs features can constrain the model to a JSON schema.',
      'Always validate model output before using it: check types, required fields and sensible values, and decide what happens on failure (retry or show an error).',
    ],
    keyTerms: [
      { term: 'JSON', meaning: 'A text format for structured data.' },
      { term: 'Schema', meaning: 'A description of the data’s required shape.' },
      { term: 'Validation', meaning: 'Checking data matches the schema.' },
    ],
    walkthrough: ['Define the Invoice model from the example.', 'Ask the model for JSON matching those fields.', 'Parse and validate with Invoice.model_validate_json.', 'Feed in broken JSON to show the ValidationError path.'],
    misconceptions: [{ idea: 'If you ask for JSON you always get valid JSON.', correction: 'Without constraints it can vary; validate every time.' }],
    questions: ['What happens if total comes back as text?', 'Should the app retry or show an error?'],
    sources: [s('Structured outputs (Anthropic docs)', `${CL}/build-with-claude/structured-outputs`, 'Getting schema-conforming JSON.'), s('Pydantic models', 'https://pydantic.dev/docs/validation/latest/concepts/models/', 'Defining and validating models.'), PROMPTING],
  },
  5: {
    notes: [
      'Streaming sends the answer in pieces as it is generated, so users see text immediately. The SDKs have stream helpers that also return the final message.',
      'Handle errors: rate limits (429) and overloaded errors (529) are temporary, so retry with backoff (the SDKs retry some automatically); 400 errors mean the request itself is wrong; 401 means a bad key.',
    ],
    keyTerms: [
      { term: 'Streaming', meaning: 'Receiving the reply bit by bit as it is written.' },
      { term: 'Rate limit', meaning: 'A cap on requests or tokens per minute.' },
      { term: 'Exponential backoff', meaning: 'Waiting longer after each failed retry.' },
    ],
    misconceptions: [{ idea: 'Retry every error.', correction: 'Retry temporary errors only; fix the request for 400-type errors.' }],
    questions: ['Which errors should we retry?', 'What does the user see while waiting?'],
    sources: [s('Streaming messages (Anthropic docs)', `${CL}/build-with-claude/streaming`, 'Streaming with the SDKs.'), s('Errors (Anthropic docs)', `${CL}/api/errors`, 'Error types and meanings.'), s('Rate limits (Anthropic docs)', `${CL}/api/rate-limits`, 'How limits work.')],
  },
  6: {
    notes: ['The mini project is a command-line assistant for a real task (summarising notes, drafting emails, explaining code). Combine a system prompt, history, streaming, error handling and a token budget.', 'Keep a short test list of inputs to check after each change.'],
    keyTerms: [{ term: 'CLI', meaning: 'A program used by typing in a terminal.' }],
    misconceptions: [{ idea: 'A demo that works once is finished.', correction: 'Test with varied inputs, including awkward ones.' }],
    questions: ['What real task does it help with?', 'Which inputs break it?'],
    sources: [GET_STARTED, PROMPTING, s('Errors (Anthropic docs)', `${CL}/api/errors`, 'Handling failures.')],
  },
  7: {
    notes: [
      'Retrieval-augmented generation (RAG) answers questions from your own documents: find the most relevant passages, put them in the prompt and ask the model to answer only from them. It reduces made-up answers and works with private or recent information.',
      'Documents are split into chunks (for example a few hundred words, with some overlap) so the most relevant parts can be retrieved. Chunk size is a trade-off between context and precision.',
    ],
    keyTerms: [
      { term: 'RAG', meaning: 'Retrieving relevant text and giving it to the model to answer from.' },
      { term: 'Chunk', meaning: 'A small piece of a document.' },
      { term: 'Overlap', meaning: 'Repeating some text between chunks so ideas are not cut in half.' },
    ],
    misconceptions: [{ idea: 'Just paste all documents into the prompt.', correction: 'That is costly and slow for large collections; retrieval sends only relevant parts.' }],
    questions: ['How big should our chunks be?', 'What happens if an answer spans two chunks?'],
    sources: [s('Contextual retrieval (Anthropic)', 'https://www.anthropic.com/research/contextual-retrieval', 'Clear explanation of RAG and a method to improve retrieval.'), s('Chunking strategies (Pinecone)', 'https://www.pinecone.io/learn/chunking-strategies/', 'Ways to split documents and their trade-offs.'), s('Embeddings (Anthropic docs)', `${CL}/build-with-claude/embeddings`, 'Embedding options for RAG.')],
  },
  8: {
    notes: [
      'An embedding turns text into a list of numbers (a vector) so that similar meanings get similar vectors. Cosine similarity compares two vectors: close to 1 means very similar.',
      'Embed every chunk once and store the vectors; at question time, embed the question and pick the chunks with the highest similarity.',
    ],
    keyTerms: [
      { term: 'Embedding', meaning: 'A list of numbers representing the meaning of text.' },
      { term: 'Vector', meaning: 'A list of numbers.' },
      { term: 'Cosine similarity', meaning: 'A score for how similar two vectors are.' },
    ],
    walkthrough: ['Embed three short sentences, two similar and one different.', 'Compute cosine similarity between each pair with the example function.', 'Show that the similar pair scores highest.', 'Embed a question and rank chunks by score.'],
    misconceptions: [{ idea: 'Embeddings match keywords.', correction: 'They capture meaning, so “car” and “vehicle” can match without sharing words.' }],
    questions: ['Which pair should score highest?', 'Why embed chunks only once?'],
    sources: [s('Embeddings (Anthropic docs)', `${CL}/build-with-claude/embeddings`, 'Recommended embedding providers and examples.'), s('Voyage AI embeddings docs', 'https://docs.voyageai.com/docs/embeddings', 'An embedding API used with Claude.'), s('Cosine similarity (Wikipedia)', 'https://en.wikipedia.org/wiki/Cosine_similarity', 'The maths behind the score.')],
  },
  9: {
    notes: ['A vector store saves embeddings with their text and metadata and finds nearest neighbours quickly. Chroma is simple to run locally; hosted options exist for larger apps.', 'Store metadata (document name, page) so answers can cite sources.'],
    keyTerms: [{ term: 'Vector database', meaning: 'A database designed to store and search vectors.' }, { term: 'Metadata', meaning: 'Extra information stored with each chunk, such as its source.' }],
    misconceptions: [{ idea: 'You need a big vector database to start.', correction: 'For small projects, a local store or even a list is enough.' }],
    questions: ['What metadata will we store?', 'How many results should a search return?'],
    sources: [s('Chroma introduction', 'https://docs.trychroma.com/docs/overview/introduction', 'Getting started with a local vector store.'), s('NumPy for beginners', 'https://numpy.org/doc/stable/user/absolute_beginners.html', 'Arrays and maths used for vectors.'), s('Contextual retrieval (Anthropic)', 'https://www.anthropic.com/research/contextual-retrieval', 'Improving retrieval quality.')],
  },
  10: {
    notes: ['Answer only from retrieved text: tell the model to cite which chunk each claim comes from and to say “I don’t know” when the answer is not in the text. Show sources to the user.', 'Citations features can return exact quoted spans from provided documents.'],
    keyTerms: [{ term: 'Grounding', meaning: 'Basing answers only on provided sources.' }, { term: 'Citation', meaning: 'A reference to the source of a claim.' }],
    misconceptions: [{ idea: 'RAG stops all made-up answers.', correction: 'It reduces them; prompts, citations and testing are still needed.' }],
    questions: ['What should it say if the answer is not in the documents?', 'Can the user check the source?'],
    sources: [s('Citations (Anthropic docs)', `${CL}/build-with-claude/citations`, 'Getting answers that cite source passages.'), PROMPTING, DEVELOP_TESTS],
  },
  11: {
    notes: ['Finish the document Q&A app and test it with a question set: answerable questions, unanswerable ones and tricky wording. Present the results honestly, including failures.'],
    keyTerms: [{ term: 'Test set', meaning: 'A fixed list of questions with expected answers.' }],
    misconceptions: [{ idea: 'A few good demos prove it works.', correction: 'Measured results on a test set are the real evidence.' }],
    questions: ['What share of answers were correct?', 'How does it handle unanswerable questions?'],
    sources: [DEVELOP_TESTS, s('RAG evaluation (Hugging Face cookbook)', 'https://huggingface.co/learn/cookbook/en/rag_evaluation', 'A worked example of evaluating a RAG system.'), s('Citations (Anthropic docs)', `${CL}/build-with-claude/citations`, 'Checking sources.')],
  },
  12: {
    notes: [
      'Tool use lets the model ask your code to run a function. You describe each tool (name, description, input schema). When the model wants one, it replies with a tool_use block; your code runs the function and sends back a tool_result; the model then continues.',
      'The model never runs code itself: your program decides whether and how to run each tool, which is where safety checks go. Clear tool descriptions matter as much as prompts.',
    ],
    keyTerms: [
      { term: 'Tool', meaning: 'A function the model can ask your program to run.' },
      { term: 'Input schema', meaning: 'A JSON Schema describing the tool’s arguments.' },
      { term: 'tool_result', meaning: 'The message sending the function’s output back to the model.' },
    ],
    misconceptions: [{ idea: 'The model executes the tool.', correction: 'Your code executes it; the model only requests it.' }],
    questions: ['What does the model send when it wants the weather?', 'What do we send back?'],
    sources: [TOOL_USE, s('Define tools (Anthropic docs)', `${CL}/agents-and-tools/tool-use/define-tools`, 'Writing tool definitions and descriptions.'), s('JSON Schema reference (used by tool inputs)', 'https://json-schema.org/understanding-json-schema/reference', 'How input schemas are written.')],
  },
  13: {
    notes: ['An agent loop keeps calling the model, running requested tools and sending results back until the model stops asking for tools (stop_reason is not "tool_use") or a limit is reached.', 'Always cap the number of turns and the total tokens, and log every step so behaviour can be reviewed.'],
    keyTerms: [{ term: 'Agent', meaning: 'A model that uses tools in a loop to finish a task.' }, { term: 'stop_reason', meaning: 'Why the model stopped, e.g. end_turn or tool_use.' }],
    misconceptions: [{ idea: 'More autonomy is always better.', correction: 'Simple, predictable workflows are often more reliable than open-ended agents.' }],
    questions: ['When does the loop stop?', 'What limit stops a runaway loop?'],
    sources: [AGENTS, TOOL_USE, PRICING],
  },
  14: {
    notes: ['Guardrails: give agents only the tools they need, make tools safe (read-only where possible, limited scope), ask a human to confirm risky actions (sending, paying, deleting), validate tool inputs and cap turns and spend.', 'Treat text from tools and websites as untrusted: it may contain instructions trying to hijack the agent (prompt injection).'],
    keyTerms: [{ term: 'Guardrail', meaning: 'A limit or check that keeps an AI system safe.' }, { term: 'Human in the loop', meaning: 'A person approves important actions.' }, { term: 'Least privilege', meaning: 'Giving only the access that is needed.' }],
    misconceptions: [{ idea: 'A system prompt saying “be safe” is enough.', correction: 'Safety must be enforced in code: permissions, confirmations and limits.' }],
    questions: ['Which action needs human confirmation?', 'What could a malicious web page tell the agent to do?'],
    sources: [OWASP_LLM, s('Mitigate jailbreaks and prompt injections (Anthropic docs)', `${CL}/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks`, 'Practical defences.'), AGENTS],
  },
  15: {
    notes: ['Build the task agent with two or three well-described tools, a turn limit, logging and confirmations for risky actions. Test each tool alone first.'],
    keyTerms: [{ term: 'Logging', meaning: 'Recording what the program did, for review.' }],
    misconceptions: [{ idea: 'Add many tools to make it capable.', correction: 'Fewer, clearer tools make agents more reliable.' }],
    questions: ['Is each tool tested on its own?', 'What does the log show for a failed task?'],
    sources: [AGENTS, TOOL_USE, s('Define tools (Anthropic docs)', `${CL}/agents-and-tools/tool-use/define-tools`, 'Tool descriptions.')],
  },
  16: {
    notes: ['Finish and present the agent with examples of success and failure, its guardrails and its cost per task.'],
    keyTerms: [{ term: 'Cost per task', meaning: 'Average spending to complete one task.' }],
    misconceptions: [{ idea: 'Hide failures in the demo.', correction: 'Showing limits builds trust and shows engineering judgement.' }],
    questions: ['What does one task cost on average?', 'Where does it fail?'],
    sources: [AGENTS, PRICING, OWASP_LLM],
  },
  17: {
    notes: ['Evaluations (evals) measure quality automatically: a test set of inputs with expected outcomes and a grader (exact match, code checks or a rubric). Run them after every change to catch regressions.', 'Start small (20–50 cases) drawn from real use, including hard and edge cases.'],
    keyTerms: [{ term: 'Eval', meaning: 'An automated test of AI output quality.' }, { term: 'Regression', meaning: 'Something that used to work getting worse after a change.' }],
    misconceptions: [{ idea: 'Reading a few outputs is enough.', correction: 'Systematic evals catch problems that spot checks miss.' }],
    questions: ['What does a pass look like for this case?', 'Did the last change improve the score?'],
    sources: [DEVELOP_TESTS, s('Your AI product needs evals (Hamel Husain)', 'https://hamel.dev/blog/posts/evals/', 'Practical, widely read guide to evals.'), s('RAG evaluation (Hugging Face cookbook)', 'https://huggingface.co/learn/cookbook/en/rag_evaluation', 'Worked example.')],
  },
  18: {
    notes: ['A model can grade outputs using a clear rubric (criteria and a scale), returning a score and reason. Check the grader against human judgement on a sample before trusting it.', 'Keep rubrics specific: “mentions the refund deadline” is better than “is helpful”.'],
    keyTerms: [{ term: 'Rubric', meaning: 'Criteria and scores for judging an answer.' }, { term: 'Model-graded eval', meaning: 'Using a model to score outputs.' }],
    misconceptions: [{ idea: 'A model grader is always right.', correction: 'Graders make mistakes; compare with human grades.' }],
    questions: ['How often does the grader agree with you?', 'Is each criterion specific?'],
    sources: [DEVELOP_TESTS, s('Your AI product needs evals (Hamel Husain)', 'https://hamel.dev/blog/posts/evals/', 'Includes model-graded checks.'), PROMPTING],
  },
  19: {
    notes: ['Reduce cost and latency: choose the smallest model that meets quality, cache repeated prompt prefixes, trim context, cap output length, stream for perceived speed and batch non-urgent work.', 'Measure before and after with evals so quality does not drop.'],
    keyTerms: [{ term: 'Latency', meaning: 'How long the user waits.' }, { term: 'Prompt caching', meaning: 'Reusing a repeated prompt prefix to cut cost and time.' }, { term: 'Batch processing', meaning: 'Sending many requests to run later at lower cost.' }],
    misconceptions: [{ idea: 'The biggest model is always best.', correction: 'Smaller or cheaper settings often meet the quality bar; measure.' }],
    questions: ['Which part of the prompt repeats every call?', 'Did quality hold after the change?'],
    sources: [s('Prompt caching (Anthropic docs)', `${CL}/build-with-claude/prompt-caching`, 'How caching works and saves money.'), s('Batch processing (Anthropic docs)', `${CL}/build-with-claude/batch-processing`, 'Cheaper asynchronous requests.'), s('Models overview (Anthropic docs)', `${CL}/models/overview`, 'Comparing models.')],
  },
  20: {
    notes: ['Main risks: prompt injection (untrusted text overriding instructions), data leaks (sending private data to services or showing it to the wrong user), excessive agency (tools that can do too much) and misuse.', 'Reduce them with least privilege, input and output checks, keeping secrets out of prompts, clear data policies and logging. Follow data protection law for personal data.'],
    keyTerms: [{ term: 'Prompt injection', meaning: 'Text that tries to override the system’s instructions.' }, { term: 'Data leak', meaning: 'Private information reaching the wrong place.' }],
    misconceptions: [{ idea: 'Prompt injection can be fully solved with a better prompt.', correction: 'It needs layered defences in code and permissions.' }],
    questions: ['What untrusted text does our app read?', 'What personal data do we send to the model?'],
    sources: [OWASP_LLM, s('Mitigate jailbreaks and prompt injections (Anthropic docs)', `${CL}/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks`, 'Defences.'), s('Prompt injection: what’s the worst that can happen? (Simon Willison)', 'https://simonwillison.net/2023/Apr/14/worst-that-can-happen/', 'Clear explanation of real risks.')],
  },
  21: {
    notes: ['Wrap the AI logic in a web API (for example with FastAPI) so any front end can use it. Validate request bodies, add rate limits and keep the API key on the server.'],
    keyTerms: [{ term: 'Endpoint', meaning: 'A URL that accepts requests, such as POST /ask.' }, { term: 'FastAPI', meaning: 'A Python framework for building APIs.' }],
    misconceptions: [{ idea: 'The API needs no limits if the front end has them.', correction: 'Anyone can call the API directly; limit it on the server.' }],
    questions: ['What does the request body contain?', 'What stops abuse of the endpoint?'],
    sources: [s('FastAPI first steps', 'https://fastapi.tiangolo.com/tutorial/first-steps/', 'Official tutorial.'), s('os.environ (Python docs)', 'https://docs.python.org/3/library/os.html#os.environ', 'Reading secrets from the environment.'), OWASP_LLM],
  },
  22: {
    notes: ['A simple front end: Streamlit builds a chat interface in pure Python, or a small HTML page can call the API with fetch. Show loading states and errors clearly.'],
    keyTerms: [{ term: 'Front end', meaning: 'The part users see and interact with.' }, { term: 'Streamlit', meaning: 'A Python library for quick web apps.' }],
    misconceptions: [{ idea: 'Call the AI API straight from browser JavaScript.', correction: 'That exposes the key; call your own API instead.' }],
    questions: ['What does the user see while waiting?', 'Where is the key?'],
    sources: [s('Build a chat app (Streamlit docs)', 'https://docs.streamlit.io/develop/tutorials/chat-and-llm-apps/build-conversational-apps', 'Official chat tutorial.'), s('Streamlit docs', 'https://docs.streamlit.io/', 'Full documentation.'), s('FastAPI docs', 'https://fastapi.tiangolo.com/', 'If the front end calls a FastAPI back end.')],
  },
  23: {
    notes: ['Deploy with secrets in the platform’s settings, rate and spending limits, logging and basic monitoring (errors, latency, cost per day). Check logs do not store personal data unnecessarily.'],
    keyTerms: [{ term: 'Monitoring', meaning: 'Watching a live app’s errors, speed and cost.' }, { term: 'Secret', meaning: 'A private value such as an API key.' }],
    misconceptions: [{ idea: 'Once deployed, it is done.', correction: 'Live apps need monitoring and updates.' }],
    questions: ['Where are secrets stored?', 'How will you notice if costs spike?'],
    sources: [s('Streamlit Community Cloud deployment', 'https://docs.streamlit.io/deploy/streamlit-community-cloud', 'Free hosting for Streamlit apps, with secrets.'), s('Deploy FastAPI (Render)', 'https://render.com/docs/deploy-fastapi', 'Deploying a FastAPI app.'), s('Rate limits (Anthropic docs)', `${CL}/api/rate-limits`, 'Planning for limits in production.')],
  },
  24: {
    notes: ['Present the projects with their eval results, guardrails and costs. Next steps: deeper evals, fine-grained agent design, or the App Development or Data Analysis tracks.'],
    keyTerms: [{ term: 'AI engineering', meaning: 'Building reliable, safe products on top of AI models.' }],
    misconceptions: [{ idea: 'AI engineering is mainly prompt writing.', correction: 'It is software engineering: testing, security, cost and reliability.' }],
    questions: ['Which project shows your skills best?', 'What would you build next?'],
    sources: [AGENTS, DEVELOP_TESTS, GET_STARTED],
  },
};
