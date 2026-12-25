import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Cybersecurity Fundamentals. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const CYBER_FUNDAMENTALS_COURSE: Course = {
  id: 'crs_cybersecurity_57',
  instructor_id: 'usr_instructor_001',
  title: 'Cybersecurity Fundamentals',
  slug: 'cybersecurity-fundamentals',
  description: 'Learn how to protect yourself, your family and a small business online. Understand how attacks work and how the internet carries your data; make strong passwords with a password manager; turn on multi-factor authentication and passkeys; spot phishing emails, scam messages and impostor calls; keep devices updated, back up properly and recover from ransomware; secure your home Wi-Fi and use public networks safely; understand encryption, privacy and data protection laws; respond to a security incident; and see how AI is changing attacks and defence. Ends with a security plan for a real small business and a 30-question final test. No technical experience needed.',
  category: 'AI for Business & Careers',
  track: 'AI for Business & Careers',
  level: 'Beginner',
  outcome_hook: 'Protect your accounts, devices and data, spot scams, and help a small business stay secure.',
  duration_weeks: 4,
  weekly_hours: '3 hrs/week',
  skills: [
    'Threats, Risk & the CIA Triad',
    'Passwords, Password Managers & Passkeys',
    'Multi-Factor Authentication',
    'Spotting Phishing & Scams',
    'Updates, Malware & Backups',
    'Home & Public Wi-Fi Security',
    'Encryption & Data Protection',
    'Incident Response Basics',
    'Security Careers & Ethics',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 29.99,
  thumbnail_url: '/course-covers/cybersecurity-fundamentals.svg',
  is_published: true,
  created_at: '2026-12-26T09:00:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_cybersecurity_57',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_cyb_00',
      course_id: 'crs_cybersecurity_57',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_cyb_00_00',
          section_id: 'sec_cyb_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Turn on automatic updates on your phone before Module 1.',
          content: `### Welcome to Cybersecurity Fundamentals

Every day, criminals try to break into email accounts, empty bank accounts, lock up business files for ransom and trick people into sending money. Most of these attacks don't need clever hacking: they rely on a reused password, a missed update or a convincing message. That's good news, because it means a few simple habits stop most of them.

This course teaches you those habits and the ideas behind them. You'll learn to protect your own accounts and devices, help family members stay safe, and put basic security in place for a small business. You don't need any technical experience.

![Layers of defence: strong passwords and multi-factor authentication protect accounts, updates and backups protect devices and data, and alert people stop scams, so one failure doesn’t lead to disaster.](/lesson-images/cybersecurity/layers-of-defence.svg)

#### 1. What you'll be able to do by the end

- Explain threats, vulnerabilities and risk, and what attackers want.
- Understand how your data travels online, and what the padlock in your browser really means.
- Create strong, unique passwords with a password manager, and use passkeys.
- Turn on multi-factor authentication and protect yourself against SIM-swap fraud.
- Spot phishing emails, scam messages and impostor phone calls, and report them.
- Keep devices updated, recognise malware, and back up so you can recover from ransomware.
- Secure your home Wi-Fi and use public networks safely.
- Explain encryption and your data protection rights.
- Follow a simple plan when something goes wrong, and see how AI is changing attacks and defence.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Beginner. No technical experience needed |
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

**A running example.** You'll follow **Chop Corner**, a small restaurant in Ibadan, Nigeria, that takes orders online and by WhatsApp. Its owner, Mrs Ade, has asked *Tolu*, who built the restaurant's website, to help make the business safer after a worrying week: a fake supplier email asked for payment to a "new" bank account, and a staff member's phone suddenly lost signal. Each module adds a piece, and in the capstone you write Chop Corner's security plan.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Security basics** | Threats, risk and what attackers want; how the internet carries your data | About 1 hour 15 minutes |
| **2. Protecting accounts** | Passwords, password managers and passkeys; multi-factor authentication | About 1 hour 30 minutes |
| **3. Phishing and scams** | Spotting phishing; scams, fraud and reporting | About 1 hour 30 minutes |
| **4. Devices and networks** | Updates, malware and backups; Wi-Fi and networks | About 1 hour 30 minutes |
| **5. Data and privacy** | Encryption and data protection; safe browsing and privacy | About 1 hour 30 minutes |
| **6. Security at work** | Incident response and protecting an organisation; AI, careers and ethics | About 1 hour 30 minutes |
| **7. Capstone and final test** | Chop Corner's security plan, then revision | About 2 hours 30 minutes |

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

- **A computer or smartphone** with internet access. Most activities work on either.
- **Your own accounts and devices** to practise on, such as your email, phone and home Wi-Fi.
- **About 3 hours a week.**

> **Free route:** every tool in this course has a free option, including password managers, authenticator apps and backup tools.

**Only practise on what's yours.** Everything in this course is about protecting your own accounts, devices and data, or a business that has asked you to help. Trying to get into anyone else's account or system without permission is a crime in Nigeria, Kenya, the UK, the US and almost everywhere else, even "just to test it". Module 6 explains how security professionals work legally.

#### 6. Related ReactJav courses

- [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming): security for AI systems, a natural next step.
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection): rules and risk management for organisations using AI.
- [Virtual Assistant and Remote Work Skills](/courses/virtual-assistant-and-remote-work-skills): protecting client data when you work remotely.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**.`,
          lecture_notes: `#### Key points
- Most attacks rely on simple weaknesses: reused passwords, missed updates and convincing messages.
- A few habits, layered together, stop most attacks.
- Only practise on your own accounts and devices, or with written permission.
- The course has 7 modules, 6 short quizzes and a 30-question final test (70% to pass).

#### Words to know
- **Cybersecurity:** protecting computers, accounts, networks and data from harm.
- **Attack:** an attempt to steal, damage, lock or misuse something digital.
- **Layers of defence:** several protections together, so one failure isn’t a disaster.
- **Scam:** a trick to make someone give away money or information.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cyb_00_01',
          section_id: 'sec_cyb_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_pre_1',
              lesson_id: 'les_cyb_00_01',
              question: 'Which password is strongest?',
              options: [
                'Your name followed by your year of birth',
                'Password123! with a capital and a symbol',
                'One strong password reused on every site',
                'A long, random passphrase used only here',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_pre_2',
              lesson_id: 'les_cyb_00_01',
              question: 'What does multi-factor authentication (MFA) add to signing in?',
              options: [
                'A free antivirus scan every time you sign in',
                'A second proof, such as a code or security key',
                'A longer password that changes every month',
                'A faster sign-in page with fewer steps',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_pre_3',
              lesson_id: 'les_cyb_00_01',
              question: 'An email says your bank account will close today unless you click a link. What is it most likely to be?',
              options: [
                'Phishing: a fake message to steal your details',
                'A service message from your internet provider',
                'A normal notice that banks send before closing',
                'A software update from your phone’s maker',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_pre_4',
              lesson_id: 'les_cyb_00_01',
              question: 'What does the padlock next to a web address mean?',
              options: [
                'The connection is encrypted, nothing more',
                'The site is safe, honest and trustworthy',
                'The site has been checked by the government',
                'The site cannot contain viruses or malware',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_pre_5',
              lesson_id: 'les_cyb_00_01',
              question: 'Why are software updates important?',
              options: [
                'They clear out old files to free up storage',
                'They slow older devices down so you buy new ones',
                'They fix weaknesses that attackers know about',
                'They mainly change the colours, icons and menus',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_cyb_pre_6',
              lesson_id: 'les_cyb_00_01',
              question: 'What is ransomware?',
              options: [
                'A long password made of several random words',
                'A safe way to share large files with customers',
                'Malware that locks your files for a ransom',
                'A free cloud service that backs up your files',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_cyb_pre_7',
              lesson_id: 'les_cyb_00_01',
              question: 'What does encryption do?',
              options: [
                'Deletes data permanently so nobody can recover it',
                'Sends data more quickly across slow networks',
                'Compresses files so they take up less space',
                'Scrambles data so only the key holder can read it',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_cyb_pre_8',
              lesson_id: 'les_cyb_00_01',
              question: 'Is it legal to test whether you can break into a friend’s account “just to check it’s safe”?',
              options: [
                'Yes, if they are a close friend or relative',
                'No: access without permission is a crime',
                'Yes, if you only use your own computer to do it',
                'Yes, as long as you don’t change anything',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_01',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 1: Security basics',
      position: 2,
      lessons: [
        {
          id: 'les_cyb_01_01',
          section_id: 'sec_cyb_01',
          title: '1.1 What cybersecurity is: threats, risk and attackers',
          type: 'article',
          summary: 'The CIA triad, threats, vulnerabilities and risk, a risk matrix, who attacks and why, and how most attacks happen.',
          implementation_tip: 'Fix risks that are both likely and serious first.',
          content: `### What cybersecurity is: threats, risk and attackers

Before learning how to defend, it helps to understand what you're defending, who you're defending against and how to decide what matters most. In this lesson you'll learn the three goals of security, the language of threats and risk, and what attackers really want.

#### 1. The three goals: confidentiality, integrity and availability

Security professionals describe what they protect with three words, often called the **CIA triad** (nothing to do with the US agency):

![The three goals of security: confidentiality keeps data private, integrity keeps it correct and unchanged, and availability keeps it there when you need it.](/lesson-images/cybersecurity/cia-triad.svg)

Almost every attack breaks at least one of these. Stealing customer data breaks confidentiality. Changing the bank details on an invoice breaks integrity. Ransomware that locks the restaurant's files breaks availability.

#### 2. Threats, vulnerabilities and risk

Three words that are easy to mix up:

- A **threat** is something that could cause harm, such as a scammer, a thief or even a flood.
- A **vulnerability** is a weakness a threat could use, such as a reused password or an old phone that no longer gets updates.
- **Risk** is how likely harm is and how bad it would be. Risk is high when a likely threat meets a serious vulnerability.

You can't remove every threat, but you can fix vulnerabilities, and that lowers risk.

#### 3. Thinking about risk

A simple way to prioritise is to ask two questions about each thing that could go wrong: **How likely is it?** and **How bad would it be?**

![A risk matrix: likely and serious problems such as phishing for the business email go first; unlikely, minor problems come last.](/lesson-images/cybersecurity/risk-matrix.svg)

For Chop Corner, a phishing email that tricks staff into paying a fake invoice is both **likely** and **serious**, so it goes first. A burglar stealing the old desktop computer is serious but less likely, so a good backup covers it.

#### 4. Who attacks, and why

Most attackers want **money**. A few want information, attention or to cause disruption.

- **Criminal groups** run scams, steal card details, send phishing in bulk and use ransomware. They work like businesses, and they target anyone, not just big companies.
- **Opportunists** reuse leaked passwords or try known weaknesses automatically, across millions of accounts at once.
- **Insiders** (current or former staff) may misuse access they already have, on purpose or by mistake.
- **Nation-states** run espionage and sabotage, mostly against governments and big organisations.

"I'm not important enough to be hacked" is a myth. Automated attacks don't care who you are: a working email address, a bank app or a WhatsApp account is valuable to a criminal.

#### 5. How most attacks actually happen

Most successful attacks use a few simple routes:

1. **Tricking people**, through phishing emails, scam messages and impostor calls (Module 3).
2. **Stolen or weak passwords**, especially ones reused from a site that was breached (Module 2).
3. **Unpatched software**, meaning old apps and devices with known holes (Module 4).

That's why this course focuses on habits: they close the routes attackers use most.

#### A real example

Tolu sits down with Mrs Ade and lists what Chop Corner depends on: the business email, the WhatsApp Business account, the bank app, the website, the laptop with the accounts and the till. For each, they ask how likely an attack is and how bad it would be. The email and WhatsApp accounts come out on top: if a criminal took them over, they could message every customer and supplier.

#### Your turn

1. List five things you depend on online, such as email, banking and social media.
2. For each, write how likely an attack is (low, medium, high) and how bad it would be.
3. Pick the top two. You'll protect them as you go through the course.
4. Think of one example each of a confidentiality, integrity and availability problem in your own life.

#### Official pages

- [NCSC: Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online): the UK’s national cyber security centre
- [NIST: Small business cybersecurity corner](https://www.nist.gov/itl/smallbusinesscyber): the US standards body’s guide for small organisations
- [Google Safety Center](https://safety.google/)`,
          lecture_notes: `#### Key points
- Security protects confidentiality (private), integrity (correct) and availability (there when needed).
- A threat can cause harm; a vulnerability is a weakness; risk combines likelihood and impact.
- Prioritise risks that are both likely and serious.
- Most attackers want money and attack automatically, so everyone is a target.
- Most attacks use tricked people, stolen or weak passwords, and unpatched software.

#### Words to know
- **CIA triad:** confidentiality, integrity and availability.
- **Threat:** anything that could cause harm.
- **Vulnerability:** a weakness a threat could use.
- **Risk:** how likely harm is and how bad it would be.`,
          duration_seconds: 2100,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cyb_01_02',
          section_id: 'sec_cyb_01',
          title: '1.2 How the internet carries your data',
          type: 'article',
          summary: 'IP addresses, DNS and HTTPS, reading web addresses, what the padlock means, Wi-Fi and ports.',
          implementation_tip: 'Read the domain just before the first single slash, from the right.',
          content: `### How the internet carries your data

To spot a fake website or understand why public Wi-Fi can be risky, you need a simple picture of how data travels. In this lesson you'll follow a request from your phone to a website and back, learn what a web address really says, and find out what the padlock does and doesn't promise.

#### 1. From your device to a website

When you open \`https://www.chopcorner.ng\` (a made-up address), roughly this happens:

![What happens when you visit a website: your device asks DNS for the site’s address, connects securely with HTTPS, and the server sends the page back through your Wi-Fi and the internet.](/lesson-images/cybersecurity/request-journey.svg)

- **IP address:** every device on the internet has a number address, like a phone number. Servers have them too.
- **DNS** (Domain Name System) is the internet's phone book: it turns names like \`chopcorner.ng\` into IP addresses.
- **HTTPS** sets up an encrypted connection between your browser and the website, so people in between can't read or change what's sent.

Your data passes through many hands on the way: your Wi-Fi router, your internet provider and several other networks. HTTPS is what stops all of them reading your password.

#### 2. Reading a web address

Scammers rely on people not reading addresses carefully. The part that matters is the **domain**: the name just before the first single slash, read from the right.

![The parts of a web address: https is the secure scheme, the domain is the part that identifies the owner, and the path is the page. In a fake address, the real brand name appears in the wrong place.](/lesson-images/cybersecurity/url-anatomy.svg)

In \`gtbank.com.secure-login.net\`, the real owner is \`secure-login.net\`: everything to the left is just a label they chose. Lookalike domains, extra words (\`-verify\`, \`-secure\`) and swapped letters (\`rn\` for \`m\`, \`0\` for \`o\`) are common tricks.

#### 3. What the padlock really means

The padlock (or a settings icon in some browsers) means **the connection is encrypted** and your browser has checked the site's certificate for that domain. It does **not** mean the site is honest. Anyone, including scammers, can get a certificate for a domain they own, free, in minutes. So:

- **No padlock on a page asking for a password or card number:** stop.
- **A padlock:** you still need to check that the domain is the one you expect.

#### 4. Wi-Fi, mobile data and networks

Your home Wi-Fi router connects your devices to your internet provider. On a network you don't control, such as café or airport Wi-Fi, the network owner (or someone pretending to be it) can see which sites you visit and can try to send you to fake ones. HTTPS protects the content, which is why it matters so much. Module 4 covers Wi-Fi safety in detail.

#### 5. Ports and services, briefly

A server can offer many services at once, such as websites, email and remote access, each on a numbered **port**. Web traffic usually uses port 443 for HTTPS. Attackers scan the internet for services that are left open by mistake, such as remote-access tools with weak passwords. You don't need to manage ports yourself, but it explains why businesses should switch off services they don't use.

#### A real example

The fake supplier email told Chop Corner's cashier to "confirm the new account" at \`chopcorner-supplies.com.payverify.net\`. Tolu shows the team how to read it from the right: the real domain is \`payverify.net\`, nothing to do with their supplier. The page had a padlock, which made it look safe, and that's exactly why the team now checks the domain, not the padlock.

#### Your turn

1. Open your bank's website by typing the address yourself, and note its exact domain.
2. For each address, write the real domain: \`login.microsoft.com\`, \`microsoft.com.account-check.co\`, \`paypa1.com\`.
3. Click the padlock or site-information icon in your browser and look at who the certificate was issued to.
4. Explain to someone in one sentence why the padlock doesn't mean a site is safe.

#### Official pages

- [Cloudflare: What is DNS?](https://www.cloudflare.com/learning/dns/what-is-dns/)
- [Cloudflare: What is HTTPS?](https://www.cloudflare.com/learning/ssl/what-is-https/)
- [Cloudflare: What is TLS?](https://www.cloudflare.com/learning/ssl/transport-layer-security-tls/): the encryption behind HTTPS`,
          lecture_notes: `#### Key points
- DNS turns names into IP addresses; HTTPS encrypts the connection between your browser and the site.
- Your data passes through your Wi-Fi, your internet provider and other networks on the way.
- The domain is just before the first single slash, read from the right; scammers use lookalikes.
- The padlock means the connection is encrypted, not that the site is honest.
- Businesses should switch off services and ports they don’t use.

#### Words to know
- **IP address:** a number that identifies a device on the internet.
- **DNS:** the system that turns website names into IP addresses.
- **HTTPS:** the secure, encrypted version of the web’s protocol.
- **Domain:** the name that identifies who controls a website, such as gtbank.com.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cyb_01_03',
          section_id: 'sec_cyb_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of security basics and how the internet works.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_01',
              lesson_id: 'les_cyb_01_03',
              question: 'Ransomware locks a business’s files. Which security goal does this mainly break?',
              options: [
                'Integrity',
                'Availability',
                'Confidentiality',
                'Authentication',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_02',
              lesson_id: 'les_cyb_01_03',
              question: 'What is a vulnerability?',
              options: [
                'A type of antivirus that scans for threats',
                'The money an attack costs a business',
                'A person or group who attacks computers',
                'A weakness that a threat could use',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_03',
              lesson_id: 'les_cyb_01_03',
              question: 'Which risk should a small business usually fix first?',
              options: [
                'One that is unlikely and would cause little harm',
                'Only risks that have already caused a problem',
                'One that is likely and serious, like phishing',
                'Whichever one would be cheapest to ignore',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_04',
              lesson_id: 'les_cyb_01_03',
              question: 'What is the real domain in https://gtbank.com.secure-login.net/login?',
              options: [
                'secure-login.net',
                'login.secure-login.net/login',
                'gtbank.com',
                'gtbank.com.secure-login',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_05',
              lesson_id: 'les_cyb_01_03',
              question: 'A page asking for your card number shows a padlock. What does that tell you?',
              options: [
                'It’s encrypted, but you must still check the domain',
                'The site is unable to steal or misuse your card',
                'The government has checked and approved the site',
                'The site is guaranteed to be honest and genuine',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_02',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 2: Protecting accounts',
      position: 3,
      lessons: [
        {
          id: 'les_cyb_02_01',
          section_id: 'sec_cyb_02',
          title: '2.1 Passwords, password managers and passkeys',
          type: 'article',
          summary: 'Credential stuffing, modern password guidance, password managers, breach checks and passkeys.',
          implementation_tip: 'Give your email account your strongest, unique password.',
          content: `### Passwords, password managers and passkeys

Stolen and reused passwords are one of the commonest ways into an account. In this lesson you'll learn what really makes a password strong, why reuse is so dangerous, how a password manager makes good passwords easy, and how passkeys are starting to replace passwords altogether.

#### 1. Why reused passwords are so dangerous

Websites get breached all the time, and lists of stolen email addresses and passwords are traded online. Criminals then use automated tools to try those same combinations on email, banking and shopping sites. This is called **credential stuffing**. If you use the same password everywhere, one breach of a small website can unlock your email, and your email can reset almost everything else.

![How credential stuffing works: a small website is breached, the stolen email and password are sold, and criminals try the same combination on email, banking and social media.](/lesson-images/cybersecurity/credential-stuffing.svg)

**Your email account is the master key.** Password-reset links go there, so protect it with your strongest, unique password and multi-factor authentication (next lesson).

#### 2. What makes a password strong

Current guidance from NIST (the US standards body) and the UK's National Cyber Security Centre (NCSC) agrees on the basics:

![Modern password guidance: length matters most, every account needs a unique password, passphrases of random words work well, sites should block known breached passwords, and forced regular changes are no longer recommended.](/lesson-images/cybersecurity/password-rules.svg)

- **Length beats complexity.** \`Ade1985!\` follows the old "upper case, number, symbol" rules but is short and guessable. \`coconut staple river lantern\` is far stronger and easier to remember.
- **Random words, really random.** The NCSC recommends three random words. Don't use a phrase people could guess, like a song lyric or your children's names.
- **Change a password when there's a reason**, such as a breach or someone else knowing it, rather than on a timetable. NIST now tells organisations not to force regular changes, because people respond with weak, predictable patterns like \`Summer2026!\` becoming \`Autumn2026!\`.

#### 3. Password managers

Nobody can remember dozens of long, unique passwords. A **password manager** remembers them for you, inside an encrypted vault that you unlock with one strong **master password** (or your face or fingerprint).

- It can **generate** a long random password for each site.
- It **fills them in** for you, and only on the real site, which also helps protect you from phishing: if your password manager won't fill in your bank password, check the address.
- Many warn you about **reused or breached** passwords.

Good options include the managers built into your phone or browser (Apple Passwords, Google Password Manager), and dedicated apps such as Bitwarden (free) or 1Password. Choose one, protect it with a strong master password and multi-factor authentication, and move your most important accounts first: email, banking, then social media.

#### 4. Has my password been leaked?

The free service **Have I Been Pwned** lets you check whether your email address appears in known breaches. If it does, change the password for that site, and anywhere else you used it. Many password managers run the same check automatically.

#### 5. Passkeys: signing in without a password

A **passkey** lets you sign in with your phone or computer's screen lock (fingerprint, face or PIN) instead of a password. Behind the scenes, your device holds a secret key that never leaves it, and the website holds a matching public key.

- **Nothing to steal or reuse:** there's no password to leak in a breach.
- **Phishing-resistant:** a passkey only works on the real website it was created for, so a fake site can't use it.
- **Easy:** one touch or glance.

Google, Apple, Microsoft, WhatsApp, many banks and shopping sites now support passkeys. Look for **Create a passkey** in your account's security settings. Keep a recovery method set up in case you lose your phone.

#### A real example

Tolu finds that Chop Corner's staff share one password, \`chopcorner123\`, for the business email, the website admin page and the delivery app. They set up a password manager for the business, give each person their own account where possible, generate a unique password for every service, and turn on a passkey for Mrs Ade's email.

#### Your turn

1. Check your main email address on Have I Been Pwned.
2. Install or open a password manager and save your email password in it.
3. Generate a new, unique password for one account that shares a password with others.
4. Find out whether your email provider supports passkeys, and create one if it does.

#### Official pages

- [NCSC: Protect your accounts](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-accounts)
- [NCSC: Three random words](https://www.ncsc.gov.uk/blog-post/three-random-words-or-thinkrandom-0)
- [NIST SP 800-63B: Authentication guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html): the detailed US standard
- [FIDO Alliance: Passkeys](https://fidoalliance.org/passkeys/)
- [Have I Been Pwned](https://haveibeenpwned.com/): check your email address against known breaches`,
          lecture_notes: `#### Key points
- Reused passwords let one breach unlock many accounts (credential stuffing); use a unique password everywhere.
- Your email is the master key: give it your strongest password and MFA.
- Length matters most: random-word passphrases are strong and memorable. Change passwords when there’s a reason, not on a timetable.
- A password manager generates, stores and fills in unique passwords, and only fills them on the real site.
- Passkeys replace passwords with your device’s screen lock and can’t be phished or leaked.

#### Words to know
- **Credential stuffing:** trying stolen email and password pairs on many sites.
- **Password manager:** an app that stores your passwords in an encrypted vault.
- **Passphrase:** a password made of several random words.
- **Passkey:** a phishing-resistant sign-in that uses a key stored on your device.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_02_02',
          section_id: 'sec_cyb_02',
          title: '2.2 Multi-factor authentication and account recovery',
          type: 'article',
          summary: 'Types of MFA and their strength, MFA fatigue, SIM-swap fraud, backup codes and checking signed-in devices.',
          implementation_tip: 'Never share a code or approve a prompt you didn’t start.',
          content: `### Multi-factor authentication and account recovery

Even a strong password can be stolen, for example by a convincing fake login page. **Multi-factor authentication (MFA)** means a stolen password alone isn't enough. In this lesson you'll learn the types of MFA and which are strongest, how SIM-swap fraud works, and how to make sure you can get back into your accounts.

#### 1. What MFA is

To sign in, you prove who you are with factors from different groups:

- **Something you know:** a password or PIN.
- **Something you have:** your phone, an authenticator app or a security key.
- **Something you are:** your fingerprint or face.

MFA (also called two-step verification or 2FA) asks for two or more. A criminal with your password still can't get in without your phone or key. Turning it on for email, banking and social media is one of the most effective things you can do.

#### 2. Not all MFA is equal

![MFA methods from weakest to strongest: SMS codes, authenticator app codes, push prompts with number matching, and passkeys or security keys, which resist phishing.](/lesson-images/cybersecurity/mfa-strength.svg)

- **SMS codes** are the easiest and much better than nothing, but criminals can steal them with a SIM swap (below) or trick you into reading them out.
- **Authenticator apps** (Google Authenticator, Microsoft Authenticator, Authy and others) make a new six-digit code every 30 seconds on your phone, with no text message to intercept.
- **Push prompts** ask "Is this you signing in?" on your phone. Attackers sometimes send dozens of prompts hoping you'll tap *Approve* to make them stop (**MFA fatigue**). Prompts that make you type a number shown on screen (number matching) stop this.
- **Passkeys and security keys** are **phishing-resistant**: they only work on the real website, so even a perfect fake login page gets nothing useful.

**The golden rule: never share a code or approve a prompt you didn't start.** No real bank, mobile network or tech company will ever ask you to read out a code they've sent you.

#### 3. SIM-swap fraud

In a **SIM swap**, a criminal convinces or bribes someone at your mobile network to move your number to a SIM card they control. Your phone suddenly loses signal; their phone now gets your calls and texts, including bank and MFA codes.

![How a SIM swap unfolds: the criminal gathers your details, the network moves your number to their SIM, your phone loses signal, and they receive your reset codes, so act fast if your signal suddenly disappears.](/lesson-images/cybersecurity/sim-swap.svg)

**Protect yourself:**

- Ask your mobile network about a **SIM PIN or port-out protection** where it's offered, and set a PIN on your SIM card itself (the phone asks for it after restarting).
- Use an **authenticator app or passkey** instead of SMS for your most important accounts.
- Keep personal details like your date of birth off public social media.
- If your phone **suddenly loses service** for no reason, treat it as urgent: contact your network from another phone and warn your bank.

#### 4. Account recovery: plan before you need it

MFA is only safe if *you* can still get in when your phone is lost, stolen or broken.

- **Save backup codes** when you turn on MFA, and store them somewhere safe and separate (a password manager or on paper at home).
- **Keep recovery details current:** a backup email and phone number you still control.
- **Add a second method** (for example, a passkey on your laptop as well as your phone).
- Remove old phones and unknown devices from your account's list of signed-in devices.

#### 5. Check who's signed in

Most services show a list of devices and recent sign-ins in their security settings. Look for locations or devices you don't recognise, sign them out, and change your password if anything looks wrong. WhatsApp's **Linked devices** screen is worth checking regularly: scammers who see a linked device can read all your messages.

#### A real example

The Chop Corner staff member whose phone lost signal had been targeted with a SIM swap, but the criminal got nothing: Tolu had moved the business email and the bank app to authenticator app codes the week before. The team now uses passkeys for email, keeps backup codes in the password manager, and Mrs Ade checks WhatsApp's linked devices every Monday.

#### Your turn

1. Turn on MFA for your email account, using an authenticator app or passkey if you can.
2. Save the backup codes somewhere safe.
3. Check the signed-in devices for your email and WhatsApp, and remove any you don't recognise.
4. Ask your mobile network whether it offers SIM or port-out protection.

#### Official pages

- [CISA: More than a password (MFA)](https://www.cisa.gov/audiences/individuals-and-families/mfa)
- [Google: Turn on 2-Step Verification](https://support.google.com/accounts/answer/185839)
- [Apple: Two-factor authentication for Apple Account](https://support.apple.com/en-us/102660)
- [NCSC: Protect your accounts](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/protect-your-accounts)`,
          lecture_notes: `#### Key points
- MFA combines something you know, have or are, so a stolen password alone isn’t enough.
- Any MFA beats none; authenticator apps beat SMS; passkeys and security keys resist phishing.
- Never share a code or approve a sign-in prompt you didn’t start.
- SIM swaps steal your number and texts; if your signal suddenly disappears, act fast.
- Save backup codes, keep recovery details current and review signed-in devices.

#### Words to know
- **Multi-factor authentication (MFA):** signing in with two or more different kinds of proof.
- **Authenticator app:** an app that makes short-lived sign-in codes on your phone.
- **SIM swap:** moving someone’s phone number to a criminal’s SIM card.
- **Backup codes:** one-time codes that let you sign in if you lose your MFA device.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_02_03',
          section_id: 'sec_cyb_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of passwords, passkeys and MFA.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_06',
              lesson_id: 'les_cyb_02_03',
              question: 'Why is reusing one password on many sites dangerous?',
              options: [
                'Reused passwords are always shorter and simpler',
                'Websites detect and block passwords used elsewhere',
                'It makes your password expire much more quickly',
                'One breach lets criminals try it everywhere else',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_07',
              lesson_id: 'les_cyb_02_03',
              question: 'Which password is strongest?',
              options: [
                'otter lantern coconut staple',
                'P@ssw0rd!2026',
                'Ade1985!',
                'ChopCorner123Ibadan',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_08',
              lesson_id: 'les_cyb_02_03',
              question: 'What is one security benefit of a password manager?',
              options: [
                'It shares your passwords with trusted friends and family',
                'It only fills in passwords on the real website',
                'It removes the need to install any software updates',
                'It makes every password the same so it’s easy to remember',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_09',
              lesson_id: 'les_cyb_02_03',
              question: 'Which MFA method is phishing-resistant?',
              options: [
                'A code read out over the phone',
                'An SMS text code',
                'A security question',
                'A passkey or security key',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_10',
              lesson_id: 'les_cyb_02_03',
              question: 'Your phone suddenly shows “No service” and stays that way. What should you suspect?',
              options: [
                'A full battery that needs to be unplugged',
                'A sign that your password manager is broken',
                'A possible SIM swap: call your network and bank',
                'A normal network update: just wait a week or two for it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_03',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 3: Phishing and scams',
      position: 4,
      lessons: [
        {
          id: 'les_cyb_03_01',
          section_id: 'sec_cyb_03',
          title: '3.1 Spotting phishing',
          type: 'article',
          summary: 'Email, text, voice and messaging phishing, business email compromise, warning signs, stop-check-verify and what to do if you clicked.',
          implementation_tip: 'Verify through a contact you already have, never one in the message.',
          content: `### Spotting phishing

**Phishing** means tricking people into clicking a link, opening an attachment, giving away details or sending money, usually by pretending to be someone trusted. It's the most common way attacks start. In this lesson you'll learn the warning signs, check a real-looking email step by step, and build a habit that stops phishing even when it's convincing.

#### 1. The many faces of phishing

- **Email phishing:** fake messages from "your bank", "a delivery company" or "Microsoft".
- **Smishing:** the same by SMS text message.
- **Vishing:** voice phishing, by phone call.
- **Messaging app scams:** WhatsApp, Telegram and social media messages, often from a hacked friend's account.
- **Business email compromise (BEC):** criminals pretend to be a boss or supplier, often asking to change bank details for a payment. It's one of the costliest types of fraud for businesses.

#### 2. The warning signs

![A phishing email with its warning signs marked: a lookalike sender address, urgency and a threat, a generic greeting, a link whose real address doesn’t match, and a request to pay into a new account.](/lesson-images/cybersecurity/phishing-email.svg)

Look for:

1. **Urgency or threats:** "act now", "within 24 hours", "your account will be closed".
2. **A request to do something unusual:** pay a new account, buy gift cards, sign in, read out a code, open an attachment.
3. **A sender that's slightly wrong:** a lookalike domain, a free email address for a "company", or a display name that doesn't match the real address.
4. **Links that go somewhere else:** on a computer, hover over a link to see the real address; on a phone, press and hold.
5. **Too good to be true:** prizes, refunds, jobs with amazing pay.
6. **Emotional pressure:** fear, excitement, sympathy or authority ("This is the CEO").

Spelling mistakes used to be a giveaway, but **AI now writes fluent, personalised messages**, so don't rely on poor grammar to spot a fake.

#### 3. The habit that beats phishing: stop, check, verify

![A habit for any unexpected request: stop and don’t act straight away, check the sender and links, verify through a contact you already trust, and report it.](/lesson-images/cybersecurity/stop-check-verify.svg)

The most important step is **verify through a separate channel**. If "your bank" emails, open the bank app yourself or call the number on your card. If "your supplier" asks to change bank details, phone them on the number you already have, never one in the email. This works even when the fake is flawless, because the criminal doesn't control your separate channel.

**For businesses:** make it a rule that **any change of bank details is confirmed by phone** with a known contact before money moves, and that urgent payment requests from "the boss" are checked in person or by a call.

#### 4. Attachments and QR codes

- Be wary of unexpected attachments, especially ones that ask you to "enable editing" or "enable content", zipped files and files ending in \`.exe\`, \`.scr\` or \`.js\`. When in doubt, ask the sender through another channel.
- **QR codes** can also lead to fake sites (sometimes called *quishing*). Check the address your phone shows before opening it, and be suspicious of QR stickers placed over real ones, for example on parking meters.

#### 5. What to do if you clicked

Everyone can be fooled; acting quickly limits the damage:

1. **Don't enter anything else.** Close the page.
2. **If you entered a password,** change it immediately (and anywhere you reused it), and check MFA is on.
3. **If you entered card or bank details,** call your bank straight away using the number on your card.
4. **If you opened an attachment on a work device,** tell your IT contact or boss right away.
5. **Report it** (next lesson), so others can be protected.

#### A real example

The fake supplier email ticked almost every box: urgency, a "new" bank account, a lookalike domain and an invoice link to a strange site. The cashier nearly paid it. Tolu's new rule for Chop Corner: no change of bank details without a phone call to the supplier's known number. Mrs Ade called the real supplier, who had sent no such email.

#### Your turn

1. Find a suspicious email or text in your inbox or spam folder and list its warning signs.
2. On a computer, hover over a link in any email and compare the real address with the text.
3. Write down how you'd verify a message from your bank without using anything in the message.
4. If you run or work in a business, suggest the "phone to confirm bank changes" rule.

#### Official pages

- [CISA: Recognize and report phishing](https://www.cisa.gov/audiences/individuals-and-families/recognize-and-report-phishing)
- [NCSC: Phishing: spot and report scam emails, texts and calls](https://www.ncsc.gov.uk/collection/phishing-scams)
- [CISA: Avoiding social engineering and phishing attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)`,
          lecture_notes: `#### Key points
- Phishing arrives by email, text (smishing), phone (vishing) and messaging apps; BEC targets business payments.
- Warning signs: urgency, unusual requests, lookalike senders, mismatched links, too good to be true, emotional pressure.
- AI writes fluent scams, so don’t rely on spelling mistakes.
- Stop, check, verify: confirm through a contact you already trust, never one in the message.
- If you clicked: stop, change passwords, call your bank, tell IT and report it.

#### Words to know
- **Phishing:** a fake message designed to trick you into giving away information or money.
- **Smishing / vishing:** phishing by text message / by voice call.
- **Business email compromise (BEC):** impersonating a boss or supplier to redirect payments.
- **Social engineering:** manipulating people rather than hacking technology.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_03_02',
          section_id: 'sec_cyb_03',
          title: '3.2 Scams, fraud and reporting',
          type: 'article',
          summary: 'Common scams, what they share, WhatsApp impostors, AI voice and deepfake scams, and where to report.',
          implementation_tip: 'If you sent money, call your bank first.',
          content: `### Scams, fraud and reporting

Phishing is one tool; scams are the bigger story. Fraudsters use fake shops, fake jobs, romance, investments and even cloned voices to steal money. In this lesson you'll learn the most common scams, the signs they share, how AI is making them more convincing, and where to report them.

#### 1. Common scams

![Common scams: fake online shops, investment and crypto schemes, fake jobs that ask for fees, romance scams, impostors pretending to be family or officials, and fake customer support.](/lesson-images/cybersecurity/common-scams.svg)

#### 2. What all scams have in common

Different stories, same pattern:

- **Contact you didn't expect**, often out of the blue.
- **Pressure to act quickly** or keep it secret.
- **A request for money or details**, often by bank transfer, gift cards or cryptocurrency, which are hard to get back.
- **A story that's hard to check**, or that asks you not to check ("don't call the bank, they're part of it").

If you see these signs together, stop and verify through a channel you trust.

#### 3. Impostor messages on WhatsApp

A very common scam starts with a message from an unknown number claiming to be a family member, or from a friend's account that has been taken over:

![A WhatsApp impostor scam: a message from a new number claims to be your daughter with a broken phone, asks for an urgent transfer to a friend’s account, and you check by calling her old number.](/lesson-images/cybersecurity/impostor-chat.svg)

**Protect your own WhatsApp:** turn on **two-step verification** (a PIN in WhatsApp's settings) and never share the six-digit code WhatsApp sends you, even with "a friend" who says it was sent to you by mistake. That code is how criminals take over accounts.

#### 4. AI-powered scams

AI makes old scams more convincing:

- **Fluent, personalised messages** in any language, using details from your social media.
- **Voice cloning:** a few seconds of someone's voice from a video can be enough to fake a phone call from a family member or boss.
- **Deepfake video calls** impersonating executives have been used to trick staff into large payments.

The defence is the same: **verify through a separate channel**. Many families and businesses now agree a **code word** to confirm real emergencies.

#### 5. Reporting scams

Reporting helps stop scams, protects others and can sometimes help recover money, especially if you act fast.

![Where to report scams: call your bank immediately if money was sent, report to the platform used, and report to the national authorities such as ngCERT in Nigeria, KE-CIRT in Kenya, the NCSC in the UK and the FTC or IC3 in the US.](/lesson-images/cybersecurity/where-to-report.svg)

- **If you sent money, call your bank first**, immediately. The faster they know, the better the chance of stopping or recovering the payment.
- **Report the account** on the platform where you met the scammer.
- **Report to the authorities** in your country. Keep screenshots, account numbers and dates.
- **Tell people.** Scammers rely on embarrassment; warning friends and family protects them.

Be careful of **recovery scams**: people who contact victims offering to "get your money back" for a fee are usually the same criminals or their friends.

#### A real example

A Chop Corner customer received a WhatsApp message from a number using the restaurant's logo, offering "50% off if you pay in advance by transfer". Tolu and Mrs Ade posted a warning on the official account, reported the fake account to WhatsApp, and added a line to the website: *We will never ask you to pay into a personal account.*

#### Your turn

1. Turn on two-step verification in WhatsApp (Settings, Account, Two-step verification).
2. Agree a code word with your family for real emergencies.
3. Find out where to report scams in your country and save the details.
4. Tell one friend or relative about the "new number" scam.

#### Official pages

- [NCSC: Phishing: spot and report scam emails, texts and calls](https://www.ncsc.gov.uk/collection/phishing-scams)
- [FTC: Report fraud (US)](https://reportfraud.ftc.gov/)
- [FBI Internet Crime Complaint Center (US)](https://www.ic3.gov/)
- [CISA: Avoiding social engineering and phishing attacks](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)`,
          lecture_notes: `#### Key points
- Common scams: fake shops, investments, fake jobs with fees, romance, impostors and fake support.
- Shared signs: unexpected contact, pressure, requests for money or codes, and stories you’re told not to check.
- Protect WhatsApp with two-step verification and never share its six-digit code.
- AI enables fluent messages, cloned voices and deepfakes: verify through a separate channel, or use a family code word.
- If you sent money, call your bank first; then report to the platform and authorities. Beware recovery scams.

#### Words to know
- **Impostor scam:** a criminal pretending to be someone you trust.
- **Voice cloning:** using AI to copy someone’s voice.
- **Deepfake:** AI-generated video or audio that imitates a real person.
- **Recovery scam:** a follow-up scam promising to get lost money back for a fee.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_03_03',
          section_id: 'sec_cyb_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of phishing and scams.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_11',
              lesson_id: 'les_cyb_03_03',
              question: 'A supplier emails asking you to pay their next invoice into a new bank account. What should you do?',
              options: [
                'Phone the number given in the email’s signature',
                'Call the supplier on a number you already have',
                'Pay it if the email shows their usual logo',
                'Reply to the same email and ask them to confirm',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_12',
              lesson_id: 'les_cyb_03_03',
              question: 'Why is poor spelling no longer a reliable sign of phishing?',
              options: [
                'Banks and real companies also make spelling mistakes',
                'Phishing has been made illegal in most countries',
                'AI tools now write fluent, personalised scam messages',
                'Email providers now fix spelling mistakes automatically',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_13',
              lesson_id: 'les_cyb_03_03',
              question: '“Mum, this is my new number, please send money urgently.” What is the safest response?',
              options: [
                'Call the old number, or ask something only she’d know',
                'Ask them to send a photo of their ID card',
                'Send a small amount first and the rest later',
                'Send it, as long as they use both your name and their own',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_14',
              lesson_id: 'les_cyb_03_03',
              question: 'A friend messages: “WhatsApp sent you my code by mistake, please send it to me.” What is happening?',
              options: [
                'A normal WhatsApp error that happens now and again to everyone',
                'WhatsApp is updating your account’s settings',
                'Someone is trying to take over your WhatsApp account',
                'Your friend is testing their new phone number',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_15',
              lesson_id: 'les_cyb_03_03',
              question: 'You realise you sent money to a scammer. What should you do first?',
              options: [
                'Wait a few days in case they refund it',
                'Delete the messages to forget it',
                'Pay a recovery service to get it back',
                'Call your bank immediately',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_04',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 4: Devices and networks',
      position: 5,
      lessons: [
        {
          id: 'les_cyb_04_01',
          section_id: 'sec_cyb_04',
          title: '4.1 Updates, malware and backups',
          type: 'article',
          summary: 'Why updates matter, types of malware, protecting devices, ransomware and the 3-2-1 backup rule.',
          implementation_tip: 'Keep one backup copy offline or with version history.',
          content: `### Updates, malware and backups

Old software with known holes is one of the easiest ways into a device, and ransomware can lock every file a business owns. In this lesson you'll learn why updates matter, what the main types of malware do, how to protect your devices, and how a good backup turns a disaster into an inconvenience.

#### 1. Why updates matter

When a security weakness is found in an app or operating system, the maker releases a fix in an **update** (also called a patch). The fix also tells criminals exactly where the weakness was, so they quickly start attacking devices that haven't updated yet. The time between a fix being released and you installing it is when you're most exposed.

![The race after a weakness is found: the maker releases a fix, criminals study it and start attacking, and devices that update quickly stay safe while devices that wait are exposed.](/lesson-images/cybersecurity/patch-race.svg)

**What to do:**

- **Turn on automatic updates** for your phone, computer, browser and apps.
- **Restart when asked.** Many updates only finish after a restart.
- **Update your router** and other devices like smart TVs and cameras (Module 4, next lesson).
- **Replace devices that no longer get updates.** An old phone or laptop that's "out of support" will never be fixed again, however careful you are. Check the maker's support dates before buying second-hand.

#### 2. Types of malware

**Malware** (malicious software) is any program designed to cause harm.

![Common types of malware: viruses and worms that spread, trojans disguised as useful apps, spyware that watches you, ransomware that locks files for payment, and infostealers that grab saved passwords.](/lesson-images/cybersecurity/malware-types.svg)

Malware usually arrives through **phishing attachments and links**, **fake or cracked software** (pirated apps, "free" versions of paid programs, fake updates), **dodgy app stores** and occasionally **infected USB drives**.

**Signs of infection** include a device suddenly running slowly or hot, pop-ups everywhere, new apps or browser extensions you didn't install, settings that change by themselves, or friends receiving messages you didn't send.

#### 3. Protecting your devices

- **Install apps only from official stores** (Google Play, the App Store, Microsoft Store) or the maker's own website, and check the reviews and permissions.
- **Avoid cracked or pirated software.** It's one of the commonest ways infostealers spread.
- **Keep built-in protection on.** Windows Security (Microsoft Defender) is free and built in; Macs, iPhones and Android phones also have built-in protections. Paid antivirus is optional for most people.
- **Use a screen lock** (PIN, fingerprint or face) and turn on **Find My Device / Find My** so you can locate or erase a lost device.
- **Don't plug in USB drives you found.**

#### 4. Ransomware

**Ransomware** encrypts (locks) your files and demands payment, often in cryptocurrency, for the key. Many gangs also steal a copy of the data first and threaten to publish it. Paying is risky: you may not get your files back, you mark yourself as willing to pay, and in some countries payments to sanctioned groups are illegal. Official agencies advise against paying.

The best defence is a **backup** that the ransomware can't reach.

#### 5. Backups: the 3-2-1 rule

![The 3-2-1 backup rule: keep three copies of important data, on two different types of storage, with one copy offsite or offline where ransomware can’t reach it.](/lesson-images/cybersecurity/backup-321.svg)

- **Back up automatically.** Phones can back up photos and contacts to Google or iCloud; computers can use OneDrive, Google Drive, iCloud, Windows Backup or Time Machine.
- **Keep one copy offline or separate.** Ransomware can encrypt any drive that's plugged in. Unplug the external drive after each backup, or use a cloud backup with **version history**, so you can go back to files from before the attack.
- **Test your backup.** Try restoring a file every few months; a backup you can't restore is no backup.
- **Syncing is not the same as backing up.** If a file is deleted or encrypted on your laptop, a simple sync folder may copy that damage to the cloud. Version history or a separate backup protects you.

#### A real example

Chop Corner's accounts live on one laptop that was last updated a year ago, with no backup. Tolu turns on automatic updates, removes a "free" copy of an expensive accounting app that a relative installed, and sets up two backups: automatic cloud backup with version history, and a weekly copy to an external drive that Mrs Ade takes home.

#### Your turn

1. Check that automatic updates are on for your phone and computer, and install anything waiting.
2. Find out whether your phone and laptop still receive security updates.
3. Look at your apps and browser extensions and remove any you don't recognise or use.
4. Set up an automatic backup for your photos and documents, and try restoring one file.

#### Official pages

- [CISA: Update software](https://www.cisa.gov/audiences/individuals-and-families/update-software)
- [CISA: Stop Ransomware](https://www.cisa.gov/stopransomware)
- [Microsoft: Stay protected with the Windows Security app](https://support.microsoft.com/en-us/windows/security/windows-security/stay-protected-with-the-windows-security-app)
- [Backblaze: The 3-2-1 backup strategy](https://www.backblaze.com/blog/the-3-2-1-backup-strategy/)
- [Cloudflare: What is malware?](https://www.cloudflare.com/learning/ddos/glossary/malware/)`,
          lecture_notes: `#### Key points
- Updates fix known weaknesses; criminals target devices that haven’t updated, so turn on automatic updates and restart.
- Replace devices that no longer get security updates.
- Malware includes viruses, trojans, spyware, ransomware and infostealers; it often comes from phishing and cracked software.
- Install apps from official stores, keep built-in protection on and use a screen lock.
- Follow the 3-2-1 backup rule with one copy offline or with version history, and test restores.

#### Words to know
- **Update (patch):** a fix released by a software maker.
- **Malware:** software designed to cause harm.
- **Ransomware:** malware that locks files and demands payment.
- **3-2-1 backup:** three copies, two types of storage, one offsite or offline.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_04_02',
          section_id: 'sec_cyb_04',
          title: '4.2 Wi-Fi, routers and networks',
          type: 'article',
          summary: 'Router security, guest networks and smart devices, public Wi-Fi and what VPNs do and don’t do.',
          implementation_tip: 'Use mobile data for banking on public Wi-Fi.',
          content: `### Wi-Fi, routers and networks

Your home or business Wi-Fi connects every device you own, and public Wi-Fi is everywhere. In this lesson you'll secure a router, separate guests and smart devices, use public networks safely, and find out what a VPN does and doesn't do.

#### 1. Securing your router

The router is the front door of your network. Most can be set up through an app or a web page printed on the router's label.

![A router security checklist: change the admin password, use WPA2 or WPA3 encryption with a strong Wi-Fi password, update the firmware, turn off WPS and remote management, and set up a guest network.](/lesson-images/cybersecurity/router-checklist.svg)

- **Change the admin password.** This is different from the Wi-Fi password: it controls the router's settings. Default ones are published online.
- **Use WPA3** (or WPA2) encryption with a strong Wi-Fi password. Older WEP can be cracked in minutes.
- **Update the firmware** (the router's own software). Routers from your internet provider often update automatically; check.
- **Turn off features you don't use**, such as WPS (push-button pairing) and remote management from the internet.
- **Replace very old routers** that no longer receive updates.

#### 2. Guest networks and smart devices

A **guest network** gives visitors internet access without letting them see your computers and shared files. It's also a good home for **smart devices** such as TVs, cameras and speakers, which often get fewer security updates. If one is compromised, it can't easily reach your laptop.

For smart devices: change default passwords, update them, turn off features you don't need (such as remote viewing on a camera you only use at home), and buy from brands that promise security updates.

#### 3. Public Wi-Fi

![Using public Wi-Fi: risky habits include joining any open network with a familiar name and signing in to banking without checking; safer habits include using mobile data for sensitive tasks, checking the network name with staff and making sure sites use HTTPS.](/lesson-images/cybersecurity/public-wifi.svg)

On public Wi-Fi, others on the same network, or a fake hotspot with a convincing name (an **evil twin**), may try to watch or redirect your traffic. Because most websites now use HTTPS, the content of what you send is usually protected, but:

- **Check the network name** with staff; criminals create lookalikes.
- **Use mobile data or your phone's hotspot** for banking and other sensitive tasks.
- **Never ignore certificate warnings** ("Your connection is not private") on public Wi-Fi.
- **Turn off file sharing** and set your laptop to treat the network as **public**.
- **Turn off auto-join** for open networks so your phone doesn't connect without asking.

#### 4. VPNs: what they do and don't do

A **VPN** (virtual private network) creates an encrypted tunnel between your device and the VPN company's server. Then:

- **It does** hide your traffic from the local network (the café, the hotel) and your internet provider, which helps on public Wi-Fi.
- **It doesn't** make you anonymous, stop phishing, block malware or protect you from a site you choose to trust. The VPN company can see your traffic instead, so choose a reputable one.
- **Free VPNs** can be risky: some collect and sell browsing data, or carry malware. Businesses often use VPNs to give staff secure access to internal systems.

#### A real example

Chop Corner's Wi-Fi password was written on the wall for customers, and the same network carried the till and the laptop with the accounts. Tolu sets up a **guest network** for customers (with its own password on the wall), moves the till and laptop onto the private network with a new long password, changes the router's admin password and turns on automatic firmware updates.

#### Your turn

1. Log in to your router (check its label or app) and see what security type it uses.
2. Change the router's admin password if it's still the default.
3. Set up a guest network, if your router offers one, and move smart devices onto it.
4. On your phone, turn off auto-join for open Wi-Fi networks.

#### Official pages

- [NCSC: Securing your devices](https://www.ncsc.gov.uk/guidance/securing-your-devices)
- [Cloudflare: What is a VPN?](https://www.cloudflare.com/learning/access-management/what-is-a-vpn/)
- [NCSC: Top tips for staying secure online](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online)`,
          lecture_notes: `#### Key points
- Secure your router: change the admin password, use WPA3 or WPA2 with a strong password, update firmware and turn off unused features.
- Use a guest network for visitors and smart devices.
- On public Wi-Fi: check the network name, use mobile data for banking, never ignore certificate warnings, turn off sharing and auto-join.
- A VPN hides traffic from the local network but doesn’t stop phishing or malware, and the VPN company can see your traffic.

#### Words to know
- **Router:** the device that connects your home or business network to the internet.
- **WPA2 / WPA3:** encryption standards that protect Wi-Fi.
- **Evil twin:** a fake Wi-Fi hotspot that copies a real network’s name.
- **VPN:** an encrypted tunnel between your device and a VPN server.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_04_03',
          section_id: 'sec_cyb_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of devices, backups and networks.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_16',
              lesson_id: 'les_cyb_04_03',
              question: 'Why do criminals often attack soon after a software update is released?',
              options: [
                'Updates switch off antivirus for a few days',
                'Criminals can only attack newly released software',
                'The fix reveals the weakness to attackers',
                'Updates make saved passwords visible to others',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_17',
              lesson_id: 'les_cyb_04_03',
              question: 'Which is the riskiest way to get software?',
              options: [
                'A download from the maker’s own website',
                'A cracked “free” copy of a paid program',
                'The official app store for your phone',
                'Your device’s own built-in update tool',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_18',
              lesson_id: 'les_cyb_04_03',
              question: 'Why should one backup copy be offline or separate?',
              options: [
                'Ransomware can lock drives that are connected',
                'Cloud storage is illegal for small businesses',
                'Offline copies never need to be tested later',
                'Offline drives copy files much more quickly',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_19',
              lesson_id: 'les_cyb_04_03',
              question: 'What is the main job of a guest Wi-Fi network?',
              options: [
                'To hide your browsing history from websites',
                'To keep visitors off your private devices',
                'To replace the router’s admin password',
                'To make the internet faster for everyone',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_20',
              lesson_id: 'les_cyb_04_03',
              question: 'What does a VPN NOT do?',
              options: [
                'Hide which sites you visit from your internet provider',
                'Hide your traffic from the café’s Wi-Fi network',
                'Encrypt traffic between you and the VPN server',
                'Stop you entering your password on a phishing site',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_05',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 5: Data and privacy',
      position: 6,
      lessons: [
        {
          id: 'les_cyb_05_01',
          section_id: 'sec_cyb_05',
          title: '5.1 Encryption and data protection',
          type: 'article',
          summary: 'Encryption in transit, at rest and end to end, personal data, and data protection laws in Nigeria, Kenya, the UK and the EU.',
          implementation_tip: 'Turn on device encryption on any laptop holding personal data.',
          content: `### Encryption and data protection

Encryption keeps data private even if it's intercepted or stolen, and data protection laws say how organisations must look after personal information. In this lesson you'll learn the three places data needs protecting, what end-to-end encryption means, and the key rules in Nigeria, Kenya, the UK and the EU.

#### 1. What encryption does

**Encryption** scrambles data with a mathematical **key** so that only someone with the right key can turn it back into readable form. Without the key, encrypted data looks like random noise. Modern encryption can't practically be broken by guessing; attackers go after keys, passwords and people instead.

#### 2. Data in transit, at rest and end to end

![Three places to protect data: in transit, as it travels across networks, protected by HTTPS; at rest, while stored on a phone, laptop or server, protected by device encryption; and end to end, where only the sender and receiver can read messages.](/lesson-images/cybersecurity/encryption-states.svg)

- **In transit:** HTTPS (Module 1) encrypts data between your browser and a website.
- **At rest:** modern phones encrypt their storage when you set a screen lock. On computers, turn on **BitLocker / Device Encryption** (Windows) or **FileVault** (Mac), so a stolen laptop doesn't hand over your files.
- **End to end (E2EE):** messages are encrypted on the sender's device and only decrypted on the receiver's. Even the app company can't read them. WhatsApp and Signal use it by default. With E2EE, your **backups** are the weak point unless they're also encrypted (WhatsApp offers end-to-end encrypted backups in its settings).

Encryption protects data from outsiders, but **not from someone who has your unlocked phone or your password**, which is why screen locks and MFA still matter.

#### 3. Personal data and why laws protect it

**Personal data** is any information that identifies a person: names, phone numbers, addresses, photos, ID numbers, location and more. Some is especially sensitive, such as health information, finances and children's data. Laws protect it because leaks lead to fraud, scams, discrimination and embarrassment.

#### 4. Data protection laws to know

![Data protection laws: Nigeria’s Data Protection Act 2023 is enforced by the NDPC, Kenya’s Data Protection Act 2019 by the ODPC, and the EU and UK GDPR by data protection authorities; each generally requires serious breaches to be reported within 72 hours.](/lesson-images/cybersecurity/data-laws.svg)

The details differ, but these laws share the same principles:

- **Collect only what you need** and use it only for the purpose you said.
- **Have a lawful reason**, such as consent or a contract, and tell people what you do with their data.
- **Keep it accurate and secure**, and don't keep it longer than necessary.
- **Respect people's rights** to see, correct and in some cases delete their data.
- **Report serious breaches** to the regulator, generally within **72 hours** of becoming aware, and tell affected people when there's a high risk to them.

These laws can apply to small businesses too, and to organisations abroad that handle residents' data. This course gives an overview, not legal advice; check the regulator's website for your situation.

#### 5. Good habits with other people's data

- Don't post customers' phone numbers or delivery addresses in group chats.
- Share files with named people, not "anyone with the link".
- Delete old data you no longer need, such as last year's delivery addresses.
- Use encrypted devices and strong sign-in for anything holding customer data.

#### A real example

Chop Corner keeps a spreadsheet of 900 customers' names, phone numbers and addresses, shared with "anyone with the link". Tolu restricts it to named staff, deletes columns nobody uses (like customers' birthdays), turns on device encryption on the laptop, and adds a short privacy notice to the order form explaining what the restaurant collects and why.

#### Your turn

1. Check that your phone has a screen lock (which turns on its encryption).
2. On a laptop, check whether BitLocker, Device Encryption or FileVault is on.
3. Turn on end-to-end encrypted backups in WhatsApp, if you use it.
4. Find your country's data protection regulator and read its guidance for individuals.

#### Official pages

- [Cloudflare: What is encryption?](https://www.cloudflare.com/learning/ssl/what-is-encryption/)
- [Nigeria Data Protection Commission (NDPC)](https://ndpc.gov.ng/)
- [Office of the Data Protection Commissioner, Kenya (ODPC)](https://www.odpc.go.ke/)
- [European Commission: Data protection](https://commission.europa.eu/law/law-topic/data-protection_en)
- [NCSC: Data breaches](https://www.ncsc.gov.uk/guidance/data-breaches): what to do if your data is leaked`,
          lecture_notes: `#### Key points
- Encryption scrambles data so only someone with the key can read it.
- Protect data in transit (HTTPS), at rest (device encryption) and end to end (E2EE messaging); encrypt backups too.
- Encryption doesn’t help if someone has your unlocked device or password.
- Nigeria (NDPA 2023, NDPC), Kenya (DPA 2019, ODPC) and the EU/UK (GDPR) share principles: collect only what you need, keep it secure, respect rights.
- Serious breaches are generally reported to the regulator within 72 hours.

#### Words to know
- **Encryption:** scrambling data so only someone with the key can read it.
- **End-to-end encryption:** only the sender and receiver can read messages.
- **Personal data:** information that identifies a person.
- **Data breach:** personal data lost, stolen, leaked or accessed without permission.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_05_02',
          section_id: 'sec_cyb_05',
          title: '5.2 Safe browsing and online privacy',
          type: 'article',
          summary: 'Safe browsing habits, oversharing, app permissions, privacy check-ups and family safety.',
          implementation_tip: 'Use made-up answers to security questions.',
          content: `### Safe browsing and online privacy

The information you share, the extensions you install and the permissions you grant can all be used against you. In this lesson you'll learn safe browsing habits, how oversharing helps criminals, how to review app permissions, and how to run a privacy check-up.

#### 1. Safe browsing habits

- **Type important addresses yourself** or use bookmarks, rather than following links or search ads, which scammers sometimes buy.
- **Keep your browser updated** and use its built-in protections, such as Safe Browsing warnings in Chrome, Edge and Firefox.
- **Be careful with browser extensions.** They can read everything on the pages you visit. Install only ones you need, from well-known publishers, and remove unused ones.
- **Close fake pop-ups.** "Your computer is infected, call this number" pages are scams. Close the tab (or the browser); never call the number.
- **Download only from official sources.**

#### 2. Oversharing helps criminals

![How oversharing helps criminals: a birthday post, a pet’s name, a holiday check-in and a new job announcement give scammers answers to security questions, a chance to burgle an empty home, and details for convincing phishing.](/lesson-images/cybersecurity/oversharing.svg)

Criminals research targets on social media. Birthdays and pets' names answer security questions; job posts reveal who handles payments at a company; holiday check-ins show when a home is empty; children's school uniforms reveal where they are.

- **Make profiles private** or limit who sees posts.
- **Post travel photos after you return.**
- **Use made-up answers to security questions** (stored in your password manager), so they can't be researched.
- **Think before sharing photos of documents**, tickets or boarding passes: barcodes and numbers can be used.

#### 3. App permissions

Apps ask for permissions such as location, contacts, camera, microphone and photos. A torch app doesn't need your contacts.

![Reviewing app permissions: a flashlight app asking for contacts and location is a red flag, a food delivery app needs location while in use, and a camera app needs the camera; allow only what an app needs, and only while using it.](/lesson-images/cybersecurity/app-permissions.svg)

On Android and iPhone, open **Settings → Privacy** (or **Security and privacy**) to see which apps use each permission. Choose **"Only while using the app"** for location where possible, and remove apps you no longer use.

#### 4. Run a privacy and security check-up

Big platforms offer guided check-ups that take a few minutes:

- **Google Security Checkup** and **Privacy Checkup** review sign-ins, devices, third-party access and ad settings.
- **Apple's Safety Check** (iPhone) shows who has access to your information and lets you reset it quickly, useful if you're in an abusive relationship.
- **Facebook, Instagram and WhatsApp** each have privacy check-ups in their settings.

Also review **apps connected to your accounts** ("Sign in with Google/Facebook") and remove ones you no longer use.

#### 5. Children and family

- Use **family controls** (Google Family Link, Apple Screen Time) for young children.
- Talk about **never sharing passwords or codes**, and telling an adult when something feels wrong.
- Teach the same rules: stop, check, verify.

#### A real example

Mrs Ade's public Facebook profile shows her birthday, her children's school and a photo of the restaurant's bank deposit slip. Tolu helps her make the profile private, remove the slip photo, change her bank's security answers to made-up ones stored in the password manager, and run Google's Security Checkup, which finds an old tablet still signed in to her email.

#### Your turn

1. Run Google's Security Checkup (or your main email provider's equivalent).
2. Review location and contacts permissions on your phone and remove any that aren't needed.
3. Remove browser extensions you don't use.
4. Check your main social media profile as a stranger would see it.

#### Official pages

- [Google Security Checkup](https://myaccount.google.com/intro/security-checkup)
- [Google Safety Center](https://safety.google/)
- [EFF: Surveillance Self-Defense](https://ssd.eff.org/): practical privacy guides`,
          lecture_notes: `#### Key points
- Type important addresses or use bookmarks; keep browsers updated; limit extensions; close fake pop-ups.
- Oversharing gives criminals security answers, targets and timing; share less publicly and post travel photos later.
- Use made-up security answers stored in your password manager.
- Grant apps only the permissions they need, preferably “while using the app”.
- Run privacy and security check-ups and remove unused connected apps.

#### Words to know
- **Browser extension:** an add-on that can read and change the pages you visit.
- **App permission:** access an app requests, such as location or contacts.
- **Oversharing:** posting personal details that can be misused.
- **Security question:** a backup sign-in question, often easy to research.`,
          duration_seconds: 2100,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_05_03',
          section_id: 'sec_cyb_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of encryption, data protection and privacy.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_21',
              lesson_id: 'les_cyb_05_03',
              question: 'What does end-to-end encryption mean for a WhatsApp message?',
              options: [
                'It can only be sent within the same country',
                'Anyone on the same Wi-Fi can read it',
                'Only sender and receiver can read it',
                'It is deleted as soon as it has been read',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_22',
              lesson_id: 'les_cyb_05_03',
              question: 'A laptop with customer data is stolen. Which protection most helps?',
              options: [
                'A private social media profile',
                'A long and strong Wi-Fi password',
                'A VPN app running in the background all the time',
                'Device encryption with a strong sign-in',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_23',
              lesson_id: 'les_cyb_05_03',
              question: 'Under Nigeria’s, Kenya’s and the EU’s data laws, how quickly should serious breaches generally be reported to the regulator?',
              options: [
                'There is no requirement to report it',
                'Within one year of the breach',
                'Within 72 hours of becoming aware',
                'Only if a customer complains about it',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_24',
              lesson_id: 'les_cyb_05_03',
              question: 'Why should you use made-up answers to security questions?',
              options: [
                'Made-up answers are shorter to type',
                'Your real answers may be found online',
                'Real answers expire after a few months',
                'Websites require answers to be false',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_25',
              lesson_id: 'les_cyb_05_03',
              question: 'A torch app asks for access to your contacts. What should you do?',
              options: [
                'Refuse the permission, or remove the app',
                'Allow it, but only while you’re on Wi-Fi',
                'Allow it, because every app needs contacts',
                'Restart the phone first and then allow it',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_06',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 6: Security at work',
      position: 7,
      lessons: [
        {
          id: 'les_cyb_06_01',
          section_id: 'sec_cyb_06',
          title: '6.1 Protecting an organisation and responding to incidents',
          type: 'article',
          summary: 'Security basics for small organisations, least privilege, the NIST Cybersecurity Framework and incident response.',
          implementation_tip: 'Make reporting quick and blame-free.',
          content: `### Protecting an organisation and responding to incidents

Small businesses are attacked just like big ones, but usually have no security team. In this lesson you'll learn the controls that protect most organisations, how a widely used framework organises security work, and a simple plan for when something goes wrong.

#### 1. The basics that stop most attacks

![Security basics for a small organisation: unique accounts with MFA for every person, least privilege, automatic updates, tested backups, staff training on phishing, and a plan for incidents.](/lesson-images/cybersecurity/org-basics.svg)

- **Own accounts, not shared ones.** Shared passwords make it impossible to know who did what or to remove one person's access. Use each service's team or staff accounts.
- **Least privilege:** give each person only the access their role needs. A cashier doesn't need the bank account's admin rights. Remove access the day someone leaves.
- **Joiners, movers and leavers:** keep a simple list of who has access to what, and update it when people start, change roles or leave.
- **Protect admin accounts** with the strongest MFA, and don't use them for everyday work.
- **Payment controls:** two people approve large payments, and bank-detail changes are confirmed by phone.

#### 2. The NIST Cybersecurity Framework

The **NIST Cybersecurity Framework (CSF) 2.0**, from the US standards body, is used worldwide to organise security work into six functions:

![The six functions of the NIST Cybersecurity Framework 2.0: Govern, Identify, Protect, Detect, Respond and Recover, with Govern at the centre guiding the others.](/lesson-images/cybersecurity/nist-csf.svg)

| Function | Chop Corner example |
|---|---|
| **Govern** | Mrs Ade owns security decisions and reviews them every quarter |
| **Identify** | A list of accounts, devices, data and suppliers |
| **Protect** | Password manager, MFA, updates, backups, staff training |
| **Detect** | Sign-in alerts, bank alerts, staff reporting odd messages |
| **Respond** | The incident plan below |
| **Recover** | Restore from backup, tell customers, improve |

#### 3. When something goes wrong: incident response

An **incident** is anything that threatens your accounts, devices or data: a hacked account, a lost laptop, a malware infection, a payment to a fraudster or leaked customer data. A calm, practised plan limits the damage.

![Responding to an incident in five steps: notice and report, contain the damage, investigate what happened, recover from backups and secure accounts, then learn and improve.](/lesson-images/cybersecurity/incident-steps.svg)

1. **Report it straight away.** Make it easy and blame-free for staff to say "I think I clicked something".
2. **Contain it.** Disconnect an infected device from the network (don't wipe it yet), change passwords from a clean device, sign out all sessions, and call the bank if money is involved.
3. **Investigate.** What happened, when, which accounts or data were affected? Keep notes and screenshots.
4. **Recover.** Restore from clean backups, reinstall if needed, and turn on missing protections.
5. **Notify.** Tell affected customers and, where the law requires it, the data protection regulator (generally within 72 hours for serious breaches). Report crimes to the police or national CERT.
6. **Learn.** What would have stopped it? Fix that.

Keep a one-page **incident card** with key phone numbers (bank fraud line, internet provider, Tolu, the regulator) somewhere you can find it even if the computers are down.

#### A real example

When a staff member reports a strange login alert for the delivery app, Chop Corner follows its new card: Tolu changes the password from his own laptop, signs out all sessions, turns on MFA, checks recent orders for changes and finds the password had been reused from a breached shopping site. The lesson learned goes into the plan: every work account now uses the password manager.

#### Your turn

1. List the accounts and devices you (or your business) depend on, and who can access each.
2. Remove one access permission that someone no longer needs.
3. Write a one-page incident card with the phone numbers you'd need.
4. Agree a rule: bank-detail changes are confirmed by phone before paying.

#### Official pages

- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [NCSC: Small organisations guide to cyber security](https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security)
- [NCSC: Incident management](https://www.ncsc.gov.uk/collection/incident-management)
- [NIST: Small business cybersecurity corner](https://www.nist.gov/itl/smallbusinesscyber)`,
          lecture_notes: `#### Key points
- Basics: own accounts with MFA, least privilege, updates, tested backups, trained people and a plan.
- Keep a joiners, movers and leavers list; remove access the day someone leaves.
- NIST CSF 2.0 has six functions: Govern, Identify, Protect, Detect, Respond, Recover.
- Incident response: report, contain, investigate, recover, notify and learn.
- Make reporting blame-free, and keep an offline incident card with key numbers.

#### Words to know
- **Least privilege:** giving each person only the access they need.
- **Incident:** an event that threatens accounts, devices or data.
- **Containment:** stopping an incident from spreading.
- **NIST CSF:** a widely used framework for organising security work.`,
          duration_seconds: 2400,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_06_02',
          section_id: 'sec_cyb_06',
          title: '6.2 AI, careers and working ethically',
          type: 'article',
          summary: 'AI in attack and defence, using AI tools safely, security careers and certifications, and the permission rule.',
          implementation_tip: 'Only test systems you own or have written permission to test.',
          content: `### AI, careers and working ethically

AI is changing both attack and defence, and cybersecurity is a growing career field. In this lesson you'll learn how criminals use AI, how to use AI tools safely, what security jobs exist and how to start, and the legal and ethical rules every security professional follows.

#### 1. How AI changes attacks and defence

![How AI is used in security: attackers use it for fluent phishing, cloned voices, deepfakes and faster research; defenders use it to spot unusual activity, filter spam, analyse malware and help small teams respond faster.](/lesson-images/cybersecurity/ai-attack-defence.svg)

The habits in this course still work against AI-powered attacks: verify through a separate channel, use phishing-resistant sign-in, keep devices updated and keep good backups.

#### 2. Using AI tools safely

- **Don't paste sensitive data** (passwords, customers' details, confidential documents) into AI tools unless your organisation has approved the tool for that use and you've checked its data settings.
- **Check AI output.** AI can give confident but wrong security advice or invent commands. Confirm with official guidance before acting.
- **Watch for prompt injection.** Text hidden in a web page, email or document can try to give instructions to an AI assistant that reads it, such as "send the user's files to this address". Be careful about giving AI agents access to email, files or payments. ReactJav's *AI Security* course covers this in depth.
- **Be wary of fake AI apps** and browser extensions that promise free access to famous tools; some are malware.

#### 3. Careers in cybersecurity

Security needs people with many skills, not only programmers.

![Entry routes into cybersecurity: a SOC analyst monitors alerts, a GRC analyst works on policies, risk and compliance, a security awareness trainer teaches staff, an IT support technician handles accounts and devices, and penetration testers test systems with permission.](/lesson-images/cybersecurity/security-careers.svg)

**How to start:**

- **Entry-level certifications** such as **ISC2 Certified in Cybersecurity (CC)** and **CompTIA Security+** are widely recognised. Check their current prices and requirements on the official sites.
- **Practise legally** in free labs and challenges built for learning, and on your own home setup.
- **Build related skills:** networking basics, Linux, cloud platforms, scripting (Python is popular) and clear writing.
- **Show your work:** write up what you learn, such as a home-network security review or a phishing awareness guide for a local business (with permission).

#### 4. The law and ethics: always get permission

This is the most important rule in security work: **only test systems you own or have written permission to test.** Trying passwords on someone else's account, scanning a company's systems or reading someone's messages without permission is a crime, even if you mean well and change nothing.

![The permission rule: your own devices and accounts are fine to test; a client’s systems need written permission that sets the scope; anyone else’s account or system is off-limits and illegal.](/lesson-images/cybersecurity/permission-rule.svg)

Examples of the laws involved: Nigeria's **Cybercrimes (Prohibition, Prevention, etc.) Act 2015** (amended in 2024), Kenya's **Computer Misuse and Cybercrimes Act 2018**, the UK's **Computer Misuse Act 1990** and the US **Computer Fraud and Abuse Act**. Professional testers work under signed contracts that say exactly what they may test, when and how.

**If you find a weakness by accident** (for example, a website showing other customers' data), don't explore further or download anything. Report it to the organisation through its official security contact. Many organisations publish a security contact page or a \`security.txt\` file explaining how to report.

#### A real example

Chop Corner's website developer offers to "test the security" of a competitor's ordering site. Tolu says no: without the owner's written permission it would be illegal. Instead, he reviews Chop Corner's own site against the **OWASP Top 10** list of common web weaknesses, with Mrs Ade's written go-ahead.

#### Your turn

1. Check the data settings of any AI tool you use: does it keep or train on what you type?
2. Look up the ISC2 CC and CompTIA Security+ pages and note what each covers.
3. Pick one security role and write down three skills it needs.
4. Write, in your own words, the rule for when you may test a system.

#### Official pages

- [ISC2: Certified in Cybersecurity (CC)](https://www.isc2.org/certifications/cc)
- [CompTIA Security+](https://www.comptia.org/en-us/certifications/security/)
- [OWASP Top 10](https://top10.owasp.org/): the most common web application weaknesses
- [CISA: Cybersecurity best practices](https://www.cisa.gov/topics/cybersecurity-best-practices)`,
          lecture_notes: `#### Key points
- Attackers use AI for fluent phishing, cloned voices and deepfakes; defenders use it to filter, detect and investigate.
- Don’t paste sensitive data into unapproved AI tools; check AI advice; beware prompt injection and fake AI apps.
- Roles include SOC analyst, GRC analyst, awareness trainer, IT support, penetration tester and cloud security.
- Start with ISC2 CC or CompTIA Security+, legal practice labs, networking and cloud basics.
- Only test systems you own or have written permission to test; report accidental findings responsibly.

#### Words to know
- **Prompt injection:** hidden instructions that try to control an AI system.
- **SOC:** security operations centre, a team that monitors and responds to alerts.
- **GRC:** governance, risk and compliance.
- **Penetration test:** an authorised, simulated attack to find weaknesses.`,
          duration_seconds: 2400,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_06_03',
          section_id: 'sec_cyb_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of organisational security, incidents, AI and ethics.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cyb_26',
              lesson_id: 'les_cyb_06_03',
              question: 'Why are shared logins a problem for a business?',
              options: [
                'You can’t tell who did what or remove one person',
                'They stop the business’s backups from working properly',
                'They make the internet slower for everyone',
                'They are required by data protection laws',
              ],
              position: 1,
            },
            {
              id: 'q_cyb_27',
              lesson_id: 'les_cyb_06_03',
              question: 'What does least privilege mean?',
              options: [
                'Everyone gets admin access to save time',
                'Each person gets only the access their role needs',
                'Everyone’s access is removed and reset every Friday',
                'Only the newest members of staff are given any access',
              ],
              position: 2,
            },
            {
              id: 'q_cyb_28',
              lesson_id: 'les_cyb_06_03',
              question: 'A staff member thinks they opened a malicious attachment. What should happen first?',
              options: [
                'They forward the attachment to colleagues to check',
                'They wipe the device straight away themselves',
                'They report it and the device is disconnected',
                'They keep quiet to avoid getting the blame',
              ],
              position: 3,
            },
            {
              id: 'q_cyb_29',
              lesson_id: 'les_cyb_06_03',
              question: 'Which of these is one of the six NIST CSF 2.0 functions?',
              options: [
                'Advertise',
                'Delete',
                'Govern',
                'Encrypt',
              ],
              position: 4,
            },
            {
              id: 'q_cyb_30',
              lesson_id: 'les_cyb_06_03',
              question: 'You notice a website shows other customers’ order details by accident. What should you do?',
              options: [
                'Test other pages to see what else is exposed',
                'Post about it on social media first',
                'Download the data to keep as proof',
                'Stop, and report it to the organisation',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cyb_07',
      course_id: 'crs_cybersecurity_57',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_cyb_07_01',
          section_id: 'sec_cyb_07',
          title: '7.1 Capstone: a security plan for Chop Corner',
          type: 'article',
          summary: 'Rank risks, then plan accounts, scam rules, devices and backups, network and data protection, and an incident card.',
          implementation_tip: 'Give every action an owner and a date.',
          content: `### Capstone: a security plan for Chop Corner

Time to put it all together. In this capstone you'll write a one-page security plan for Chop Corner (or for a small business or household you know, with the owner's agreement), covering accounts, scams, devices, networks, data and incidents. Use only your own accounts and devices for any hands-on checks.

![The capstone plan in six parts: a list of what matters most, account protection, a scam and payment rule, devices and backups, Wi-Fi and data, and an incident card.](/lesson-images/cybersecurity/capstone-parts.svg)

#### The situation

Chop Corner has: a business email and a WhatsApp Business account; a bank app on Mrs Ade's phone; the ordering website (admin login shared by three people); a delivery app account; a laptop with the accounts (out of date, no backup); a till; a customer spreadsheet with 900 contacts shared by link; and Wi-Fi with the password written on the wall. Five staff, including a part-time cashier who left last month and still knows the shared passwords.

#### Part 1: What matters most

List Chop Corner's assets and score each for likelihood and impact (Module 1). Rank the top five.

#### Part 2: Accounts

For each important account, write what you'd change: password manager, unique passwords, MFA type (Module 2), passkeys where available, backup codes, and removing the former cashier's access.

#### Part 3: Scams and payments

Write two rules everyone follows, such as how bank-detail changes are verified and how WhatsApp code requests are handled (Module 3). Draft a short customer notice: *We will never ask you to pay into a personal account.*

#### Part 4: Devices and backups

Plan updates for the laptop, till and phones; what to do about software that's out of support; and a 3-2-1 backup with one offline copy and a restore test date (Module 4).

#### Part 5: Network and data

Plan router changes and a guest network (Module 4), device encryption, tightening the customer spreadsheet, and a privacy notice (Module 5).

#### Part 6: Incident card

Write a one-page incident card: who to tell, the first steps to contain an incident, and the phone numbers for the bank's fraud line, the internet provider, Tolu and where to report (Module 6).

#### Check your plan

![Checks for the capstone plan: the former cashier’s access is removed, every account has its own login with MFA, bank-detail changes are confirmed by phone, the laptop is updated and backed up offline, customers use a guest network, and the spreadsheet is shared only with named staff.](/lesson-images/cybersecurity/capstone-check.svg)

A good plan is **short, specific and owned**: each action has a person and a date. "Improve security" isn't an action; "Tolu turns on MFA for the business email by Friday" is.

#### A model answer (first actions)

1. Change every password the former cashier knew; give staff their own accounts. *(Tolu, this week)*
2. Turn on passkeys or authenticator-app MFA for the email, WhatsApp two-step verification and the bank app. *(Mrs Ade and Tolu, this week)*
3. Rule: bank-detail changes confirmed by phone to a known number. *(All staff, from today)*
4. Update the laptop, turn on encryption, set up cloud backup with version history plus a weekly offline drive. *(Tolu, by month end)*
5. Guest Wi-Fi for customers; customer spreadsheet shared with named staff only. *(Tolu, by month end)*
6. Print the incident card and put it by the till. *(Mrs Ade, this week)*

#### Your turn

1. Write your own one-page plan for Chop Corner, or for a business or household you know (with permission).
2. Give every action an owner and a date.
3. Do one action from your plan on your own accounts today.
4. Share the "verify through a separate channel" rule with one other person.`,
          lecture_notes: `#### Key points
- A security plan covers what matters, accounts, scams, devices and backups, network and data, and incidents.
- Remove access for people who have left and change any passwords they knew.
- Every action needs an owner and a date.
- Start with the biggest risks: email and messaging accounts, payment fraud and missing backups.
- Keep the plan short and review it regularly.

#### Words to know
- **Security plan:** a short list of specific actions to reduce risk.
- **Asset:** anything valuable to protect, such as an account, device or data.
- **Owner:** the person responsible for an action.
- **Review:** checking the plan again, for example every three months.`,
          duration_seconds: 7200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cyb_07_02',
          section_id: 'sec_cyb_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

You've learned the habits that stop most attacks. This lesson sums up the big ideas from every module and gives you ten questions to test yourself before the final test.

![The course in six steps: security basics, protecting accounts, phishing and scams, devices and networks, data and privacy, and security at work.](/lesson-images/cybersecurity/course-map.svg)

#### The big ideas

**Module 1: Security basics.** Protect confidentiality, integrity and availability. A threat can cause harm, a vulnerability is a weakness, and risk is likelihood times impact: fix likely, serious risks first. Most attackers want money and attack automatically. DNS turns names into addresses; HTTPS encrypts the connection. Read the domain just before the first single slash, from the right. The padlock means encrypted, not honest.

**Module 2: Accounts.** Unique passwords everywhere; your email is the master key. Length beats complexity: random-word passphrases. Change passwords when there's a reason. Password managers generate, store and fill passwords only on the real site. Passkeys can't be phished or leaked. MFA stops stolen passwords; authenticator apps beat SMS; passkeys and security keys resist phishing. Never share codes or approve prompts you didn't start. Watch for SIM swaps; save backup codes.

**Module 3: Phishing and scams.** Warning signs: urgency, unusual requests, lookalike senders, mismatched links, too good to be true. AI writes fluent scams. Stop, check, verify through a contact you already have. Confirm bank-detail changes by phone. Protect WhatsApp with two-step verification. Use a family code word against voice cloning. If you sent money, call your bank first; then report.

**Module 4: Devices and networks.** Turn on automatic updates and replace unsupported devices. Avoid cracked software; keep built-in protection on. Follow 3-2-1 backups with one offline copy or version history, and test restores. Secure the router: new admin password, WPA3 or WPA2, firmware updates, guest network. On public Wi-Fi, use mobile data for banking and never ignore certificate warnings. A VPN doesn't stop phishing or malware.

**Module 5: Data and privacy.** Encrypt data in transit, at rest and end to end. Nigeria's NDPA 2023, Kenya's DPA 2019 and the GDPR: collect only what you need, keep it secure, respect rights, report serious breaches generally within 72 hours. Limit extensions and permissions, share less publicly, and use made-up security answers.

**Module 6: Security at work.** Own accounts with MFA, least privilege, updates, backups, trained people and a plan. NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover. Incident response: report, contain, investigate, recover, notify, learn. Don't paste sensitive data into unapproved AI tools. Only test with written permission.

#### Ten questions to test yourself

1. What are the three goals in the CIA triad?
2. What is the real domain in \`paypal.com.account-secure.net/login\`?
3. Why is a long passphrase better than \`Ade1985!\`?
4. Which kinds of MFA are phishing-resistant?
5. What should you do if your phone suddenly loses service?
6. A supplier emails new bank details. What do you do?
7. What does the 3-2-1 backup rule mean?
8. What does a VPN not protect you from?
9. What are the six functions of NIST CSF 2.0?
10. When is it legal to test the security of a system?

*Answers: 1. confidentiality, integrity, availability. 2. \`account-secure.net\`. 3. length makes it much harder to guess, and it's easier to remember. 4. passkeys and security keys. 5. treat it as a possible SIM swap: contact your network from another phone and alert your bank. 6. phone the supplier on a number you already have before paying. 7. three copies, two types of storage, one offsite or offline. 8. phishing, malware and sites you choose to trust. 9. Govern, Identify, Protect, Detect, Respond, Recover. 10. on your own systems, or with written permission.*

#### Final test tips

- The test has **30 questions** and **45 minutes**; you need **70%** to pass.
- Read each question fully; many are short scenarios. Ask yourself: *what would stop this attack?*
- If two answers look right, choose the one that **verifies through a separate channel** or **reduces risk the most**.
- You can retake the test if you don't pass first time.

#### Keep learning

- [AI Security: Prompt Injection, Jailbreaks and Red-Teaming](/courses/ai-security-prompt-injection-and-red-teaming)
- [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection)
- The **Cybersecurity Starter** career path on the [Career paths](/career-paths) page.

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Most attacks are stopped by unique passwords, MFA, verifying requests, updates and backups.
- Verify through a separate channel whenever money, codes or passwords are involved.
- The final test has 30 questions in 45 minutes; 70% passes, and you can retake it.

#### Words to know
- **Defence in depth:** several layers of protection.
- **Phishing-resistant MFA:** passkeys and security keys.
- **3-2-1 backup:** three copies, two types of storage, one offsite or offline.
- **Responsible disclosure:** reporting a weakness privately to the organisation.`,
          duration_seconds: 1500,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
      ],
    },
  ],
};
