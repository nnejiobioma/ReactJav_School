import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Cybersecurity Level 2: Intermediate Skills. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const CYBER_LEVEL2_COURSE: Course = {
  id: 'crs_cyber_level2_71',
  instructor_id: 'usr_instructor_001',
  title: 'Cybersecurity Level 2: Intermediate Skills',
  slug: 'cybersecurity-level-2',
  description: 'Move from protecting yourself to running security for a growing organisation. Use the NIST Cybersecurity Framework 2.0 and the CIS Controls to build an asset register and a plan; model threats and follow attacks with MITRE ATT&CK; manage identities, least privilege and access reviews; apply Zero Trust, phishing-resistant MFA and Conditional Access; set up SPF, DKIM and DMARC; secure cloud office suites and segment networks; prioritise vulnerabilities with CVE, CVSS and the CISA KEV catalog; understand the OWASP Top 10:2025; read logs and investigate suspicious sign-ins and emails; run incident response with NIST SP 800-61 Rev. 3; and plan for ransomware and business continuity. Ends with a 90-day security improvement plan for a real business and a 30-question final test. No coding needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Intermediate',
  outcome_hook: 'Run practical security for a small or growing organisation: frameworks, identity, email, cloud, logs and incidents.',
  duration_weeks: 5,
  weekly_hours: '3-4 hrs/week',
  skills: [
    'NIST CSF 2.0 & CIS Controls',
    'Threat Modelling & MITRE ATT&CK',
    'Identity, Least Privilege & Zero Trust',
    'SPF, DKIM & DMARC',
    'Cloud & Network Security',
    'Vulnerability Management (CVE, CVSS, KEV)',
    'Logs, Alerts & Investigation',
    'Incident Response & Ransomware Readiness',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 34.99,
  thumbnail_url: '/course-covers/cybersecurity-level-2.svg',
  is_published: true,
  created_at: '2027-01-09T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_cyber_level2_71',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_c2_00',
      course_id: 'crs_cyber_level2_71',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_c2_00_00',
          section_id: 'sec_c2_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, the Chop Corner security programme, what you need, quizzes and the final test.',
          implementation_tip: 'Start a security file for Chop Corner; each lesson adds a page.',
          content: `### Welcome to Cybersecurity Level 2

In [Cybersecurity Fundamentals](/courses/cybersecurity-fundamentals) you learned the habits that protect a person or a very small business: strong unique passwords, multi-factor authentication, spotting phishing, updates, backups and a simple incident card. Those habits still matter. But when a business grows to several sites, a few dozen staff and a handful of cloud services, good habits alone stop being enough. Someone has to **organise** security: know what the business owns, decide who can access what, watch for trouble, and practise what to do when it comes.

**Level 2** teaches you to be that person. It's practical and needs **no coding**. You'll use the same frameworks, settings and tools that security teams use, scaled down to fit a small or growing organisation.

![From Level 1 to Level 2: personal habits become an organised programme; shared logins become one account per person with reviews; checking email by eye becomes SPF, DKIM and DMARC; and reacting to problems becomes logging, alerts and practised playbooks.](/lesson-images/cybersecurity-level-2/level-1-to-2.svg)

#### 1. What you'll be able to do by the end

- Use the **NIST Cybersecurity Framework 2.0** and the **CIS Controls** to organise security work, starting from an **asset register**.
- **Model threats** and follow how real attacks unfold with **MITRE ATT&CK**.
- Manage **identities**: one account per person, **least privilege**, joiners, movers and leavers, and **access reviews**.
- Apply **Zero Trust** ideas, **phishing-resistant MFA** and **Conditional Access**.
- Set up **SPF, DKIM and DMARC** so criminals can't send email pretending to be your domain.
- Secure a **cloud office suite** and **segment a network** so one weak device can't reach everything.
- Prioritise fixes with **CVE**, **CVSS** and the **CISA Known Exploited Vulnerabilities** catalog, and explain the **OWASP Top 10:2025**.
- Read **logs**, write simple **alert rules**, and **investigate** a suspicious sign-in or email.
- Run **incident response** using **NIST SP 800-61 Rev. 3**, and plan for **ransomware** and **business continuity**.
- Turn it all into a **90-day security improvement plan**.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Intermediate. Cybersecurity Fundamentals or the same basics |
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

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**What you should know first.** You should understand threats, vulnerabilities and risk; strong passwords, password managers and passkeys; the main types of MFA; phishing and business email compromise; updates, malware and the 3-2-1 backup rule; home Wi-Fi security; encryption basics; and the idea of an incident response plan. All of this is in Cybersecurity Fundamentals.

**A running example.** In Level 1 you wrote a one-page security plan for **Chop Corner**, a restaurant owned by *Mrs Ade*. Two years later Chop Corner has grown:

| | Chop Corner today |
|---|---|
| **Sites** | Three branches in Lagos: Ikeja, Yaba and Lekki |
| **People** | 22 staff, including 6 delivery riders, plus a part-time IT contractor, *Hassan* |
| **Cloud services** | A cloud office suite (email, documents, chat), an online ordering website built by an agency, a payment provider and a delivery app |
| **Devices** | 9 laptops, a till in each branch, staff phones, CCTV cameras and a router in each branch |
| **Data** | 4,800 customers with phone numbers, addresses and loyalty points |
| **Domain** | chopcorner.example |

Mrs Ade has asked her operations manager, *Tobi*, to take charge of security. You'll work alongside Tobi through the course. (Chop Corner is made up, and **chopcorner.example** is a domain reserved for examples, so it can't belong to a real business.)

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Thinking like a defender** | Frameworks and asset registers; threat modelling and how attacks unfold | About 2 hours |
| **2. Identity and access** | Accounts, least privilege and access reviews; Zero Trust and stronger sign-in | About 2 hours |
| **3. Email, cloud and networks** | SPF, DKIM and DMARC; cloud settings and network segmentation | About 2 hours 30 minutes |
| **4. Vulnerabilities and secure systems** | Vulnerability and patch management; web application security | About 2 hours |
| **5. Detection and monitoring** | Logs, alerts and SIEM; investigating a suspicious sign-in | About 2 hours 30 minutes |
| **6. Incident response and resilience** | Incident response; ransomware, backups and continuity | About 2 hours |
| **7. Capstone and final test** | A 90-day plan for Chop Corner, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz and Module 1 | 3 hours |
| **Week 2** | Modules 2 and 3 | 4 hours 30 minutes |
| **Week 3** | Module 4 | 2 hours |
| **Week 4** | Modules 5 and 6 | 4 hours 30 minutes |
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

- A computer with a web browser. No special software is needed.
- **Optional:** the admin console of a cloud office suite you're allowed to manage (your own, or a free trial), so you can find the settings each lesson describes. Every lesson also works as reading only.
- A notebook or document for your **Chop Corner security file**: each lesson adds a page to it, and the capstone brings them together.

**The permission rule still applies.** Only look at systems, accounts and logs that you own or have written permission to examine. Scanning, testing or "just checking" someone else's website or network without permission can be a crime, even if you mean well.

> **Free route:** Everything in this course is free: the NIST, CISA, CIS, MITRE, OWASP and NCSC guidance, the vendor help pages, and the free trials of cloud office suites.

#### 6. Related ReactJav courses

- [Cybersecurity Fundamentals](/courses/cybersecurity-fundamentals): Level 1, if you need a refresher.
- [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming): the security risks of AI tools and models.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): data protection law and policies in more depth.
- [Git, GitHub and Teamwork](/courses/git-github-and-teamwork): useful if you'll work with developers on secure code.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Level 2 is about organising security for a growing business, not just personal habits.
- You need Level 1 knowledge: risk, passwords, MFA, phishing, updates, backups and incident basics.
- The running example is Chop Corner: three branches, 22 staff, cloud services and 4,800 customers.
- Only examine systems and logs you own or have written permission to examine.

#### Words to know
- **Security programme:** an organised, ongoing set of security activities with owners and goals.
- **Framework:** a structured list of what good security covers, used to plan and measure.
- **Security lead:** the person responsible for organising security, even if it isn't their only job.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_c2_00_01',
          section_id: 'sec_c2_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_pre_1',
              lesson_id: 'les_c2_00_01',
              question: 'What are the six functions of the NIST Cybersecurity Framework 2.0?',
              options: [
                'Plan, Build, Test, Release, Monitor, Retire and Review',
                'Scan, Patch, Encrypt, Log, Train and Insure',
                'Prevent, Block, Alert, Investigate, Fix, Report and Close',
                'Govern, Identify, Protect, Detect, Respond and Recover',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_c2_pre_2',
              lesson_id: 'les_c2_00_01',
              question: 'What does least privilege mean?',
              options: [
                'Giving managers access to everything so they never have to wait for permission',
                'Removing all access after six months',
                'Letting staff share one admin account so nobody has more access than anyone else',
                'Giving each person only the access they need for their job',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_c2_pre_3',
              lesson_id: 'les_c2_00_01',
              question: 'What does a DMARC policy of p=reject ask receiving servers to do?',
              options: [
                'Refuse email that fails SPF and DKIM alignment checks',
                'Send a copy of every email sent from the domain to the domain owner',
                'Encrypt every email sent from the domain before it is delivered',
                'Reject all email that comes from outside the country',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_c2_pre_4',
              lesson_id: 'les_c2_00_01',
              question: 'What is the CISA Known Exploited Vulnerabilities catalog?',
              options: [
                'A score from 0 to 10 for each weakness, based on how bad it could be in theory',
                'A list of weaknesses that criminals are known to be using in real attacks',
                'A tool that installs updates automatically',
                'A list of every software product ever made, with the date each was released',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_c2_pre_5',
              lesson_id: 'les_c2_00_01',
              question: 'A sign-in to an account comes from Lagos, then from another continent ten minutes later. What is this pattern called?',
              options: [
                'Impossible travel',
                'Network segmentation',
                'Credential rotation',
                'Load balancing',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_c2_pre_6',
              lesson_id: 'les_c2_00_01',
              question: 'What is a SIEM?',
              options: [
                'A password manager that lets a whole team share logins safely',
                'A system that collects logs from many sources and raises alerts',
                'A backup that can’t be changed',
                'A type of firewall built into home routers that blocks dangerous websites',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_c2_pre_7',
              lesson_id: 'les_c2_00_01',
              question: 'What is the main purpose of a tabletop exercise?',
              options: [
                'To scan the network for weaknesses using an automatic tool',
                'To test how fast every laptop in the office starts up after an update',
                'To practise an incident plan by talking through a pretend scenario',
                'To train staff to type their passwords faster and with fewer mistakes',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_c2_pre_8',
              lesson_id: 'les_c2_00_01',
              question: 'What does RTO stand for in business continuity?',
              options: [
                'Risk treatment option: the choice to reduce, avoid, transfer or accept',
                'Remote takeover order: permission for IT to control a laptop from home',
                'Recovery time objective: how quickly a service must be working again',
                'Router traffic overview',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_01',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 1: Thinking like a defender',
      position: 2,
      lessons: [
        {
          id: 'les_c2_01_01',
          section_id: 'sec_c2_01',
          title: '1.1 Security frameworks and the asset register',
          type: 'article',
          summary: 'NIST CSF 2.0, the CIS Controls and Implementation Group 1, building an asset register, and turning risks into a plan.',
          implementation_tip: 'Find every asset with no owner or no security updates.',
          content: `### Security frameworks and the asset register

When Tobi started, she asked Hassan, the IT contractor, a simple question: *"How secure are we?"* Hassan couldn't answer, and not because he wasn't good at his job. Nobody had written down what Chop Corner owned, what mattered most, or what "secure enough" meant. Without that, security becomes a list of random jobs done in a panic after something goes wrong.

This lesson gives you the two tools that turn random jobs into a plan: a **framework** and an **asset register**.

#### 1. Why use a framework?

A security **framework** is a structured description of everything good security covers. It helps you:

- **See gaps.** You can check each area and spot what you've ignored.
- **Prioritise.** Frameworks group actions so you can start with the basics.
- **Explain security to others.** Owners, insurers, banks and big customers increasingly ask, "Which framework do you follow?"
- **Measure progress** over time, instead of relying on a feeling.

You don't need to follow a framework perfectly, and no small business does. You use it as a map.

#### 2. The NIST Cybersecurity Framework 2.0

The US National Institute of Standards and Technology (NIST) publishes the **Cybersecurity Framework (CSF)**. Version **2.0**, released in 2024, is used by organisations of every size around the world, and it's free. It organises security into **six functions**:

![The NIST Cybersecurity Framework 2.0: Govern sits at the centre, surrounded by Identify, Protect, Detect, Respond and Recover in a continuous cycle.](/lesson-images/cybersecurity-level-2/csf-functions.svg)

| Function | The question it answers | Chop Corner examples |
|---|---|---|
| **Govern** | Who is responsible, what are the rules, and how much risk will we accept? | Mrs Ade names Tobi as security lead; a short security policy; a budget |
| **Identify** | What do we have, and what could go wrong? | An asset register; a risk list; knowing which suppliers hold data |
| **Protect** | How do we prevent problems? | MFA, least privilege, updates, encryption, staff training, backups |
| **Detect** | How would we notice an attack? | Sign-in alerts, logs, staff reporting suspicious emails |
| **Respond** | What do we do when something happens? | An incident plan, contact list and playbooks |
| **Recover** | How do we get back to normal and learn? | Restoring from backups, telling customers, fixing the root cause |

**Govern** was added in version 2.0 and sits in the middle, because every other function depends on someone being responsible and decisions being made on purpose. NIST also publishes a **Small Business Quick-Start Guide** and other free resources for small organisations.

#### 3. The CIS Controls and Implementation Group 1

The CSF tells you *what* to cover. The **CIS Critical Security Controls**, from the non-profit Center for Internet Security, are more like a **to-do list**. Version 8.1 has **18 Controls**, each broken into specific **Safeguards**.

The Safeguards are split into three **Implementation Groups (IGs)**:

- **IG1: essential cyber hygiene.** **56 Safeguards** that every organisation should have, designed for teams with limited security expertise. CIS describes IG1 as an emerging minimum standard.
- **IG2** adds Safeguards for organisations with more complex systems and some IT staff.
- **IG3** is for organisations with dedicated security experts and sensitive data.

The first two Controls are where everyone starts: **Control 1, inventory of enterprise assets**, and **Control 2, inventory of software assets**. You can't protect what you don't know you have.

> **Other helpful guides.** The UK National Cyber Security Centre (NCSC) publishes a free **Small Organisations Guide** and **10 Steps to Cyber Security**. They're written in plain English and work well alongside the CSF and CIS Controls, wherever you are.

#### 4. Building an asset register

An **asset register** (or asset inventory) is a list of everything that holds or processes your data: devices, accounts, software, cloud services and the data itself. For each asset, record:

- **What it is** and **where it is**.
- **Owner:** the person responsible for it (not necessarily the person who uses it).
- **Data it holds**, especially personal or payment data.
- **Importance:** how badly the business would be hurt if it were lost, leaked or unavailable.
- **Supported?** Whether it still gets security updates.

Tobi and Hassan walked round all three branches and went through every bill and subscription. Here's the start of their register:

![Part of Chop Corner’s asset register: the cloud office suite and the ordering website are critical; the old accounts laptop is high importance and no longer supported; the Lekki router’s owner was unknown, so it is highlighted for follow-up.](/lesson-images/cybersecurity-level-2/asset-register.svg)

Two rows stood out straight away. The **accounts laptop** runs an operating system that no longer receives security updates, and it holds payroll and bank details. And nobody knew who set up the **Lekki router** or what its admin password was. Neither of these would have shown up without the register.

> **Shadow IT** is technology staff use without the organisation knowing, such as a free file-sharing app or a personal WhatsApp group for orders. Ask staff what they actually use. You'll nearly always find something.

#### 5. From register to risk to plan

Once you know your assets, combine them with the risk thinking from Level 1:

1. **For each important asset,** list what could go wrong (lost, stolen, leaked, locked by ransomware, unavailable).
2. **Score likelihood and impact** and rank the risks.
3. **Decide what to do about each risk.** There are four choices:
   - **Reduce** it with a control (for example, MFA).
   - **Avoid** it by stopping the risky activity (for example, no longer storing card numbers).
   - **Transfer** it, usually with insurance or a contract.
   - **Accept** it, on purpose, if it's small or too expensive to fix, with the owner's agreement written down.
4. **Map the actions to the framework** to check nothing important is missing.

This gives you a **risk register**: a living list of risks, owners, decisions and due dates. Review it every few months and after any incident.

#### 6. Your turn

1. Start your **Chop Corner security file**. Copy the asset register above and add at least eight more assets: laptops, the payment provider, the delivery app, CCTV, staff phones and the customer list.
2. Mark any asset with an **unknown owner** or **no security updates**. Write what you'd do next for each.
3. For the top three assets, write one risk each and choose reduce, avoid, transfer or accept.

#### 7. Learn more

- [NIST: Cybersecurity Framework](https://www.nist.gov/cyberframework): CSF 2.0, quick-start guides and profiles
- [NIST: Small Business Cybersecurity Corner](https://www.nist.gov/itl/smallbusinesscyber)
- [CIS Critical Security Controls v8.1](https://www.cisecurity.org/controls/v8-1)
- [CIS: Implementation Group 1](https://www.cisecurity.org/controls/implementation-groups/ig1): the 56 essential Safeguards
- [NCSC: Small organisations guide to cyber security](https://www.ncsc.gov.uk/collection/small-business-guide)
- [NCSC: 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps)`,
          lecture_notes: `#### Key points
- A framework turns random security jobs into a plan you can explain and measure.
- NIST CSF 2.0 has six functions: Govern (in the centre), Identify, Protect, Detect, Respond and Recover.
- The CIS Controls v8.1 have 18 Controls; Implementation Group 1 is 56 essential Safeguards.
- Start with an asset register: what you have, who owns it, what data it holds, how important it is and whether it’s supported.
- For each risk, choose to reduce, avoid, transfer or accept it, and record the decision in a risk register.

#### Words to know
- **Asset register:** a list of devices, accounts, software, services and data, with owners.
- **Safeguard:** a specific action within a CIS Control.
- **Shadow IT:** technology used without the organisation’s knowledge.
- **Risk register:** a list of risks with owners, decisions and due dates.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_c2_01_02',
          section_id: 'sec_c2_01',
          title: '1.2 Threat modelling and how attacks unfold',
          type: 'article',
          summary: 'The four threat modelling questions, STRIDE, a business email compromise step by step, and MITRE ATT&CK.',
          implementation_tip: 'Every stage of an attack is a chance to stop it.',
          content: `### Threat modelling and how attacks unfold

Knowing your assets tells you *what* to protect. **Threat modelling** asks *how* someone might attack them, so you can put defences where attackers will actually go. It sounds technical, but at heart it's a structured conversation.

#### 1. Four questions

The **Threat Modeling Manifesto**, written by security practitioners, boils the whole process down to four questions:

![The four questions of threat modelling: what are we working on, what can go wrong, what are we going to do about it, and did we do a good enough job.](/lesson-images/cybersecurity-level-2/four-questions.svg)

Tobi ran a one-hour session with Hassan and two branch managers. They drew Chop Corner's ordering process on a whiteboard: customer → ordering website → payment provider → order email to the branch → till → rider. Then they walked along the drawing asking, *"What could go wrong here?"*

#### 2. STRIDE: prompts for "what can go wrong?"

A blank page makes question 2 hard. **STRIDE**, a checklist first developed at Microsoft, gives six prompts:

| Letter | Threat | The question to ask | Chop Corner example |
|---|---|---|---|
| **S** | Spoofing | Could someone pretend to be someone else? | A fake email "from Mrs Ade" asking for a payment |
| **T** | Tampering | Could someone change data? | Changing a price or delivery address on an order |
| **R** | Repudiation | Could someone deny doing something? | A refund issued from a shared login: who did it? |
| **I** | Information disclosure | Could data leak? | The customer list shared with "anyone with the link" |
| **D** | Denial of service | Could someone stop it working? | The ordering website flooded with traffic on a busy Friday |
| **E** | Elevation of privilege | Could someone gain more access than they should? | A cashier account that can also change staff permissions |

You don't need to find every threat. You're looking for the **likely and serious** ones you hadn't thought about.

#### 3. How real attacks unfold

Attacks are rarely a single step. Attackers move through **stages**, and every stage is a chance to stop them. Here's a real-world pattern, **business email compromise (BEC)**, as it could happen to Chop Corner:

![A business email compromise attack path: the attacker researches staff online, sends a phishing email, steals a password, adds a hidden mail forwarding rule, sends a fake invoice from the real account, and the business pays the criminal.](/lesson-images/cybersecurity-level-2/attack-path.svg)

1. **Reconnaissance.** The attacker finds Chop Corner's supplier names and staff roles on social media and the website.
2. **Initial access.** A phishing email leads the bookkeeper to a fake sign-in page, and her password is captured.
3. **Persistence and hiding.** The attacker signs in and creates a **mail rule** that forwards invoices to an outside address and hides replies from the supplier.
4. **Impact.** Weeks later, the attacker replies to a real email thread with "new bank details", and Chop Corner pays ₦1,850,000 to the criminal.

Now look at the defences at each step: less public detail about staff roles (1); **phishing-resistant MFA** that a fake page can't capture (2); **alerts on new forwarding rules** and blocked automatic forwarding to outside addresses (3); and a **call-back rule** for any change to bank details (4). Defence in depth means that even if one step fails, a later one can still catch the attack.

#### 4. MITRE ATT&CK: a shared language for attacks

**MITRE ATT&CK** is a free, public knowledge base of the **tactics** (the attacker's goals) and **techniques** (how they achieve them) seen in real attacks. Security teams around the world use it to describe attacks, check their defences and share intelligence.

The Enterprise ATT&CK matrix currently has 15 tactics (MITRE updates it regularly; for example, the tactic once called Defense Evasion is now **Stealth**). You've already met several in the BEC example:

| Tactic | The attacker's goal | BEC example |
|---|---|---|
| Reconnaissance | Gather information to plan the attack | Reading staff roles on social media |
| Initial Access | Get into the network or an account | Phishing for the bookkeeper's password |
| Persistence | Keep access, even after a password change | A mail forwarding rule |
| Stealth | Avoid being noticed | Hiding replies from the real supplier |
| Collection | Gather the data they want | Copying invoices |
| Impact | Cause harm or make money | The fraudulent payment |

Each technique on the ATT&CK website lists **detections** and **mitigations**. For example, the technique for email forwarding rules points you towards monitoring rule changes, which is exactly what you'll set up in Module 5. You don't need to memorise ATT&CK. Learn to look things up in it.

#### 5. Writing a simple threat model

Keep it to one or two pages:

- **A diagram** of the system with its data flows.
- **A list of threats**, using STRIDE prompts, with likelihood and impact.
- **Controls** for the top threats: what exists already and what's missing.
- **Open questions** and a date to review it.

Update the threat model whenever something big changes: a new supplier, a new branch, a new app or after an incident.

#### 6. Your turn

1. Draw Chop Corner's **staff payroll process**: timesheets → spreadsheet → accounts laptop → bank app.
2. Use STRIDE to list at least one threat for each letter.
3. Choose the two most serious threats and write the control you'd add for each.
4. Look up **"Email Collection"** or **"Phishing"** on the MITRE ATT&CK website and note one mitigation listed there.

#### 7. Learn more

- [MITRE ATT&CK](https://attack.mitre.org/): tactics, techniques, detections and mitigations
- [NCSC: 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps): includes risk management
- [NIST: Cybersecurity Framework](https://www.nist.gov/cyberframework)`,
          lecture_notes: `#### Key points
- Threat modelling asks four questions: what are we working on, what can go wrong, what will we do, and did we do a good job?
- STRIDE prompts for threats: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.
- Attacks move through stages; each stage is a chance to stop them.
- In business email compromise, defences include phishing-resistant MFA, alerts on forwarding rules and call-back checks for bank changes.
- MITRE ATT&CK lists real attacker tactics and techniques, with detections and mitigations.

#### Words to know
- **Threat model:** a short document describing a system, its threats and the controls chosen.
- **Tactic:** an attacker’s goal at a stage of an attack, such as persistence.
- **Technique:** how an attacker achieves a tactic, such as a mail forwarding rule.
- **Business email compromise (BEC):** fraud using a real or faked business email account.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_c2_01_03',
          section_id: 'sec_c2_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of frameworks, assets, risk and threat modelling.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_01',
              lesson_id: 'les_c2_01_03',
              question: 'Which NIST CSF 2.0 function sits at the centre and was added in version 2.0?',
              options: [
                'Govern',
                'Detect',
                'Recover',
                'Identify',
              ],
              position: 1,
            },
            {
              id: 'q_c2_02',
              lesson_id: 'les_c2_01_03',
              question: 'Which CSF function does an asset register mainly belong to?',
              options: [
                'Govern and Protect',
                'Protect',
                'Identify',
                'Respond',
              ],
              position: 2,
            },
            {
              id: 'q_c2_03',
              lesson_id: 'les_c2_01_03',
              question: 'What is CIS Implementation Group 1?',
              options: [
                'A set of 56 essential Safeguards that every organisation should have',
                'A complete list of every Safeguard that large banks and governments must follow',
                'A group of countries that share threat data',
                'A certificate that staff earn after finishing a security training course',
              ],
              position: 3,
            },
            {
              id: 'q_c2_04',
              lesson_id: 'les_c2_01_03',
              question: 'Why is an asset with an unknown owner a problem?',
              options: [
                'It breaks data protection law in every country',
                'Nobody is responsible for updating and securing it',
                'It is always the most expensive asset in the business',
                'It can’t be connected to the internet until an owner is named in the register',
              ],
              position: 4,
            },
            {
              id: 'q_c2_05',
              lesson_id: 'les_c2_01_03',
              question: 'Buying cyber insurance for a risk is an example of which choice?',
              options: [
                'Accept the risk',
                'Reduce',
                'Avoid',
                'Transfer',
              ],
              position: 5,
            },
            {
              id: 'q_c2_06',
              lesson_id: 'les_c2_01_03',
              question: 'In STRIDE, a refund issued from a shared login that nobody admits to is an example of what?',
              options: [
                'Tampering',
                'Denial of service',
                'Repudiation',
                'Spoofing',
              ],
              position: 6,
            },
            {
              id: 'q_c2_07',
              lesson_id: 'les_c2_01_03',
              question: 'In a business email compromise, why does an attacker add a mail forwarding rule?',
              options: [
                'To encrypt the victim’s emails',
                'To keep receiving the victim’s emails even if they change their password',
                'To delete viruses from the mailbox so the account looks clean to IT staff',
                'To speed up the victim’s email so messages arrive before the supplier notices',
              ],
              position: 7,
            },
            {
              id: 'q_c2_08',
              lesson_id: 'les_c2_01_03',
              question: 'What is MITRE ATT&CK?',
              options: [
                'A paid antivirus product that blocks attacks on laptops and servers automatically',
                'A law about reporting breaches to regulators within 72 hours of becoming aware of them',
                'A type of firewall rule',
                'A public knowledge base of attacker tactics and techniques seen in real attacks',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_02',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 2: Identity and access',
      position: 3,
      lessons: [
        {
          id: 'les_c2_02_01',
          section_id: 'sec_c2_02',
          title: '2.1 Identity, least privilege and access reviews',
          type: 'article',
          summary: 'One account per person, least privilege, separate admin accounts, joiners, movers and leavers, and access reviews.',
          implementation_tip: 'Give admins a separate account for admin work only.',
          content: `### Identity, least privilege and access reviews

In most modern attacks, criminals don't break in: they **log in**. A stolen password, a shared account or a former employee who still has access is often all it takes. That's why many security teams now say **identity is the new perimeter**. This lesson is about controlling who can access what.

#### 1. One account per person

When Tobi checked, she found that the ordering website's admin login was shared by five people, the three branch tills all used the same staff PIN, and the main email address *orders@chopcorner.example* was a real mailbox whose password was on a sticky note in Yaba.

Shared accounts cause three problems:

- **No accountability.** You can't tell who did what (remember *repudiation* from STRIDE).
- **No clean way to remove access.** When someone leaves, you must change the password and tell everyone else.
- **Weak MFA.** MFA tied to one person's phone doesn't work for five people, so it gets turned off.

The fix is **one named account per person**, with MFA. For shared inboxes such as orders@, most cloud office suites offer a **shared mailbox** or **group** that named users can access with their own sign-in, without a password of its own. For tills, give each cashier their **own PIN or card**.

#### 2. Least privilege and admin accounts

**Least privilege** means each person gets only the access their job needs, and no more. In practice:

- **Role-based access.** Define roles (cashier, branch manager, rider, bookkeeper, owner) and give each role a standard set of access. New staff get the role, not a copy of whatever a colleague has.
- **Separate admin accounts.** People who manage systems should use a normal account for everyday work (email, browsing) and a **separate admin account** only for admin tasks. If their everyday account is phished, the attacker doesn't get admin powers.
- **Few admins.** Keep the number of full administrators small. Tobi set a target of **two**: Hassan and herself, with Mrs Ade holding sealed **break-glass** details for emergencies.
- **Time-limited access.** Give temporary access for a project, with an end date.

#### 3. Joiners, movers and leavers

Access goes wrong at three moments, known as **joiners, movers and leavers (JML)**:

![The identity lifecycle: a joiner gets the access for their role on day one, a mover gets new access and loses old access, and a leaver has all access removed on their last day, with regular access reviews in between.](/lesson-images/cybersecurity-level-2/jml.svg)

- **Joiners** should get exactly the access for their role, set up from a checklist, with MFA turned on before first use.
- **Movers** are often forgotten. When a cashier becomes a branch manager, they gain new access, but the old access is rarely removed. Over the years people pile up access, a problem called **privilege creep**.
- **Leavers** must lose access on their **last day**, including accounts outside the main system: the ordering website, the delivery app, social media, the bank app and any shared passwords they knew. Collect devices, and change shared passwords if any remain.

Write the JML steps as a **checklist** owned by one person, and link it to payroll or HR, so nobody slips through.

#### 4. Access reviews

An **access review** is a regular check that everyone's access is still right. Every three months, Tobi exports the list of accounts from each important system and asks each manager to confirm their team's access. Here's what the first review of the cloud office suite found:

![An access review of the cloud office suite: a former cashier, a test account and an agency developer whose project ended still had access, so those three rows are highlighted for removal.](/lesson-images/cybersecurity-level-2/access-review.svg)

Look especially for: accounts of **people who have left**; **unused accounts** (no sign-in for 90 days); **test or generic accounts**; **external users** such as agencies and contractors; and anyone with **admin** rights. Record what you checked, what you changed and who approved it. Many cloud office suites can produce these reports automatically.

#### 5. Suppliers have identities too

Chop Corner's agency, payment provider and delivery app all have some access to its systems or data. For each supplier, know: **what access they have**, **who at the supplier uses it**, whether **MFA** is required, and **how access ends** when the contract does. The NCSC's supply chain guidance has useful questions to ask.

#### 6. Your turn

1. List every **shared account** you can find at Chop Corner (from this lesson and your asset register) and write how you'd replace each one.
2. Write a **leaver checklist** with at least eight items, including accounts outside the cloud office suite.
3. Define three **roles** (cashier, branch manager, bookkeeper) and the access each needs.

#### 7. Learn more

- [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1): Controls 5 and 6 cover account and access management
- [NCSC: 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps): see identity and access management
- [NCSC: Supply chain security guidance](https://www.ncsc.gov.uk/guidance/supply-chain-security)
- [Google Workspace: security checklist](https://support.google.com/a/answer/7587183)`,
          lecture_notes: `#### Key points
- Most attacks log in rather than break in, so identity is the new perimeter.
- Give everyone their own named account with MFA; use shared mailboxes or groups instead of shared passwords.
- Least privilege: role-based access, separate admin accounts, few admins and time-limited access.
- Joiners, movers and leavers need checklists; movers often pile up access (privilege creep).
- Run access reviews every few months, looking for leavers, unused, test, external and admin accounts.

#### Words to know
- **Least privilege:** only the access needed for the job.
- **Privilege creep:** access that builds up as people change roles.
- **Break-glass account:** an emergency admin account kept sealed for when normal access fails.
- **Access review:** a regular check that each person’s access is still right.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_02_02',
          section_id: 'sec_c2_02',
          title: '2.2 Zero Trust and stronger sign-in',
          type: 'article',
          summary: 'Zero Trust, phishing-resistant MFA, blocking legacy sign-in, Conditional Access and managed devices.',
          implementation_tip: 'Start with security keys or passkeys for admins and finance.',
          content: `### Zero Trust and stronger sign-in

For years, organisations protected themselves like a castle: a strong wall (the firewall) around the office network, and trust for anyone inside. Today Chop Corner's staff work from three branches, from home and from their phones, using cloud services that aren't "inside" anything. The castle model no longer fits.

#### 1. What Zero Trust means

**Zero Trust** is a security approach built on one idea: **never trust, always verify**. Being on the office Wi-Fi, or having signed in yesterday, doesn't make a request trustworthy. Every access request is checked, every time, using as much information as possible.

![Castle-and-moat security trusts anything inside the network; Zero Trust verifies every request using the user’s identity, the device’s health and the context, and gives only the access needed.](/lesson-images/cybersecurity-level-2/zero-trust.svg)

NIST describes Zero Trust Architecture in **Special Publication 800-207**, and the US Cybersecurity and Infrastructure Security Agency (CISA) publishes a **Zero Trust Maturity Model** with five pillars: **Identity, Devices, Networks, Applications and Workloads, and Data**. Zero Trust isn't a product you buy. It's a direction you move in, one step at a time. For a small business, the most valuable steps are about identity and devices.

#### 2. Not all MFA is equal

In Level 1 you turned on MFA. Level 2 is about making it **resistant to phishing**. Criminals now use fake sign-in pages that pass your password *and* your one-time code to the real site in real time, and "MFA fatigue" attacks that send push prompts until someone taps Approve.

![MFA strength from strongest to weakest: passkeys and security keys resist phishing; an authenticator app with number matching is good; simple push approvals and text message codes are weaker; a password alone is weakest.](/lesson-images/cybersecurity-level-2/mfa-ladder.svg)

- **Passkeys and security keys** (built on the FIDO2 standards from the FIDO Alliance) are **phishing-resistant**. The browser only uses the key on the real website's address, so a fake page gets nothing. They're also quicker to use than typing codes.
- **Authenticator apps with number matching** show a number on the sign-in screen that you must type into the app. This defeats most MFA fatigue attacks.
- **SMS codes** are better than nothing, but they can be stolen through SIM-swap fraud or typed into fake pages.

Tobi's plan: **admins and the bookkeeper get security keys first** (each person gets two: one to use, one spare kept safe), then everyone moves to passkeys or number matching. She also turned off **legacy authentication**: old sign-in methods used by some email apps that skip MFA entirely.

#### 3. Conditional Access: rules for each sign-in

**Conditional Access** is the Zero Trust policy engine in a cloud identity system. Each time someone signs in, it checks **signals** and applies **rules**. Microsoft Entra ID calls the feature Conditional Access; Google Workspace offers similar controls under names such as context-aware access. The idea is the same:

![Chop Corner’s sign-in rules: admins must use security keys; everyone must use MFA; legacy sign-in is blocked; sign-ins from countries where nobody works are blocked; and sensitive files can only be downloaded on company laptops.](/lesson-images/cybersecurity-level-2/conditional-access.svg)

Typical signals include **who** the user is, **which device** they're on and whether it's managed and up to date, **where** they are, **which app** they want, and a **risk score** from the identity provider (for example, a password that has appeared in a breach). Rules can allow, block, or require something extra, such as MFA or a compliant device.

**Test rules carefully.** A badly written rule can lock everyone out, including you. Most systems have a **report-only mode** that shows what a rule *would* do before you switch it on. Always exclude your break-glass account from rules that could lock you out.

#### 4. Devices count too

Zero Trust checks the **device** as well as the person. For Chop Corner this means:

- Company laptops are **managed**: encryption on, screen lock, automatic updates and protection software, all set centrally.
- Staff phones used for work email have a **screen lock** and an up-to-date operating system, and the business can **remove company data** if a phone is lost.
- Payroll and customer files can only be downloaded to managed devices.

The NCSC's device security guidance explains sensible settings for common devices.

#### 5. A sensible order for a small business

1. **MFA for everyone**, starting with admins, email and finance.
2. **Block legacy sign-in.**
3. **Phishing-resistant MFA** for admins and finance staff.
4. **Separate admin accounts** and as few admins as possible.
5. **Manage company devices** and require them for sensitive data.
6. **Conditional Access rules** based on device, location and risk.

#### 6. Your turn

1. List Chop Corner's accounts by sign-in strength using the ladder above. Which three should move up first?
2. Write four Conditional Access rules for Chop Corner in plain English, and say which you'd test in report-only mode first.
3. Explain to Mrs Ade, in three sentences, why a security key protects against a fake sign-in page.

#### 7. Learn more

- [NIST SP 800-207: Zero Trust Architecture](https://csrc.nist.gov/pubs/sp/800/207/final)
- [CISA: Zero Trust Maturity Model](https://www.cisa.gov/zero-trust-maturity-model): the five pillars
- [FIDO Alliance: passkeys](https://fidoalliance.org/passkeys/)
- [Microsoft: Conditional Access overview](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [NCSC: Device security guidance](https://www.ncsc.gov.uk/collection/device-security-guidance)`,
          lecture_notes: `#### Key points
- Zero Trust means never trust, always verify: every request is checked using identity, device and context.
- CISA’s Zero Trust Maturity Model has five pillars: Identity, Devices, Networks, Applications and Workloads, and Data.
- Passkeys and security keys are phishing-resistant; number matching defeats most MFA fatigue attacks; SMS is weakest.
- Block legacy sign-in methods, which skip MFA.
- Conditional Access applies rules at each sign-in; test in report-only mode and exclude the break-glass account.

#### Words to know
- **Zero Trust:** a security approach that verifies every access request.
- **Phishing-resistant MFA:** sign-in that a fake website can’t capture, such as passkeys.
- **Conditional Access:** rules that allow, block or require extra checks at sign-in.
- **Managed device:** a device whose security settings are controlled centrally.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_02_03',
          section_id: 'sec_c2_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of identity, least privilege, Zero Trust and MFA.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_09',
              lesson_id: 'les_c2_02_03',
              question: 'Why are shared accounts a problem?',
              options: [
                'They are always faster to hack than any other account, whatever the password is',
                'You can’t tell who did what, and removing one person’s access is hard',
                'They can’t send email to customers or suppliers outside the business',
                'They cost more than named accounts',
              ],
              position: 1,
            },
            {
              id: 'q_c2_10',
              lesson_id: 'les_c2_02_03',
              question: 'Why should an administrator use a separate admin account?',
              options: [
                'To make the admin’s computer faster',
                'Because admin accounts can’t receive email from people outside the business',
                'So they can work two jobs at once without anyone noticing they are busy',
                'So a phished everyday account doesn’t give the attacker admin powers',
              ],
              position: 2,
            },
            {
              id: 'q_c2_11',
              lesson_id: 'les_c2_02_03',
              question: 'A cashier becomes a branch manager and keeps the old access as well as the new. What is this called?',
              options: [
                'Segmentation',
                'Zero Trust',
                'Privilege creep',
                'Credential stuffing',
              ],
              position: 3,
            },
            {
              id: 'q_c2_12',
              lesson_id: 'les_c2_02_03',
              question: 'Which account should an access review flag first?',
              options: [
                'An admin account belonging to someone who has left',
                'A cashier who signed in today',
                'A shared mailbox used by named staff',
                'The owner’s everyday account, because owners should never have any access',
              ],
              position: 4,
            },
            {
              id: 'q_c2_13',
              lesson_id: 'les_c2_02_03',
              question: 'What does Zero Trust mean?',
              options: [
                'No passwords are ever used',
                'Every access request is verified, wherever it comes from',
                'Only the owner can use the network',
                'Staff are not trusted to use computers without a manager sitting beside them',
              ],
              position: 5,
            },
            {
              id: 'q_c2_14',
              lesson_id: 'les_c2_02_03',
              question: 'Why is a passkey resistant to phishing?',
              options: [
                'It is sent by text message to the phone number on the account each time',
                'It is longer than a password, so attackers give up before they can guess it',
                'It only works on the real website’s address, so a fake page gets nothing',
                'It changes every hour',
              ],
              position: 6,
            },
            {
              id: 'q_c2_15',
              lesson_id: 'les_c2_02_03',
              question: 'What should you do before switching on a new Conditional Access rule?',
              options: [
                'Test it in report-only mode and exclude the break-glass account',
                'Delete all old accounts',
                'Email the rule to all customers so they know how the business is protected',
                'Turn off MFA for everyone first so the new rule doesn’t clash with it',
              ],
              position: 7,
            },
            {
              id: 'q_c2_16',
              lesson_id: 'les_c2_02_03',
              question: 'Why block legacy authentication?',
              options: [
                'They only work in one country',
                'They use too much storage space in each person’s mailbox over time',
                'They make email noticeably slower for every user in the organisation',
                'Old sign-in methods skip MFA, so attackers use them to get round it',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_03',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 3: Email, cloud and networks',
      position: 4,
      lessons: [
        {
          id: 'les_c2_03_01',
          section_id: 'sec_c2_03',
          title: '3.1 Email security: SPF, DKIM and DMARC',
          type: 'article',
          summary: 'How spoofing works, SPF, DKIM and DMARC records, a safe DMARC rollout, and what DMARC doesn’t stop.',
          implementation_tip: 'Keep a single SPF record that lists every service.',
          content: `### Email security: SPF, DKIM and DMARC

Email was designed in a more trusting age. By default, anyone can send an email that *claims* to be from *mrs.ade@chopcorner.example*. This is called **spoofing**, and it's how many invoice frauds and phishing campaigns begin. Three DNS records fix most of it: **SPF**, **DKIM** and **DMARC**. They're free, every major email provider supports them, and setting them up is one of the most valuable jobs in this course.

> **DNS** is the internet's address book. A domain's DNS records are public settings that tell the world, for example, which servers handle its email. You add these records wherever your domain is managed (your registrar or hosting provider).

#### 1. SPF: who may send for us?

**SPF (Sender Policy Framework)** is a TXT record listing the servers allowed to send email for your domain. Receiving servers check whether a message came from one of them.

Chop Corner sends email from its cloud office suite and from a newsletter service, so its record lists both:

\`\`\`text
chopcorner.example.  TXT  "v=spf1 include:_spf.officesuite.example include:mail.newsletter.example ~all"
\`\`\`

- \`include:\` adds the servers of a service you use (each provider tells you its exact value).
- \`~all\` means "mark anything else as suspicious" (soft fail); \`-all\` means "anything else fails" (hard fail).

**Two important rules:** a domain must have **only one SPF record** (two records break SPF completely, so add every service to the same record), and SPF allows at most **10 DNS lookups**, so long lists of \`include:\` entries can exceed the limit.

#### 2. DKIM: a signature on every email

**DKIM (DomainKeys Identified Mail)** adds a **digital signature** to each email. The sending service signs it with a private key; the matching **public key** is published in your DNS. Receivers check the signature to confirm the email really came from your domain and wasn't changed on the way. You turn DKIM on in each sending service, which gives you a record to publish, usually under a name such as \`selector._domainkey.chopcorner.example\`.

#### 3. DMARC: what to do when checks fail

SPF and DKIM on their own don't tell receivers what to do with a failing message, and they don't check the address people actually *see* in the From line. **DMARC (Domain-based Message Authentication, Reporting and Conformance)** adds both:

- **Alignment:** the domain that passed SPF or DKIM must match the domain in the visible **From** address.
- **Policy:** what receivers should do with messages that fail: \`p=none\` (just report), \`p=quarantine\` (send to spam) or \`p=reject\` (refuse).
- **Reports:** receivers send you daily reports showing who is sending email using your domain.

![How a receiving server checks an email claiming to be from chopcorner.example: it checks SPF and DKIM, then DMARC checks that a passing result matches the visible From domain, and applies the domain’s policy of none, quarantine or reject.](/lesson-images/cybersecurity-level-2/email-auth.svg)

Chop Corner's DMARC record starts like this:

\`\`\`text
_dmarc.chopcorner.example.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@chopcorner.example"
\`\`\`

You can check any domain's public DMARC record yourself with a free online DNS lookup tool, or from a command prompt:

![Looking up a DMARC record: the nslookup command asks for the TXT record at _dmarc.chopcorner.example, and the answer shows a policy of none with reports sent to dmarc@chopcorner.example.](/lesson-images/cybersecurity-level-2/dns-lookup.svg)

#### 4. Rolling out DMARC safely

If you jump straight to \`p=reject\`, you might block your own legitimate email, such as invoices sent by the accounting software you forgot about. So roll out in stages:

![A safe DMARC rollout: start with p=none and read the reports, fix every legitimate sender, move to quarantine, then to reject once the reports are clean.](/lesson-images/cybersecurity-level-2/dmarc-rollout.svg)

1. **Publish SPF and DKIM** for every service that sends email as your domain.
2. **Publish DMARC with p=none** and a report address. Reports are hard to read raw, so many people use a free or low-cost DMARC report service to summarise them.
3. **Read the reports** for a few weeks. Tobi found two surprises: the accounting software sent invoices as chopcorner.example without DKIM, and an unknown server in another country was sending phishing emails pretending to be Chop Corner. The first needed fixing; the second is exactly what DMARC will block.
4. **Move to p=quarantine**, then **p=reject** once every legitimate sender passes.

> **Big mailbox providers now require this.** Google and Yahoo have required bulk senders to use SPF, DKIM and DMARC since 2024, and Microsoft introduced similar rules for Outlook.com in 2025. Even small senders get better delivery when these are in place.

#### 5. What DMARC doesn't stop

DMARC stops criminals using **your exact domain**. It doesn't stop:

- **Lookalike domains** such as *chopc0rner.example* or *chopcorner-payments.example*.
- **Display-name tricks:** an email from *randomperson@freemail.example* showing the name "Mrs Ade".
- **Compromised real accounts:** if an attacker steals a real mailbox password, their emails pass every check.

So keep your other defences: external email warning banners, staff training, and the call-back rule for payment changes from Module 1. Also make sure your email system **blocks automatic forwarding to outside addresses** and alerts you to new forwarding rules.

#### 6. Your turn

1. Write SPF, DKIM (in words) and DMARC records for a business that sends email from a cloud office suite, a newsletter service and an invoicing tool.
2. Use a free DNS lookup tool to check the DMARC record of three well-known organisations' domains. What policy does each use?
3. Plan a ten-week DMARC rollout for Chop Corner, with what Tobi will check before each step.

#### 7. Learn more

- [dmarc.org](https://dmarc.org/): background and resources
- [Google Workspace: set up DMARC](https://support.google.com/a/answer/2466580)
- [Microsoft 365: set up DMARC](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure)
- [NCSC: Small organisations guide](https://www.ncsc.gov.uk/collection/small-business-guide)`,
          lecture_notes: `#### Key points
- Without protection, anyone can send email that claims to come from your domain (spoofing).
- SPF lists allowed sending servers; a domain must have only one SPF record and at most 10 DNS lookups.
- DKIM adds a signature that receivers check with a public key published in DNS.
- DMARC checks alignment with the visible From domain and sets a policy: none, quarantine or reject.
- Roll out DMARC in stages using reports; it doesn’t stop lookalike domains, display-name tricks or hacked real accounts.

#### Words to know
- **DNS record:** a public setting for a domain, such as where its email goes.
- **Spoofing:** sending email that pretends to come from someone else’s address.
- **Alignment:** the authenticated domain matching the visible From domain.
- **DMARC report:** a daily summary from receivers of who sent email using your domain.`,
          duration_seconds: 2700,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_03_02',
          section_id: 'sec_c2_03',
          title: '3.2 Cloud settings and network segmentation',
          type: 'article',
          summary: 'The shared responsibility model, cloud office suite settings, network zones, default-deny firewalls and safe remote access.',
          implementation_tip: 'Never expose remote desktop or router admin pages to the internet.',
          content: `### Cloud settings and network segmentation

Chop Corner's most important data no longer sits in the back office. It's in the cloud office suite, the ordering website, the payment provider and the delivery app. And the network in each branch now connects laptops, tills, staff phones, customers' phones and CCTV cameras. This lesson covers securing both.

#### 1. The shared responsibility model

When you use a cloud service, security is **shared**. The provider secures the parts it controls; you secure the parts you control. Most cloud breaches happen on the customer's side: weak sign-in, files shared publicly, or settings left at risky defaults.

![The shared responsibility model for a cloud office suite: the provider secures its data centres, servers, network and software; the customer is responsible for accounts and MFA, sharing settings, who has admin rights, devices, and their own data.](/lesson-images/cybersecurity-level-2/shared-responsibility.svg)

#### 2. Securing a cloud office suite

Whether Chop Corner uses Google Workspace, Microsoft 365 or another suite, the same settings matter most. Both Google and Microsoft publish **security checklists**, and Tobi worked through them with Hassan:

- **Sign-in:** MFA for everyone and phishing-resistant MFA for admins (Module 2); legacy sign-in blocked.
- **Admins:** two named admins, separate admin accounts, and a break-glass account.
- **File sharing:** turn off or limit **"anyone with the link"** sharing, warn when sharing outside the organisation, and set sharing links to expire. Tobi found the customer spreadsheet shared with "anyone with the link" since 2024.
- **Email:** SPF, DKIM and DMARC (Lesson 3.1); external email warnings; automatic forwarding to outside addresses blocked.
- **Third-party apps:** review apps that staff have allowed to access their accounts, and require admin approval for new ones. Some "free PDF tools" request full access to every file.
- **Logging and alerts:** make sure **audit logs** are on and turn on built-in alerts for suspicious sign-ins, new admin roles and forwarding rules (Module 5).
- **Data:** label or restrict sensitive files such as payroll, and check how long deleted files can be recovered.

Run the provider's **security dashboard** or score regularly, but treat it as a guide, not a goal: a perfect score doesn't mean you're safe, and some recommendations may not fit your business.

#### 3. Why segment the network?

In Level 1 you set up a **guest Wi-Fi** network at home. In a business, the same idea goes further. **Network segmentation** splits one network into separate zones so that a problem in one zone can't easily spread to another.

Before Tobi's changes, every device in each branch was on one flat network. A customer on the Wi-Fi, a cheap CCTV camera with a default password and the till that takes payments could all reach each other. If the camera were hacked, the attacker would be one step from the till.

![Chop Corner’s branch network after segmentation: the router and firewall separate a staff zone for laptops, a till zone for payment devices only, a guest zone with internet access only, and a camera zone that can only reach the video recorder.](/lesson-images/cybersecurity-level-2/segments.svg)

Business routers and access points can create zones using **VLANs** (virtual networks) and separate Wi-Fi names. The **firewall** then controls what each zone may reach.

#### 4. Firewall rules: deny by default

A **firewall** allows or blocks traffic based on rules. The safest approach is **default deny**: block everything, then allow only what's needed.

| From | To | Allow? | Why |
|---|---|---|---|
| Guest zone | Internet | Yes | Customers need Wi-Fi |
| Guest zone | Any other zone | No | Customers never need company devices |
| Till zone | Payment provider | Yes | Card payments |
| Till zone | Anything else | No | Tills have one job |
| Camera zone | Video recorder | Yes | Recording |
| Camera zone | Internet | No | Cheap cameras are often insecure |
| Staff zone | Internet and cloud services | Yes | Everyday work |

Two more network protections are cheap and effective:

- **DNS filtering** blocks devices from reaching known malicious or phishing websites. Many routers and security services include it.
- **No admin pages on the internet.** Router admin pages, remote desktop and camera viewers should never be reachable from the open internet. Attackers scan the whole internet for them constantly.

#### 5. Remote access: VPNs and Zero Trust access

Hassan sometimes needs to fix things from home. The old way was to open **remote desktop** to the internet, which is one of the most common ways ransomware gangs get in. Better options:

- A **VPN** creates an encrypted tunnel into the network. Use one with MFA, and keep its software updated: VPN devices are a favourite target, and several have had serious weaknesses that criminals exploited quickly.
- **Zero Trust Network Access (ZTNA)** gives a verified user access to **one specific app** rather than the whole network. It fits the Zero Trust idea from Module 2.
- For cloud services, there may be nothing to connect to at all: staff simply sign in with MFA.

#### 6. Your turn

1. Go through the cloud office suite checklist above and write the setting you'd check for each item. If you have access to an admin console, find each setting.
2. Design the zones for Chop Corner's Lekki branch, which also has a smart TV showing the menu. Which zone does the TV go in, and why?
3. Write five firewall rules in plain English using default deny.

#### 7. Learn more

- [Google Workspace: security checklist](https://support.google.com/a/answer/7587183)
- [Microsoft: Conditional Access overview](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview): part of Microsoft’s cloud security controls
- [NCSC: 10 Steps to Cyber Security](https://www.ncsc.gov.uk/collection/10-steps): see network security
- [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1): Controls 12 and 13 cover network security`,
          lecture_notes: `#### Key points
- Cloud security is shared: the provider secures the platform; you secure accounts, sharing, admins, devices and data.
- In a cloud office suite, focus on MFA, few admins, limited sharing, email protection, third-party apps and audit logs.
- Network segmentation splits a network into zones so a problem in one can’t easily spread.
- Firewalls should deny by default and allow only what each zone needs.
- Never expose router admin, remote desktop or camera viewers to the internet; use VPN with MFA or Zero Trust access.

#### Words to know
- **Shared responsibility model:** how security duties are split between a cloud provider and its customer.
- **Network segmentation:** dividing a network into separate zones.
- **VLAN:** a virtual network that separates devices on the same physical equipment.
- **Default deny:** blocking all traffic except what a rule specifically allows.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_03_03',
          section_id: 'sec_c2_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of email authentication, cloud security and networks.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_17',
              lesson_id: 'les_c2_03_03',
              question: 'What does an SPF record do?',
              options: [
                'Encrypts every email that leaves the domain',
                'Lists the servers allowed to send email for a domain',
                'Stores a copy of every email sent from the domain',
                'Blocks all spam and viruses sent to anyone in the business, before it reaches them',
              ],
              position: 1,
            },
            {
              id: 'q_c2_18',
              lesson_id: 'les_c2_03_03',
              question: 'A domain has two SPF records. What happens?',
              options: [
                'SPF breaks, because a domain may have only one SPF record',
                'Email becomes twice as secure',
                'The newer record wins and the older one is quietly ignored by receivers',
                'Both records are combined automatically by every receiving email server',
              ],
              position: 2,
            },
            {
              id: 'q_c2_19',
              lesson_id: 'les_c2_03_03',
              question: 'What does DMARC add to SPF and DKIM?',
              options: [
                'Faster delivery',
                'Encryption of every email attachment before it leaves the business',
                'Alignment with the visible From domain, a policy and reports',
                'A second password that staff type before sending any email',
              ],
              position: 3,
            },
            {
              id: 'q_c2_20',
              lesson_id: 'les_c2_03_03',
              question: 'Why start DMARC with p=none?',
              options: [
                'Because p=none blocks the most spam of the three policies',
                'To read the reports and fix legitimate senders before blocking anything',
                'To stop receiving reports from other email providers about who is sending as your domain',
                'Because p=reject is illegal in most countries without a licence',
              ],
              position: 4,
            },
            {
              id: 'q_c2_21',
              lesson_id: 'les_c2_03_03',
              question: 'Which attack does DMARC NOT stop?',
              options: [
                'Email that uses the exact domain chopcorner.example without permission',
                'Spoofed invoices from your exact domain',
                'An email from a lookalike domain such as chopc0rner.example',
                'Phishing sent from an unlisted server using your exact domain',
              ],
              position: 5,
            },
            {
              id: 'q_c2_22',
              lesson_id: 'les_c2_03_03',
              question: 'Under the shared responsibility model, who is responsible for files shared with “anyone with the link”?',
              options: [
                'The cloud provider',
                'The internet service provider',
                'Nobody',
                'The customer',
              ],
              position: 6,
            },
            {
              id: 'q_c2_23',
              lesson_id: 'les_c2_03_03',
              question: 'Why put CCTV cameras in their own network zone?',
              options: [
                'Because cameras need much faster Wi-Fi than laptops and tills do',
                'So customers can watch the video',
                'To make the recorded video clearer and smoother at night',
                'So a hacked camera can’t reach the tills or laptops',
              ],
              position: 7,
            },
            {
              id: 'q_c2_24',
              lesson_id: 'les_c2_03_03',
              question: 'What does default deny mean for a firewall?',
              options: [
                'Block everything except what a rule specifically allows',
                'Allow everything except attacks that are already known to the firewall maker',
                'Turn the firewall off at night',
                'Block only traffic that comes from other countries',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_04',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 4: Vulnerabilities and secure systems',
      position: 5,
      lessons: [
        {
          id: 'les_c2_04_01',
          section_id: 'sec_c2_04',
          title: '4.1 Vulnerability and patch management',
          type: 'article',
          summary: 'CVE, CVSS and exploits, prioritising with the KEV catalog, the patch cycle, target times and unsupported systems.',
          implementation_tip: 'Fix known exploited, internet-facing flaws first.',
          content: `### Vulnerability and patch management

In Level 1 you learned to turn on automatic updates. At Chop Corner, with 9 laptops, 3 tills, 3 routers, CCTV, staff phones, the ordering website and its plugins, "just update everything" isn't a plan. Thousands of new software weaknesses are published every year. You need a way to find the ones that matter to you and fix them in the right order.

#### 1. Words you'll meet

- A **vulnerability** is a weakness in software or a device that an attacker could use.
- A **CVE** (Common Vulnerabilities and Exposures) ID is the public name for a specific vulnerability, such as *CVE-2026-12345*. The CVE Program gives each one a unique number so everyone can talk about the same problem.
- **CVSS** (Common Vulnerability Scoring System), from the organisation FIRST, gives a vulnerability a **severity score from 0 to 10**. The current version is CVSS v4.0.
- An **exploit** is code or a method that actually uses a vulnerability. A vulnerability with a public exploit is far more dangerous.
- A **patch** is an update that fixes a vulnerability.

| CVSS score | Severity |
|---|---|
| 0.0 | None |
| 0.1 to 3.9 | Low |
| 4.0 to 6.9 | Medium |
| 7.0 to 8.9 | High |
| 9.0 to 10.0 | Critical |

#### 2. Severity isn't the same as priority

A CVSS score describes how bad a vulnerability *could* be in general. It doesn't know whether criminals are using it right now, or whether the affected device at Chop Corner is reachable from the internet. Many security teams therefore prioritise using three questions:

1. **Is it being exploited in real attacks?** The US Cybersecurity and Infrastructure Security Agency (CISA) keeps the **Known Exploited Vulnerabilities (KEV) catalog**: a free, public list of vulnerabilities that criminals are known to be using. US federal agencies must fix KEV entries by set deadlines, and it's an excellent guide for everyone else.
2. **Is the affected system exposed?** Something reachable from the internet (a VPN, router, website or remote access tool) is far more urgent than a laptop deep inside the network.
3. **How important is the asset?** Use your asset register from Module 1.

![Narrowing down vulnerabilities: of all published weaknesses, some affect our assets; of those, some are known to be exploited; of those, some are exposed to the internet; those go first.](/lesson-images/cybersecurity-level-2/vuln-priority.svg)

> **EPSS**, also from FIRST, estimates the probability that a vulnerability will be exploited in the next 30 days. Larger teams use it alongside KEV and CVSS.

#### 3. A patch management process

![The patch management cycle: keep an inventory, find vulnerabilities through alerts and scans, prioritise, test and deploy the fix, then verify it worked.](/lesson-images/cybersecurity-level-2/patch-cycle.svg)

1. **Inventory.** Know every device and piece of software (CIS Controls 1 and 2). You can't patch what you don't know about.
2. **Find.** Subscribe to security alerts from your key vendors and your national CERT, and turn on update notifications. Larger organisations run **vulnerability scanners**: only ever scan systems you own or have written permission to scan.
3. **Prioritise** using KEV, exposure and importance.
4. **Test and deploy.** Turn on automatic updates wherever you can. For important systems (the tills, the ordering website), test on one device or a copy first, and schedule updates for quiet times.
5. **Verify** that updates actually installed. Most device management tools show which devices are behind.

Tobi agreed **target times** with Mrs Ade, so that urgent fixes don't wait for a convenient moment:

![Chop Corner’s patch targets: known exploited and internet-facing within 48 hours; other critical within 7 days; high within 14 days; medium and low in the monthly update; unsupported systems replaced or isolated.](/lesson-images/cybersecurity-level-2/patch-targets.svg)

#### 4. When there is no patch

- **End of life.** Software that no longer gets updates, like Chop Corner's old accounts laptop, will never be fixed. Replace it, or at least **isolate** it: no internet browsing, no email, its own network zone, and a dated plan to replace it. Record this as an accepted risk, signed off by the owner.
- **Zero-days** are vulnerabilities being exploited before a patch exists. Follow the vendor's temporary advice (a **workaround** or **mitigation**, such as turning off a feature), watch for unusual activity, and patch the moment a fix arrives.
- **Suppliers.** Chop Corner's ordering website is run by an agency. Their contract should say how quickly they apply security updates to the site, its plugins and its server, and how they'll tell Chop Corner about serious problems.

#### 5. Your turn

1. Visit the CISA KEV catalog and find two entries for products that a small business might use (for example, a VPN, router or office software). Note the date added and the action required.
2. Using your asset register, list which Chop Corner assets are **internet-facing**.
3. Write a one-paragraph plan for the old accounts laptop, including what you'd isolate and a replacement date.

#### 6. Learn more

- [CISA: Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [CVE Program](https://www.cve.org/)
- [FIRST: CVSS v4.0](https://www.first.org/cvss/v4-0/)
- [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1): Control 7 covers continuous vulnerability management`,
          lecture_notes: `#### Key points
- A CVE ID names a specific vulnerability; CVSS scores its severity from 0 to 10.
- Severity isn’t priority: ask whether it’s exploited (CISA KEV), whether the system is exposed, and how important the asset is.
- Patch management is a cycle: inventory, find, prioritise, test and deploy, verify.
- Agree target times, such as 48 hours for known exploited, internet-facing vulnerabilities.
- Replace or isolate unsupported systems; follow vendor mitigations for zero-days; put patch times in supplier contracts.

#### Words to know
- **Vulnerability:** a weakness an attacker could use.
- **Exploit:** code or a method that uses a vulnerability.
- **KEV catalog:** CISA’s list of vulnerabilities known to be exploited in real attacks.
- **Zero-day:** a vulnerability exploited before a fix exists.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_04_02',
          section_id: 'sec_c2_04',
          title: '4.2 Web application security basics',
          type: 'article',
          summary: 'The OWASP Top 10:2025, broken access control, other key risks, and questions to ask your web agency.',
          implementation_tip: 'Report suspected website flaws; never test other people’s sites.',
          content: `### Web application security basics

Chop Corner's ordering website takes orders, stores customer addresses and passes customers to the payment provider. It was built by an agency, and Tobi isn't a developer. But as security lead she still needs to understand the main risks, ask the agency the right questions, and recognise a serious problem when a customer reports one.

#### 1. The OWASP Top 10:2025

The **Open Worldwide Application Security Project (OWASP)** is a non-profit community that publishes free guidance on web application security. Its best-known document is the **OWASP Top 10**, a ranked list of the most critical security risks to web applications, based on data from many organisations. The current edition is the **OWASP Top 10:2025**:

![The OWASP Top 10:2025 with a Chop Corner example for each: broken access control, security misconfiguration, software supply chain failures, cryptographic failures, injection, insecure design, authentication failures, software or data integrity failures, security logging and alerting failures, and mishandling of exceptional conditions.](/lesson-images/cybersecurity-level-2/owasp-top10.svg)

You don't need to know how to fix each one; that's the developers' job. You need to know what they mean well enough to ask good questions.

#### 2. Broken access control: number one for a reason

**Broken access control** means users can do or see things they shouldn't. One of the most common forms is very simple. A customer, Funmi, looks at her order at:

\`\`\`text
https://order.chopcorner.example/orders/1041
\`\`\`

Out of curiosity, she changes the number to 1042, and sees another customer's name, phone number and home address.

![Broken access control: a customer views her order 1041, changes the number in the address to 1042, the website doesn’t check who owns that order, and she sees another customer’s address.](/lesson-images/cybersecurity-level-2/idor.svg)

The website checked that Funmi was **signed in**, but not that order 1042 **belonged to her**. The fix is on the server: every request must check that the signed-in user is allowed to see *that particular* record. Hiding the number or making it harder to guess isn't enough on its own.

If a customer reports something like this, treat it as a **possible data breach** (Module 6): ask the agency to fix it urgently, check the logs for how often it was abused, and consider whether you must notify the data protection regulator.

> **Don't test it yourself on someone else's site.** Changing addresses to view data you aren't entitled to, even "just to check", can break computer misuse laws. Report suspected problems to the site owner. Many organisations publish a **vulnerability disclosure policy** explaining how to report safely.

#### 3. A few more in plain English

- **Security misconfiguration:** default passwords left on, admin pages open to the internet, detailed error messages that reveal how the site works.
- **Software supply chain failures:** modern websites are built from hundreds of third-party components and plugins. An outdated plugin, or one that criminals have tampered with, can compromise the whole site. Keep components updated and remove unused ones.
- **Injection:** the site treats something a user typed as a command, for example letting a search box run database commands (SQL injection). Developers prevent it by keeping data and commands separate.
- **Authentication failures:** weak password rules, no limit on guesses, no MFA for admins, or sessions that never expire.
- **Security logging and alerting failures:** if nothing records admin logins, failed logins and changes, you can't detect an attack or investigate one afterwards (Module 5).
- **Mishandling of exceptional conditions:** new in 2025. When something unexpected happens, such as an error or a timeout, the application should fail safely, not skip a security check.

#### 4. Questions to ask your web agency

Tobi sent the agency these questions and asked for written answers:

1. How do you check that each customer can only see their own orders and details?
2. How quickly do you apply security updates to the site, its plugins and its server?
3. Is the admin area protected with MFA, and is it hidden from the public internet where possible?
4. Which third-party components does the site use, and how do you keep track of their vulnerabilities?
5. What do you log (admin logins, failed logins, changes), and how long do you keep the logs?
6. Do you test the site's security, and how will you tell us about serious problems?
7. Where are backups kept, and when did you last test restoring one?
8. Do we have a vulnerability disclosure page so people can report problems to us?

CISA's **Secure by Design** guidance encourages software makers to take responsibility for security by default, so customers aren't left to fix things themselves. It's a useful reference when choosing suppliers.

#### 5. Your turn

1. For each OWASP Top 10:2025 risk, write one question you'd ask a supplier about it.
2. A customer emails to say she can see another customer's order. Write the first five things Tobi should do.
3. Find a well-known company's vulnerability disclosure policy (often linked as "security" or "responsible disclosure" at the bottom of their website). What does it ask people to do and not do?

#### 6. Learn more

- [OWASP Top 10](https://owasp.org/Top10/): the current edition, with details for each risk
- [CISA: Secure by Design](https://www.cisa.gov/resources-tools/resources/secure-by-design)
- [NCSC: Supply chain security guidance](https://www.ncsc.gov.uk/guidance/supply-chain-security)`,
          lecture_notes: `#### Key points
- The OWASP Top 10:2025 lists the most critical web application risks; broken access control is number one.
- Broken access control: users see or do things they shouldn’t, such as viewing another customer’s order by changing a number.
- The fix is a server-side check that each record belongs to the signed-in user.
- Software supply chain failures (A03) and mishandling of exceptional conditions (A10) are prominent in the 2025 edition.
- Ask suppliers written questions about access checks, updates, MFA, components, logging, testing and backups.

#### Words to know
- **Web application:** a website that does things, such as taking orders, not just showing pages.
- **Broken access control:** missing checks on who may see or do something.
- **Injection:** user input treated as a command.
- **Vulnerability disclosure policy:** an organisation’s instructions for reporting security problems safely.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_04_03',
          section_id: 'sec_c2_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of vulnerabilities, patching and web application security.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_25',
              lesson_id: 'les_c2_04_03',
              question: 'What is a CVE ID?',
              options: [
                'A type of firewall used by large companies',
                'A score from 0 to 10 for how serious a weakness is',
                'A security certificate for websites',
                'The public name for a specific vulnerability',
              ],
              position: 1,
            },
            {
              id: 'q_c2_26',
              lesson_id: 'les_c2_04_03',
              question: 'A vulnerability has a CVSS score of 9.4. Which severity is that?',
              options: [
                'Critical',
                'Medium',
                'High, close to critical',
                'High',
              ],
              position: 2,
            },
            {
              id: 'q_c2_27',
              lesson_id: 'les_c2_04_03',
              question: 'Why is the CISA KEV catalog useful for prioritising?',
              options: [
                'It gives each vulnerability a price',
                'It lists every product that is completely safe and never needs updating',
                'It lists vulnerabilities that criminals are known to be using',
                'It installs patches for you on every device in the business',
              ],
              position: 3,
            },
            {
              id: 'q_c2_28',
              lesson_id: 'les_c2_04_03',
              question: 'Which vulnerability should usually be fixed first?',
              options: [
                'A medium flaw in a printer that has no network connection at all',
                'A low-severity flaw in the screensaver on one office laptop',
                'A flaw in software you don’t use',
                'A known exploited flaw in the internet-facing VPN',
              ],
              position: 4,
            },
            {
              id: 'q_c2_29',
              lesson_id: 'les_c2_04_03',
              question: 'What should you do with a system that no longer gets security updates?',
              options: [
                'Replace it, or isolate it with a dated plan to replace it',
                'Keep using it normally, since it has worked well for years without trouble',
                'Turn off its password so nobody gets locked out of it',
                'Connect it directly to the internet',
              ],
              position: 5,
            },
            {
              id: 'q_c2_30',
              lesson_id: 'les_c2_04_03',
              question: 'Which risk is number one in the OWASP Top 10:2025?',
              options: [
                'Insecure Design',
                'Broken Access Control',
                'Cryptographic Failures',
                'Injection',
              ],
              position: 6,
            },
            {
              id: 'q_c2_31',
              lesson_id: 'les_c2_04_03',
              question: 'A customer changes /orders/1041 to /orders/1042 and sees someone else’s order. What is missing?',
              options: [
                'Random order numbers instead of counting up from 1000, so nobody can guess the next one',
                'A faster web server that can cope with more visitors at once',
                'A server-side check that the order belongs to the signed-in customer',
                'A longer password for the customer’s account',
              ],
              position: 7,
            },
            {
              id: 'q_c2_32',
              lesson_id: 'les_c2_04_03',
              question: 'Why shouldn’t you test whether another company’s website has broken access control?',
              options: [
                'Because websites can’t have that problem',
                'Viewing data you aren’t entitled to can break the law, even with good intentions',
                'Because it always crashes your own computer and loses your unsaved work',
                'Because only the police and the government are allowed to look at any company’s website',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_05',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 5: Detection and monitoring',
      position: 6,
      lessons: [
        {
          id: 'les_c2_05_01',
          section_id: 'sec_c2_05',
          title: '5.1 Logs, alerts and SIEM',
          type: 'article',
          summary: 'Log sources and retention, six useful detection rules, SIEM and EDR, triage, alert fatigue and indicators of compromise.',
          implementation_tip: 'Make sure every alert goes to someone who will act on it.',
          content: `### Logs, alerts and SIEM

Prevention never works perfectly. A password gets phished, a laptop misses an update, a supplier is hacked. What matters then is how quickly you **notice**. Studies of real breaches regularly find attackers inside networks for days or weeks before anyone sees them. Good logging and a few well-chosen alerts can shrink that to minutes.

#### 1. What logs are

A **log** is a record of events: who signed in, from where, what they changed, what failed. Almost every system produces logs:

- **Identity and sign-in logs:** successful and failed sign-ins, MFA results, locations, devices.
- **Cloud office suite audit logs:** file sharing, admin changes, mail rules, new apps allowed.
- **Device and security software logs:** malware detections, blocked actions.
- **Network logs:** firewall decisions, DNS lookups, VPN connections.
- **Application logs:** admin logins and changes on the ordering website.

Microsoft Entra ID and Google Workspace both show sign-in logs and audit logs to admins. Check how long each system keeps them by default. On cheaper plans it can be as little as a few weeks, which may be too short for an investigation.

> **Time matters.** Make sure every system uses the correct time (automatic time sync). When you compare events across systems, a clock that's five minutes out can make an investigation very confusing.

#### 2. From logs to alerts

Nobody can read thousands of log lines a day. Instead you write **detection rules** that turn suspicious patterns into **alerts**. Here are six that catch many common attacks:

![Six useful detection rules: impossible travel, many failed sign-ins, a burst of MFA prompts, a new mail forwarding rule to an outside address, someone added to an admin role, and many files downloaded or shared publicly at once.](/lesson-images/cybersecurity-level-2/detection-rules.svg)

Each maps to a stage of an attack (Module 1): failed sign-ins and MFA bursts to **initial access**, forwarding rules to **persistence** and **collection**, new admins to **privilege escalation**, mass downloads to **exfiltration**. Many of these are built into cloud office suites as ready-made alerts. Turn them on and make sure they go to someone who will read them.

#### 3. SIEM and EDR

As an organisation grows, logs live in too many places. Two kinds of tools help:

- A **SIEM** (Security Information and Event Management) system collects logs from many sources into one place, keeps them, lets you search them, and runs detection rules across all of them.
- **EDR** (Endpoint Detection and Response) software on laptops and servers watches for suspicious behaviour, such as a program encrypting lots of files, and can isolate the device automatically.

Small businesses often don't run their own SIEM. Instead they use the alerts built into their cloud suite and security software, or pay a **managed security service** to watch alerts around the clock. Either way, the ideas are the same.

![From logs to action: sources produce logs, a SIEM collects them, rules turn patterns into alerts, a person triages each alert, and real incidents go to response.](/lesson-images/cybersecurity-level-2/log-flow.svg)

#### 4. Triage: is this alert real?

**Triage** means quickly deciding what an alert means and how urgent it is. Every alert ends as one of:

- **True positive:** a real attack or problem. Start incident response (Module 6).
- **False positive:** the rule fired, but it's harmless, such as impossible travel because someone used a VPN. Note it and, if it keeps happening, tune the rule.
- **Benign true positive:** the activity really happened but was allowed, such as Hassan adding a new admin as planned. Check it was approved.

Too many false positives cause **alert fatigue**: people start ignoring alerts, and miss the real one. Start with a few high-value rules, make sure each has an owner, and tune them over time.

#### 5. Indicators of compromise

An **indicator of compromise (IOC)** is evidence that a system may have been attacked: an IP address known to be used by criminals, a malicious file's fingerprint (hash), a suspicious domain, or an unexpected mail rule. Security agencies and vendors publish IOCs after attacks, and you can search your logs for them.

#### 6. Your turn

1. For each of the six alerts above, write who at Chop Corner should receive it and what their first action would be.
2. Find out how long your own email provider (or a free trial of a cloud office suite) keeps sign-in logs.
3. Write one more detection rule specific to Chop Corner, such as a refund issued outside opening hours.

#### 7. Learn more

- [Microsoft Entra: sign-in logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins)
- [Google Workspace: user log events](https://support.google.com/a/answer/4580120)
- [NIST glossary: indicator of compromise](https://csrc.nist.gov/glossary/term/indicator_of_compromise)
- [MITRE ATT&CK](https://attack.mitre.org/): each technique lists detection ideas
- [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1): Control 8 covers audit log management`,
          lecture_notes: `#### Key points
- Logs record events such as sign-ins, admin changes, mail rules and firewall decisions; check how long each system keeps them.
- Detection rules turn suspicious patterns into alerts: impossible travel, failed sign-ins, MFA bursts, forwarding rules, new admins and mass downloads.
- A SIEM collects and searches logs from many sources; EDR watches device behaviour.
- Triage each alert as a true positive, false positive or benign true positive; too many false positives cause alert fatigue.
- Indicators of compromise are evidence of attack, such as malicious IP addresses, file hashes and domains.

#### Words to know
- **Log:** a record of events in a system.
- **SIEM:** a system that collects logs and raises alerts across many sources.
- **Triage:** quickly deciding what an alert means and how urgent it is.
- **Indicator of compromise (IOC):** evidence that a system may have been attacked.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_05_02',
          section_id: 'sec_c2_05',
          title: '5.2 Investigating a suspicious sign-in and email',
          type: 'article',
          summary: 'A hands-on investigation: reading a sign-in log and email headers, spotting a lookalike domain, and containing the account.',
          implementation_tip: 'Ask what’s normal, what’s different and what happened next.',
          content: `### Investigating a suspicious sign-in and email

This lesson is practical. You'll work through a real-style investigation with Tobi, using the kinds of logs and email details you'd see in a cloud office suite. Everything here uses made-up data.

#### 1. The alert

On a Tuesday morning, Tobi gets an alert: **"Impossible travel: bisi.accounts"**. Bisi is Chop Corner's bookkeeper. Tobi opens the sign-in log and filters it to Bisi's account:

![Bisi’s sign-in log: normal sign-ins from Lagos, then several failed MFA attempts from an overseas location, then a successful sign-in from the same overseas address, followed by a new forwarding rule; those rows are highlighted.](/lesson-images/cybersecurity-level-2/signin-log.svg)

#### 2. Reading the evidence

Look at it the way an investigator would. Ask: **what's normal, what's different, and what happened next?**

- **Normal:** Bisi signs in from Lagos on her company laptop with a passkey.
- **Different:** at 03:10, while Bisi was asleep, someone tried from an overseas server (a "VPS", a rented computer often used by attackers), on an unknown browser. MFA was **denied twice**, then **succeeded with an SMS code**.
- **What happened next:** six minutes later, a **mail rule** was created. That's persistence (Module 1).

Why did the attacker succeed? Bisi's account still had **SMS** as a backup MFA method. The attacker probably had her password from a phishing page, then got the SMS code by calling Bisi pretending to be "IT support", or through a SIM swap. Either way, the passkey-only rule from Module 2 hadn't yet been applied to her account.

**Verdict: true positive.** Bisi's account is compromised. Tobi starts the incident playbook (Module 6). But first, let's see how the attacker got the password.

#### 3. The phishing email

Bisi remembers an email on Monday afternoon about an "updated supplier statement". She forwards it to Tobi as an **attachment** (so the technical details are kept). Tobi opens the **message headers**, the hidden technical record of an email's journey, and looks for the authentication results:

![The phishing email’s headers: the From line shows a supplier’s name but a lookalike domain, the Reply-To goes to a free email address, SPF and DKIM pass for the lookalike domain, but DMARC shows the domain was registered only days ago and does not match the real supplier.](/lesson-images/cybersecurity-level-2/email-header.svg)

What does it show?

- The display name is **"Lagos Foods"**, Chop Corner's real supplier, but the domain is **lag0sfoods.example**, with a zero instead of the letter o: a **lookalike domain**.
- **SPF, DKIM and DMARC all pass**, because the attacker set them up properly *for their own lookalike domain*. This is exactly the limit of DMARC you learned in Module 3: it protects the real domain, not lookalikes.
- The **Reply-To** goes to a free email address, so replies would go to the attacker.
- The **link** leads to a fake sign-in page on the lookalike domain.

**Indicators of compromise** from this investigation: the domain *lag0sfoods.example*, the overseas IP address from the sign-in log, and the free email address. Tobi searches the email logs for other messages from that domain, and finds the same email was sent to the Ikeja branch manager, who didn't click.

#### 4. What Tobi does next

![The investigation in five steps: confirm the alert, scope who else is affected, contain by signing out and resetting, remove what the attacker left such as mail rules, and record the indicators.](/lesson-images/cybersecurity-level-2/investigation-steps.svg)

1. **Contain the account:** sign Bisi out of every session, reset her password, remove SMS as an MFA method, and make sure only her passkeys remain.
2. **Remove persistence:** delete the mail rule and check for any others, any new apps allowed to access the account, and any changes to recovery details.
3. **Check for damage:** what did the attacker read, forward or send? The audit log shows the rule forwarded three emails. Did any payments or bank details change?
4. **Block the indicators:** block the lookalike domain and the free email address in the email system, and delete the phishing email from every mailbox.
5. **Warn and learn:** tell staff about the lookalike domain, and apply the passkey-only rule to every finance account the same day.

#### 5. Your turn

1. In the sign-in log above, which single row would you treat as the most serious, and why?
2. List every indicator of compromise in this lesson.
3. If you use email, find how to view the full headers of a message in your email app. Look for the **Authentication-Results** line on a genuine email from a big company: what does it say for SPF, DKIM and DMARC?

#### 6. Learn more

- [Microsoft Entra: sign-in logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins)
- [Google Workspace: user log events](https://support.google.com/a/answer/4580120)
- [dmarc.org](https://dmarc.org/)
- [NCSC: Incident management](https://www.ncsc.gov.uk/collection/incident-management)`,
          lecture_notes: `#### Key points
- Investigate by asking what’s normal, what’s different and what happened next.
- Failed MFA attempts followed by a success from the same unknown address is a strong sign of compromise.
- A new mail rule straight after a suspicious sign-in shows persistence.
- Lookalike domains can pass SPF, DKIM and DMARC for themselves; check the domain, Reply-To and links.
- Contain the account, remove what the attacker left, check for damage, block indicators and fix the weakness everywhere.

#### Words to know
- **Message headers:** the hidden technical record of an email’s journey and checks.
- **Lookalike domain:** a domain made to look like a real one, such as lag0sfoods.example.
- **Scope:** working out how far an incident reaches.
- **Containment:** stopping an incident from getting worse.`,
          duration_seconds: 2700,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_05_03',
          section_id: 'sec_c2_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of logs, alerts and investigations.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_33',
              lesson_id: 'les_c2_05_03',
              question: 'What is a detection rule?',
              options: [
                'A law about storing logs',
                'A policy for choosing passwords that are long and hard to guess',
                'A rule that blocks all email arriving from other countries automatically',
                'A rule that turns a suspicious pattern in logs into an alert',
              ],
              position: 1,
            },
            {
              id: 'q_c2_34',
              lesson_id: 'les_c2_05_03',
              question: 'Which alert most directly suggests persistence after an account is compromised?',
              options: [
                'A printer running out of paper',
                'A software update installing overnight on a branch laptop',
                'A new rule forwarding email to an outside address',
                'A user signing in from their usual laptop at their usual time',
              ],
              position: 2,
            },
            {
              id: 'q_c2_35',
              lesson_id: 'les_c2_05_03',
              question: 'An impossible-travel alert turns out to be a staff member using a VPN. What kind of result is that?',
              options: [
                'A zero-day',
                'An indicator of compromise',
                'A true positive',
                'A false positive',
              ],
              position: 3,
            },
            {
              id: 'q_c2_36',
              lesson_id: 'les_c2_05_03',
              question: 'What does a SIEM do?',
              options: [
                'Encrypts every laptop’s hard drive so stolen devices can’t be read',
                'Collects logs from many sources, lets you search them and raises alerts',
                'Blocks phishing emails by itself before anyone in the business can open or click them',
                'Replaces the need for passwords',
              ],
              position: 4,
            },
            {
              id: 'q_c2_37',
              lesson_id: 'les_c2_05_03',
              question: 'Why does alert fatigue matter?',
              options: [
                'Too many alerts break data protection law in most countries',
                'Alerts use up all the internet bandwidth in the office',
                'People start ignoring alerts and miss the real one',
                'Alerts make computers overheat',
              ],
              position: 5,
            },
            {
              id: 'q_c2_38',
              lesson_id: 'les_c2_05_03',
              question: 'In Bisi’s sign-in log, what pattern showed compromise?',
              options: [
                'Two denied MFA attempts, then a success from the same unknown address',
                'A sign-in from Lagos on Tuesday morning at 08:05 on her usual company laptop',
                'A passkey sign-in from her company laptop on Monday evening',
                'A sign-in at 17:42 on Monday, which is after normal office hours',
              ],
              position: 6,
            },
            {
              id: 'q_c2_39',
              lesson_id: 'les_c2_05_03',
              question: 'A phishing email’s DMARC result shows pass. Why can it still be phishing?',
              options: [
                'DMARC results are random',
                'It passed for the attacker’s own lookalike domain, not the real supplier’s',
                'DMARC only checks attachments, not the sender, the domain or any of the links inside',
                'DMARC pass always means the email is safe, so it can’t be',
              ],
              position: 7,
            },
            {
              id: 'q_c2_40',
              lesson_id: 'les_c2_05_03',
              question: 'What should Tobi do first after confirming Bisi’s account was compromised?',
              options: [
                'Sign her out everywhere, reset the password and remove SMS as an MFA method',
                'Delete Bisi’s account and all of its data straight away, including every audit log',
                'Wait a week to see what happens',
                'Email the attacker to ask them to stop and return any copied emails',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_06',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 6: Incident response and resilience',
      position: 7,
      lessons: [
        {
          id: 'les_c2_06_01',
          section_id: 'sec_c2_06',
          title: '6.1 Incident response',
          type: 'article',
          summary: 'NIST SP 800-61 Rev. 3, roles and severity, playbooks, evidence, 72-hour breach notification and tabletop exercises.',
          implementation_tip: 'Export logs early; they may not be kept for long.',
          content: `### Incident response

In Level 1 you wrote a simple incident card: who to call, and what to do first. At Chop Corner's size, incidents need more structure: clear roles, severity levels, step-by-step **playbooks**, careful records, and knowing when the law requires you to tell someone.

#### 1. NIST SP 800-61 Rev. 3

NIST's guide to incident response, **Special Publication 800-61**, was revised in **2025** (Revision 3). The big change is that it now describes incident response in terms of the **CSF 2.0 functions** you met in Module 1, because responding well depends on everything else being in place:

![Incident response across the CSF 2.0 functions: Govern, Identify and Protect prepare the organisation; Detect finds incidents; Respond contains and resolves them; Recover restores services; and lessons learned feed back into preparation.](/lesson-images/cybersecurity-level-2/ir-csf.svg)

- **Preparation** (Govern, Identify, Protect): roles, contact lists, playbooks, logging, backups, training and exercises, all done *before* anything happens.
- **Detect:** alerts, staff reports and customer complaints; triage and analysis (Module 5).
- **Respond:** contain, investigate, remove the attacker, communicate, and meet legal duties.
- **Recover:** restore systems and data, return to normal, and watch for the attacker coming back.
- **Lessons learned** feed back into preparation, so the same thing doesn't happen twice.

#### 2. Roles and severity

Even in a small business, decide in advance **who does what**:

| Role | At Chop Corner | Job during an incident |
|---|---|---|
| **Incident lead** | Tobi | Coordinates, decides, keeps the timeline |
| **Technical lead** | Hassan | Investigates and contains |
| **Decision maker** | Mrs Ade | Approves big decisions, such as shutting down the website or paying for help |
| **Communications** | Branch manager, Kemi | Staff and customer messages, using approved wording |
| **External help** | Insurer, IT security firm, lawyer | Specialist support, often required by cyber insurance |

Set **severity levels** so everyone knows how fast to move. For example: **Low** (one device, no data affected), **Medium** (one account compromised, contained quickly), **High** (personal data exposed, payments affected, or several systems down), **Critical** (ransomware, or the business can't trade). Higher severity means calling the decision maker and external help straight away.

#### 3. Playbooks

A **playbook** is a step-by-step checklist for a common type of incident, so nobody has to think from scratch under pressure. Tobi wrote three first: **compromised email account**, **lost or stolen device**, and **ransomware**. Here's the first, built from the investigation in Module 5:

![The compromised email account playbook: contain the account, remove persistence such as mail rules and apps, check for damage including payments, notify the people affected and the bank if money moved, and record lessons learned.](/lesson-images/cybersecurity-level-2/bec-playbook.svg)

1. **Contain:** sign out all sessions, reset the password, remove unknown MFA methods, block sign-in if needed.
2. **Remove persistence:** mail rules, forwarding, delegated access, connected apps and changed recovery details.
3. **Check for damage:** emails sent, read or forwarded; files accessed; any payment or bank-detail changes.
4. **Notify:** if money moved, call the bank **immediately**, since banks can sometimes stop or recall payments made minutes or hours earlier; warn suppliers and customers who received fake emails; consider legal duties (below).
5. **Learn and fix:** what allowed it, and what will stop it happening again?

#### 4. Evidence and records

During an incident, **write everything down** in a timeline: what you saw, what you did, when and who. And **preserve evidence** before you clean up: export the relevant logs, save the phishing email as an attachment, and take screenshots. Logs may only be kept for a short time, so export them early. Don't switch off or wipe a device suspected of ransomware until you've decided, with expert help if possible, whether you need its memory or disk for investigation; **disconnect it from the network** instead.

#### 5. Legal duties: telling the regulator and the people affected

If **personal data** is involved, data protection laws may require you to report the breach. Under Nigeria's **Data Protection Act 2023**, Kenya's **Data Protection Act 2019**, and the **EU and UK GDPR**, organisations must generally notify the data protection regulator **within 72 hours** of becoming aware of a breach that's likely to put people's rights and freedoms at risk, and tell the affected people without undue delay when the risk to them is high.

![A breach notification timeline: become aware of a breach at hour 0, contain and assess within the first day, decide whether it must be reported, notify the regulator within 72 hours if required, and tell affected people without undue delay if the risk is high.](/lesson-images/cybersecurity-level-2/notify-timeline.svg)

The 72 hours start when you **become aware** of the breach, not when the investigation ends, so you may need to report what you know and add details later. Keep a record of **every** breach, even ones you decide not to report, and why. Contracts with banks, card companies, insurers and big customers may set their own, sometimes shorter, deadlines. When in doubt, take legal advice.

Also consider reporting to the police and your **national computer emergency response team (CERT)**, especially for fraud, ransomware or attacks that might affect others.

#### 6. Practise with a tabletop exercise

A **tabletop exercise** is a meeting where the team talks through a pretend incident, step by step, using the real plan. Tobi runs one every six months. A facilitator reveals the scenario in stages ("It's Friday at 7 pm. The Lekki till shows a ransom note...") and asks, *"What do you do now? Who do you call? Where is that number?"* Exercises always reveal gaps: a missing phone number, an unclear decision, a backup nobody knows how to restore. Fix them afterwards.

#### 7. Your turn

1. Write Chop Corner's **lost or stolen laptop** playbook in five to eight steps.
2. Set four severity levels for Chop Corner with one example each and who must be called.
3. Plan a 45-minute tabletop exercise: write the scenario in three stages and two questions for each stage.

#### 8. Learn more

- [NIST SP 800-61 Rev. 3: Incident response recommendations](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- [NCSC: Incident management](https://www.ncsc.gov.uk/collection/incident-management)
- [Nigeria Data Protection Commission (NDPC)](https://ndpc.gov.ng/)
- [NIST: Cybersecurity Framework](https://www.nist.gov/cyberframework)`,
          lecture_notes: `#### Key points
- NIST SP 800-61 Rev. 3 (2025) describes incident response in terms of the CSF 2.0 functions.
- Decide roles and severity levels in advance; higher severity means calling decision makers and outside help quickly.
- Playbooks give step-by-step checklists for common incidents, such as a compromised email account.
- Keep a timeline and preserve evidence before cleaning up; disconnect rather than wipe a ransomware-infected device.
- Data protection laws in Nigeria, Kenya, the EU and the UK generally require notifying the regulator within 72 hours of becoming aware of a reportable breach.

#### Words to know
- **Playbook:** a step-by-step checklist for a type of incident.
- **Severity level:** how serious an incident is, which sets how fast to respond.
- **Tabletop exercise:** a discussion-based practice of an incident plan.
- **Breach notification:** telling the regulator and affected people about a personal data breach.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_06_02',
          section_id: 'sec_c2_06',
          title: '6.2 Ransomware, backups and business continuity',
          type: 'article',
          summary: 'How ransomware gets in, backups that survive attacks, RTO, RPO and business impact analysis, and suppliers, policies and culture.',
          implementation_tip: 'A backup you’ve never restored is a hope, not a plan.',
          content: `### Ransomware, backups and business continuity

**Ransomware** is malicious software that encrypts an organisation's files and systems, then demands payment for the key. Today's gangs usually **steal data first** as well, threatening to publish it if the victim doesn't pay (called **double extortion**). For a business like Chop Corner, a ransomware attack on a Friday evening could mean no tills, no online orders and no payroll.

#### 1. How ransomware attacks usually start

Ransomware is the *last* step of an attack, not the first. Gangs typically get in through:

- **Exposed remote access**, such as remote desktop open to the internet, or an unpatched VPN or firewall.
- **Stolen passwords** without MFA.
- **Phishing** emails that install malware.
- **Unpatched internet-facing systems**, especially those in the KEV catalog.
- **Suppliers** with access to your systems.

Then they spend time spreading through the network, stealing data and **finding and deleting backups**, before they encrypt anything. Everything you've learned so far stops one of these steps.

![Layers of defence against ransomware: MFA and no exposed remote access stop the way in; patching and segmentation slow the spread; EDR and alerts catch it early; and offline, tested backups let you recover without paying.](/lesson-images/cybersecurity-level-2/ransomware-layers.svg)

#### 2. Backups that survive an attack

Ransomware gangs go after backups on purpose, so a backup drive permanently plugged into the accounts laptop isn't enough. Build on the **3-2-1 rule** from Level 1 (three copies, on two kinds of storage, one off-site):

- **Keep one copy offline or immutable.** An **immutable** backup can't be changed or deleted for a set period, even by an administrator. Many backup services offer it.
- **Separate backup credentials.** The account that manages backups shouldn't be anyone's everyday account, and should have its own phishing-resistant MFA.
- **Back up cloud data too.** Cloud office suites protect against *their* failures, but deleted or encrypted files may only be recoverable for a limited time. Check the retention period, or use a backup service.
- **Test restores.** A backup you've never restored is a hope, not a plan. Tobi restores one folder every month and a whole laptop twice a year.

#### 3. Business continuity: keeping the business running

Security isn't only about stopping attacks. It's also about keeping going when something goes wrong, whatever the cause: ransomware, a power cut, a flooded branch or a supplier outage. A **business impact analysis (BIA)** asks, for each important activity, how long the business can manage without it.

Two targets come out of it:

- **RTO (recovery time objective):** how quickly a service must be working again.
- **RPO (recovery point objective):** how much data you can afford to lose, measured in time. An RPO of 24 hours means a daily backup is enough; an RPO of 1 hour needs more frequent backups.

![Chop Corner’s business impact analysis: tills need an RTO of 2 hours with a paper fallback; online ordering 4 hours; email 1 day; payroll 3 days; the customer list has an RPO of 24 hours.](/lesson-images/cybersecurity-level-2/bia.svg)

For each critical activity, write a **workaround** for while it's down. Chop Corner keeps a standalone card machine and paper receipt books in each branch, and a printed contact list in a sealed envelope. Low-tech fallbacks are often the fastest.

#### 4. If ransomware strikes

The ransomware playbook starts like this:

1. **Disconnect** affected devices from the network (unplug the cable, turn off Wi-Fi). Don't switch them off or wipe them yet.
2. **Call the incident lead**, the decision maker, your **cyber insurer** (many require you to call their helpline first) and specialist help.
3. **Protect the backups:** check they're disconnected and safe.
4. **Preserve evidence** and keep the timeline.
5. **Assess** what's affected and whether data was stolen, which may trigger breach notification (Lesson 6.1).
6. **Recover** from clean backups onto clean or rebuilt systems, changing passwords first.
7. **Report** to the police and your national CERT.

**Should you pay?** Law enforcement and security agencies, including CISA, advise against paying. Paying funds more crime, doesn't guarantee you'll get working keys or that stolen data will be deleted, and may even break sanctions laws if the gang is sanctioned. The best way to avoid the question is backups that let you recover without paying.

#### 5. Suppliers, policies and people

Three more things hold a security programme together:

- **Supplier risk.** Keep a list of suppliers with access to your systems or data, ask them security questions before signing, put security duties in contracts (including how fast they'll tell you about a breach), and remove access when contracts end.
- **Short, clear policies.** An acceptable use policy, a password and MFA policy, a data handling policy and an incident reporting procedure. One page each is better than fifty pages nobody reads.
- **A security culture.** Regular short training, phishing simulations used to teach rather than shame, and celebrating people who report suspicious emails. Tobi tracks one number above all: the **report rate**, the share of staff who report a simulated phishing email.

#### 6. Your turn

1. Complete a business impact analysis for three more Chop Corner activities, with RTO, RPO and a workaround.
2. Write the backup plan for the cloud office suite and the accounts laptop, including where the offline or immutable copy is and when you'll test a restore.
3. Draft a one-page acceptable use policy for Chop Corner staff.

#### 7. Learn more

- [CISA: #StopRansomware Guide](https://www.cisa.gov/stopransomware/ransomware-guide): prevention and response checklists
- [NCSC: Small organisations guide](https://www.ncsc.gov.uk/collection/small-business-guide): includes backing up your data
- [NCSC: Supply chain security guidance](https://www.ncsc.gov.uk/guidance/supply-chain-security)
- [CIS Controls v8.1](https://www.cisecurity.org/controls/v8-1): Control 11 covers data recovery`,
          lecture_notes: `#### Key points
- Ransomware encrypts systems and often steals data first (double extortion); it’s the last step of an attack.
- Common ways in: exposed remote access, stolen passwords without MFA, phishing, unpatched systems and suppliers.
- Keep at least one backup offline or immutable, with separate credentials, and test restores regularly.
- A business impact analysis sets RTO (how fast to recover) and RPO (how much data you can lose) and workarounds.
- Agencies advise against paying ransoms; recover from clean backups and report the attack.

#### Words to know
- **Double extortion:** encrypting data and threatening to publish stolen copies.
- **Immutable backup:** a backup that can’t be changed or deleted for a set period.
- **RTO:** recovery time objective, how quickly a service must be working again.
- **RPO:** recovery point objective, how much data loss is acceptable, measured in time.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_06_03',
          section_id: 'sec_c2_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of incident response, ransomware and continuity.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_c2_41',
              lesson_id: 'les_c2_06_03',
              question: 'What is the main change in NIST SP 800-61 Rev. 3?',
              options: [
                'It describes incident response in terms of the CSF 2.0 functions',
                'It replaces incident response planning with cyber insurance',
                'It removes the need for backups if logging and alerts are good enough',
                'It applies only to US banks and government agencies',
              ],
              position: 1,
            },
            {
              id: 'q_c2_42',
              lesson_id: 'les_c2_06_03',
              question: 'What is a playbook?',
              options: [
                'A contract with an insurer that sets out what they will pay for',
                'A list of every employee’s password kept in a locked drawer',
                'A type of firewall rule',
                'A step-by-step checklist for a common type of incident',
              ],
              position: 2,
            },
            {
              id: 'q_c2_43',
              lesson_id: 'les_c2_06_03',
              question: 'A laptop shows a ransom note. What should you do first?',
              options: [
                'Wipe it and reinstall immediately',
                'Pay the ransom quickly before the price goes up',
                'Disconnect it from the network without switching it off',
                'Keep using it until the end of the day, then call IT tomorrow morning',
              ],
              position: 3,
            },
            {
              id: 'q_c2_44',
              lesson_id: 'les_c2_06_03',
              question: 'Under Nigeria’s Data Protection Act 2023 and the GDPR, how long do organisations generally have to notify the regulator of a reportable breach?',
              options: [
                'Only once the investigation is finished',
                'Within one year',
                'Within 30 days of the breach ending',
                'Within 72 hours of becoming aware of it',
              ],
              position: 4,
            },
            {
              id: 'q_c2_45',
              lesson_id: 'les_c2_06_03',
              question: 'What is a tabletop exercise?',
              options: [
                'A scan of the network for weaknesses using a tool that runs on a table-top server',
                'A meeting that talks through a pretend incident using the real plan',
                'A test of how strong the office tables are',
                'A training course on typing quickly and accurately',
              ],
              position: 5,
            },
            {
              id: 'q_c2_46',
              lesson_id: 'les_c2_06_03',
              question: 'What makes a backup immutable?',
              options: [
                'It can’t be changed or deleted for a set period, even by an administrator',
                'It is copied every minute',
                'It is stored on the same laptop as the data so it is always up to date',
                'It has a very long file name that ransomware programs can’t read or change',
              ],
              position: 6,
            },
            {
              id: 'q_c2_47',
              lesson_id: 'les_c2_06_03',
              question: 'Chop Corner can afford to lose at most one hour of orders. Which target is that?',
              options: [
                'An RTO of one hour',
                'A DMARC policy of one',
                'An RPO of one hour',
                'A CVSS score of one',
              ],
              position: 7,
            },
            {
              id: 'q_c2_48',
              lesson_id: 'les_c2_06_03',
              question: 'Why do agencies advise against paying ransoms?',
              options: [
                'Paying automatically reports you to every customer and supplier by email',
                'Payment funds crime and doesn’t guarantee working keys or deleted data',
                'Paying always makes the files disappear',
                'Ransoms can only be paid in cash at a bank branch, which takes weeks',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_c2_07',
      course_id: 'crs_cyber_level2_71',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_c2_07_01',
          section_id: 'sec_c2_07',
          title: '7.1 Capstone: a 90-day security improvement plan',
          type: 'article',
          summary: 'Assets and risks, an IG1 gap check, identity and email, systems and network, detection and response, backups and a roadmap.',
          implementation_tip: 'Give every action an owner, a date and a measure of success.',
          content: `### Capstone: a 90-day security improvement plan

Mrs Ade has asked Tobi for a plan she can approve: what Chop Corner will do over the next 90 days, why, who owns each action and how they'll know it worked. In this capstone you'll write that plan, using everything from the course. Use Chop Corner, or an organisation you know (with the owner's agreement and without sharing confidential details).

![The capstone plan in six parts: the asset and risk summary, an IG1 gap check, identity and email fixes, network and patching, detection and response, and backups and continuity, with a 90-day roadmap.](/lesson-images/cybersecurity-level-2/capstone-parts.svg)

#### Part 1: Assets and risks

Start from your asset register (Module 1). List the **ten most important assets** and the **top five risks**, scored for likelihood and impact. For each risk, write your decision: reduce, avoid, transfer or accept.

#### Part 2: A gap check against the basics

Pick ten important Safeguards from **CIS Implementation Group 1** (or ten items from the NCSC small organisations guide) and record where Chop Corner stands:

![A gap check against essential safeguards: the asset inventory is partly done; MFA is in place but SMS remains for some; admin accounts are not yet separate; backups exist but are not immutable or tested; and an incident plan is drafted but not exercised.](/lesson-images/cybersecurity-level-2/gap-check.svg)

#### Part 3: Identity and email

- Replace every shared account (Module 2) and write the joiner, mover and leaver checklist.
- Move admins and finance to phishing-resistant MFA, block legacy sign-in and write three Conditional Access rules.
- Plan the DMARC rollout from p=none to p=reject (Module 3), block automatic external forwarding and turn on external email warnings.

#### Part 4: Systems and network

- Set patch targets, find all internet-facing systems, and decide what happens to the unsupported accounts laptop (Module 4).
- Work through the cloud office suite checklist, especially sharing settings and third-party apps (Module 3).
- Design network zones for one branch, with default-deny firewall rules.
- Send the eight questions to the web agency and record their answers.

#### Part 5: Detect and respond

- Choose **five alerts** (Module 5) and name who receives each.
- Write two playbooks: compromised email account and ransomware (Module 6).
- Set severity levels, the contact list (including the insurer, the bank's fraud line and the regulator) and the 72-hour notification steps.
- Schedule a tabletop exercise.

#### Part 6: Backups and continuity

- Complete the business impact analysis with RTO, RPO and workarounds.
- Set up an offline or immutable backup with separate credentials, and a restore test calendar.
- List suppliers with access and what you'll ask each of them.

#### The roadmap

Finally, put the actions into a **30/60/90-day roadmap**. Do the quick, high-value fixes first.

![A 90-day roadmap: in the first 30 days, MFA fixes, removing leavers and DMARC at none; by day 60, separate admins, cloud sharing fixes, alerts and immutable backups; by day 90, network zones, a tabletop exercise and DMARC at reject.](/lesson-images/cybersecurity-level-2/roadmap.svg)

For every action, give an **owner**, a **due date** and a **measure of success**, such as *"100% of finance accounts use passkeys"*, *"no files shared with anyone with the link"*, or *"restore test passed on 15 March"*. Present the plan in one page for Mrs Ade, with the details attached.

#### What next? Security careers

If you enjoyed this course, security offers many paths:

- **SOC analyst:** watching alerts and investigating, like Module 5.
- **GRC (governance, risk and compliance) analyst:** frameworks, policies, risk registers and audits, like Modules 1 and 6.
- **Cloud security:** securing cloud services and identities, like Modules 2 and 3.
- **Penetration tester:** testing systems *with permission* to find weaknesses before criminals do.

Entry-level certifications such as **ISC2 Certified in Cybersecurity (CC)** and **CompTIA Security+** are widely recognised. Check each one's current exam content and costs on the official site. Build hands-on skills legally using practice labs designed for learning, never real organisations' systems without written permission.

#### Checklist before you submit

- Every action has an owner, a date and a measure.
- The top five risks each have a decision.
- The plan includes at least one quick win in the first week.
- Playbooks and contact details are written down where people can find them in an emergency, including on paper.

#### Learn more

- [CIS: Implementation Group 1](https://www.cisecurity.org/controls/implementation-groups/ig1)
- [NCSC: Small organisations guide to cyber security](https://www.ncsc.gov.uk/collection/small-business-guide)
- [NIST: Small Business Cybersecurity Corner](https://www.nist.gov/itl/smallbusinesscyber)
- [ISC2: Certified in Cybersecurity (CC)](https://www.isc2.org/certifications/cc)
- [CompTIA Security+](https://www.comptia.org/en-us/certifications/security/)`,
          lecture_notes: `#### Key points
- A security improvement plan starts from assets and risks and checks gaps against a baseline such as CIS IG1.
- Cover identity and email, systems and network, detection and response, and backups and continuity.
- Put actions into a 30/60/90-day roadmap, with quick, high-value fixes first.
- Every action needs an owner, a due date and a measure of success.
- Security careers include SOC analyst, GRC analyst, cloud security and penetration testing.

#### Words to know
- **Gap check:** comparing where you are with a baseline to find what’s missing.
- **Roadmap:** a timed plan of actions.
- **Measure of success:** a clear sign that an action has worked.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_c2_07_02',
          section_id: 'sec_c2_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big picture, module-by-module summary, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes first.',
          content: `### Course review and final test preparation

Well done for reaching the end of Cybersecurity Level 2. Before the final test, review the big ideas from each module.

![The big picture of the course: Govern and Identify with frameworks and assets, protect identities, email, cloud and networks, manage vulnerabilities, detect with logs and alerts, and respond and recover with playbooks and backups.](/lesson-images/cybersecurity-level-2/big-picture.svg)

#### Module by module

| Module | The big ideas |
|---|---|
| **1. Thinking like a defender** | NIST CSF 2.0's six functions with Govern at the centre; CIS Controls and the 56 IG1 Safeguards; asset and risk registers; reduce, avoid, transfer or accept; the four threat modelling questions; STRIDE; attack stages and MITRE ATT&CK |
| **2. Identity and access** | One account per person; least privilege; separate admin accounts; joiners, movers and leavers; privilege creep; access reviews; Zero Trust; phishing-resistant MFA; blocking legacy sign-in; Conditional Access in report-only mode first |
| **3. Email, cloud and networks** | SPF (one record, 10 lookups), DKIM and DMARC (alignment, none, quarantine, reject, reports); DMARC's limits; shared responsibility; cloud sharing and app settings; segmentation and default-deny firewalls; no exposed remote access |
| **4. Vulnerabilities and secure systems** | CVE and CVSS (critical is 9.0 to 10.0); prioritise with KEV, exposure and importance; the patch cycle and targets; end of life and zero-days; OWASP Top 10:2025 with broken access control first; supplier questions |
| **5. Detection and monitoring** | Log sources and retention; six useful alerts; SIEM and EDR; true positives, false positives and alert fatigue; IOCs; reading a sign-in log and email headers; lookalike domains |
| **6. Incident response and resilience** | NIST SP 800-61 Rev. 3 and the CSF; roles, severity and playbooks; evidence; 72-hour breach notification; tabletop exercises; ransomware and double extortion; immutable, tested backups; RTO, RPO and the BIA |

#### Ten self-test questions

Answer these without notes. If any feel shaky, revisit that lesson.

1. Name the six NIST CSF 2.0 functions. Which one is in the centre?
2. What are the four choices for treating a risk?
3. What does each letter of STRIDE stand for?
4. Why are separate admin accounts safer?
5. Which MFA methods are phishing-resistant, and why?
6. What does DMARC check that SPF and DKIM alone don't?
7. Which three questions help you prioritise a vulnerability?
8. What is broken access control? Give an example.
9. What's the difference between a false positive and a true positive?
10. What do RTO and RPO mean?

#### Tips for the final test

- You have **45 minutes for 30 questions**: about a minute and a half each.
- Read every option before choosing. Several may sound reasonable; pick the **best** one.
- Watch for words such as *first*, *best* and *not*.
- Think about the Chop Corner examples: most questions describe a realistic situation.

When you're ready, start the final test. Good luck!`,
          lecture_notes: `#### Key points
- Review each module’s big ideas and the Chop Corner examples.
- Answer the ten self-test questions without notes and revisit weak topics.
- The final test has 30 questions in 45 minutes; you need 70% (21 correct) to pass.

#### Words to know
- **Baseline:** a minimum standard you measure against, such as CIS IG1.
- **Defence in depth:** layers of controls, so one failure doesn’t lead to disaster.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
