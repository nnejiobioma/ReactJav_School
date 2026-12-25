import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Backend Basics: APIs and Databases with Node.js. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const BACKEND_BASICS_COURSE: Course = {
  id: 'crs_backend_basics_59',
  instructor_id: 'usr_instructor_001',
  title: 'Backend Basics: APIs and Databases with Node.js',
  slug: 'backend-basics-nodejs',
  description: 'Build the part of a web app that users never see but always rely on. Learn how the web works behind the scenes (requests, responses, status codes and JSON), then build a real API with Node.js and Express: routes, URL parameters, middleware, input checking and error handling. Store data in a SQLite database with safe, parameterised SQL, connect a front end with fetch and CORS, keep secrets in environment variables, protect your API with hashed passwords, rate limits and security headers, and put it online. Ends with a complete ordering API for the Chop Corner restaurant and a 30-question final test. You need basic JavaScript first.',
  category: 'Applied AI & Automation',
  track: 'Applied AI & Automation',
  level: 'Beginner',
  outcome_hook: 'Build, secure and publish a working back-end API with Node.js, Express and a database.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'HTTP, Status Codes & JSON',
    'Node.js & npm',
    'Express Routes & Middleware',
    'REST API Design',
    'Input Validation & Error Handling',
    'SQLite & Parameterised SQL',
    'Connecting a Front End (fetch & CORS)',
    'Environment Variables & Secrets',
    'API Security & Password Hashing',
    'Deploying a Node.js API',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/backend-basics-nodejs.svg',
  is_published: true,
  created_at: '2026-12-28T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_backend_basics_59',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_bkb_00',
      course_id: 'crs_backend_basics_59',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_bkb_00_00',
          section_id: 'sec_bkb_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll build, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Install Node.js and VS Code before Module 1.',
          content: `### Welcome to Backend Basics

Every time you order food in an app, log in to a website or see your bank balance, two parts work together. The **front end** is what you see and tap. The **back end** runs on a server: it stores the data, checks who you are, works out prices and keeps everything safe. This course teaches you to build that second part.

You'll use **Node.js**, which runs JavaScript on a server, and **Express**, the most widely used tool for building web APIs with Node.js. You'll store data in a **SQLite** database and connect a real front end to your API.

![How a back end fits in: the browser sends a request over the internet, the Node.js and Express server checks it and reads or saves data in the database, and then sends back a response in JSON that the page displays.](/lesson-images/backend-basics/backend-overview.svg)

#### 1. What you'll be able to do by the end

- Explain how requests, responses, HTTP methods, status codes and JSON work.
- Set up a Node.js project with npm and run JavaScript outside the browser.
- Build an API with Express: routes, URL parameters, query strings and middleware.
- Check incoming data, return clear errors and design tidy REST endpoints.
- Store and query data in a SQLite database using safe, parameterised SQL.
- Connect a front end to your API with \`fetch\`, and set up CORS and environment variables.
- Protect your API with hashed passwords, rate limits, security headers and secret keys.
- Put your API online and keep it running.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. You need basic JavaScript (variables, functions, arrays and objects) |
| **Length** | About 17 hours: 5 weeks at about 3 to 4 hours a week |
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

**A running example.** You'll follow **Tolu**, who built the ordering page for **Chop Corner**, a small restaurant in Ibadan, in ReactJav's JavaScript and React courses. Until now the menu lived inside the page and orders were only saved in the customer's browser, so the kitchen never saw them. In this course Tolu builds the **Chop Corner API**: a back end that serves the menu, accepts orders, works out the price on the server, saves everything in a database and lets the kitchen update each order's status. The menu is the same one you know: Jollof rice ₦1,500, Fried rice ₦1,600, Dodo ₦500, Chicken ₦2,000 and Zobo ₦400, with ₦800 delivery that's free for orders of ₦10,000 or more and for loyalty members.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. How the back end works** | Clients, servers, HTTP and JSON; Node.js, npm and your first server | About 1 hour 30 minutes |
| **2. Your first API** | Express servers; routes, URL parameters and query strings | About 1 hour 30 minutes |
| **3. Handling data** | POST requests, middleware and validation; REST design and error handling | About 2 hours |
| **4. Databases** | SQLite tables and SQL from Node.js; safe queries and SQL injection | About 2 hours |
| **5. Connecting a front end** | fetch, CORS and environment variables; a complete order flow | About 2 hours |
| **6. Security and going live** | Passwords, keys and protecting your API; deploying and keeping it running | About 2 hours |
| **7. Capstone and final test** | The Chop Corner API, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours |
| **Week 3** | Modules 4 and 5 | 4 hours |
| **Week 4** | Module 6 | 3 hours |
| **Week 5** | The capstone, revision and the final test | 4 hours |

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

- **A computer** running Windows, macOS or Linux. You can't run a Node.js server on a phone, so you need a laptop or desktop.
- **Node.js**, free from the official website (Lesson 2 shows how). The course was tested with Node.js 24 and 26.
- **A code editor.** We use Visual Studio Code (free).
- **A terminal.** VS Code has one built in (**Terminal → New Terminal**).
- **Basic JavaScript.** If \`const\`, functions, arrays, objects and \`async\`/\`await\` are new to you, take [JavaScript Fundamentals](/courses/javascript-fundamentals) first.

> **Free route:** Node.js, npm, Express, SQLite, VS Code and curl are all free. Lesson 12 shows hosting options with free plans for small projects.

#### 6. Related ReactJav courses

- [JavaScript Fundamentals](/courses/javascript-fundamentals) and [React for Beginners](/courses/react-for-beginners): the Chop Corner ordering page that your API will power.
- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): save your API's code and share it.
- [SQL for Beginners](/courses/sql-for-beginners): more practice writing SQL queries.
- [Cybersecurity Fundamentals](/courses/cybersecurity-fundamentals): passwords, phishing and keeping data safe.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- The front end is what users see; the back end runs on a server, stores data and makes the important decisions.
- You'll build an API with Node.js and Express, store data in SQLite and connect a front end to it.
- You need a computer, Node.js, a code editor and basic JavaScript.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Back end:** the part of an app that runs on a server, out of sight.
- **API:** a set of addresses a program can call to get or change data.
- **Node.js:** a program that runs JavaScript outside the browser.
- **Database:** an organised store of data that keeps it safe between restarts.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bkb_00_01',
          section_id: 'sec_bkb_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_pre_1',
              lesson_id: 'les_bkb_00_01',
              question: 'What does the back end of a website usually do?',
              options: [
                'Chooses the colours, fonts and layout of every page',
                'Stores data and makes key decisions on a server',
                'Prints copies of the website for customers to read',
                'Runs only in the visitor’s browser',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_pre_2',
              lesson_id: 'les_bkb_00_01',
              question: 'What is an API?',
              options: [
                'Addresses that programs call to get or change data',
                'A design style for logos, buttons and page headings',
                'A password manager that stores keys for websites',
                'A type of computer screen used by developers at work',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_pre_3',
              lesson_id: 'les_bkb_00_01',
              question: 'What does Node.js let you do?',
              options: [
                'Store your files in the cloud for free, forever',
                'Write programs without typing any text at all',
                'Run JavaScript on a server, outside the browser',
                'Design pictures and icons for websites without code',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_pre_4',
              lesson_id: 'les_bkb_00_01',
              question: 'What does the status code 404 mean?',
              options: [
                'Your internet connection is too fast',
                'The server is being rebuilt right now',
                'Everything worked perfectly as planned',
                'The thing you asked for wasn’t found',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_pre_5',
              lesson_id: 'les_bkb_00_01',
              question: 'Which HTTP method is normally used to create something new, such as an order?',
              options: [
                'GET',
                'OPEN',
                'FIND',
                'POST',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_bkb_pre_6',
              lesson_id: 'les_bkb_00_01',
              question: 'Why should a server work out the price of an order itself?',
              options: [
                'Browsers can’t add numbers correctly',
                'Prices must be kept secret from the kitchen staff',
                'Users can change anything the browser sends',
                'Working out prices makes the page more colourful',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_bkb_pre_7',
              lesson_id: 'les_bkb_00_01',
              question: 'How should a website store users’ passwords?',
              options: [
                'Inside the page’s JavaScript code for speed',
                'As salted hashes, never as the passwords',
                'In a shared spreadsheet that the team can edit',
                'In plain text so staff can read them easily',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_bkb_pre_8',
              lesson_id: 'les_bkb_00_01',
              question: 'What is SQL injection?',
              options: [
                'An attack that runs user input as a database command',
                'A vaccine that protects computers from viruses',
                'A method of backing up data to another server',
                'A way to make database queries run much faster than usual',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_01',
      course_id: 'crs_backend_basics_59',
      title: 'Module 1: How the back end works',
      position: 2,
      lessons: [
        {
          id: 'les_bkb_01_01',
          section_id: 'sec_bkb_01',
          title: '1.1 How the back end works: clients, servers and HTTP',
          type: 'article',
          summary: 'Front end and back end, requests and responses, HTTP methods, status codes, JSON and APIs.',
          implementation_tip: 'Open your browser’s Network tab and watch real requests.',
          content: `### How the back end works: clients, servers and HTTP

When a customer opens the Chop Corner page and taps **Place order**, their phone sends a message across the internet to a computer that's always on, and that computer sends a reply. In this lesson you'll learn how that conversation works: **clients and servers**, **HTTP requests and responses**, **methods**, **status codes** and **JSON**.

#### 1. Front end and back end

![Front end versus back end: the front end runs in the browser and shows the menu, buttons and basket; the back end runs on a server, keeps the real menu and prices, saves orders in a database and checks every request.](/lesson-images/backend-basics/front-vs-back.svg)

- The **front end** (or **client**) runs in the visitor's browser or app. It's everything they see and tap.
- The **back end** (or **server**) is a program running on a computer that's always connected to the internet. It stores data and makes the decisions that matter.

A key idea for the whole course: **the front end can't be trusted.** Anyone can open the browser's developer tools and change the page's code or the data it sends. Important rules, such as prices and who is allowed to do what, must be checked on the server.

#### 2. Requests and responses

The client and server talk using **HTTP** (HyperText Transfer Protocol). Every conversation has two parts:

![An HTTP request and response written out: the request uses the GET method for the address /api/menu with a header saying it accepts JSON; the response has status 200 OK, a content type of JSON and a body listing menu items.](/lesson-images/backend-basics/request-response.svg)

- A **request** says what the client wants: a **method** (such as \`GET\`), an **address** (such as \`/api/menu\`), **headers** (extra information) and sometimes a **body** (data being sent, such as a new order).
- A **response** gives the result: a **status code** (such as \`200\`), headers, and usually a **body** with the data.

Websites use **HTTPS**, which is HTTP with encryption, so nobody in between can read or change the messages. You'll use plain HTTP on your own computer while you develop.

#### 3. HTTP methods

The method tells the server what kind of action you want:

| Method | Meaning | Chop Corner example |
|---|---|---|
| **GET** | Read something | Get the menu |
| **POST** | Create something new | Place a new order |
| **PUT** | Replace something completely | Replace a whole menu item |
| **PATCH** | Change part of something | Change an order's status to "cooking" |
| **DELETE** | Remove something | Cancel a test order |

A \`GET\` request should never change anything; it only reads. That matters, because browsers, search engines and caches may repeat \`GET\` requests on their own.

#### 4. Status codes

Every response starts with a three-digit **status code**. The first digit tells you the family:

![The four families of status codes: 2xx success such as 200 OK and 201 Created; 3xx redirection such as 301 Moved; 4xx client errors such as 400 Bad Request, 401 Unauthorized and 404 Not Found; and 5xx server errors such as 500 Internal Server Error.](/lesson-images/backend-basics/status-codes.svg)

A simple way to remember: **4xx means "you (the client) need to fix something"** and **5xx means "we (the server) broke"**. Choosing the right code helps the front end show a helpful message.

#### 5. JSON: the language of APIs

APIs usually send data as **JSON** (JavaScript Object Notation). It looks almost exactly like JavaScript objects and arrays:

\`\`\`json
{
  "id": 5,
  "name": "Zobo",
  "price": 400,
  "category": "Drinks"
}
\`\`\`

Two differences from JavaScript: in JSON, **property names must be in double quotes**, and you can't include functions or comments. In JavaScript, \`JSON.stringify(object)\` turns an object into JSON text and \`JSON.parse(text)\` turns JSON text back into an object.

#### 6. What an API is

An **API** (Application Programming Interface) is a set of addresses, called **endpoints**, that other programs can call. Chop Corner's API will have endpoints such as:

- \`GET /api/menu\`: the menu
- \`GET /api/menu/5\`: one menu item
- \`POST /api/orders\`: place an order
- \`GET /api/orders/12\`: check an order's status

The ordering page, a future mobile app and the kitchen's screen can all use the same API.

#### 7. See it for yourself

Open any website, press **F12** (or right-click and choose **Inspect**), open the **Network** tab and reload the page. Each row is a request. Click one to see its method, status code, headers and response. Sites that load data while you use them show requests marked **Fetch/XHR**: those are API calls.

#### A real example

Tolu opens the Network tab on a food-delivery website and taps a restaurant. A \`GET\` request returns a JSON list of dishes with status \`200\`. Trying an address that doesn't exist returns \`404\`. Tolu sketches the four endpoints Chop Corner needs.

#### Your turn

1. Open the Network tab on a website you use and find three requests. Note each method and status code.
2. Find a request that returned JSON and look at its response.
3. Write down which HTTP method you'd use to: read a menu, place an order, change an order's status and delete a test order.
4. Write the JSON for one Chop Corner menu item.

#### Official pages

- [MDN: An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [MDN: Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)
- [MDN: Client-server overview](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Client-Server_overview)`,
          lecture_notes: `#### Key points
- The front end runs on the user’s device and can be changed by them; the back end runs on a server and makes the important decisions.
- HTTP is a request and response conversation: method, address, headers and body; then status code, headers and body.
- GET reads, POST creates, PUT replaces, PATCH changes part, DELETE removes. GET must never change data.
- 2xx success, 3xx go elsewhere, 4xx the client must fix something, 5xx the server failed.
- APIs usually send JSON; property names need double quotes.

#### Words to know
- **Client:** the program that sends requests, such as a browser.
- **Server:** the program that receives requests and sends responses.
- **Endpoint:** one address of an API, such as GET /api/menu.
- **Status code:** the three-digit number at the start of a response.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bkb_01_02',
          section_id: 'sec_bkb_01',
          title: '1.2 Node.js, npm and your first server',
          type: 'article',
          summary: 'Installing Node.js, running JavaScript outside the browser, npm projects and a server with Node’s http module.',
          implementation_tip: 'On Windows PowerShell, type curl.exe rather than curl.',
          content: `### Node.js, npm and your first server

JavaScript started life inside web browsers. **Node.js** lets you run it anywhere, including on a server. In this lesson you'll install Node.js, run your first program, set up a project with **npm** and build a tiny web server with nothing but Node's built-in tools.

#### 1. Installing Node.js

1. Go to the official Node.js download page and choose the version marked **LTS** (Long-Term Support). LTS versions get security fixes for years, so they're the right choice for real projects. At the end of 2026, the current LTS is Node.js 26.
2. Run the installer and accept the defaults. **npm**, the package manager, comes with it.
3. Open a new terminal and check both are installed:

\`\`\`bash
node --version
npm --version
\`\`\`

You should see version numbers, such as \`v26.15.1\` and \`11.17.0\`. If the command isn't found, close and reopen the terminal, or restart your computer.

#### 2. Your first Node.js program

Make a folder called \`chop-corner-api\`, open it in VS Code, and create a file called \`hello.js\`:

![Running a first Node.js program: a file called hello.js with an array of three dishes and two console.log lines; running node hello.js prints Hello from Node.js! and Chop Corner has 3 dishes today.](/lesson-images/backend-basics/node-hello.svg)

In the terminal, run \`node hello.js\`. Node.js reads the file and runs it. There's no web page here: \`console.log\` prints straight into the terminal. Most of the JavaScript you already know (variables, functions, arrays, objects, \`async\`/\`await\`) works the same in Node.js. What's different is that there's no \`document\` or \`window\`, because there's no page. Instead, Node.js gives you tools for files, networks and servers.

#### 3. Setting up a project with npm

Real projects use **packages**: code that other developers have published for everyone to use. **npm** installs and keeps track of them. Start a project with:

\`\`\`bash
npm init -y
npm pkg set type=module
\`\`\`

- \`npm init -y\` creates **package.json**, the project's ID card: its name, version, scripts and the packages it needs.
- \`npm pkg set type=module\` tells Node.js to use modern \`import\` and \`export\` statements, the same ones you used in the React course.

![The files in a Node.js project: package.json describes the project and lists its packages; package-lock.json records the exact versions installed; node_modules holds the downloaded packages and is never committed; .gitignore lists node_modules and .env so Git ignores them.](/lesson-images/backend-basics/project-files.svg)

When you install a package (you'll install Express in the next lesson), npm downloads it into a folder called \`node_modules\` and records it in \`package.json\`. Anyone who downloads your project runs \`npm install\` to get the same packages, so **\`node_modules\` never goes into Git**. Create a \`.gitignore\` file now containing:

\`\`\`
node_modules
.env
\`\`\`

**A word on safety.** Anyone can publish a package to npm, and fake packages with names close to popular ones do appear. Install only well-known packages, check the spelling, and run \`npm audit\` from time to time to check for known security problems.

#### 4. A web server with no extra tools

Node.js has a built-in \`http\` module that can answer web requests. Create \`plain-server.js\`:

![A tiny web server using Node’s built-in http module: createServer answers every request with status 200, a plain text content type and the words Welcome to Chop Corner!, and listen starts it on port 3000.](/lesson-images/backend-basics/plain-server.svg)

Run \`node plain-server.js\`, then open **http://localhost:3000** in your browser. You'll see *Welcome to Chop Corner!*

- **\`localhost\`** means "this computer". Only you can reach it, which makes it perfect for practice.
- **Port 3000** is like a door number. One computer can run many servers, each on a different port.
- The function you pass to \`createServer\` runs **once for every request**. \`req\` (request) describes what was asked; \`res\` (response) is how you answer.
- The server keeps running until you stop it with **Ctrl + C** in the terminal. If you change the code, stop it and start it again to see the change.

This works, but answering different addresses, reading JSON and handling errors by hand quickly gets messy. That's why almost every Node.js API uses a framework such as **Express**, which you'll meet next.

#### 5. Testing from the terminal with curl

**curl** is a free command-line tool, already installed on Windows 10 and 11, macOS and most Linux systems, for sending requests without a browser:

\`\`\`bash
curl -i http://localhost:3000
\`\`\`

The \`-i\` option shows the status line and headers as well as the body, so you'll see \`HTTP/1.1 200 OK\` and \`Content-Type: text/plain\` above the message.

**On Windows, type \`curl.exe\`** in PowerShell (the default terminal in VS Code on Windows). In PowerShell, plain \`curl\` runs a different built-in command with different options, so \`curl -i\` gives a confusing error. In Command Prompt, macOS and Linux, plain \`curl\` is fine. You'll use curl throughout the course to test endpoints that a browser can't easily call, such as \`POST\` requests.

#### A real example

Tolu installs the LTS version of Node.js, runs \`hello.js\`, then starts \`plain-server.js\` and visits it on their laptop. Running \`curl -i\` shows the \`200 OK\` status they read about in Lesson 1. They stop the server with Ctrl + C and add a \`.gitignore\`.

#### Your turn

1. Install Node.js LTS and check \`node --version\` and \`npm --version\`.
2. Create \`hello.js\` and run it with Node.js.
3. Set up a project with \`npm init -y\` and \`npm pkg set type=module\`, and add a \`.gitignore\`.
4. Run \`plain-server.js\`, visit it in a browser and test it with \`curl -i\`.
5. Change the message, restart the server and check the change appears.

#### Official pages

- [Node.js: Download](https://nodejs.org/en/download): choose the LTS version
- [Node.js: Introduction to Node.js](https://nodejs.org/learn/getting-started/introduction-to-nodejs)
- [Node.js: Release schedule and LTS versions](https://nodejs.org/en/about/previous-releases)
- [Node.js: HTTP module](https://nodejs.org/api/http.html)
- [npm: npm init](https://docs.npmjs.com/cli/v11/commands/npm-init/)
- [curl: Manual](https://curl.se/docs/manpage.html)`,
          lecture_notes: `#### Key points
- Node.js runs JavaScript outside the browser. Install the LTS version; npm comes with it.
- npm init -y creates package.json; npm pkg set type=module turns on import and export.
- Packages go into node_modules, which is never committed; .gitignore should list node_modules and .env.
- Node’s built-in http module can answer requests; a framework such as Express makes this much easier.
- localhost means your own computer; a port is like a door number. Stop a server with Ctrl + C.
- curl -i sends a request from the terminal and shows the status and headers.

#### Words to know
- **npm:** the tool that installs and tracks JavaScript packages.
- **Package:** reusable code published for others to use.
- **package.json:** the file that describes a project and its packages.
- **localhost:** the address of your own computer.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_bkb_01_03',
          section_id: 'sec_bkb_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of HTTP, Node.js and npm.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_01',
              lesson_id: 'les_bkb_01_03',
              question: 'Why must important rules such as prices be checked on the server?',
              options: [
                'Users can change the front end and the data it sends',
                'Servers have bigger screens, so they can show the rules',
                'The front end is always offline when orders are placed',
                'Browsers can’t run any JavaScript',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_02',
              lesson_id: 'les_bkb_01_03',
              question: 'Which status code family means the client needs to fix something?',
              options: [
                '2xx, such as 200 or 201',
                '3xx, such as 301 or 304',
                '5xx, such as 500 or 503',
                '4xx, such as 400 or 404',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_03',
              lesson_id: 'les_bkb_01_03',
              question: 'Which HTTP method should only read data and never change it?',
              options: [
                'PUT',
                'PATCH',
                'GET',
                'POST',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_04',
              lesson_id: 'les_bkb_01_03',
              question: 'What does npm init -y create?',
              options: [
                'A fresh copy of Node.js inside the folder',
                'A package.json file for the project',
                'A new web browser for testing',
                'A database table that stores the project',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_05',
              lesson_id: 'les_bkb_01_03',
              question: 'Why is node_modules listed in .gitignore?',
              options: [
                'Its packages can be reinstalled by anyone with npm install',
                'It contains your passwords and secret keys, so it’s private',
                'Git can’t store folders, so every folder must be listed',
                'It holds the only copy of your code, which must stay local',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_02',
      course_id: 'crs_backend_basics_59',
      title: 'Module 2: Your first API',
      position: 3,
      lessons: [
        {
          id: 'les_bkb_02_01',
          section_id: 'sec_bkb_02',
          title: '2.1 Your first Express server',
          type: 'article',
          summary: 'Installing Express, routes, sending JSON, automatic restarts and reading error messages.',
          implementation_tip: 'Use npm run dev so the server restarts when you save.',
          content: `### Your first Express server

**Express** is a small, popular framework that makes building web servers and APIs in Node.js much simpler. In this lesson you'll install it, build your first Express server, return JSON and set up automatic restarts so you can work faster.

#### 1. Installing Express

In your \`chop-corner-api\` folder, run:

\`\`\`bash
npm install express
\`\`\`

npm downloads Express into \`node_modules\` and adds it to \`package.json\` under \`"dependencies"\`. This course uses **Express 5**, the current version. Some older tutorials online use Express 4; most code is the same, but a few details differ, and the Express website has a guide to the changes.

#### 2. Hello, Express

Create \`server.js\`:

![A first Express server: import express, create the app, add a route for GET / that sends Chop Corner API is running, and listen on port 3000; curl shows status 200 and the text.](/lesson-images/backend-basics/express-first.svg)

Line by line:

- \`const app = express();\` creates your application.
- \`app.get('/', handler)\` is a **route**: "when a \`GET\` request arrives for the address \`/\`, run this function". The function receives \`req\` and \`res\`, just like the plain server.
- \`res.send(...)\` sends a response. Express sets the status to \`200\` and the content type for you.
- \`app.listen(3000, ...)\` starts the server on port 3000.

Run \`node server.js\` and visit http://localhost:3000.

#### 3. Sending JSON

APIs send data, not sentences. Add the menu and a route that returns it as JSON:

\`\`\`js
const menu = [
  { id: 1, name: 'Jollof rice', price: 1500, category: 'Mains' },
  { id: 2, name: 'Fried rice', price: 1600, category: 'Mains' },
  { id: 3, name: 'Dodo', price: 500, category: 'Sides' },
  { id: 4, name: 'Chicken', price: 2000, category: 'Mains' },
  { id: 5, name: 'Zobo', price: 400, category: 'Drinks' },
];

app.get('/api/menu', (req, res) => {
  res.json(menu);
});
\`\`\`

\`res.json(menu)\` turns the array into JSON text and sets the header \`Content-Type: application/json\`, so the client knows how to read it. Visit http://localhost:3000/api/menu and you'll see the five dishes. Many browsers show JSON neatly, with a "pretty print" option.

Notice the addresses start with \`/api\`. That's a common habit: it keeps API endpoints separate from any web pages the same server might show.

#### 4. Automatic restarts with --watch

Stopping and starting the server after every change gets tiring. Node.js can watch your files and restart automatically:

![The development loop with watch mode: edit and save server.js, Node restarts the server automatically, then test the change in the browser or with curl, and repeat.](/lesson-images/backend-basics/dev-loop.svg)

Add scripts to \`package.json\` so you don't have to remember the commands:

\`\`\`json
"scripts": {
  "dev": "node --watch --env-file-if-exists=.env server.js",
  "start": "node server.js"
}
\`\`\`

Now run \`npm run dev\` while you work. Each time you save, the server restarts. You'll use \`npm start\` when the API runs for real. (The \`--env-file-if-exists\` part loads secret settings from a \`.env\` file, which you'll use in Module 5.)

#### 5. Reading error messages

You'll make mistakes; everyone does. When the server crashes, the terminal shows an error with a file name and line number, for example:

\`\`\`
SyntaxError: Unexpected token '}'
    at file:///…/chop-corner-api/server.js:12
\`\`\`

Read the **first line** (what went wrong) and the **file and line number** (where). Two common ones for beginners:

- **\`Error: listen EADDRINUSE: address already in use :::3000\`**: another server is already using port 3000. Stop the other one (Ctrl + C in its terminal) or use a different port.
- **\`Cannot find package 'express'\`**: you haven't run \`npm install\` in this folder, or you're in the wrong folder.

#### A real example

Tolu installs Express, writes \`server.js\` and adds the \`/api/menu\` route. With \`npm run dev\` running, they change the price of Zobo in the array, save, and refresh: the new price appears without restarting anything. They change it back and note how much faster this is.

#### Your turn

1. Install Express and create \`server.js\` with a \`GET /\` route.
2. Add the Chop Corner menu and a \`GET /api/menu\` route that uses \`res.json\`.
3. Add the \`dev\` and \`start\` scripts and run \`npm run dev\`.
4. Change something, save, and check the server restarts on its own.
5. Start a second copy of the server on the same port and read the error message.

#### Official pages

- [Express: Installing](https://expressjs.com/en/starter/installing/)
- [Express: Hello world example](https://expressjs.com/en/starter/hello-world/)
- [Express 5 API reference](https://expressjs.com/en/5x/api/): res.send, res.json and more
- [Node.js: Command-line options](https://nodejs.org/api/cli.html): includes --watch
- [VS Code: Node.js tutorial](https://code.visualstudio.com/docs/nodejs/nodejs-tutorial)`,
          lecture_notes: `#### Key points
- Install Express with npm install express; this course uses Express 5.
- app.get(path, handler) is a route; the handler receives req and res.
- res.send sends text; res.json sends JSON with the right Content-Type header.
- Start API addresses with /api to keep them separate from web pages.
- node --watch restarts the server when you save; put commands in package.json scripts.
- Read the first line of an error and its file and line number.

#### Words to know
- **Framework:** a ready-made structure that handles common jobs for you.
- **Route:** a rule that connects a method and address to a function.
- **Handler:** the function that runs when a route matches.
- **npm script:** a named command in package.json, run with npm run.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_02_02',
          section_id: 'sec_bkb_02',
          title: '2.2 Routes, URL parameters and query strings',
          type: 'article',
          summary: 'Reading one item with route parameters, filtering with query strings, 404s, route order and testing tools.',
          implementation_tip: 'Remember that everything in a URL arrives as text.',
          content: `### Routes, URL parameters and query strings

A menu with five items is easy, but customers want to look at one dish, or only the drinks, or everything under ₦1,000. In this lesson you'll make your API answer those questions using **route parameters** and **query strings**, and return a proper **404** when something doesn't exist.

#### 1. The parts of a URL

![The parts of two API addresses: in /api/menu/5 the path names the resource and 5 is a route parameter read with req.params.id; in /api/menu?category=Mains&maxPrice=1600 everything after the question mark is a query string read with req.query.](/lesson-images/backend-basics/url-parts.svg)

- A **route parameter** is part of the path that changes, such as the \`5\` in \`/api/menu/5\`. Use it to identify **one specific thing**.
- A **query string** comes after a \`?\`, with \`name=value\` pairs joined by \`&\`. Use it to **filter, sort or search** a list.

#### 2. Route parameters

![A route with a parameter: app.get for /api/menu/:id finds the item whose id equals Number of req.params.id; if none is found it returns status 404 with an error message, otherwise it sends the item. Requests for item 5 and item 42 show both results.](/lesson-images/backend-basics/route-params.svg)

- \`:id\` in the route means "any value here; call it \`id\`". Express puts it in \`req.params.id\`.
- **Everything in a URL arrives as text.** \`req.params.id\` is the string \`"5"\`, not the number \`5\`, so \`Number(...)\` converts it before comparing with \`===\`. Forgetting this is a very common bug: \`"5" === 5\` is \`false\`, so nothing would ever be found.
- \`res.status(404)\` sets the status code before sending. The \`return\` stops the function, so it doesn't try to send a second response. Sending two responses to one request causes the error *Cannot set headers after they are sent to the client*.

#### 3. Query strings

![Filtering the menu with a query string: the request asks for category Mains with a maximum price of 1600, so of the five dishes only Jollof rice and Fried rice light up; Chicken is too expensive and Dodo and Zobo are in other categories.](/lesson-images/backend-basics/query-filter.svg)

Update the menu route so customers can filter:

\`\`\`js
app.get('/api/menu', (req, res) => {
  const { category, maxPrice } = req.query;
  let items = menu;
  if (category) items = items.filter((item) => item.category === category);
  if (maxPrice) items = items.filter((item) => item.price <= Number(maxPrice));
  res.json(items);
});
\`\`\`

- \`req.query\` is an object with every query value, again **as text**.
- If a value is missing, it's \`undefined\`, so the \`if\` skips that filter. Without any query, you get the whole menu.
- Running \`curl.exe "http://localhost:3000/api/menu?category=Mains&maxPrice=1600"\` returns Jollof rice and Fried rice. (Put the address in quotes, because \`&\` has a special meaning in terminals.)

#### 4. Route order and naming

Express checks routes **from top to bottom** and uses the first one that matches. Good habits:

- Use **plural nouns** for collections: \`/api/menu\`, \`/api/orders\`. Use the method, not the address, to say what to do: \`POST /api/orders\`, not \`/api/createOrder\`.
- Put specific routes before general ones. For example, a route for \`/api/orders/today\` must come **before** \`/api/orders/:id\`, or Express will treat "today" as an id.
- Keep addresses lowercase, with hyphens between words: \`/api/opening-hours\`.

#### 5. Tools for testing your API

![Four ways to test an API: the browser for simple GET requests, curl in the terminal for any request, an API client app such as Postman or a VS Code extension for saved requests with a friendly screen, and automated tests that run your checks every time.](/lesson-images/backend-basics/testing-tools.svg)

A browser's address bar can only send \`GET\` requests, so for anything else use curl or an API client app. Whichever you pick, test the **unhappy paths** too: an id that doesn't exist, a missing value, a word where a number should be. That's where bugs hide.

#### A real example

Tolu adds \`GET /api/menu/:id\`. Testing \`/api/menu/5\` works, but at first \`/api/menu/3\` returns 404 every time. The bug: they compared \`m.id === req.params.id\`, a number with a string. Adding \`Number(...)\` fixes it. Then they add the category and price filters and test \`/api/menu/42\` and \`?category=Soups\` to see the 404 and the empty list.

#### Your turn

1. Add \`GET /api/menu/:id\` that returns one item or a 404 with a JSON error.
2. Add \`category\` and \`maxPrice\` filters to \`GET /api/menu\`.
3. Test with curl: item 5, item 42, \`category=Drinks\`, and \`maxPrice=500\`.
4. Try \`/api/menu/abc\` and explain what happens and why.
5. Write down the endpoints Chop Corner will need for orders, using good names.

#### Official pages

- [Express: Routing](https://expressjs.com/en/guide/routing/): route parameters and route order
- [Express 5 API reference](https://expressjs.com/en/5x/api/): req.params and req.query
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [curl: Manual](https://curl.se/docs/manpage.html)`,
          lecture_notes: `#### Key points
- Route parameters (/api/menu/:id) identify one thing; query strings (?category=Mains) filter or sort a list.
- req.params and req.query values are always text; convert with Number() before comparing to numbers.
- Return 404 with a JSON error when something doesn’t exist, and use return so only one response is sent.
- Express matches routes from top to bottom, so put specific routes before general ones.
- Use plural nouns for collections and let the method say what to do.
- Test unhappy paths: missing items, missing values and wrong types.

#### Words to know
- **Route parameter:** a changing part of a path, such as :id.
- **Query string:** name=value pairs after a question mark in a URL.
- **404 Not Found:** the status for something that doesn’t exist.
- **Unhappy path:** a test of what happens when something goes wrong.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_02_03',
          section_id: 'sec_bkb_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of Express routes, parameters and query strings.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_06',
              lesson_id: 'les_bkb_02_03',
              question: 'What does app.get(\'/api/menu\', handler) do?',
              options: [
                'Creates a web page called menu.html in the project',
                'Runs the handler for GET requests to /api/menu',
                'Downloads the menu from the internet',
                'Deletes the menu from the database when it’s called',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_07',
              lesson_id: 'les_bkb_02_03',
              question: 'What is the difference between res.send and res.json?',
              options: [
                'res.json emails the data; res.send shows it in the browser',
                'res.send works only on Fridays; res.json works every day',
                'There is no difference; they are two names for one thing',
                'res.json sends JSON and sets the JSON content type',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_08',
              lesson_id: 'les_bkb_02_03',
              question: 'In the route /api/menu/:id, a request for /api/menu/5 gives req.params.id the value:',
              options: [
                'The number 5',
                'The text "5"',
                'undefined',
                'The whole menu',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_09',
              lesson_id: 'les_bkb_02_03',
              question: 'Which address best filters the menu to drinks only?',
              options: [
                '/api/menu/Drinks/delete',
                '/api/getDrinksNow?yes=1',
                '/api/menu?category=Drinks',
                '/api/DRINKS-ONLY-LIST.json',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_10',
              lesson_id: 'les_bkb_02_03',
              question: 'What does node --watch do?',
              options: [
                'Restarts the server automatically when you save',
                'Makes the server run faster for users on slow phones',
                'Checks your code for spelling mistakes as you type',
                'Lists the names of the server’s visitors',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_03',
      course_id: 'crs_backend_basics_59',
      title: 'Module 3: Handling data',
      position: 4,
      lessons: [
        {
          id: 'les_bkb_03_01',
          section_id: 'sec_bkb_03',
          title: '3.1 Receiving data: POST, middleware and validation',
          type: 'article',
          summary: 'Reading JSON bodies, POST routes, writing middleware and validating every input.',
          implementation_tip: 'Put request bodies in a file and send them with curl -d @file.',
          content: `### Receiving data: POST, middleware and validation

So far your API only answers questions. Now it needs to **receive** data: a customer's order. In this lesson you'll handle \`POST\` requests, learn what **middleware** is, and **validate** everything that comes in, because the server must never trust data from the outside.

#### 1. Reading a JSON body

When the front end sends an order, the data travels in the request **body** as JSON. Express needs to be told to read it:

\`\`\`js
app.use(express.json());
\`\`\`

\`app.use\` adds **middleware** (explained below) that runs for every request. \`express.json()\` reads JSON bodies and puts the result in \`req.body\`. Without it, \`req.body\` is \`undefined\`.

#### 2. A first POST route

![A first POST route: express.json reads the body, the route takes name and phone from req.body, returns 400 if either is missing, otherwise adds the order to an array and replies 201 Created with the new order.](/lesson-images/backend-basics/post-order.svg)

- \`app.post\` handles \`POST\` requests to \`/api/orders\`.
- \`req.body ?? {}\` means "use the body, or an empty object if there isn't one", so the code doesn't crash on an empty request.
- **201 Created** is the right status when something new has been made. **400 Bad Request** says the client sent something wrong.

Test it with curl. Typing JSON straight into a command is fiddly, because terminals treat quotes in their own ways (Windows PowerShell even removes them). The most reliable way, on every system, is to put the body in a file. Create \`order.json\`:

\`\`\`json
{ "name": "Ada", "phone": "08031234567" }
\`\`\`

Then send it. The \`-X\` option sets the method, \`-H\` adds a header and \`-d @order.json\` sends the file's contents as the body:

\`\`\`bash
curl.exe -i -X POST http://localhost:3000/api/orders -H "Content-Type: application/json" -d @order.json
\`\`\`

(Use \`curl\` instead of \`curl.exe\` on macOS and Linux.) You'll get \`201 Created\` and the new order. An API client app is another easy way to send bodies without the quoting puzzle.

For now, orders are kept in an array, so they **disappear every time the server restarts**. You'll fix that with a database in Module 4.

#### 3. Middleware: functions in the middle

**Middleware** is a function that runs **between** the request arriving and your route answering. It can read or change the request, stop it, or pass it on with \`next()\`.

![How a request flows through middleware: it arrives, express.json reads the body, a logger prints the method and address, the route handler builds the answer, and the response is sent. Each middleware calls next to pass the request on.](/lesson-images/backend-basics/middleware-chain.svg)

Here is a simple logger you can write yourself:

\`\`\`js
function logRequests(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  next();
}
app.use(logRequests);
\`\`\`

With it, the terminal prints a line such as \`POST /api/orders\` for every request. If a middleware forgets to call \`next()\` (and doesn't send a response), the request just hangs until the client gives up. Middleware runs **in the order you add it**, so \`app.use(express.json())\` must come before the routes that need \`req.body\`.

You'll use middleware for many jobs: reading bodies, logging, checking who's logged in, limiting how often someone can call your API, and handling errors.

#### 4. Never trust input: validation

![Trusting input versus checking it: a server that trusts input saves empty names, accepts a phone number of letters, crashes on missing data and lets people send their own prices; a server that validates checks every field, rejects bad data with a clear 400 message and only saves what it expects.](/lesson-images/backend-basics/validation.svg)

Anything can arrive at your API: not only from your own front end, but from curl, scripts or people trying to break things. **Validation** means checking each value before you use it:

\`\`\`js
const { name, phone, items } = req.body ?? {};
const errors = [];
if (typeof name !== 'string' || name.trim() === '') errors.push('Name is required');
if (typeof phone !== 'string' || !/^0\\d{10}$/.test(phone)) errors.push('Phone must be 11 digits starting with 0');
if (!Array.isArray(items) || items.length === 0) errors.push('Add at least one item');
if (errors.length) return res.status(400).json({ errors });
\`\`\`

- **Check the type**, not only whether something exists: a name should be a string, \`items\` should be an array.
- **Check the format**: the regular expression \`/^0\\d{10}$/\` means "a 0 followed by exactly 10 more digits", which suits Nigerian phone numbers like 08031234567. Adjust it for other countries.
- **Collect all the problems** and send them together, so the customer can fix everything at once.
- **Allow only what you expect** (an "allow list") rather than trying to block every bad thing you can imagine.
- **Limit sizes.** \`express.json({ limit: '10kb' })\` refuses huge bodies that could slow your server down.

Front-end checks (like the form validation in the React course) make the page friendlier, but they're **not security**. Always check again on the server.

#### A real example

Tolu adds \`express.json()\` and a \`POST /api/orders\` route. Testing with curl, an order with no phone number is saved with \`phone: undefined\`. They add validation; now the same request gets \`400\` with *Phone must be 11 digits starting with 0*, and the front end can show that message beside the phone field.

#### Your turn

1. Add \`express.json()\` and a \`POST /api/orders\` route that saves to an array and returns \`201\`.
2. Send a valid order and an invalid one with curl or an API client.
3. Write the \`logRequests\` middleware and watch the terminal.
4. Add validation for name, phone and items, returning all errors together.
5. Try sending \`"name": 42\` and an empty \`items\` array, and check you get 400.

#### Official pages

- [Express: Using middleware](https://expressjs.com/en/guide/using-middleware/)
- [Express 5 API reference](https://expressjs.com/en/5x/api/): express.json and req.body
- [OWASP: Input validation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html): how security experts check input
- [MDN: POST method](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/POST)`,
          lecture_notes: `#### Key points
- app.use(express.json()) reads JSON bodies into req.body; add it before the routes that need it.
- app.post handles POST requests; reply 201 Created for something new and 400 Bad Request for bad input.
- Middleware runs between the request and the route, in the order you add it, and must call next() or respond.
- Validate type, format and size of every value; collect all errors and return them together.
- Front-end checks are for friendliness; server checks are for safety.
- Data kept in an array disappears when the server restarts.

#### Words to know
- **Request body:** data sent with a request, usually JSON.
- **Middleware:** a function that runs between a request arriving and the response.
- **Validation:** checking that input has the right type, format and size.
- **201 Created:** the status for something newly created.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_03_02',
          section_id: 'sec_bkb_03',
          title: '3.2 Designing a REST API and handling errors',
          type: 'article',
          summary: 'REST and CRUD, PATCH and DELETE, consistent responses, and 404 and error handlers.',
          implementation_tip: 'Log full errors on the server; show users general messages.',
          content: `### Designing a REST API and handling errors

Your API is growing. Before it gets messy, it's worth learning the conventions most APIs follow, called **REST**, and building a safety net so that errors give tidy answers instead of crashing your server or leaking details.

#### 1. REST in plain words

**REST** is a set of habits for designing web APIs. The main ideas:

- Everything is a **resource** with an address: the menu, an order, a customer.
- The **method** says what to do with it.
- Responses use the right **status codes** and usually **JSON**.
- Each request carries everything the server needs; the server doesn't rely on remembering earlier requests.

![A map of REST endpoints for orders: GET /api/orders lists orders, POST /api/orders creates one and replies 201, GET /api/orders/7 reads one, PATCH /api/orders/7 changes part of it such as the status, and DELETE /api/orders/7 removes it and replies 204.](/lesson-images/backend-basics/rest-map.svg)

These four basic actions are often called **CRUD**: **C**reate (POST), **R**ead (GET), **U**pdate (PUT or PATCH) and **D**elete (DELETE).

#### 2. Update and delete

\`\`\`js
app.patch('/api/orders/:id', (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  const allowed = ['received', 'cooking', 'on the way', 'delivered'];
  if (!allowed.includes(req.body?.status)) {
    return res.status(400).json({ error: 'Unknown status' });
  }
  order.status = req.body.status;
  res.json(order);
});

app.delete('/api/orders/:id', (req, res) => {
  const index = orders.findIndex((o) => o.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Order not found' });
  orders.splice(index, 1);
  res.status(204).end();
});
\`\`\`

- **PATCH** changes only the fields sent; here, only \`status\`, and only to one of four allowed values. Never copy the whole body onto your data, or a sneaky request could change fields you never meant to allow, such as the price.
- **204 No Content** means "done, and there's nothing to send back"; \`res.end()\` sends an empty response.
- In a real restaurant you'd rarely delete orders. You'd mark them "cancelled" instead, so there's a record. And you wouldn't let just anyone change an order's status: in Module 6 you'll protect that route with a key.

#### 3. Consistent responses

Pick one shape for errors and use it everywhere, so the front end always knows where to find the message. In this course: \`{ "error": "message" }\` for one problem, and \`{ "errors": ["…", "…"] }\` for a list of validation problems. Send numbers as numbers (\`1500\`, not \`"1500"\`) and keep property names the same across endpoints.

![A conversation between the ordering page and the API: the page asks for order 7 and gets 200 with its details; it asks for order 99 and gets 404 Order not found; it tries to set the status to eaten and gets 400 Unknown status.](/lesson-images/backend-basics/api-conversation.svg)

#### 4. A safety net for errors

What if something unexpected goes wrong inside a route, such as a bug or a database problem? Express lets you add an **error-handling middleware**: a function with **four** parameters, added **after** all your routes:

![Two safety nets at the end of server.js: a 404 handler for addresses that match no route, and an error handler with four parameters that turns broken JSON into a 400 and logs any other error while replying 500 with a general message.](/lesson-images/backend-basics/error-handler.svg)

- The first handler catches any request that didn't match a route and returns a JSON 404 instead of Express's default web page.
- The second is the error handler. Express recognises it because it has four parameters, \`(err, req, res, next)\`.
- When someone sends broken JSON, \`express.json()\` raises an error whose \`type\` is \`'entity.parse.failed'\`. That's the client's mistake, so it gets a 400.
- For anything else, the handler **logs the full error on the server** (so you can fix it) but sends the client only a **general message**. Never send error details or stack traces to users: they can reveal how your system works to attackers.
- In Express 5, errors thrown inside \`async\` route handlers are passed to this handler automatically. (In Express 4 you had to do that yourself.)

#### 5. Keeping your code organised

As the API grows, one long \`server.js\` becomes hard to read. A common next step is to move related routes into their own files using \`express.Router()\`, for example \`routes/menu.js\` and \`routes/orders.js\`. For this course, one well-organised file is fine: settings at the top, then middleware, then routes grouped by resource, then the 404 and error handlers at the end.

#### A real example

Tolu adds PATCH and DELETE routes and tests them. Sending broken JSON first returns a long HTML error page that mentions folder names on Tolu's laptop. After adding the error handler, the same request returns \`400\` with \`{"error":"Invalid JSON"}\`, and the details appear only in Tolu's terminal.

#### Your turn

1. List the CRUD endpoints for orders, with the method, address and success status for each.
2. Add \`PATCH /api/orders/:id\` that only allows the four statuses.
3. Add \`DELETE /api/orders/:id\` that replies 204.
4. Add the 404 handler and the error handler at the end of \`server.js\`.
5. Send broken JSON, an unknown address and an unknown status, and check each response.

#### Official pages

- [Express: Error handling](https://expressjs.com/en/guide/error-handling/)
- [Express: Routing](https://expressjs.com/en/guide/routing/): includes express.Router
- [MDN: HTTP request methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
- [OWASP: REST security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)`,
          lecture_notes: `#### Key points
- REST: resources have addresses, methods say what to do, responses use the right status codes and JSON.
- CRUD maps to POST, GET, PUT or PATCH, and DELETE.
- PATCH should change only the fields you allow; 204 No Content means done with nothing to return.
- Use one error shape everywhere, such as { "error": "message" }.
- Add a 404 handler and a four-parameter error handler after all routes.
- Log full errors on the server; send users only a general message.

#### Words to know
- **REST:** common conventions for designing web APIs.
- **Resource:** a thing your API manages, such as an order.
- **CRUD:** create, read, update and delete.
- **Error-handling middleware:** a function with (err, req, res, next) that catches errors.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_03_03',
          section_id: 'sec_bkb_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of POST, middleware, validation, REST and errors.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_11',
              lesson_id: 'les_bkb_03_03',
              question: 'What must you add so that req.body contains the JSON sent by the client?',
              options: [
                'Nothing at all; Express always reads bodies',
                'app.use(express.json()) before the routes',
                'res.json() at the very end of every route',
                'A <form> tag at the top of the server.js file',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_12',
              lesson_id: 'les_bkb_03_03',
              question: 'Which status code should a successful POST that creates an order return?',
              options: [
                '201 Created',
                '301 Moved Permanently',
                '500 Internal Server Error',
                '404 Not Found',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_13',
              lesson_id: 'les_bkb_03_03',
              question: 'What happens if a middleware neither calls next() nor sends a response?',
              options: [
                'The server restarts itself straight away',
                'Express sends a 201 response automatically',
                'The request hangs until the client gives up',
                'The request is sent to every route twice over',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_14',
              lesson_id: 'les_bkb_03_03',
              question: 'Why should the server validate data even if the front end already checks it?',
              options: [
                'Browsers sometimes forget to run the checks on busy days',
                'Validation on the server makes the page load faster',
                'It shouldn’t; checking once in the browser is enough',
                'Requests can come from anywhere, not only your own page',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_15',
              lesson_id: 'les_bkb_03_03',
              question: 'What should an error handler send to the user when an unexpected error happens?',
              options: [
                'Nothing at all, and leave the request open until later',
                'A 200 status, so the user isn’t worried about the error',
                'A general 500 message; details go in the logs',
                'The full error message and stack trace',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_04',
      course_id: 'crs_backend_basics_59',
      title: 'Module 4: Databases',
      position: 5,
      lessons: [
        {
          id: 'les_bkb_04_01',
          section_id: 'sec_bkb_04',
          title: '4.1 Databases and SQLite',
          type: 'article',
          summary: 'Why databases, designing tables, connecting with node:sqlite, and adding and reading rows.',
          implementation_tip: 'Add the database file to .gitignore.',
          content: `### Databases and SQLite

Right now, Chop Corner's orders live in an array, so every restart wipes them out, and the kitchen loses every order. Real apps keep data in a **database**. In this lesson you'll learn why, design Chop Corner's tables and connect Node.js to a **SQLite** database.

#### 1. Why a database?

![An array in memory versus a database: the array is lost when the server restarts, is hard to search when large and can be damaged when two requests change it at once; a database keeps data on disk, finds rows quickly with SQL and handles many requests safely.](/lesson-images/backend-basics/memory-vs-database.svg)

A database stores data safely on disk, lets you ask questions with **SQL** (Structured Query Language), and enforces rules such as "every order must have a phone number".

There are many databases. **SQLite** keeps the whole database in **one file** and needs no separate server, which makes it perfect for learning and for small apps. Bigger apps often use **PostgreSQL** or **MySQL**, which run as their own servers. The SQL you learn here works in all of them with only small differences. (If SQL is new to you, ReactJav's SQL for Beginners course goes deeper.)

#### 2. Designing Chop Corner's tables

A **table** is like a spreadsheet with strict columns. Each row is one record:

![The menu_items table with columns id, name, price and category, holding five rows: Jollof rice 1500 Mains, Fried rice 1600 Mains, Dodo 500 Sides, Chicken 2000 Mains and Zobo 400 Drinks.](/lesson-images/backend-basics/menu-table.svg)

Chop Corner needs three tables:

- **menu_items**: id, name, price, category.
- **orders**: id, customer name, phone, subtotal, delivery, total, status and the time it was placed.
- **order_items**: which dishes are in which order, and how many. One order can have many items, so they get their own table, linked by \`order_id\`.

Two design tips:

- Every table gets an **id** column as its **primary key**: a number that uniquely identifies each row. SQLite fills it in automatically.
- Store money as **whole numbers** (integers), never as decimals. Computers store decimals approximately, so \`0.1 + 0.2\` gives \`0.30000000000000004\` in JavaScript. Chop Corner's prices are whole naira; for currencies with cents or kobo, store the smallest unit (for example 1550 kobo for ₦15.50).

#### 3. Connecting from Node.js

Node.js 22.13 and later include SQLite built in, through the \`node:sqlite\` module, so there's nothing to install. Create \`db.js\`:

![Setting up SQLite in db.js: import DatabaseSync from node:sqlite, open the file chop-corner.db, and run CREATE TABLE IF NOT EXISTS for menu_items with id, name, price and category columns.](/lesson-images/backend-basics/sqlite-setup.svg)

- \`new DatabaseSync('chop-corner.db')\` opens the database file, creating it if it doesn't exist.
- \`db.exec(...)\` runs SQL that doesn't return rows, such as creating tables.
- \`CREATE TABLE IF NOT EXISTS\` makes the table only the first time, so it's safe to run every time the server starts.
- \`NOT NULL\` means the column must always have a value: a simple rule the database enforces for you.
- \`export\` lets \`server.js\` use the same database with \`import { db } from './db.js';\`.

Add \`chop-corner.db\` to \`.gitignore\`: a database full of customers' names and phone numbers must never go into Git.

The \`node:sqlite\` module is newer than most of Node.js. The official documentation marks it as a **release candidate**, meaning it's nearly finished and small details could still change, so check that page if something behaves differently. Many tutorials use the popular \`better-sqlite3\` package instead, which works in almost the same way.

#### 4. Adding and reading rows

\`\`\`js
const add = db.prepare('INSERT INTO menu_items (name, price, category) VALUES (?, ?, ?)');
add.run('Jollof rice', 1500, 'Mains');
add.run('Zobo', 400, 'Drinks');

const all = db.prepare('SELECT * FROM menu_items ORDER BY id').all();
const one = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(5);
\`\`\`

- \`db.prepare(sql)\` creates a **statement** you can run many times.
- The \`?\` marks are **placeholders**. The values you pass to \`run\`, \`all\` or \`get\` fill them in, safely. (Lesson 8 explains why this matters so much.)
- \`.run(...)\` is for changes (INSERT, UPDATE, DELETE). It returns how many rows changed and the id of the last inserted row: \`{ changes: 1, lastInsertRowid: 1 }\`.
- \`.all(...)\` returns **an array** of every matching row. \`.get(...)\` returns **the first row**, or \`undefined\` if there isn't one.

To add the starting menu only once, check whether the table is empty first:

\`\`\`js
const { n } = db.prepare('SELECT COUNT(*) AS n FROM menu_items').get();
if (n === 0) {
  // add the five dishes here
}
\`\`\`

#### 5. Looking inside the database

A free program called **DB Browser for SQLite** opens \`.db\` files so you can see tables and rows, and run SQL by hand. It's a great way to check that your API saved what you expected. VS Code also has extensions that can open SQLite files.

#### A real example

Tolu creates \`db.js\` with the three tables and adds the five dishes when the table is empty. After starting the server twice, they open \`chop-corner.db\` in DB Browser: five dishes, not ten, so the "only once" check works. They add the database file to \`.gitignore\`.

#### Your turn

1. Create \`db.js\` that opens \`chop-corner.db\` and creates the \`menu_items\` table.
2. Add the five dishes, but only when the table is empty.
3. Write the SQL for the \`orders\` and \`order_items\` tables, with \`NOT NULL\` where it makes sense.
4. Read all dishes with \`.all()\` and one dish with \`.get()\`, and log them.
5. Open the database in DB Browser for SQLite and look at your rows.

#### Official pages

- [Node.js: SQLite module](https://nodejs.org/api/sqlite.html)
- [SQLite: SQL language reference](https://sqlite.org/lang.html)
- [DB Browser for SQLite](https://sqlitebrowser.org/): free tool for viewing .db files
- [ReactJav: SQL for Beginners](/courses/sql-for-beginners): more SQL practice`,
          lecture_notes: `#### Key points
- A database keeps data safe on disk, survives restarts and answers questions with SQL.
- SQLite stores a whole database in one file with no separate server; PostgreSQL and MySQL suit bigger apps.
- Give every table an id primary key; store money as whole numbers in the smallest unit.
- node:sqlite is built into current Node.js: DatabaseSync opens a file, exec runs table SQL, prepare makes statements.
- run for changes, all for many rows, get for one row (or undefined).
- Never commit the database file; add it to .gitignore.

#### Words to know
- **Table:** a set of rows with fixed columns.
- **Primary key:** a column that uniquely identifies each row.
- **Prepared statement:** SQL prepared once and run with different values.
- **Placeholder:** a ? in SQL that a value fills in safely.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_04_02',
          section_id: 'sec_bkb_04',
          title: '4.2 Using the database in your API, and stopping SQL injection',
          type: 'article',
          summary: 'Reading and saving with prepared statements, SQL injection and placeholders, updates and choosing what to return.',
          implementation_tip: 'Every user value goes in through a ? placeholder.',
          content: `### Using the database in your API, and stopping SQL injection

You have a database and an API. Now you'll connect them: your routes will read the menu from the database and save real orders. Along the way you'll meet the most famous database attack, **SQL injection**, and the simple habit that prevents it.

#### 1. Reading the menu from the database

![Routes that read from the database: GET /api/menu runs SELECT with an optional WHERE category = ? placeholder, and GET /api/menu/:id uses get with a placeholder and returns 404 when no row comes back.](/lesson-images/backend-basics/menu-from-db.svg)

The menu now comes from the database. To change a price, Chop Corner updates one row, and every customer sees it instantly, with no change to the code.

For one item, \`.get()\` returns \`undefined\` when there's no match, so the 404 check works exactly as before:

\`\`\`js
app.get('/api/menu/:id', (req, res) => {
  const item = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Menu item not found' });
  res.json(item);
});
\`\`\`

#### 2. SQL injection: the danger of gluing text into SQL

Imagine Tolu had built the query by joining text together:

\`\`\`js
// DANGEROUS: never do this
const sql = \`SELECT * FROM menu_items WHERE category = '\${category}'\`;
\`\`\`

It works for \`Drinks\`. But someone can type something else in the address:

![Gluing text into SQL versus using placeholders: when an attacker sends the category Drinks quote OR quote 1 equals 1, the glued query becomes WHERE category equals Drinks OR 1 equals 1 and returns all five dishes; with a placeholder, the same text is treated only as a value and matches nothing.](/lesson-images/backend-basics/sql-injection.svg)

Because the attacker's quote mark ends the text early, the rest of their input becomes **part of the SQL command**. Here it only reveals the whole menu, but the same trick on a login or orders table could reveal every customer's details, skip a password check or delete data. SQL injection has been behind many real data breaches, and it's still in the OWASP Top 10 list of the most serious web security risks.

**The fix is simple: always use placeholders.**

\`\`\`js
db.prepare('SELECT * FROM menu_items WHERE category = ?').all(category);
\`\`\`

With a \`?\`, the database receives the SQL and the value **separately**. Whatever the user types is only ever treated as a value, never as part of the command. When Tolu tested both versions with that input, the glued version returned all five dishes and the placeholder version returned none.

Rules to live by:

- **Every** value from a user (query string, route parameter, body, header) goes in through a placeholder.
- Never build SQL with \`+\` or template strings containing user input, even "just for testing".
- Table and column names can't be placeholders. If users choose a sort column, check it against an allow list, such as \`['price', 'name']\`.

#### 3. Saving an order

An order touches two tables: one row in \`orders\`, and one row in \`order_items\` for each dish.

![How one order is stored: order 1 for Ada in the orders table with subtotal 3400, delivery 800 and total 4200, linked by order_id to two rows in order_items: item 1 Jollof rice quantity 2 and item 5 Zobo quantity 1.](/lesson-images/backend-basics/order-tables.svg)

\`\`\`js
const result = db.prepare(
  'INSERT INTO orders (customer_name, phone, subtotal, delivery, total) VALUES (?, ?, ?, ?, ?)'
).run(name.trim(), phone, subtotal, delivery, total);
const orderId = Number(result.lastInsertRowid);

const addLine = db.prepare('INSERT INTO order_items (order_id, item_id, qty) VALUES (?, ?, ?)');
for (const line of items) addLine.run(orderId, Number(line.id), Number(line.qty));
\`\`\`

\`lastInsertRowid\` gives the new order's id, which the \`order_items\` rows need. (You'll see where \`subtotal\`, \`delivery\` and \`total\` come from in Module 5.)

In the \`order_items\` table, \`order_id INTEGER NOT NULL REFERENCES orders(id)\` records that each line belongs to an order. **Going further:** a **transaction** (\`BEGIN\`, then \`COMMIT\`) makes several changes succeed or fail together, so you never end up with half an order. You'll meet transactions in more advanced courses.

#### 4. Updating rows

\`\`\`js
const result = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, Number(req.params.id));
if (result.changes === 0) return res.status(404).json({ error: 'Order not found' });
\`\`\`

\`result.changes\` tells you how many rows were updated. If it's 0, there was no such order, so return a 404. Always include a \`WHERE\` clause in UPDATE and DELETE: without it, **every row** in the table changes.

#### 5. Choosing what to send back

Send only what the client needs. The order lookup returns the id, totals and status, but **not** the customer's phone number, because anyone who guesses an order number could call \`GET /api/orders/1\`. Choose columns by name rather than \`SELECT *\` for anything personal:

\`\`\`js
db.prepare('SELECT id, subtotal, delivery, total, status FROM orders WHERE id = ?').get(id);
\`\`\`

#### A real example

Tolu moves the menu routes to the database, then tries the "gluing" version on purpose with \`?category=Drinks' OR '1'='1\`: all five dishes come back. Switching to a placeholder returns an empty list. Tolu searches the code for every \`\${\` inside SQL and finds none left.

#### Your turn

1. Change \`GET /api/menu\` and \`GET /api/menu/:id\` to read from the database.
2. On a practice copy, build a glued query and try the injection input; then fix it with a placeholder and try again.
3. Save orders into \`orders\` and \`order_items\` using placeholders.
4. Add a status update that returns 404 when \`changes\` is 0.
5. Make \`GET /api/orders/:id\` return only the id, totals and status.

#### Official pages

- [OWASP: SQL injection prevention cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)
- [OWASP Top 10](https://owasp.org/projects/top-ten): the most serious web security risks
- [Node.js: SQLite module](https://nodejs.org/api/sqlite.html): prepare, run, get and all
- [SQLite: SQL language reference](https://sqlite.org/lang.html)`,
          lecture_notes: `#### Key points
- Routes can read and write the database with prepared statements; .get() returns undefined when nothing matches.
- SQL injection happens when user input is glued into SQL and becomes part of the command.
- Always pass user values through ? placeholders; check table or column names against an allow list.
- An order is saved as one row in orders plus one row per dish in order_items, linked by order_id.
- result.changes shows how many rows an UPDATE or DELETE affected; always use a WHERE clause.
- Return only the columns the client needs, especially for personal data.

#### Words to know
- **SQL injection:** an attack where user input becomes part of a database command.
- **Parameterised query:** SQL that uses placeholders for values.
- **Foreign key:** a column that points to a row in another table.
- **Transaction:** a group of changes that succeed or fail together.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_04_03',
          section_id: 'sec_bkb_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of databases, SQLite and SQL injection.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_16',
              lesson_id: 'les_bkb_04_03',
              question: 'Why move orders from an array into a database?',
              options: [
                'A database keeps them on disk, so they survive restarts',
                'Databases make the page more colourful for customers',
                'Arrays can’t hold text, so names and phone numbers are lost',
                'Express refuses to start when a file contains an array',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_17',
              lesson_id: 'les_bkb_04_03',
              question: 'Why should prices be stored as whole numbers in the smallest unit?',
              options: [
                'Whole numbers hide the real prices from customers',
                'Whole numbers look nicer on the page for customers',
                'Decimals cause rounding errors in computers',
                'SQLite can’t store any decimal numbers at all, ever',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_18',
              lesson_id: 'les_bkb_04_03',
              question: 'What does .get() return when no row matches?',
              options: [
                'The number 0',
                'undefined',
                'An empty array',
                'The first row of the table anyway',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_19',
              lesson_id: 'les_bkb_04_03',
              question: 'Which line is safe from SQL injection?',
              options: [
                'db.exec(\'SELECT * FROM menu_items WHERE category = \' + category)',
                'db.prepare(\'SELECT * FROM menu_items WHERE category = \' + category).all()',
                'db.prepare(`SELECT * FROM menu_items WHERE category = \'${category}\'`).all()',
                'db.prepare(\'SELECT * FROM menu_items WHERE category = ?\').all(category)',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_20',
              lesson_id: 'les_bkb_04_03',
              question: 'An UPDATE returns { changes: 0 }. What does that tell you?',
              options: [
                'Every row in the table was updated at the same time',
                'No row matched, so the order probably doesn’t exist',
                'The database file was deleted while the server ran',
                'The update worked perfectly and changed the order',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_05',
      course_id: 'crs_backend_basics_59',
      title: 'Module 5: Connecting a front end',
      position: 6,
      lessons: [
        {
          id: 'les_bkb_05_01',
          section_id: 'sec_bkb_05',
          title: '5.1 Connecting a front end: fetch, CORS and environment variables',
          type: 'article',
          summary: 'Calling your API with fetch, fixing CORS errors, and keeping settings and secrets in environment variables.',
          implementation_tip: 'Allow your front end’s exact origin, not every website.',
          content: `### Connecting a front end: fetch, CORS and environment variables

An API is only useful when something calls it. In this lesson you'll connect the Chop Corner ordering page to your API with \`fetch\`, fix the **CORS** error that almost every developer meets the first time, and move settings and secrets into **environment variables**.

#### 1. Calling the API with fetch

You met \`fetch\` in the JavaScript course. Here it is calling your own API:

![Fetching the menu from the front end: fetch calls the API address, the code checks response.ok and throws an error with the status if it failed, then reads the JSON and lists each dish with its price.](/lesson-images/backend-basics/fetch-menu.svg)

- **Always check \`response.ok\`.** \`fetch\` only fails by itself when the network is down. A 404 or 500 still "succeeds" as far as \`fetch\` is concerned, so you must check the status yourself.
- In React, you'd call \`getMenu()\` inside \`useEffect\` and save the result in state, exactly as in the React course's lesson on loading data, showing a loading message while you wait and an error message if it fails.

Sending an order uses \`POST\`, with headers and a JSON body:

\`\`\`js
async function placeOrder(order) {
  const response = await fetch(\`\${API_URL}/api/orders\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  });
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.errors ? data.errors.join('. ') : data.error);
  }
  return data;
}
\`\`\`

The \`Content-Type\` header tells Express the body is JSON, so \`express.json()\` reads it. Because the API returns clear error messages, the page can show them directly, for example *Phone must be 11 digits starting with 0. Add at least one item*.

#### 2. The CORS error

Tolu runs the React page on \`http://localhost:5173\` (Vite's usual address) and the API on \`http://localhost:3000\`. The first \`fetch\` fails, and the browser's console shows an error mentioning **CORS** and "blocked".

![How CORS works: the page at localhost 5173 asks the API at localhost 3000 for the menu; the browser checks whether the API’s response includes an Access-Control-Allow-Origin header naming the page’s origin; if it does, the page gets the data, and if not, the browser blocks it.](/lesson-images/backend-basics/cors.svg)

- An **origin** is the scheme, address and port together. \`http://localhost:5173\` and \`http://localhost:3000\` are **different origins** because the ports differ.
- For safety, browsers don't let a page read responses from a different origin unless that server says it's allowed. This rule is called **CORS** (Cross-Origin Resource Sharing). It stops a random website from quietly using your logged-in accounts on other sites.
- The server gives permission with the header \`Access-Control-Allow-Origin\`.
- For POST requests with JSON, the browser first sends a quick \`OPTIONS\` "may I?" request, called a **preflight**, before the real one.

The \`cors\` package adds the right headers. Install it with \`npm install cors\`, then:

\`\`\`js
import cors from 'cors';
app.use(cors({ origin: 'http://localhost:5173' }));
\`\`\`

Name the exact front-end origin that's allowed. Avoid \`app.use(cors())\` with no options on a real API: it allows **every** website. And remember, CORS isn't a lock on your API: curl and other servers ignore it completely. It only controls what web pages in a browser may read. Your API still needs validation and its own protections.

#### 3. Environment variables

Some settings change between your laptop and the live server: the port, the front end's address, the database file, secret keys. Putting them in the code means editing code to deploy, and **secrets in code end up in Git**. Instead, use **environment variables**: named settings given to the program when it starts.

![Settings in a .env file and how server.js reads them: PORT, FRONTEND_URL and ADMIN_KEY are written in .env, which is listed in .gitignore; the code reads process.env.PORT with a fallback of 3000 and passes FRONTEND_URL to cors.](/lesson-images/backend-basics/env-file.svg)

- Write settings in a file called **\`.env\`**, one \`NAME=value\` per line.
- Node.js reads it when started with \`--env-file=.env\` (or \`--env-file-if-exists=.env\`, which doesn't complain if the file is missing). Your \`npm run dev\` script already does this.
- In code, read them from **\`process.env\`**: \`process.env.PORT\`. Values are always **text**.
- Use \`??\` to give a sensible default for settings that aren't secret, such as the port.
- **\`.env\` must be in \`.gitignore\`.** Commit a file called \`.env.example\` instead, with the names but fake values, so teammates know what to set.
- On a hosting service, you type environment variables into its settings page instead of using a \`.env\` file (Lesson 12).

The front end has settings too. In a Vite project, variables in its own \`.env\` must start with \`VITE_\` (for example \`VITE_API_URL\`) and are read with \`import.meta.env.VITE_API_URL\`. Remember that **everything in front-end code is public**, so front-end variables must never hold secrets.

#### A real example

Tolu's React page shows a CORS error in the console. They install \`cors\`, allow \`http://localhost:5173\`, and the menu appears. Then they move the port, front-end address and admin key into \`.env\`, add \`.env\` to \`.gitignore\`, and commit a \`.env.example\` with placeholder values.

#### Your turn

1. Write \`getMenu()\` with \`fetch\` and run it against your API.
2. Write \`placeOrder()\` and show the error messages your API returns.
3. Call your API from a page on a different port, see the CORS error, then fix it with the \`cors\` package and a specific origin.
4. Move \`PORT\` and \`FRONTEND_URL\` into \`.env\` and read them with \`process.env\`.
5. Create \`.env.example\` and check that \`.env\` is in \`.gitignore\`.

#### Official pages

- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN: Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- [Express: cors middleware](https://expressjs.com/en/resources/middleware/cors/)
- [Node.js: Environment variables](https://nodejs.org/api/environment_variables.html)
- [Node.js: Reading environment variables](https://nodejs.org/learn/command-line/how-to-read-environment-variables-from-nodejs)
- [The Twelve-Factor App: Config](https://12factor.net/config): why settings belong outside the code`,
          lecture_notes: `#### Key points
- fetch calls your API; always check response.ok because 404 and 500 don’t throw by themselves.
- POST with fetch needs method, a Content-Type: application/json header and a JSON.stringify body.
- Different ports mean different origins; browsers block cross-origin reads unless the server allows them (CORS).
- Use the cors package with your exact front-end origin; CORS doesn’t protect against curl or other servers.
- Keep settings and secrets in environment variables (.env locally, the host’s settings when live), and never commit .env.
- Everything in front-end code, including VITE_ variables, is public.

#### Words to know
- **Origin:** scheme, address and port, such as http://localhost:5173.
- **CORS:** the browser rule about reading responses from other origins.
- **Preflight:** an OPTIONS request the browser sends to ask permission first.
- **Environment variable:** a named setting given to a program when it starts.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_05_02',
          section_id: 'sec_bkb_05',
          title: '5.2 The complete order flow: never trust the browser',
          type: 'article',
          summary: 'The journey of an order, server-side prices and totals, testing business rules and showing results.',
          implementation_tip: 'The browser says what; the server decides how much.',
          content: `### The complete order flow: never trust the browser

Now everything comes together. A customer fills the basket, taps **Place order**, and the order appears in the database with the right total. In this lesson you'll follow that journey from end to end and learn the most important rule of back-end work: **the server works out anything that matters**.

#### 1. The journey of one order

![The journey of an order: the customer fills the basket, the page sends only dish ids and quantities, the server validates them, looks up real prices in the database and works out the delivery and total, saves the order, and replies 201 with the total, which the page shows.](/lesson-images/backend-basics/order-journey.svg)

#### 2. Why the server must work out the price

The React ordering page already calculates totals, so why not just send the total with the order? Because the browser is under the customer's control. Anyone can open the developer tools, or use curl, and send:

\`\`\`json
{ "name": "Ada", "phone": "08031234567", "items": [{ "id": 1, "qty": 2, "price": 1 }] }
\`\`\`

![Trusting prices from the browser versus looking them up: a server that trusts the browser accepts a price of 1 naira and charges 2 naira for two plates of Jollof rice; a server that looks prices up ignores the sent price, uses 1500 from the database and charges 3000 plus 800 delivery.](/lesson-images/backend-basics/trust-prices.svg)

The front end should send only **what** the customer wants (dish ids and quantities). The server looks up the real prices and applies the business rules itself. The page's own calculation is still useful: it shows a preview as the customer shops. But the **server's** total is the one that counts. The same rule applies to discounts, stock levels, who owns an order and whether someone is allowed to do something.

#### 3. Working out the total on the server

\`\`\`js
const DELIVERY_FEE = 800;
const FREE_DELIVERY_FROM = 10000;

const findItem = db.prepare('SELECT * FROM menu_items WHERE id = ?');
let subtotal = 0;
for (const line of items) {
  const item = findItem.get(Number(line.id));
  const qty = Number(line.qty);
  if (!item || !Number.isInteger(qty) || qty < 1 || qty > 20) {
    return res.status(400).json({ errors: ['Each item needs a valid id and a quantity from 1 to 20'] });
  }
  subtotal += item.price * qty;
}
const delivery = subtotal >= FREE_DELIVERY_FROM || isMember === true ? 0 : DELIVERY_FEE;
const total = subtotal + delivery;
\`\`\`

- Each dish's price comes **from the database**, never from the request.
- The quantity must be a **whole number from 1 to 20**. Without this check, someone could order \`-3\` plates to lower the total, or \`2.5\`, or a million.
- An unknown dish id is rejected with 400.
- The delivery rule is the same one from the React course: free from ₦10,000, or for loyalty members.

**A note on \`isMember\`.** Here the page simply says whether the customer is a member, which is fine for learning. In a real system, the server would check membership itself, from the logged-in customer's account, because otherwise anyone could send \`"isMember": true\` to skip the delivery fee.

#### 4. Testing the totals

Good back-end developers test the edges of every rule. Tolu's tests:

![Test results for order totals: 2 Jollof rice and 1 Zobo give 3400 plus 800 delivery, 4200; 5 Chicken give exactly 10000 with free delivery; a loyalty member ordering 2 Dodo and 1 Zobo pays 1400 with free delivery; a fake price of 1 is ignored and gives 3800; quantity 0 and unknown dish 9 are rejected with 400.](/lesson-images/backend-basics/total-tests.svg)

Each of these was sent to the real API in this course's tests. Notice the boundary case: exactly ₦10,000 gets free delivery because the rule uses \`>=\`. Testing ₦9,999 and ₦10,000 is how you catch a \`>\` that should have been \`>=\`.

#### 5. Showing the result to the customer

When the API replies \`201\` with \`{ "id": 1, "subtotal": 3400, "delivery": 800, "total": 4200, "status": "received" }\`, the page:

1. Shows a confirmation with the **server's** total and the order number.
2. Empties the basket.
3. Can let the customer check progress later with \`GET /api/orders/1\`.

If the API replies \`400\`, the page shows the messages beside the form. If the request fails completely (no internet, or the server is down), it shows "We couldn't place your order. Please try again." and **keeps the basket**, so the customer doesn't have to start again.

#### A real example

Tolu connects the React basket to \`POST /api/orders\`. To check the server can't be fooled, they send an order with \`"price": 1\` using curl: the API charges ₦3,800 as it should. They also try quantity \`-3\` and get a 400. The kitchen can now see every order in the database.

#### Your turn

1. Change your order route so it looks up each price in the database.
2. Validate quantities (whole numbers from 1 to 20) and unknown dish ids.
3. Apply the delivery rule on the server.
4. Run the six tests in the table above and compare your results.
5. Connect your ordering page so it sends only ids and quantities and shows the server's total.

#### Official pages

- [OWASP: Input validation cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- [OWASP: REST security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [MDN: Using the Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [MDN: HTTP response status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)`,
          lecture_notes: `#### Key points
- The browser sends what the customer wants (ids and quantities); the server decides prices and totals.
- Never use prices, discounts or permissions sent from the browser; look them up or check them on the server.
- Validate quantities as whole numbers in a sensible range, and reject unknown ids.
- Test both sides of every rule, especially exact boundaries such as ₦10,000.
- Show the server’s total, show 400 messages beside the form, and keep the basket if the request fails.

#### Words to know
- **Business rule:** a rule of how the business works, such as free delivery from ₦10,000.
- **Boundary test:** a test right at the edge of a rule.
- **Source of truth:** the place whose data counts when two disagree; here, the server.
- **Tampering:** changing data on purpose to cheat a system.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_05_03',
          section_id: 'sec_bkb_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of fetch, CORS, environment variables and server-side rules.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_21',
              lesson_id: 'les_bkb_05_03',
              question: 'Why must you check response.ok after fetch?',
              options: [
                'response.ok turns the JSON reply into an HTML page',
                'fetch only throws on network failures, not 404 or 500',
                'Without it, fetch sends every request to the server twice',
                'Checking response.ok makes the request finish faster',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_22',
              lesson_id: 'les_bkb_05_03',
              question: 'A page on http://localhost:5173 calls an API on http://localhost:3000 and the browser blocks it. Why?',
              options: [
                'They’re different origins and CORS doesn’t allow it',
                'Port 3000 is always blocked by browsers',
                'Browsers never allow fetch to call any API, on any port',
                'The page and the API must have the same file name to talk',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_23',
              lesson_id: 'les_bkb_05_03',
              question: 'Where should a secret key such as ADMIN_KEY be kept?',
              options: [
                'In the README, so every developer can find it fast',
                'In the React code, so the ordering page can use it',
                'In a comment at the top of server.js, for reference',
                'In an environment variable, with .env in .gitignore',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_24',
              lesson_id: 'les_bkb_05_03',
              question: 'What should the front end send when placing an order?',
              options: [
                'The whole menu every time, so the server can compare it',
                'A price for each dish, chosen by the page from its own list',
                'Dish ids and quantities; the server works out the total',
                'The final total, so the server doesn’t have to add anything',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_25',
              lesson_id: 'les_bkb_05_03',
              question: 'Why is testing an order of exactly ₦10,000 important?',
              options: [
                'It isn’t important; only very small orders need testing',
                'Orders of exactly ₦10,000 are illegal',
                'It tests the edge of the free-delivery rule',
                'Databases can’t store the number 10,000 without errors',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_06',
      course_id: 'crs_backend_basics_59',
      title: 'Module 6: Security and going live',
      position: 7,
      lessons: [
        {
          id: 'les_bkb_06_01',
          section_id: 'sec_bkb_06',
          title: '6.1 Securing your API: passwords, keys and protections',
          type: 'article',
          summary: 'Hashing passwords, protecting staff-only routes, helmet, rate limits and personal data.',
          implementation_tip: 'Never store passwords or put keys in front-end code.',
          content: `### Securing your API: passwords, keys and protections

Chop Corner's API now handles real orders and real customers' details. Anything on the internet gets probed by attackers, often by automated tools within hours of going online. In this lesson you'll learn how to store passwords, protect staff-only routes and add the standard protections every Express API should have.

#### 1. Never store passwords

If Chop Corner adds customer accounts, it must **never store the passwords themselves**. If the database ever leaks, attackers would have every password, and because people reuse passwords, they'd get into those customers' email and bank accounts too.

![How passwords are stored safely: a random salt is created for each user, the password and salt go through a slow hashing function such as scrypt, and only the salt and hash are saved; at login, the typed password is hashed with the same salt and the two hashes are compared.](/lesson-images/backend-basics/password-hashing.svg)

Instead, store a **hash**: the result of a one-way function that turns the password into a scrambled value that can't be turned back.

- Use a **slow** hashing function designed for passwords, such as **scrypt** (built into Node.js), **Argon2** or **bcrypt**. Fast hashes like SHA-256 are the wrong tool, because attackers can try billions of guesses a second.
- Add a random **salt** for each user, so two people with the same password get different hashes, and attackers can't use pre-computed lists.

![Hashing and checking a password with Node’s crypto module: hashPassword makes a random salt and an scrypt hash and stores them together; checkPassword hashes the attempt with the same salt and compares safely. The correct password returns true and a wrong one returns false.](/lesson-images/backend-basics/hash-demo.svg)

To check a login, split the stored value into salt and hash, hash the typed password with the same salt, and compare with \`timingSafeEqual\`, which takes the same time whether the first character or the last one differs, so attackers can't learn anything from timing.

After a successful login, the server needs to remember the user between requests. The two common approaches are **sessions** (the server stores the login and gives the browser a cookie) and **tokens** (the server gives the client a signed token to send with each request). Both have details that are easy to get wrong, so for real customer accounts most teams use a well-tested library or an authentication service rather than building their own. You'll learn these in more advanced courses.

#### 2. Protecting staff-only routes with a key

The kitchen needs to change orders' status, but customers mustn't. A simple, effective protection for a small team is a **secret key** that only the kitchen screen sends, in a header:

\`\`\`js
import { timingSafeEqual } from 'node:crypto';

function requireAdmin(req, res, next) {
  const sent = Buffer.from(req.get('x-admin-key') ?? '');
  const real = Buffer.from(process.env.ADMIN_KEY ?? '');
  if (real.length === 0 || sent.length !== real.length || !timingSafeEqual(sent, real)) {
    return res.status(401).json({ error: 'Not allowed' });
  }
  next();
}

app.patch('/api/orders/:id/status', requireAdmin, (req, res) => { /* … */ });
\`\`\`

- \`requireAdmin\` is middleware used on **one route**: Express runs it before the handler, and only calls the handler if \`next()\` is reached.
- The key comes from an environment variable, never from the code. Make a long random one with:
  \`node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"\`
- If \`ADMIN_KEY\` isn't set, everyone is refused, rather than everyone being let in.
- **401 Unauthorized** means "you haven't proved who you are". (**403 Forbidden** means "I know who you are, but you're not allowed".)
- Keys like this must only be used from places you control, such as the kitchen's screen or a server, **never in public front-end code**, where anyone could read them. Real staff logins use proper accounts with passwords, as described above.

#### 3. The standard protections

![Layers of protection for an Express API: HTTPS in production, security headers with helmet, a specific CORS origin, rate limits, size limits on request bodies, validation of every input, parameterised SQL, secrets in environment variables, and general error messages.](/lesson-images/backend-basics/security-layers.svg)

Most are one or two lines each:

\`\`\`js
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

app.use(helmet());
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
app.use('/api/orders', rateLimit({ windowMs: 60 * 1000, limit: 5 }));
app.use(express.json({ limit: '10kb' }));
\`\`\`

- **helmet** (\`npm install helmet\`) sets security-related headers that tell browsers to be stricter, and removes the \`X-Powered-By: Express\` header that advertises what your server runs.
- **Rate limiting** (\`npm install express-rate-limit\`) caps how many requests one visitor can make in a time window. Above the limit they get **429 Too Many Requests**. This slows down password-guessing, fake-order spam and simple attempts to overload your server. In this course's test, the fourth order within a minute (with a limit of 3) got a 429.
- **Body size limits** stop huge requests.
- **Keep packages up to date** and run \`npm audit\`, which lists known security problems in your packages.

#### 4. Personal data

Chop Corner stores names and phone numbers, which are **personal data**. Laws such as Nigeria's Data Protection Act, Kenya's Data Protection Act, South Africa's POPIA and the EU's GDPR expect you to collect only what you need, keep it secure, tell customers how you use it, and delete it when it's no longer needed. Don't log personal details or secrets, limit who can read the database, and don't return personal data to anyone who doesn't need it.

#### A real example

Tolu adds \`helmet\`, rate limits and a 10 KB body limit, then protects the status route with \`requireAdmin\` and a 64-character key stored in \`.env\`. Trying to change a status without the key gets \`401\`; with the key it works. Sending six orders in a minute from one computer gets a \`429\` on the sixth.

#### Your turn

1. Write \`hashPassword\` and \`checkPassword\` with \`scrypt\` and test a right and a wrong password.
2. Generate a long random admin key and put it in \`.env\`.
3. Protect \`PATCH /api/orders/:id/status\` with \`requireAdmin\` and test with and without the key.
4. Add \`helmet\`, rate limits and a body size limit, and check the headers with \`curl -i\`.
5. Run \`npm audit\` on your project.

#### Official pages

- [OWASP: Password storage cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Node.js: Crypto module](https://nodejs.org/api/crypto.html): scrypt, randomBytes and timingSafeEqual
- [Express: Security best practices](https://expressjs.com/en/advanced/best-practice-security/)
- [Helmet](https://helmet.js.org/)
- [express-rate-limit](https://express-rate-limit.mintlify.app/overview)
- [OWASP: Node.js security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Nodejs_Security_Cheat_Sheet.html)
- [npm: npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/)`,
          lecture_notes: `#### Key points
- Never store passwords; store a salted hash from a slow function such as scrypt, Argon2 or bcrypt.
- Compare secrets with timingSafeEqual; for real customer logins, use well-tested libraries or services.
- Protect staff-only routes with middleware; a key in an environment variable works for small teams, never in front-end code.
- 401 means not authenticated; 403 means authenticated but not allowed; 429 means too many requests.
- Add helmet, rate limits, body size limits, validation, parameterised SQL and general error messages.
- Collect only the personal data you need, protect it and don’t log it.

#### Words to know
- **Hash:** a one-way scrambled version of data.
- **Salt:** random data added before hashing so equal passwords get different hashes.
- **Rate limit:** a cap on how many requests one client can make in a time window.
- **Authentication:** proving who someone is.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_06_02',
          section_id: 'sec_bkb_06',
          title: '6.2 Going live: deploying and keeping your API running',
          type: 'article',
          summary: 'Preparing to deploy, choosing a host, free-plan limits, deploying step by step, logs and AI assistants.',
          implementation_tip: 'Use new secret values in production.',
          content: `### Going live: deploying and keeping your API running

Your API works on your laptop, but customers can't reach \`localhost\`. In this lesson you'll learn how to put a Node.js API online, what changes when it's live, and how to keep it healthy.

#### 1. Getting ready

Before deploying, check your project:

- **\`npm start\`** runs the server with plain \`node server.js\` (no \`--watch\`).
- The port comes from **\`process.env.PORT\`**. Hosting services choose the port and tell your app through this variable.
- Every setting and secret is an **environment variable**, not in the code.
- \`.gitignore\` includes \`node_modules\`, \`.env\` and the database file.
- The code is on **GitHub** (as you learned in the Git course). Most hosts deploy straight from a GitHub repository.
- A **health check** route, such as \`GET /api/health\` returning \`{ "ok": true }\`, lets you and the host check the API is up.

#### 2. Choosing a host

Several services run Node.js apps and deploy from GitHub, for example **Render** and **Railway**. They change their plans and prices often, so check their current pricing before you choose. At the time of writing, Render's free web services were a good fit for practice, with two important limits you need to know about:

![What to know about free hosting for practice: free services may go to sleep after a period with no visitors, so the first request is slow; the disk is temporary, so a SQLite file can be wiped on restart or redeploy; there is a monthly limit on hours; and real customer data needs a hosted database and a paid plan.](/lesson-images/backend-basics/free-hosting-limits.svg)

The temporary disk matters a lot for SQLite: on many hosts, the database file is **lost** whenever the app restarts or you deploy a new version. For practice that's fine. For a real restaurant, use either a hosted database service (many offer PostgreSQL with a free starter tier) or a plan that includes a **persistent disk**. Moving from SQLite to PostgreSQL mostly means changing the database connection and a few details of SQL.

#### 3. Deploying, step by step

![The steps to deploy: push the code to GitHub, create a web service on the host and connect the repository, set the build command npm install and start command npm start, add environment variables such as ADMIN_KEY and FRONTEND_URL, deploy, and test the live health check.](/lesson-images/backend-basics/deploy-steps.svg)

1. Push your code to GitHub.
2. On the host, create a new **web service** and connect your GitHub repository.
3. Set the **build command** to \`npm install\` and the **start command** to \`npm start\`.
4. Add your **environment variables** in the host's settings: \`ADMIN_KEY\` (a new long random key, not the one from your laptop), \`FRONTEND_URL\` (your live front end's address) and \`NODE_ENV=production\`. Don't set \`PORT\` yourself if the host provides it.
5. Deploy. The host shows a **log** as it installs packages and starts your server. Read it if anything fails.
6. Visit \`https://your-app-address/api/health\`. Seeing \`{"ok":true}\` means it's live. Then update your front end's \`VITE_API_URL\` to the live address.

Live sites use **HTTPS**, and hosts like these set it up for you. After that, every push to your main branch can redeploy automatically.

#### 4. Keeping it healthy

- **Logs:** your \`console.log\` and \`console.error\` messages appear in the host's log page. Log useful events, such as "order 15 created" or errors, but **never log passwords, keys or customers' personal details**.
- **Errors:** your error handler logs the details and shows users a general message. Check the logs when someone reports a problem.
- **Uptime:** a free uptime-monitoring service can call \`/api/health\` every few minutes and email you if it stops answering.
- **Updates:** update packages regularly, run \`npm audit\`, and redeploy. Test on your laptop first.
- **Backups:** if the data matters, make sure your database is backed up. Hosted database services usually do this for you.

#### 5. Using AI assistants for back-end work

AI coding assistants can write routes, SQL and tests quickly, and explain error messages. They can also confidently produce code with exactly the problems this course warned about: SQL glued from strings, missing validation, prices taken from the request, secrets in code, or \`cors()\` allowing every origin. Use them, but check their work:

![A checklist for reviewing AI-written back-end code: placeholders in every SQL query, validation of every input, prices and permissions decided on the server, no secrets in the code, a specific CORS origin, and general error messages for users.](/lesson-images/backend-basics/ai-review.svg)

Never paste real secrets, keys, customer data or the contents of \`.env\` into an AI tool. You're responsible for every line you deploy, whoever wrote it.

#### A real example

Tolu pushes the API to GitHub and deploys it on a free web service with a new admin key. The first request after a quiet hour takes about half a minute, because the service was asleep, which is fine for testing. Tolu notes that the SQLite file would be wiped on redeploy, and plans to move to a hosted PostgreSQL database before Chop Corner takes real orders.

#### Your turn

1. Add a \`GET /api/health\` route and make sure the port comes from \`process.env.PORT\`.
2. Push your API to GitHub, checking that \`.env\` and the database file aren't included.
3. Deploy to a host with a free plan for practice, setting the environment variables in its settings.
4. Visit the live health check and call the live menu endpoint.
5. Ask an AI assistant to write a new route, then review it with the checklist above.

#### Official pages

- [Render: Deploy a Node Express app](https://render.com/docs/deploy-node-express-app)
- [Render: Free instance limits](https://render.com/docs/free): sleeping and the temporary disk
- [Railway: Express guide](https://railway.com/guides/express)
- [The Twelve-Factor App: Config](https://12factor.net/config)
- [Express: Security best practices](https://expressjs.com/en/advanced/best-practice-security/)
- [npm: npm audit](https://docs.npmjs.com/cli/v11/commands/npm-audit/)`,
          lecture_notes: `#### Key points
- Before deploying: npm start, the port from process.env.PORT, settings in environment variables, a health check route and code on GitHub.
- Hosts such as Render and Railway deploy from GitHub; check their current plans and limits.
- Free services may sleep and have temporary disks, so a SQLite file can be wiped; real data needs a hosted database or persistent disk.
- Set environment variables in the host’s settings, with new secret values for production.
- Read the logs, never log secrets or personal data, monitor uptime and keep packages updated.
- Review AI-written code for SQL placeholders, validation, server-side rules, secrets, CORS and error messages.

#### Words to know
- **Deploy:** put your app on a server so others can use it.
- **Build command:** what the host runs to prepare your app, such as npm install.
- **Health check:** a simple route that shows the app is running.
- **Persistent disk:** storage that keeps files between restarts.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_06_03',
          section_id: 'sec_bkb_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of security and deploying.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_bkb_26',
              lesson_id: 'les_bkb_06_03',
              question: 'How should a website store users’ passwords?',
              options: [
                'Encrypted with a key that is kept in the front-end code',
                'As a fast SHA-256 hash with no salt, so logins are quick',
                'As a salted hash from a slow function such as scrypt',
                'In plain text, so they can be emailed back when forgotten',
              ],
              position: 1,
            },
            {
              id: 'q_bkb_27',
              lesson_id: 'les_bkb_06_03',
              question: 'What does rate limiting do?',
              options: [
                'Caps how many requests one client makes in a period',
                'Limits how many dishes the menu is allowed to contain',
                'Encrypts the database so attackers can’t read the orders',
                'Makes the API respond faster to everyone',
              ],
              position: 2,
            },
            {
              id: 'q_bkb_28',
              lesson_id: 'les_bkb_06_03',
              question: 'Where may the kitchen’s admin key be used?',
              options: [
                'In the address of every menu link, so it’s always sent',
                'In the React code, for every page',
                'In the README, so new staff can find it on their first day',
                'Only from places you control, never in front-end code',
              ],
              position: 3,
            },
            {
              id: 'q_bkb_29',
              lesson_id: 'les_bkb_06_03',
              question: 'Why can a SQLite file be lost on a free hosting plan?',
              options: [
                'GitHub removes database files from every repository',
                'Free hosts ban every kind of database on their servers',
                'The disk is temporary and can be wiped on restart',
                'SQLite deletes its own files after one day of use',
              ],
              position: 4,
            },
            {
              id: 'q_bkb_30',
              lesson_id: 'les_bkb_06_03',
              question: 'An AI assistant writes `db.prepare("SELECT * FROM orders WHERE id = " + req.params.id)`. What should you do?',
              options: [
                'Move the query into the front end so the server is safe',
                'Change it to use a ? placeholder before using it',
                'Use it as it is; AI code is checked',
                'Add a comment saying it was written by AI, then deploy it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_bkb_07',
      course_id: 'crs_backend_basics_59',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_bkb_07_01',
          section_id: 'sec_bkb_07',
          title: '7.1 Capstone: the Chop Corner API',
          type: 'article',
          summary: 'Build the complete API in six parts, test it thoroughly and optionally deploy it.',
          implementation_tip: 'Commit to Git after each part.',
          content: `### Capstone: the Chop Corner API

Time to build the whole thing. In this capstone you'll put every module together into a complete, secure API for Chop Corner: a menu, orders with prices worked out on the server, a database, a status update for the kitchen, and the protections from Module 6. Then you'll test it thoroughly and, if you like, put it online.

#### 1. What you'll build

![The six endpoints of the Chop Corner API: health check, the menu with an optional category filter, one menu item, placing an order, checking an order, and updating an order’s status, which needs the admin key.](/lesson-images/backend-basics/capstone-endpoints.svg)

#### 2. The plan

![The capstone in six parts: set up the project, create the database, build the menu routes, build the order routes with server-side totals, add security, then test everything and optionally deploy.](/lesson-images/backend-basics/capstone-steps.svg)

**Part 1: Set up the project.** Create a folder, run \`npm init -y\` and \`npm pkg set type=module\`, and install the packages:

\`\`\`bash
npm install express cors helmet express-rate-limit
\`\`\`

Add the \`dev\` and \`start\` scripts from Lesson 3, a \`.gitignore\` with \`node_modules\`, \`.env\` and \`chop-corner.db\`, a \`.env\` with \`PORT\`, \`FRONTEND_URL\` and a long random \`ADMIN_KEY\`, and a \`.env.example\` with fake values. Start a Git repository and make your first commit.

**Part 2: Create the database.** Write \`db.js\`:

\`\`\`js
import { DatabaseSync } from 'node:sqlite';

export const db = new DatabaseSync(process.env.DB_FILE ?? 'chop-corner.db');

db.exec(\`
  CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    category TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    subtotal INTEGER NOT NULL,
    delivery INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'received',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS order_items (
    order_id INTEGER NOT NULL REFERENCES orders(id),
    item_id INTEGER NOT NULL REFERENCES menu_items(id),
    qty INTEGER NOT NULL
  );
\`);

const { n } = db.prepare('SELECT COUNT(*) AS n FROM menu_items').get();
if (n === 0) {
  const add = db.prepare('INSERT INTO menu_items (name, price, category) VALUES (?, ?, ?)');
  add.run('Jollof rice', 1500, 'Mains');
  add.run('Fried rice', 1600, 'Mains');
  add.run('Dodo', 500, 'Sides');
  add.run('Chicken', 2000, 'Mains');
  add.run('Zobo', 400, 'Drinks');
}
\`\`\`

**Parts 3 to 5: The server.** Here is the complete \`server.js\`. Try to write each part yourself first, using the lessons, then compare:

\`\`\`js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { timingSafeEqual } from 'node:crypto';
import { db } from './db.js';

const app = express();
const PORT = process.env.PORT ?? 3000;
const DELIVERY_FEE = 800;
const FREE_DELIVERY_FROM = 10000;
const STATUSES = ['received', 'cooking', 'on the way', 'delivered'];

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL ?? 'http://localhost:5173' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/menu', (req, res) => {
  const { category } = req.query;
  const items = category
    ? db.prepare('SELECT * FROM menu_items WHERE category = ? ORDER BY id').all(category)
    : db.prepare('SELECT * FROM menu_items ORDER BY id').all();
  res.json(items);
});

app.get('/api/menu/:id', (req, res) => {
  const item = db.prepare('SELECT * FROM menu_items WHERE id = ?').get(Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Menu item not found' });
  res.json(item);
});

app.post('/api/orders', (req, res) => {
  const { name, phone, items, isMember } = req.body ?? {};
  const errors = [];
  if (typeof name !== 'string' || name.trim() === '') errors.push('Name is required');
  if (typeof phone !== 'string' || !/^0\\d{10}$/.test(phone)) errors.push('Phone must be 11 digits starting with 0');
  if (!Array.isArray(items) || items.length === 0) errors.push('Add at least one item');
  if (errors.length) return res.status(400).json({ errors });

  const findItem = db.prepare('SELECT * FROM menu_items WHERE id = ?');
  let subtotal = 0;
  for (const line of items) {
    const item = findItem.get(Number(line.id));
    const qty = Number(line.qty);
    if (!item || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      return res.status(400).json({ errors: ['Each item needs a valid id and a quantity from 1 to 20'] });
    }
    subtotal += item.price * qty;
  }
  const delivery = subtotal >= FREE_DELIVERY_FROM || isMember === true ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  const result = db.prepare(
    'INSERT INTO orders (customer_name, phone, subtotal, delivery, total) VALUES (?, ?, ?, ?, ?)'
  ).run(name.trim(), phone, subtotal, delivery, total);
  const orderId = Number(result.lastInsertRowid);
  const addLine = db.prepare('INSERT INTO order_items (order_id, item_id, qty) VALUES (?, ?, ?)');
  for (const line of items) addLine.run(orderId, Number(line.id), Number(line.qty));

  res.status(201).json({ id: orderId, subtotal, delivery, total, status: 'received' });
});

app.get('/api/orders/:id', (req, res) => {
  const order = db.prepare('SELECT id, subtotal, delivery, total, status FROM orders WHERE id = ?')
    .get(Number(req.params.id));
  if (!order) return res.status(404).json({ error: 'Order not found' });
  res.json(order);
});

function requireAdmin(req, res, next) {
  const sent = Buffer.from(req.get('x-admin-key') ?? '');
  const real = Buffer.from(process.env.ADMIN_KEY ?? '');
  if (real.length === 0 || sent.length !== real.length || !timingSafeEqual(sent, real)) {
    return res.status(401).json({ error: 'Not allowed' });
  }
  next();
}

app.patch('/api/orders/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body ?? {};
  if (!STATUSES.includes(status)) return res.status(400).json({ error: 'Unknown status' });
  const result = db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, Number(req.params.id));
  if (result.changes === 0) return res.status(404).json({ error: 'Order not found' });
  res.json({ id: Number(req.params.id), status });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'The request body is not valid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Something went wrong on our side' });
});

app.listen(PORT, () => {
  console.log(\`Chop Corner API running at http://localhost:\${PORT}\`);
});
\`\`\`

Every part of this file comes from a lesson: settings and middleware (Lessons 5, 9 and 11), menu routes (Lessons 4 and 8), orders with server-side totals (Lessons 5, 8 and 10), the admin key (Lesson 11) and the safety nets (Lesson 6).

#### 3. Test everything

Start the API with \`npm run dev\` and work through these tests with curl or an API client. Save each request body in a file, as in Lesson 5. These are the results this course's own tests got from this exact code:

![Capstone test results: the health check returns 200; the drinks filter returns only Zobo; menu item 99 returns 404; an order of 2 Jollof rice and 1 Zobo returns 201 with a total of 4200; an empty order returns 400 with three errors; a status change without the key returns 401; with the key it returns 200; and broken JSON returns 400.](/lesson-images/backend-basics/capstone-tests.svg)

Also run the order-rule tests from Lesson 10 (exactly ₦10,000, a member order, \`"price": 1\` and quantity 0), and try the SQL injection input from Lesson 8 on the category filter: it should return an empty list.

**Part 6 (optional): Deploy.** Follow Lesson 12 to put the API online, with a new admin key in the host's settings, and point your React ordering page at it.

#### 4. Make it your own

When the main project works, try one or more of these:

- Add \`GET /api/orders\` for the kitchen (protected with \`requireAdmin\`) that lists today's orders, newest first.
- Add an "available" column to \`menu_items\` so the kitchen can mark a dish as sold out, and reject orders for unavailable dishes.
- Move the menu and order routes into separate files with \`express.Router()\`.
- Show the order status on the React page, checking \`GET /api/orders/:id\` every 30 seconds.

#### 5. Check your work

Before you call it finished, check:

- [ ] Every SQL query uses placeholders.
- [ ] Prices and totals are worked out on the server; any price sent by the browser is ignored.
- [ ] Every input is validated, and errors use the same JSON shape.
- [ ] The status route refuses requests without the right key.
- [ ] \`.env\`, \`node_modules\` and the database file are not in Git.
- [ ] Users never see error details; your terminal or logs do.
- [ ] All the tests above give the expected results.

#### Official pages

- [Express 5 API reference](https://expressjs.com/en/5x/api/)
- [Node.js: SQLite module](https://nodejs.org/api/sqlite.html)
- [Express: Security best practices](https://expressjs.com/en/advanced/best-practice-security/)
- [OWASP: REST security cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html)
- [Render: Deploy a Node Express app](https://render.com/docs/deploy-node-express-app)`,
          lecture_notes: `#### Key points
- The capstone combines every module: project setup, SQLite tables, menu and order routes, server-side totals, validation, an admin key and security middleware.
- Build it in parts and commit after each one.
- Test happy paths and unhappy paths: missing items, bad input, missing keys, broken JSON, boundaries and SQL injection.
- Deploy with new production secrets set in the host’s settings.
- Check placeholders, server-side prices, validation, keys, .gitignore and error messages before calling it finished.

#### Words to know
- **Capstone:** a final project that brings a course together.
- **Happy path:** a test where everything is correct.
- **Regression:** a bug that returns after it was fixed; repeat your tests after changes to catch it.
- **Endpoint list:** a summary of every address an API offers.`,
          duration_seconds: 10800,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_bkb_07_02',
          section_id: 'sec_bkb_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've built a complete back end. This review brings together the big ideas from every module, then gives you ten questions to test yourself before the final test.

![A map of the course: how the web works, Node.js and npm, Express routes, handling data and errors, databases and SQL injection, connecting a front end, security, and deploying, all around the Chop Corner API.](/lesson-images/backend-basics/course-map.svg)

#### 1. The big ideas

**Module 1: How the back end works.** The front end runs on the user's device and can be changed by them; the back end runs on a server and makes the important decisions. HTTP is a request (method, address, headers, body) and a response (status code, headers, body). GET reads, POST creates, PUT replaces, PATCH changes part, DELETE removes. 2xx success, 4xx the client must fix something, 5xx the server failed. Node.js runs JavaScript outside the browser; npm installs packages; \`node_modules\` and \`.env\` stay out of Git.

**Module 2: Your first API.** Express routes connect a method and address to a handler. \`res.json\` sends JSON. Route parameters (\`/api/menu/:id\`) identify one thing; query strings (\`?category=Mains\`) filter lists. Both arrive as text, so convert numbers with \`Number()\`. Return 404 for things that don't exist, with \`return\` so only one response is sent. \`node --watch\` restarts the server as you work.

**Module 3: Handling data.** \`express.json()\` reads JSON bodies into \`req.body\`. 201 Created for new things, 400 for bad input. Middleware runs in order and must call \`next()\` or respond. Validate type, format and size of every input on the server. REST maps CRUD to methods. A 404 handler and a four-parameter error handler go after all routes; log details, show users general messages.

**Module 4: Databases.** Databases keep data on disk. SQLite stores everything in one file; \`node:sqlite\` is built into current Node.js. \`prepare\` makes statements; \`run\` changes, \`all\` reads many rows, \`get\` reads one or returns \`undefined\`. Store money as whole numbers. **Always use \`?\` placeholders**, because gluing user input into SQL allows SQL injection.

**Module 5: Connecting a front end.** \`fetch\` calls the API; always check \`response.ok\`. Different ports are different origins; allow your front end's exact origin with \`cors\`. Keep settings and secrets in environment variables and never commit \`.env\`. The browser sends what the customer wants; **the server decides prices, totals and permissions**. Test the boundaries of every rule.

**Module 6: Security and going live.** Store salted hashes from slow functions, never passwords. Protect staff-only routes with middleware and keys from environment variables, never in front-end code. Add helmet, rate limits (429), body size limits and \`npm audit\`. Collect only the personal data you need. Deploy from GitHub with \`npm start\` and \`process.env.PORT\`; free hosts may sleep and wipe files, so real data needs a hosted database. Review AI-written code for the problems in this course.

#### 2. Test yourself

Try to answer each one before reading the answer.

1. **A request for \`/api/menu/42\` finds nothing. What status should you send?** 404 Not Found, with a JSON error message.
2. **Why does \`menu.find((m) => m.id === req.params.id)\` never find anything?** \`req.params.id\` is text, so compare with \`Number(req.params.id)\`.
3. **What must come before your routes for \`req.body\` to work?** \`app.use(express.json())\`.
4. **What does an error-handling middleware look like?** A function with four parameters, \`(err, req, res, next)\`, added after all routes.
5. **How do you stop SQL injection?** Pass every user value through \`?\` placeholders instead of gluing it into the SQL.
6. **What does \`.get()\` return when no row matches?** \`undefined\`.
7. **Why does a page on port 5173 get a CORS error calling an API on port 3000?** They're different origins, and the API must allow that origin.
8. **Should the server use a price sent by the browser?** No. It looks prices up and works out the total itself.
9. **How should passwords be stored?** As salted hashes from a slow function such as scrypt, Argon2 or bcrypt.
10. **Why might a SQLite file disappear on a free host?** The disk is temporary and can be wiped on restart or redeploy.

#### 3. Tips for the final test

- You have **45 minutes for 30 questions**, about a minute and a half each. Answer the ones you know first, then come back.
- Many questions describe a situation, such as an error message or a piece of code. Think about what the server receives and what it should send back.
- Watch for words such as **never**, **always** and **only**.
- You need **21 correct answers (70%)** to pass, and you can retake the test if you need to.

#### 4. Where to go next

- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): if you haven't yet, put your API on GitHub and deploy from it.
- [SQL for Beginners](/courses/sql-for-beginners): joins, grouping and more powerful queries.
- [Advanced: Production AI Web Apps with TypeScript](/courses/advanced-production-ai-web-apps-with-typescript): typed, production-quality full-stack apps.
- [Deploying AI Apps to the Cloud (MLOps Basics)](/courses/deploying-ai-apps-to-the-cloud-mlops-basics): running apps reliably in the cloud.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Review each module: HTTP and Node.js, Express routes, data and errors, databases and SQL injection, front ends and CORS, security and deploying.
- The most important habits: validate every input, use placeholders, decide prices and permissions on the server, keep secrets in environment variables.
- The final test has 30 questions in 45 minutes; 21 correct answers pass.

#### Words to know
- **Back end:** the server side of an app.
- **API:** the addresses other programs call.
- **Validation:** checking input before using it.
- **Source of truth:** the place whose data counts; for prices, the server.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
