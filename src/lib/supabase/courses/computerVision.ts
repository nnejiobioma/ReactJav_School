import type { Course } from '@/types';
import { DEFAULT_INSTRUCTOR_PROFILE } from '../mockData';

/** Computer Vision Essentials. Generated from the course outline; edit the outline and regenerate, or edit here. */
export const COMPUTER_VISION_COURSE: Course = {
  id: 'crs_computer_vision_31',
  instructor_id: 'usr_instructor_001',
  title: 'Computer Vision Essentials',
  slug: 'computer-vision-essentials',
  description: 'Teach computers to see. Work with image data and annotation, build image classifiers with transfer learning, detect and segment objects, use vision foundation models such as CLIP and segmentation models, and apply multimodal language models to images and documents. Then optimise and deploy vision systems, and build them responsibly, with attention to bias, privacy, surveillance law and real-world robustness. Python, PyTorch, torchvision and open-source tools, with free GPU routes. For learners who have completed Deep Learning and Advanced Techniques or have equivalent experience. Ends with an evaluated vision project and a 30-question final test.',
  category: 'AI Foundations',
  track: 'AI Foundations',
  level: 'Advanced',
  outcome_hook: 'Build, evaluate and deploy computer vision systems that work in the real world, and responsibly.',
  duration_weeks: 5,
  weekly_hours: '3–4 hrs/week',
  skills: [
    'Image Data & Annotation',
    'Transfer Learning for Classification',
    'Object Detection',
    'Image Segmentation',
    'CLIP & Vision-Language Models',
    'Optimising & Deploying Vision Models',
    'Responsible Computer Vision',
  ],
  is_now_open: true,
  is_popular: false,
  cohort_date: 'Rolling Admissions',
  price: 54.99,
  thumbnail_url: '/course-covers/computer-vision-essentials.svg',
  is_published: true,
  created_at: '2026-12-20T10:40:00Z',
  enrollments_count: 0,
  average_rating: 0,
  reviews_count: 0,
  final_exam_id: 'cbt_computer_vision_31',
  content_version: 1,
  instructor: DEFAULT_INSTRUCTOR_PROFILE,
  sections: [
    {
      id: 'sec_cve_00',
      course_id: 'crs_computer_vision_31',
      title: 'Getting started',
      position: 1,
      lessons: [
        {
          id: 'les_cve_00_00',
          section_id: 'sec_cve_00',
          title: 'Start here: welcome and course guide',
          type: 'article',
          summary: 'How the course works, what you’ll learn, how quizzes and the final test work, and what you need.',
          implementation_tip: 'Set up PyTorch locally or in a free cloud notebook before Module 1.',
          content: `### Welcome to Computer Vision Essentials

Computer vision lets machines interpret images and video: spotting crop diseases from a phone photo, finding defects on a production line, reading documents, counting wildlife from drones, helping doctors review scans, and powering accessibility tools that describe the world to people who are blind. It's one of the most widely deployed forms of AI, and one of the most sensitive, because cameras see people.

This course takes you from image data to deployed, evaluated vision systems. You'll train your own models where that's best, use powerful pretrained and foundation models where they're better, and learn to judge which is which.

> **About the tools named in this course.** ReactJav AI Academy is independent. We name apps and services only as examples, so you can see what a type of tool looks like. We are **not affiliated with, sponsored by or paid by** any of them, and naming one is not a recommendation over the others. Product names belong to their owners.

#### 1. What you'll be able to do by the end

- Explain how images are represented and the main computer vision tasks.
- Prepare, annotate, split and augment image datasets without data leakage.
- Build image classifiers with transfer learning, and evaluate them properly, including checking what they've really learned.
- Use and fine-tune object detection and segmentation models, and measure them with IoU and mAP.
- Use vision foundation models: CLIP for zero-shot classification and search, promptable segmentation, and multimodal language models for description and extraction.
- Optimise, export and deploy vision models to servers and edge devices, and monitor them.
- Build vision systems responsibly: bias testing, privacy and biometric law, surveillance limits and real-world robustness.

#### 2. The course at a glance

| | |
|---|---|
| **Level** | Advanced. Requires Python, PyTorch basics and neural network fundamentals |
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

**Models change fast; principles don't.** New detection and segmentation models appear every few months. The course teaches the tasks, metrics, data practices and trade-offs that let you evaluate any new model, and points to official pages for the current versions.

#### How the course works

The course is **self-paced and fully online**. Every reading lesson has the same layout: a short summary, the main lesson, a **Your turn** activity, and links to official pages. Below each lesson you'll find tabs for **Notes** (key points and "Words to know"), **your own study notes**, and **Q&A**.

When you finish a reading lesson, click **Mark complete**. Quizzes are marked complete automatically when you pass.

**A running example.** You'll follow *Wanjiru*, a machine learning engineer at a made-up agricultural technology start-up in Nairobi, Kenya. Her team builds a phone app that helps smallholder farmers in East Africa identify maize leaf diseases from a photo, often with weak internet. Later, a packing-house partner in Chile asks the team to count and grade avocados on a conveyor belt from video. Both projects must work in real conditions: bad light, cheap phones, dusty lenses, and farmers who need advice they can trust.

#### 3. Module by module

| Module | What you'll learn | Time |
|---|---|---|
| **Getting started** | This guide and a starting quiz | About 20 minutes |
| **1. Images and data** | How computers see and the vision tasks; working with image data | About 2 hours |
| **2. Image classification** | Transfer learning; training well and evaluating | About 2 hours 30 minutes |
| **3. Detection and segmentation** | Object detection; segmentation | About 2 hours 30 minutes |
| **4. Foundation models** | CLIP and zero-shot vision; multimodal language models | About 2 hours |
| **5. Deployment** | Optimising and exporting; building vision applications | About 2 hours 15 minutes |
| **6. Responsible vision** | Bias, privacy and surveillance; robustness and real-world evaluation | About 2 hours |
| **7. Capstone and final test** | An evaluated vision project, then revision | About 3 hours |

#### 4. A suggested study plan

| Week | Study and practice | About |
|---|---|---|
| **Week 1** | This guide, the starting quiz, Module 1 | 2 to 3 hours |
| **Week 2** | Modules 2 and 3 | 5 hours |
| **Week 3** | Module 4 | 2 to 3 hours |
| **Week 4** | Modules 5 and 6 | 4 to 5 hours |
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

- **Python 3.11 or later, PyTorch and torchvision.** Install with uv or pip following PyTorch's official instructions for your system.
- **A GPU helps** for training. If you don't have one, the **Free route** uses free cloud notebooks (such as Google Colab or Kaggle Notebooks), which offer limited free GPU time.
- **Datasets:** public datasets with clear licences (the course suggests some), or your own photos.
- **An AI API key** (optional, Module 4 only) for multimodal language model examples; every activity has a free alternative using open models.
- Some tools charge for extra features. Every activity in this course has a **Free route** that uses free tools or free plans, and you can pass the course using only free routes.

#### 6. Before you start

This course assumes you can train a simple neural network in PyTorch and understand convolutions, loss functions and optimisers. If not, take first:

- [Deep Learning and Advanced Techniques](/courses/deep-learning-and-advanced-techniques): neural networks, CNNs, transformers and efficient models.
- [Machine Learning Essentials](/courses/machine-learning-essentials): evaluation, overfitting and data splits.
- [Python 3: Advanced](/courses/python-3-advanced): if your Python needs strengthening.

#### Getting help

- **Questions about a lesson:** use the **Q&A** tab under the lesson.
- **Problems with a tool** (an account, billing, a bug): use that tool's official help centre, linked in the lessons.
- **Problems with your ReactJav account, access or payment:** use our **Contact** page.

**A note on privacy:** never paste passwords, bank details, or other people's private information into an AI tool or into a lesson's Q&A.

You're ready to begin. Start with the **starting quiz**. Enjoy the course!`,
          lecture_notes: `#### Key points
- Advanced; requires PyTorch and neural network basics (see Deep Learning and Advanced Techniques).
- Getting started plus 7 modules, 14 reading lessons and 6 module quizzes, about 16 hours in total.
- Free GPU notebooks and open models make every activity free.
- Module quizzes: 5 questions, 70% to pass. Final test: 30 questions, 45 minutes, 70% (21 correct).

#### Your checklist
- Set up PyTorch locally or in a free cloud notebook.
- Choose a project idea and a dataset with a clear licence.
- Work through the modules, then build and evaluate your own vision system in the capstone.`,
          duration_seconds: 720,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cve_00_01',
          section_id: 'sec_cve_00',
          title: 'Starting quiz: what do you already know?',
          type: 'quiz',
          summary: 'A short, ungraded quiz to show what you already know. Choose “I’m not sure” if you don’t know.',
          duration_seconds: 480,
          position: 2,
          is_free_preview: true,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_pre_1',
              lesson_id: 'les_cve_00_01',
              question: 'What is the difference between image classification and object detection?',
              options: [
                'Detection only works on black-and-white images',
                'Classification draws boxes; detection gives one label',
                'Classification labels the whole image; detection finds and boxes each object',
                'They are two names for the same task',
                'I’m not sure',
              ],
              position: 1,
            },
            {
              id: 'q_cve_pre_2',
              lesson_id: 'les_cve_00_01',
              question: 'What is transfer learning?',
              options: [
                'Starting from a model pretrained on a large dataset and adapting it to your task',
                'Training a model from random weights on every project',
                'Copying images from one folder to another',
                'Moving a model between two computers',
                'I’m not sure',
              ],
              position: 2,
            },
            {
              id: 'q_cve_pre_3',
              lesson_id: 'les_cve_00_01',
              question: 'What does IoU (intersection over union) measure?',
              options: [
                'How many images are in a dataset',
                'The brightness of an image',
                'How much a predicted box or mask overlaps the true one',
                'The speed of a model',
                'I’m not sure',
              ],
              position: 3,
            },
            {
              id: 'q_cve_pre_4',
              lesson_id: 'les_cve_00_01',
              question: 'What can a CLIP-style model do without task-specific training?',
              options: [
                'Classify images against text labels you write (zero-shot)',
                'Train itself on your private photos automatically',
                'Draw bounding boxes with perfect accuracy',
                'Run without any computer',
                'I’m not sure',
              ],
              position: 4,
            },
            {
              id: 'q_cve_pre_5',
              lesson_id: 'les_cve_00_01',
              question: 'Why might a model trained on studio photos fail on farmers’ phone photos?',
              options: [
                'Because farmers’ phones use a different alphabet',
                'The real images differ in light, background and quality (distribution shift)',
                'Because phones can’t take photos of plants',
                'Because models only work on sunny days',
                'I’m not sure',
              ],
              position: 5,
            },
            {
              id: 'q_cve_pre_6',
              lesson_id: 'les_cve_00_01',
              question: 'Why is data augmentation used in training?',
              options: [
                'To make the dataset smaller',
                'To replace the need for labels',
                'To make training slower on purpose',
                'To expose the model to realistic variations and reduce overfitting',
                'I’m not sure',
              ],
              position: 6,
            },
            {
              id: 'q_cve_pre_7',
              lesson_id: 'les_cve_00_01',
              question: 'What does exporting a model to ONNX allow?',
              options: [
                'Training it with no data',
                'Running it with optimised runtimes on many platforms',
                'Turning it into a photograph',
                'Making it more accurate automatically',
                'I’m not sure',
              ],
              position: 7,
            },
            {
              id: 'q_cve_pre_8',
              lesson_id: 'les_cve_00_01',
              question: 'Under the EU AI Act, which vision use is prohibited (with narrow exceptions)?',
              options: [
                'Reading text from a scanned invoice',
                'Detecting defects on a factory line',
                'Counting fruit on a conveyor belt',
                'Emotion recognition in workplaces and schools',
                'I’m not sure',
              ],
              position: 8,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_01',
      course_id: 'crs_computer_vision_31',
      title: 'Module 1: Images and data',
      position: 2,
      lessons: [
        {
          id: 'les_cve_01_01',
          section_id: 'sec_cve_01',
          title: '1.1 How computers see, and the vision tasks',
          type: 'article',
          summary: 'Images as tensors, the main vision tasks, four ways to solve a vision problem and choosing well.',
          implementation_tip: 'Define the exact output and the cost of each error before choosing a model.',
          content: `### How computers see, and the vision tasks

Before choosing a model, be clear about what an image is to a computer, and exactly which task you're solving. Many vision projects go wrong by solving the wrong task.

#### 1. Images as numbers

A digital colour image is a grid of **pixels**, each with values for **channels**, usually red, green and blue. In PyTorch an image is a tensor of shape **(channels, height, width)**, for example **(3, 224, 224)**, and a batch adds a first dimension: **(batch, 3, 224, 224)**. Values are integers from 0 to 255 when loaded, and usually converted to floats and **normalised** before going into a model.

Watch out for two common traps:

- **Channel order:** OpenCV loads images as **BGR**, not RGB. Feeding BGR to a model trained on RGB quietly lowers accuracy.
- **Orientation:** phone photos store rotation in metadata (EXIF). Some loaders ignore it, so images arrive sideways.

#### 2. The main tasks

| Task | Output | Example |
|---|---|---|
| **Classification** | One label (or several) for the whole image | "Maize leaf: northern leaf blight" |
| **Object detection** | A box, label and confidence for each object | Every avocado on the belt, boxed |
| **Semantic segmentation** | A class for every pixel | Which pixels are diseased leaf tissue |
| **Instance segmentation** | A separate mask for each object | Each avocado's exact outline |
| **Keypoints / pose** | Positions of specific points | Joints of a person; corners of a document |
| **Tracking** | Identities of objects across video frames | Counting each avocado once as it passes |
| **OCR and document understanding** | Text and structure | Reading a label or an invoice |
| **Image-text tasks** | Descriptions, answers, matches | "Describe this photo"; image search by text |

#### 3. Four ways to solve a vision problem

1. **Classical computer vision** (thresholds, edges, colour rules with libraries such as OpenCV): fast and simple for controlled settings (fixed camera, fixed lighting).
2. **Train or fine-tune your own model:** best accuracy and speed for a specific, well-defined task with enough labelled data.
3. **Use a pretrained model as-is:** when an existing model already covers your classes (for example, common objects).
4. **Use a foundation model** (zero-shot image-text models, promptable segmentation, multimodal language models): quick to start, flexible, often no training data needed; may be slower, costlier per image, and less precise on specialised tasks.

Real systems often combine them: a foundation model to bootstrap labels, a small fine-tuned model in production.

#### 4. Choosing well: questions to ask

- **What exactly must the output be?** A yes/no, a count, a location, an outline?
- **What does an error cost?** Missing a disease (false negative) vs. a false alarm (false positive).
- **Where will it run?** A phone offline, a factory computer, or a cloud server?
- **How fast?** Real time (video) or seconds per image?
- **How much labelled data** do you have or could you create?
- **Who appears in the images,** and what privacy and legal rules apply (Module 6)?

> **Changes often (last checked December 2026).** New vision models and libraries appear constantly; the task definitions in this lesson stay stable. For the current details, see [the torchvision models documentation](https://docs.pytorch.org/vision/stable/models.html).

#### 5. Wanjiru's task decision

The farmers' app could be framed as classification (which disease?) or segmentation (where on the leaf, and how much?). Agronomists say the treatment depends on the disease and roughly how severe it is. Wanjiru starts with **classification** of five common conditions plus "healthy" and "not a maize leaf", which is simpler to label and to run on a phone, and plans severity estimation later. The avocado project clearly needs **detection plus tracking**, to count each fruit once.

#### Your turn

1. Load an image in Python with PIL and with OpenCV. Print the shapes and check the channel order.
2. Choose a vision problem for your capstone. Write down the exact output needed, the cost of each kind of error, where it will run, and how fast.
3. Decide which task type and which of the four approaches fits best, with a short justification.

> **Free route:** use a free cloud notebook (Google Colab or Kaggle) with Python, PIL and OpenCV preinstalled.

#### Official pages to bookmark

- [torchvision documentation](https://docs.pytorch.org/vision/stable/)
- [OpenCV documentation](https://docs.opencv.org/4.x/)
- [Google Colab](https://colab.research.google.com): free notebooks with limited GPU time
- [Kaggle Notebooks](https://www.kaggle.com/code): free notebooks with limited GPU time`,
          lecture_notes: `#### Key points
- Images are tensors (channels, height, width); normalise before models; beware BGR vs RGB and EXIF rotation.
- Tasks: classification, detection, semantic and instance segmentation, keypoints, tracking, OCR, image-text.
- Approaches: classical CV, train or fine-tune, pretrained as-is, foundation models; often combined.
- Choose by output, error costs, where it runs, speed, data and legal context.

#### Words to know
- **Pixel and channel:** a point in an image, and one colour component of it.
- **Tensor:** a multi-dimensional array.
- **Semantic segmentation:** labelling every pixel with a class.
- **Instance segmentation:** a separate mask for each object.`,
          duration_seconds: 3000,
          position: 1,
          is_free_preview: true,
          is_completed: false,
        },
        {
          id: 'les_cve_01_02',
          section_id: 'sec_cve_01',
          title: '1.2 Working with image data',
          type: 'article',
          summary: 'Collecting, labelling, splitting without leakage, transforms and augmentation, and class imbalance.',
          implementation_tip: 'Split by group (object, site, video), not by image.',
          content: `### Working with image data

In computer vision, data decisions usually matter more than model choice. Most failures trace back to how images were collected, labelled, split or transformed.

#### 1. Collecting images

Collect images that look like **deployment**: the same devices, lighting, angles, distances, backgrounds and seasons. For Wanjiru, that means photos from cheap phones in fields at different times of day, not only clean images from a lab. Record **metadata** (device, location, date, who collected it) to help with splitting and analysis later.

Check the **licence** of every public dataset, and get **consent** where images show people or private property.

#### 2. Labelling

- Write **annotation guidelines** with examples of each class and of hard cases (two diseases at once; blurry images; partly visible objects).
- Use a labelling tool: open-source tools such as CVAT and Label Studio support classes, boxes, polygons and masks.
- **Measure agreement:** have two people label a sample independently. Low agreement means the guidelines (or the classes) need work.
- Involve **domain experts** for specialist labels (agronomists, doctors, engineers).
- Foundation models can **pre-label** to speed things up (Module 4); humans must review.

#### 3. Splitting without leakage

**Leakage** happens when near-identical information appears in both training and test sets, so test scores look better than reality. Common causes in vision:

- Several photos of the **same leaf, patient or object** in different splits.
- **Frames from the same video** split randomly.
- Images from the **same field or camera** on both sides when you want to know how the model generalises to new ones.

Split by **group** (leaf, patient, video, field, camera), not by individual image, and keep the test set untouched until final evaluation.

#### 4. Transforms and augmentation

Preprocessing makes images consistent; **augmentation** adds realistic variation during training:

\`\`\`python
import torch
from torchvision.transforms import v2

train_tf = v2.Compose([
    v2.RandomResizedCrop(224, scale=(0.7, 1.0)),
    v2.RandomHorizontalFlip(),
    v2.ColorJitter(brightness=0.3, contrast=0.3, saturation=0.2),
    v2.ToImage(),
    v2.ToDtype(torch.float32, scale=True),
    v2.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
])
\`\`\`

Choose augmentations that match **real variation**, and avoid ones that change meaning: flipping text, or flipping left/right when the side matters (some medical images). For detection and segmentation, transforms must move **boxes and masks** with the image; torchvision's v2 transforms handle this.

#### 5. Class imbalance

Real data is often imbalanced: healthy leaves vastly outnumber rare diseases. Options: collect more of the rare classes, weight the loss by class, oversample rare classes, and, most importantly, **evaluate per class** (Module 2), because overall accuracy hides poor results on rare classes.

> **Changes often (last checked December 2026).** Labelling tools and dataset hosting platforms change their features and free plans over time. For the current details, see [the torchvision transforms documentation](https://docs.pytorch.org/vision/stable/transforms.html).

#### 6. Wanjiru's dataset

Wanjiru's team collects 14,000 photos with farmers and extension workers in Kenya, Uganda and Tanzania, using six phone models. Two agronomists label a sample of 500 independently; they agree on 88%, and disagree mostly between two similar diseases, so the guidelines get clearer photos and descriptions for those. The data is split **by farm**, so the test set contains only farms the model has never seen.

#### Your turn

1. Choose a dataset with a clear licence (or collect your own photos), with at least three classes.
2. Write one page of annotation guidelines, including two hard cases.
3. Split the data by group to avoid leakage, and explain your grouping.
4. Build training and evaluation transforms, and display a grid of augmented images to check they look realistic.

> **Free route:** use public datasets with open licences (for example, the Oxford-IIIT Pet dataset) and open-source labelling tools.

#### Official pages to bookmark

- [torchvision: transforms v2](https://docs.pytorch.org/vision/stable/transforms.html)
- [CVAT (open-source annotation)](https://www.cvat.ai)
- [Label Studio (open-source annotation)](https://labelstud.io)
- [Oxford-IIIT Pet dataset](https://www.robots.ox.ac.uk/~vgg/data/pets/): a small public dataset for practice
- [Datasheets for Datasets (paper)](https://arxiv.org/abs/1803.09010)`,
          lecture_notes: `#### Key points
- Collect data that looks like deployment; record metadata; check licences and consent.
- Labelling: guidelines with hard cases, good tools, agreement checks, domain experts, reviewed pre-labels.
- Split by group (object, patient, video, site) to prevent leakage; keep the test set untouched.
- Augment with realistic variations; avoid meaning-changing transforms; move boxes and masks with images.
- Handle imbalance and evaluate per class.

#### Words to know
- **Annotation guidelines:** rules telling labellers how to label.
- **Inter-annotator agreement:** how often independent labellers agree.
- **Data leakage:** information from the test set leaking into training.
- **Augmentation:** random, realistic changes to training images.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_01_03',
          section_id: 'sec_cve_01',
          title: '1.3 Module 1 quiz',
          type: 'quiz',
          summary: 'Check your understanding of images, tasks and data.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_01',
              lesson_id: 'les_cve_01_03',
              question: 'A model trained on RGB images gets images loaded with OpenCV unchanged. What is the likely problem?',
              options: [
                'OpenCV always loads images upside down',
                'OpenCV images can’t be converted to tensors',
                'OpenCV removes the green channel',
                'OpenCV loads images in BGR order, so the colours are swapped',
              ],
              position: 1,
            },
            {
              id: 'q_cve_02',
              lesson_id: 'les_cve_01_03',
              question: 'Which task gives a separate mask for each individual object?',
              options: [
                'Instance segmentation',
                'Semantic segmentation',
                'Image classification',
                'Optical character recognition',
              ],
              position: 2,
            },
            {
              id: 'q_cve_03',
              lesson_id: 'les_cve_01_03',
              question: 'When is classical computer vision (rules, thresholds) a good choice?',
              options: [
                'Only for medical images',
                'In controlled settings with fixed cameras and lighting',
                'Never, because it is always worse than deep learning',
                'Whenever images come from many different phones outdoors',
              ],
              position: 3,
            },
            {
              id: 'q_cve_04',
              lesson_id: 'les_cve_01_03',
              question: 'Several photos of the same leaf are split across training and test sets. What is the problem?',
              options: [
                'The model will train more slowly than expected',
                'The test set becomes too small to use',
                'Data leakage makes test results look better than reality',
                'The leaf photos will lose their colour',
              ],
              position: 4,
            },
            {
              id: 'q_cve_05',
              lesson_id: 'les_cve_01_03',
              question: 'Which augmentation could change an image’s meaning?',
              options: [
                'A small random crop',
                'Slightly changing brightness',
                'Mild colour jitter',
                'Flipping an image that contains text',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_02',
      course_id: 'crs_computer_vision_31',
      title: 'Module 2: Image classification',
      position: 3,
      lessons: [
        {
          id: 'les_cve_02_01',
          section_id: 'sec_cve_02',
          title: '2.1 Image classification with transfer learning',
          type: 'article',
          summary: 'Backbones, feature extraction and fine-tuning, a transfer-learning classifier and choosing model size.',
          implementation_tip: 'Use the preprocessing that comes with the pretrained weights.',
          content: `### Image classification with transfer learning

Training a vision model from scratch needs huge datasets and compute. **Transfer learning** starts from a model pretrained on millions of images, so a few thousand of your own can give excellent results.

#### 1. Backbones, briefly

A classification model has a **backbone** that turns an image into features, and a **head** that turns features into class scores. Common backbones:

- **Convolutional networks (CNNs)** such as ResNet and EfficientNet: efficient, robust, great on small data.
- **Vision transformers (ViTs)**: split images into patches and use attention; strong with large data or good pretraining.
- **Mobile-friendly models** such as MobileNet: small and fast for phones.

[Deep Learning and Advanced Techniques](/courses/deep-learning-and-advanced-techniques) explains how these work inside. Here you'll use them.

#### 2. Two strategies

| Strategy | What you train | When |
|---|---|---|
| **Feature extraction** | Only a new head; the backbone is frozen | Small datasets; quick baseline |
| **Fine-tuning** | The head first, then some or all backbone layers, at a lower learning rate | More data; images unlike the pretraining data |

#### 3. A transfer-learning classifier

\`\`\`python
import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision import datasets
from torchvision.models import resnet50, ResNet50_Weights

device = "cuda" if torch.cuda.is_available() else "cpu"
weights = ResNet50_Weights.DEFAULT
eval_tf = weights.transforms()          # the preprocessing the weights expect

train_ds = datasets.ImageFolder("data/train", transform=train_tf)   # from lesson 1.2
val_ds = datasets.ImageFolder("data/val", transform=eval_tf)
train_dl = DataLoader(train_ds, batch_size=32, shuffle=True, num_workers=2)
val_dl = DataLoader(val_ds, batch_size=64, num_workers=2)

model = resnet50(weights=weights)
for p in model.parameters():
    p.requires_grad = False                                   # freeze the backbone
model.fc = nn.Linear(model.fc.in_features, len(train_ds.classes))   # new, trainable head
model = model.to(device)

opt = torch.optim.AdamW(model.fc.parameters(), lr=1e-3)
loss_fn = nn.CrossEntropyLoss()

for epoch in range(5):
    model.train()
    for x, y in train_dl:
        x, y = x.to(device), y.to(device)
        opt.zero_grad()
        loss = loss_fn(model(x), y)
        loss.backward()
        opt.step()

    model.eval()
    correct = total = 0
    with torch.no_grad():
        for x, y in val_dl:
            pred = model(x.to(device)).argmax(dim=1).cpu()
            correct += (pred == y).sum().item()
            total += len(y)
    print(f"epoch {epoch}: validation accuracy {correct / total:.3f}")
\`\`\`

**ImageFolder** expects one subfolder per class. Note that the evaluation transform comes from the weights, so preprocessing matches what the backbone was trained with.

#### 4. Fine-tuning further

After the head has trained, **unfreeze** the last block (or the whole backbone) and continue with a **smaller learning rate** (for example, ten times lower) so pretrained features are adjusted, not destroyed. Watch validation results: if they fall while training results rise, you're overfitting.

#### 5. Choosing a model size

Bigger models are usually more accurate and always slower. For Wanjiru's offline phone app, a small mobile model that's slightly less accurate but runs in a fraction of a second on a cheap phone is the right choice; she uses a large model as a "teacher" during development to check what's achievable.

> **Changes often (last checked December 2026).** torchvision’s model list, weights and recommended APIs are updated with each release. For the current details, see [the torchvision models documentation](https://docs.pytorch.org/vision/stable/models.html).

#### 6. Wanjiru's first classifier

A frozen ResNet-50 with a new head reaches 86% validation accuracy in ten minutes on a free cloud GPU. Fine-tuning the last block raises it to 92%. A MobileNet fine-tuned the same way reaches 90% and runs on a three-year-old phone in 120 milliseconds. She chooses MobileNet for the app.

#### Your turn

1. Train a feature-extraction classifier on your dataset with a pretrained backbone.
2. Unfreeze some backbone layers and fine-tune with a lower learning rate. Compare validation accuracy.
3. Try a smaller, mobile-friendly backbone and compare accuracy and inference time.

> **Free route:** train in a free cloud notebook with a GPU; small datasets train in minutes.

#### Official pages to bookmark

- [PyTorch tutorial: transfer learning for computer vision](https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html)
- [torchvision: models and pretrained weights](https://docs.pytorch.org/vision/stable/models.html)
- [Deep Learning and Advanced Techniques (ReactJav)](/courses/deep-learning-and-advanced-techniques)`,
          lecture_notes: `#### Key points
- Backbone (features) plus head (classes); CNNs, vision transformers and mobile models.
- Feature extraction trains only a new head; fine-tuning also adjusts backbone layers at a lower learning rate.
- Use the preprocessing that matches the pretrained weights.
- Watch validation results for overfitting.
- Choose model size for where it runs.

#### Words to know
- **Transfer learning:** adapting a pretrained model to a new task.
- **Backbone:** the part of a model that extracts features.
- **Head:** the final layers that produce task outputs.
- **Freezing:** stopping layers from updating during training.`,
          duration_seconds: 4200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_02_02',
          section_id: 'sec_cve_02',
          title: '2.2 Training well and evaluating classifiers',
          type: 'article',
          summary: 'Training practices, per-class metrics, calibration and “not sure”, shortcut learning and the test set.',
          implementation_tip: 'Look at what the model looks at, not just its score.',
          content: `### Training well and evaluating classifiers

A single accuracy number hides most of what matters. This lesson covers how to train efficiently and how to find out what your model has really learned.

#### 1. Training practices

- **Learning rate** is the most important setting; try a few values or a learning-rate finder, and use a schedule that lowers it over time.
- **Early stopping:** keep the checkpoint with the best validation score.
- **Mixed precision** training speeds up training on modern GPUs with little effort.
- **Reproducibility:** set random seeds, record versions, data splits and settings (see experiment tracking in [Deploying AI Apps to the Cloud](/courses/deploying-ai-apps-to-the-cloud-mlops-basics)).

#### 2. Metrics beyond accuracy

| Metric | Answers |
|---|---|
| **Per-class precision** | When the model says "rust", how often is it right? |
| **Per-class recall** | Of all real rust cases, how many did the model find? |
| **F1** | A balance of precision and recall |
| **Confusion matrix** | Which classes are confused with which |
| **Calibration** | Do 90%-confidence predictions turn out right about 90% of the time? |

Choose the metric from the **cost of errors**. For a disease that destroys a harvest if untreated, recall matters most; for an expensive treatment, precision matters too.

#### 3. Calibration and "I'm not sure"

Neural networks are often **over-confident**. Check calibration on validation data, and apply simple fixes such as temperature scaling. Then use confidence: below a threshold, the app should say "not sure; please take another photo or ask an extension worker" rather than guess. Include an **"other / not a maize leaf"** class, because users will photograph everything.

#### 4. What has the model really learned?

Models find **shortcuts**: features that correlate with labels in the training data but aren't the real signal. Known examples include models that detected hospital-specific markings on X-rays rather than disease, and classifiers that recognised snowy backgrounds rather than the animal. To catch shortcuts:

- **Look at errors:** review misclassified images by hand, in groups.
- **Use explanation maps** such as Grad-CAM, which highlight the image regions that most influenced a prediction. If the model "looks" at the background, be suspicious.
- **Test on new conditions:** new devices, places and seasons (Module 6).
- **Slice results** by metadata: device, region, lighting, time.

#### 5. The test set, once

Use validation data for all decisions. Evaluate on the **test set once**, at the end, and report that number. If you tune on the test set, it stops being a fair estimate.

> **Changes often (last checked December 2026).** Explanation libraries and training utilities change quickly; Grad-CAM-style methods remain widely used. For the current details, see [the original Grad-CAM paper](https://arxiv.org/abs/1610.02391).

#### 6. Wanjiru's surprise

Grad-CAM maps show that for one disease the model focuses on a blue sheet that one extension worker placed behind leaves when photographing. Most photos of that disease came from that worker. She collects more varied photos of that disease and adds background-replacement augmentation. Per-class recall for that disease on new farms rises from 61% to 85%. A confidence threshold of 0.7 sends 8% of photos to "not sure", but cuts wrong advice by more than half.

#### Your turn

1. Compute per-class precision, recall and F1, and a confusion matrix, for your classifier.
2. Check calibration with a simple reliability table (predicted confidence bands vs actual accuracy).
3. Generate explanation maps for ten correct and ten wrong predictions. Do you see any shortcuts?
4. Choose a confidence threshold for "not sure" and report its effect on errors and coverage.

> **Free route:** scikit-learn provides metrics and confusion matrices; open-source Grad-CAM implementations run in free notebooks.

#### Official pages to bookmark

- [scikit-learn: classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html)
- [scikit-learn: probability calibration](https://scikit-learn.org/stable/modules/calibration.html)
- [Grad-CAM paper](https://arxiv.org/abs/1610.02391)
- [PyTorch: automatic mixed precision](https://docs.pytorch.org/docs/stable/amp.html)`,
          lecture_notes: `#### Key points
- Tune the learning rate, use early stopping and mixed precision, and record everything.
- Per-class precision, recall, F1, confusion matrices and calibration; choose metrics from error costs.
- Calibrate, add a "not sure" threshold and an "other" class.
- Hunt for shortcuts: review errors, explanation maps, new conditions, metadata slices.
- Evaluate on the test set once.

#### Words to know
- **Confusion matrix:** a table of true vs predicted classes.
- **Calibration:** whether confidence matches real accuracy.
- **Shortcut learning:** relying on spurious features that correlate with labels.
- **Grad-CAM:** a method that highlights image regions influencing a prediction.`,
          duration_seconds: 3900,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_02_03',
          section_id: 'sec_cve_02',
          title: '2.3 Module 2 quiz',
          type: 'quiz',
          summary: 'Check your understanding of image classification.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_06',
              lesson_id: 'les_cve_02_03',
              question: 'What is trained in feature extraction?',
              options: [
                'Only a new head, with the pretrained backbone frozen',
                'Nothing; the model is used unchanged',
                'Every layer, starting from random weights',
                'Only the backbone, with no head',
              ],
              position: 1,
            },
            {
              id: 'q_cve_07',
              lesson_id: 'les_cve_02_03',
              question: 'Why use a lower learning rate when fine-tuning backbone layers?',
              options: [
                'To skip validation',
                'Because higher learning rates are not allowed in PyTorch',
                'To adjust pretrained features without destroying them',
                'To make the model larger',
              ],
              position: 2,
            },
            {
              id: 'q_cve_08',
              lesson_id: 'les_cve_02_03',
              question: 'A rare disease has 95% precision but 40% recall. What does this mean?',
              options: [
                'The model finds almost every real case of the disease',
                'The model is calibrated perfectly',
                'The disease is common in the data',
                'When the model predicts it, it’s usually right, but it misses most real cases',
              ],
              position: 3,
            },
            {
              id: 'q_cve_09',
              lesson_id: 'les_cve_02_03',
              question: 'Explanation maps show a model focusing on a background sheet. What is likely?',
              options: [
                'Grad-CAM is broken',
                'Shortcut learning from a spurious correlation in the training data',
                'The images are too high-resolution',
                'The model is working exactly as intended',
              ],
              position: 4,
            },
            {
              id: 'q_cve_10',
              lesson_id: 'les_cve_02_03',
              question: 'Why should the test set be used only once, at the end?',
              options: [
                'Because it is too large to load twice',
                'Because the model forgets it',
                'Because test images are deleted after use',
                'Tuning on it makes it an unfair estimate of real performance',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_03',
      course_id: 'crs_computer_vision_31',
      title: 'Module 3: Detection and segmentation',
      position: 4,
      lessons: [
        {
          id: 'les_cve_03_01',
          section_id: 'sec_cve_03',
          title: '3.1 Object detection',
          type: 'article',
          summary: 'Boxes, NMS and IoU, detector families, pretrained and fine-tuned detectors, licences, mAP and small objects.',
          implementation_tip: 'Report a task metric (such as count error) alongside mAP.',
          content: `### Object detection

Detection answers "what is where?": a **bounding box**, **class** and **confidence** for every object. It powers counting, tracking, safety systems and many more applications.

#### 1. Key ideas

- **Bounding box:** usually (x1, y1, x2, y2) corners, or centre, width and height, depending on the format.
- **Confidence threshold:** predictions below it are discarded.
- **Non-maximum suppression (NMS):** removes duplicate boxes for the same object, keeping the most confident.
- **IoU (intersection over union):** overlap between two boxes, from 0 (none) to 1 (identical).

\`\`\`python
def iou(a, b):
    """Boxes as (x1, y1, x2, y2)."""
    ix1, iy1 = max(a[0], b[0]), max(a[1], b[1])
    ix2, iy2 = min(a[2], b[2]), min(a[3], b[3])
    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)
    area_a = (a[2] - a[0]) * (a[3] - a[1])
    area_b = (b[2] - b[0]) * (b[3] - b[1])
    return inter / (area_a + area_b - inter)
\`\`\`

#### 2. Families of detectors

| Family | Idea | Trade-off |
|---|---|---|
| **Two-stage** (such as Faster R-CNN) | Propose regions, then classify them | Accurate; slower |
| **One-stage** (such as the YOLO family) | Predict boxes and classes in one pass | Fast, real-time; very widely used |
| **Transformer-based** (such as DETR variants) | Predict a set of objects directly, without NMS | Elegant; modern variants are fast and accurate |
| **Open-vocabulary** | Detect objects described in text, even unseen classes | Flexible; less precise on specialised classes (Module 4) |

#### 3. Using a pretrained detector

\`\`\`python
import torch
from torchvision.io import decode_image
from torchvision.models.detection import (
    fasterrcnn_resnet50_fpn_v2, FasterRCNN_ResNet50_FPN_V2_Weights)

weights = FasterRCNN_ResNet50_FPN_V2_Weights.DEFAULT
model = fasterrcnn_resnet50_fpn_v2(weights=weights, box_score_thresh=0.6).eval()

img = decode_image("market.jpg")
with torch.no_grad():
    pred = model([weights.transforms()(img)])[0]

names = weights.meta["categories"]
for label, score, box in zip(pred["labels"], pred["scores"], pred["boxes"]):
    print(names[label], round(score.item(), 2), [round(v) for v in box.tolist()])
\`\`\`

This model knows the 80-odd common object categories of the COCO dataset. For your own classes, you **fine-tune** on labelled boxes.

#### 4. Fine-tuning on your own objects

1. **Label boxes** consistently (tight boxes; rules for partly hidden and cut-off objects).
2. **Export** in the format your training code expects; common ones are **COCO JSON** and **YOLO text files** (one line per box, normalised coordinates).
3. **Fine-tune** from pretrained weights, using torchvision's detection tutorial or a detection library.
4. **Evaluate** with mAP (below), and look at errors visually.

Check **licences**: some popular detection libraries and model weights use licences (such as AGPL) with obligations for commercial use; some offer commercial licences. Read them before building a product.

#### 5. Measuring detectors: mAP

A prediction counts as correct if its class matches and its IoU with a true box is above a threshold (often 0.5). **Average precision (AP)** summarises the precision-recall curve for one class; **mAP** averages AP over classes, and often over several IoU thresholds (0.5 to 0.95). Also report what matters for the use case: for counting, the **count error**; for safety, **recall** at the chosen threshold.

#### 6. Small, crowded and moving objects

Small objects need higher input resolution or tiling (splitting a large image into overlapping tiles). Crowded scenes need careful NMS settings. Video adds **tracking**, which links detections across frames so each object is counted once.

> **Changes often (last checked December 2026).** Detection model families and libraries evolve rapidly, and licences differ between them. For the current details, see [torchvision’s object detection fine-tuning tutorial](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html).

#### 7. Wanjiru counts avocados

For the Chilean packing house, Wanjiru labels 1,800 frames of conveyor video with boxes for "avocado" and "damaged avocado". A fine-tuned one-stage detector reaches mAP@0.5 of 0.91. Combined with a tracker, it counts within 1.5% of hand counts. Damaged fruit recall is lower (0.78), so the system flags uncertain fruit for a human grader instead of rejecting it automatically.

#### Your turn

1. Run a pretrained detector on five of your own photos and inspect the results.
2. Implement IoU and test it on three pairs of boxes you draw.
3. Label at least 100 images with boxes for one or two custom classes and fine-tune a detector (in a free notebook).
4. Report mAP@0.5 and one task-specific metric, and look at ten errors.

> **Free route:** fine-tune a small detector in a free cloud notebook using torchvision’s tutorial, with boxes labelled in an open-source tool.

#### Official pages to bookmark

- [torchvision: object detection fine-tuning tutorial](https://docs.pytorch.org/tutorials/intermediate/torchvision_tutorial.html)
- [torchvision: detection models](https://docs.pytorch.org/vision/stable/models.html#object-detection-instance-segmentation-and-person-keypoint-detection)
- [COCO dataset and format](https://cocodataset.org)
- [Ultralytics documentation (an example detection library)](https://docs.ultralytics.com): check its licence terms`,
          lecture_notes: `#### Key points
- Detection outputs boxes, classes and confidences; NMS removes duplicates; IoU measures overlap.
- Families: two-stage, one-stage, transformer-based, open-vocabulary.
- Pretrained detectors know common classes; fine-tune on consistently labelled boxes for your own.
- Check library and weight licences for commercial use.
- Evaluate with mAP plus task-specific metrics; handle small, crowded and moving objects with resolution, tiling, NMS tuning and tracking.

#### Words to know
- **Bounding box:** a rectangle around an object.
- **Non-maximum suppression (NMS):** removing overlapping duplicate detections.
- **mAP:** mean average precision across classes (and IoU thresholds).
- **Tracking:** linking detections of the same object across video frames.`,
          duration_seconds: 4200,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_03_02',
          section_id: 'sec_cve_03',
          title: '3.2 Segmentation',
          type: 'article',
          summary: 'Semantic, instance and panoptic segmentation, architectures, promptable segmentation, metrics and tips.',
          implementation_tip: 'Use promptable segmentation to speed up mask labelling.',
          content: `### Segmentation

Segmentation labels pixels. It's needed when **shape, area or exact boundaries** matter: how much of a leaf is diseased, the outline of a tumour, the extent of a flood in a satellite image, or exactly where a robot should grip.

#### 1. Kinds of segmentation

- **Semantic:** every pixel gets a class ("leaf", "lesion", "background"). Objects of the same class aren't separated.
- **Instance:** each object gets its own mask ("avocado 1", "avocado 2").
- **Panoptic:** both together: every pixel gets a class, and countable objects are separated.

#### 2. Classic architectures

- **U-Net:** an encoder that compresses the image and a decoder that rebuilds a full-resolution mask, with skip connections carrying detail across. Still a strong choice, especially in medical and scientific imaging with limited data.
- **Mask R-CNN:** extends a two-stage detector with a mask for each detected object (instance segmentation); available pretrained in torchvision.
- **Transformer-based segmenters:** modern models that handle semantic, instance and panoptic segmentation in one framework.

#### 3. Promptable segmentation foundation models

Models in the **Segment Anything** family can segment almost any object when given a **prompt**: a click, a box or (in newer versions) a text description, in images and video. They're transformative for **labelling**: a click produces a precise mask that a human then checks, often many times faster than drawing polygons. They can also be combined with detectors: detect a box, then segment inside it.

They don't know *your* classes by themselves (they segment "this thing", not "northern leaf blight"), so they're usually combined with a classifier, a detector, or a fine-tuned head.

> **Changes often (last checked December 2026).** Promptable segmentation models are improving quickly, with new versions adding video and text prompts. For the current details, see [Meta’s SAM 2 repository (one widely used example)](https://github.com/facebookresearch/sam2).

#### 4. Measuring segmentation

- **IoU** (also called the Jaccard index) between predicted and true masks, per class, then averaged (**mIoU**).
- **Dice coefficient**: similar to IoU, common in medical imaging.
- **Boundary metrics** when edges matter most.
- **Task metrics:** for Wanjiru, the error in **estimated percentage of diseased area**, which drives the treatment advice.

#### 5. Practical tips

- **Labels are expensive;** use promptable segmentation to pre-label, then correct.
- **Resolution matters:** thin structures and small lesions need high-resolution inputs or tiles.
- **Class imbalance is extreme** (lesion pixels may be 2% of the image); use suitable losses (such as Dice loss or weighted cross-entropy) and per-class metrics.
- **Post-processing** (removing tiny specks, filling holes) can noticeably improve results.

#### 6. Wanjiru estimates severity

Agronomists ask for severity (percentage of leaf affected), so Wanjiru builds a segmentation dataset of 1,200 leaves. With a promptable segmentation model, labellers click on lesions and correct the masks: labelling takes about a quarter of the time of drawing polygons. A small U-Net trained on the result estimates diseased area within 5 percentage points on 87% of test leaves, accurate enough to choose between "monitor" and "treat now".

#### Your turn

1. Run a pretrained instance segmentation model (such as Mask R-CNN from torchvision) on five images.
2. Try a promptable segmentation model on three images with point or box prompts.
3. Label masks for at least 50 images (using a promptable model to help), and train or fine-tune a small segmentation model.
4. Report mIoU or Dice, and one task-specific metric.

> **Free route:** pretrained segmentation models and promptable segmentation models run in free cloud notebooks; open-source labelling tools can integrate them.

#### Official pages to bookmark

- [torchvision: segmentation and detection models](https://docs.pytorch.org/vision/stable/models.html)
- [SAM 2 repository](https://github.com/facebookresearch/sam2)
- [U-Net paper](https://arxiv.org/abs/1505.04597)
- [CVAT (supports model-assisted labelling)](https://www.cvat.ai)`,
          lecture_notes: `#### Key points
- Semantic (class per pixel), instance (mask per object), panoptic (both).
- Architectures: U-Net, Mask R-CNN, transformer-based segmenters.
- Promptable segmentation models segment from clicks, boxes or text; great for labelling; combine with classifiers or detectors for your classes.
- Metrics: IoU/mIoU, Dice, boundary metrics, task metrics.
- Pre-label with foundation models; mind resolution, imbalance and post-processing.

#### Words to know
- **Mask:** a pixel map marking an object or class.
- **mIoU:** mean intersection over union across classes.
- **Dice coefficient:** an overlap measure common in medical imaging.
- **Promptable segmentation:** segmenting whatever a prompt points to.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_03_03',
          section_id: 'sec_cve_03',
          title: '3.3 Module 3 quiz',
          type: 'quiz',
          summary: 'Check your understanding of detection and segmentation.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_11',
              lesson_id: 'les_cve_03_03',
              question: 'What does non-maximum suppression do in object detection?',
              options: [
                'Removes duplicate boxes for the same object, keeping the most confident',
                'Adds boxes for objects the model missed',
                'Removes every box below the image’s average brightness',
                'Makes all boxes the same size',
              ],
              position: 1,
            },
            {
              id: 'q_cve_12',
              lesson_id: 'les_cve_03_03',
              question: 'Two boxes overlap exactly. What is their IoU?',
              options: [
                '2',
                '0',
                '1',
                '0.5',
              ],
              position: 2,
            },
            {
              id: 'q_cve_13',
              lesson_id: 'les_cve_03_03',
              question: 'A team wants to build a commercial product with a popular detection library. What must they check?',
              options: [
                'Nothing, because open-source code has no conditions',
                'Only the library’s download count',
                'Only whether it has a logo',
                'The licence terms of the library and its model weights',
              ],
              position: 3,
            },
            {
              id: 'q_cve_14',
              lesson_id: 'les_cve_03_03',
              question: 'Which task is needed to estimate what percentage of a leaf is diseased?',
              options: [
                'Segmentation',
                'Optical character recognition',
                'Image classification only',
                'Object tracking',
              ],
              position: 4,
            },
            {
              id: 'q_cve_15',
              lesson_id: 'les_cve_03_03',
              question: 'How do promptable segmentation models most often speed up projects?',
              options: [
                'Knowing every specialised class name automatically',
                'Pre-labelling masks from clicks or boxes for humans to check',
                'Training themselves on the test set',
                'Replacing the need for any evaluation',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_04',
      course_id: 'crs_computer_vision_31',
      title: 'Module 4: Foundation models',
      position: 5,
      lessons: [
        {
          id: 'les_cve_04_01',
          section_id: 'sec_cve_04',
          title: '4.1 CLIP and zero-shot vision',
          type: 'article',
          summary: 'Image-text embeddings, zero-shot classification, strengths and limits, linear probes and open-vocabulary models.',
          implementation_tip: 'Try several phrasings per class and average them.',
          content: `### CLIP and zero-shot vision

What if you could classify images into categories **you describe in words**, without training? Image-text models such as **CLIP** make that possible, and they've become building blocks for search, labelling and open-vocabulary detection.

#### 1. How image-text models work

CLIP-style models are trained on very large collections of images paired with text. They learn two encoders, one for images and one for text, that map both into the **same embedding space**, so an image of a dog and the text "a photo of a dog" land close together. That enables:

- **Zero-shot classification:** compare an image's embedding with embeddings of text labels you write.
- **Image search by text** ("photos of flooded fields") and **by image** (find similar photos).
- **Deduplication and clustering** of large image collections.
- **Pre-labelling** data for later human review.

#### 2. Zero-shot classification in a few lines

\`\`\`python
import torch
from PIL import Image
from transformers import CLIPModel, CLIPProcessor

name = "openai/clip-vit-base-patch32"
model = CLIPModel.from_pretrained(name)
processor = CLIPProcessor.from_pretrained(name)

labels = [
    "a photo of a healthy maize leaf",
    "a photo of a maize leaf with rust disease",
    "a photo of a maize leaf with leaf blight",
    "a photo of something that is not a plant",
]
image = Image.open("leaf.jpg")
inputs = processor(text=labels, images=image, return_tensors="pt", padding=True)
with torch.no_grad():
    probs = model(**inputs).logits_per_image.softmax(dim=1)[0]

for label, p in sorted(zip(labels, probs.tolist()), key=lambda t: -t[1]):
    print(f"{p:.2f}  {label}")
\`\`\`

**Prompt wording matters:** "a photo of a ..." usually beats a bare class name. Try several phrasings per class and average them.

#### 3. Strengths and limits

| Strengths | Limits |
|---|---|
| No training data needed to start | Weaker on specialised, fine-grained classes (specific crop diseases, medical findings) |
| Any classes you can describe | Sensitive to wording |
| Great for search and organising data | Reflects biases in web training data |
| Good features for a small trained head ("linear probe") | May be slower and larger than a small task-specific model |

A powerful pattern: use the image encoder's embeddings as **features**, and train a small classifier on a few hundred labelled examples. This often comes close to full fine-tuning at a fraction of the cost.

#### 4. Open-vocabulary detection and segmentation

Related models detect or segment objects from **text descriptions** ("a person without a helmet", "a cracked solar panel"), including classes they weren't specifically trained on. They're excellent for prototyping and pre-labelling; for production accuracy on specialised classes, fine-tuning still usually wins.

> **Changes often (last checked December 2026).** New open image-text models, often larger and multilingual, are released regularly. For the current details, see [the Hugging Face CLIP documentation](https://huggingface.co/docs/transformers/model_doc/clip).

#### 5. Wanjiru tests zero-shot

Zero-shot CLIP reaches 58% on Wanjiru's six maize classes: useful for "is this a maize leaf at all?" (97% accurate) but not for telling diseases apart. A small classifier trained on CLIP image embeddings with 200 labelled examples per class reaches 84%, and she uses CLIP search to find mislabelled and duplicate images in her dataset, removing 600 duplicates.

#### Your turn

1. Run zero-shot classification on 50 of your images with at least two phrasings per class. Report accuracy.
2. Train a small classifier (for example, logistic regression) on image embeddings, and compare with zero-shot and with your fine-tuned model from Module 2.
3. Use image embeddings to find the ten most similar pairs in your dataset. Are any duplicates?

> **Free route:** CLIP models from Hugging Face run in free notebooks, even on a CPU for small experiments.

#### Official pages to bookmark

- [Hugging Face Transformers: CLIP](https://huggingface.co/docs/transformers/model_doc/clip)
- [Learning Transferable Visual Models From Natural Language Supervision (CLIP paper)](https://arxiv.org/abs/2103.00020)
- [OpenCLIP](https://github.com/mlfoundations/open_clip): open-source image-text models`,
          lecture_notes: `#### Key points
- Image-text models embed images and text in one space: zero-shot classification, search, deduplication, pre-labelling.
- Prompt wording matters; average several phrasings.
- Weaker on specialised fine-grained classes; reflect web biases.
- Embeddings plus a small classifier often approach fine-tuning cheaply.
- Open-vocabulary detection and segmentation are great for prototypes and pre-labelling.

#### Words to know
- **Zero-shot:** performing a task without task-specific training examples.
- **Embedding space:** a shared numeric space where similar items are close.
- **Linear probe:** a simple classifier trained on frozen features.
- **Open-vocabulary:** working with classes described in text, not fixed in advance.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_04_02',
          section_id: 'sec_cve_04',
          title: '4.2 Multimodal language models for vision',
          type: 'article',
          summary: 'What they’re good at, sending images, choosing against trained models, evaluation and privacy.',
          implementation_tip: 'Prototype with a multimodal model; train a small one for volume.',
          content: `### Multimodal language models for vision

Multimodal language models accept images and text together. They can describe scenes, answer questions about images, read documents and charts, and return structured data. For many tasks they need no training at all.

#### 1. What they're good at

- **Describing and answering questions** about images, including for accessibility.
- **Document understanding:** forms, receipts, invoices, labels, handwriting (to a degree), tables and charts.
- **Structured extraction:** turning an image into fields of data.
- **Reasoning about a scene:** "Is anyone in this photo working at height without a harness?"
- **Flexible prototyping:** a new task is a new prompt.

#### 2. Sending an image

\`\`\`python
import base64

import anthropic

client = anthropic.Anthropic()

with open("meter.jpg", "rb") as f:
    data = base64.standard_b64encode(f.read()).decode()

response = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1024,
    messages=[{
        "role": "user",
        "content": [
            {"type": "image",
             "source": {"type": "base64", "media_type": "image/jpeg", "data": data}},
            {"type": "text",
             "text": "Read the electricity meter. Reply with only JSON: "
                     '{"reading_kwh": number or null, "legible": true or false}'},
        ],
    }],
)
text = "".join(b.text for b in response.content if b.type == "text")
print(response.stop_reason, text)
\`\`\`

Check **stop_reason** and **validate** the JSON in code; when available, use the provider's structured output feature to guarantee the format.

#### 3. Multimodal model or trained model?

| Consider | Multimodal model | Trained task-specific model |
|---|---|---|
| **Setup** | A prompt; no training data | Labelled data and training |
| **Flexibility** | New tasks instantly | One task |
| **Cost and speed per image** | Higher cost; seconds | Very low; milliseconds |
| **Volume** | Fine for hundreds or thousands a day | Needed for video and millions of images |
| **Offline / on-device** | Usually needs the internet (large models) | Can run on a phone |
| **Precision on specialised classes** | Varies; can be good, test it | Usually best with good data |
| **Consistency** | May vary between runs | Deterministic |
| **Privacy** | Images go to a provider (check terms) | Can stay on your systems |

Many teams **prototype** with a multimodal model, use it to **pre-label** data, and then **train** a small model for production volume.

#### 4. Evaluate like any other model

Multimodal models can **misread** digits, **invent** details that aren't in the image, and be over-confident. Build a test set with ground truth, measure accuracy per field, and look at failures. Ask the model to say when something is **illegible** rather than guess, and route those cases to people.

#### 5. Privacy and safety

Images often contain **people, faces, number plates, documents and locations**. Before sending images to any external service: check you have a legal basis and consent where needed, minimise (crop to what's needed, blur faces), and check the provider's terms on data retention and training. Module 6 covers this in depth.

> **Changes often (last checked December 2026).** Vision capabilities, image size limits, pricing and structured-output features change with each model release. For the current details, see [the Claude vision documentation](https://platform.claude.com/docs/en/build-with-claude/vision).

#### 6. Wanjiru's agronomist assistant

For the farmer app's "ask an expert" feature, Wanjiru tests a multimodal model that receives the leaf photo, the classifier's prediction and the farmer's question, and drafts advice in Swahili or English for an agronomist to approve. On 200 test cases it describes visible symptoms well, but in 7% it mentions symptoms that aren't visible. So drafts are always reviewed by an agronomist before sending, and the on-phone classifier remains the first line of diagnosis, because it works offline.

#### Your turn

1. Choose a task where a multimodal model might help (description, extraction, or question answering about images).
2. Write a prompt that returns structured output, and run it on 20 test images (or use an open multimodal model).
3. Measure accuracy against your ground truth, and categorise the errors.
4. Write a short recommendation: multimodal model, trained model, or both, using the table in section 3.

> **Free route:** open multimodal models can run in free notebooks; or test a provider’s model on a small sample within any free allowance.

#### Official pages to bookmark

- [Claude API: vision](https://platform.claude.com/docs/en/build-with-claude/vision)
- [Claude API: structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)
- [Hugging Face: vision-language models](https://huggingface.co/docs/transformers/tasks/image_text_to_text): open models`,
          lecture_notes: `#### Key points
- Multimodal models describe, answer, read documents, extract structured data and reason about scenes.
- Send images with text; check stop reasons; validate structured output.
- Choose against trained models by setup, flexibility, cost, volume, offline needs, precision, consistency and privacy; often combine.
- Evaluate with ground truth; allow "illegible"; route uncertain cases to people.
- Minimise and protect personal data in images.

#### Words to know
- **Multimodal model:** a model that handles several input types, such as images and text.
- **Structured extraction:** turning unstructured input into defined fields.
- **Pre-labelling:** using a model to draft labels for human review.
- **Ground truth:** the correct answers used for evaluation.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_04_03',
          section_id: 'sec_cve_04',
          title: '4.3 Module 4 quiz',
          type: 'quiz',
          summary: 'Check your understanding of vision foundation models.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_16',
              lesson_id: 'les_cve_04_03',
              question: 'How does a CLIP-style model perform zero-shot classification?',
              options: [
                'It compares the image’s embedding with embeddings of text labels',
                'It quietly retrains itself on your images in the background before every prediction',
                'It searches the internet for each image',
                'It reads the image’s file name',
              ],
              position: 1,
            },
            {
              id: 'q_cve_17',
              lesson_id: 'les_cve_04_03',
              question: 'Why try several phrasings for each class in zero-shot classification?',
              options: [
                'Because more labels always mean more classes',
                'Because the model refuses single phrasings',
                'Results are sensitive to wording, and averaging helps',
                'To make the images load faster',
              ],
              position: 2,
            },
            {
              id: 'q_cve_18',
              lesson_id: 'les_cve_04_03',
              question: 'What is a cheap way to improve on zero-shot accuracy with a few hundred labels?',
              options: [
                'Train a small classifier on its image embeddings',
                'Delete the labels and try again with longer and more detailed class descriptions',
                'Rename the classes',
                'Use a larger monitor',
              ],
              position: 3,
            },
            {
              id: 'q_cve_19',
              lesson_id: 'les_cve_04_03',
              question: 'Which situation favours a trained task-specific model over a multimodal language model?',
              options: [
                'Drafting image descriptions for review',
                'Real-time video on an offline device',
                'Exploring what a new task might need before collecting any labelled data',
                'A one-off task on 30 images next week',
              ],
              position: 4,
            },
            {
              id: 'q_cve_20',
              lesson_id: 'les_cve_04_03',
              question: 'A multimodal model sometimes invents details. What should a system do?',
              options: [
                'Increase max_tokens so it explains more',
                'Trust its answers, because a confident tone usually means the details are correct',
                'Remove the images from the prompt',
                'Measure it against ground truth and route doubtful cases to people',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_05',
      course_id: 'crs_computer_vision_31',
      title: 'Module 5: Deployment',
      position: 6,
      lessons: [
        {
          id: 'les_cve_05_01',
          section_id: 'sec_cve_05',
          title: '5.1 Optimising and exporting vision models',
          type: 'article',
          summary: 'Deployment targets, quantisation and other optimisations, ONNX export and runtimes, and throughput.',
          implementation_tip: 'Measure speed on the real target device.',
          content: `### Optimising and exporting vision models

A model that runs well in a notebook may be too slow, too large or too power-hungry for a phone, a camera or a busy server. Optimisation and export close that gap.

#### 1. Know your target

| Target | Constraints | Typical tools |
|---|---|---|
| **Cloud server with GPU** | Throughput and cost | Batching; optimised runtimes |
| **CPU server** | Latency on modest hardware | ONNX Runtime, OpenVINO |
| **Phone** | Small size, low power, offline | Mobile runtimes (such as LiteRT, Core ML) |
| **Edge device or camera** | Very limited memory, real time | Vendor runtimes, heavy quantisation |
| **Browser** | Download size, no installation | Web runtimes |

Measure on the **real device**: speeds on a development laptop can be misleading.

#### 2. Making models smaller and faster

- **Choose an efficient architecture** first (a mobile backbone often beats compressing a big one).
- **Reduce input resolution** if accuracy holds.
- **Quantisation:** store weights (and sometimes activations) as 8-bit integers instead of 32-bit floats: roughly four times smaller and often much faster, usually with small accuracy loss. Calibrate with representative images, and **re-evaluate**.
- **Pruning:** remove less important weights or channels.
- **Distillation:** train a small "student" to imitate a large "teacher".

[Deep Learning and Advanced Techniques](/courses/deep-learning-and-advanced-techniques) explains quantisation and distillation in more depth.

#### 3. Exporting to ONNX

**ONNX** is an open format that many runtimes and hardware vendors support:

\`\`\`python
import torch

model.eval().cpu()
dummy = torch.randn(1, 3, 224, 224)
torch.onnx.export(
    model, dummy, "leafnet.onnx",
    input_names=["image"], output_names=["logits"],
    dynamic_axes={"image": {0: "batch"}},
)
\`\`\`

Then run it with ONNX Runtime, which needs no PyTorch at all:

\`\`\`python
import numpy as np
import onnxruntime as ort

session = ort.InferenceSession("leafnet.onnx")
logits = session.run(None, {"image": batch.astype(np.float32)})[0]
\`\`\`

**Check that outputs match** the PyTorch model on the same inputs (small numerical differences are normal), and that **preprocessing is identical** in production: resizing method, colour order and normalisation are frequent sources of silent accuracy loss.

> **Changes often (last checked December 2026).** PyTorch’s export APIs, runtime options and mobile toolchains change between releases. For the current details, see [the PyTorch ONNX export documentation](https://docs.pytorch.org/docs/stable/onnx.html).

#### 4. Throughput on servers

On servers, **batch** images together to use the GPU efficiently, use asynchronous queues for bursts, and consider specialised serving software. For video, process **every few frames** rather than every frame when objects move slowly, and use tracking to fill the gaps.

#### 5. Wanjiru's phone model

Wanjiru's MobileNet classifier is 14 MB in 32-bit floats. With 8-bit quantisation it's 4 MB and runs in 45 milliseconds on the cheapest phone her farmers commonly use, with accuracy dropping from 90.1% to 89.6% on the test set. She discovers that the phone app resized images with a different method from training; fixing it recovers another 1.2 points.

#### Your turn

1. Measure your model's size, and its latency on your target device or a CPU.
2. Export it to ONNX, run it with ONNX Runtime, and confirm the outputs match PyTorch.
3. Apply quantisation (dynamic or static) and compare size, speed and accuracy.
4. Write down every preprocessing step, and check production code does exactly the same.

> **Free route:** ONNX Runtime and PyTorch quantisation tools are free and run on a laptop CPU or free notebooks.

#### Official pages to bookmark

- [PyTorch: exporting to ONNX](https://docs.pytorch.org/docs/stable/onnx.html)
- [ONNX Runtime documentation](https://onnxruntime.ai/docs/)
- [LiteRT (on-device runtime)](https://ai.google.dev/edge/litert)
- [OpenVINO documentation](https://docs.openvino.ai)`,
          lecture_notes: `#### Key points
- Optimise for the real target (GPU server, CPU, phone, edge, browser) and measure on it.
- Efficient architectures first; then resolution, quantisation, pruning and distillation; always re-evaluate.
- Export to ONNX for portable, optimised runtimes; check outputs match.
- Keep preprocessing identical between training and production.
- Batch on servers; sample frames and track in video.

#### Words to know
- **Quantisation:** storing numbers at lower precision, such as 8-bit integers.
- **Distillation:** training a small model to imitate a larger one.
- **ONNX:** an open format for machine learning models.
- **Latency:** the time to process one input.`,
          duration_seconds: 3600,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_05_02',
          section_id: 'sec_cve_05',
          title: '5.2 Building vision applications',
          type: 'article',
          summary: 'The full pipeline, capture guidance, a vision API, humans in the loop and monitoring.',
          implementation_tip: 'Capture guidance often beats model tweaks.',
          content: `### Building vision applications

A model is one component. A useful vision application also captures images well, handles bad inputs, involves people at the right moments, and keeps working as the world changes.

#### 1. The full pipeline

1. **Capture:** guide users or configure cameras for good images (distance, focus, light).
2. **Quality check:** reject or warn about blurry, dark or irrelevant images before predicting.
3. **Preprocess** exactly as in training.
4. **Predict** with the model(s).
5. **Post-process:** thresholds, NMS, tracking, counting, business rules.
6. **Decide and act:** show results, raise alerts, or route to a person.
7. **Log and learn:** store (with consent) uncertain and corrected cases for retraining.

#### 2. Capture guidance beats model tweaks

Simple guidance ("hold the leaf flat against your palm, in shade, 20 cm from the camera") and on-screen outlines can improve accuracy more than months of modelling. A quick **blur and brightness check** (for example, the variance of the Laplacian from OpenCV as a blur score) catches unusable photos before they cause wrong answers.

#### 3. A simple vision API

\`\`\`python
import io

from fastapi import FastAPI, File, HTTPException, UploadFile
from PIL import Image, ImageOps

app = FastAPI()

@app.post("/classify-leaf")
async def classify_leaf(file: UploadFile = File(...)):
    raw = await file.read()
    if len(raw) > 8_000_000:
        raise HTTPException(413, "Image too large")
    try:
        img = ImageOps.exif_transpose(Image.open(io.BytesIO(raw))).convert("RGB")
    except Exception:
        raise HTTPException(400, "Not a valid image")
    label, confidence = predict(img)          # your preprocessing + model
    if confidence < 0.7:
        return {"result": "not_sure", "advice": "Please take another photo in shade."}
    return {"result": label, "confidence": round(confidence, 2), "model_version": "leafnet-v3"}
\`\`\`

Note **exif_transpose** (fixes phone rotation), **RGB** conversion, size limits, a "not sure" path and the **model version** in every response. [Deploying AI Apps to the Cloud](/courses/deploying-ai-apps-to-the-cloud-mlops-basics) covers containers, CI/CD and monitoring for services like this.

#### 4. Humans in the loop

Decide where people step in: low-confidence predictions, high-stakes decisions, and samples for quality checks. Make review fast (good tools, clear guidelines) and **feed corrections back** into training data.

#### 5. Monitoring vision systems

Vision models degrade when the **world changes**: new phone models, a camera moved or dirty lens, seasons, lighting, new varieties or products. Monitor:

- **Input statistics** (brightness, blur, size) and embedding drift compared with training data.
- **Confidence distributions** and the "not sure" rate.
- **Accuracy on regularly labelled samples.**
- **Per-segment results** (device, region, camera).

Plan **retraining** with new labelled data on a regular schedule, using the same evaluation discipline.

> **Changes often (last checked December 2026).** Mobile capture APIs, on-device AI features and monitoring tools evolve quickly. For the current details, see [the OpenCV documentation](https://docs.opencv.org/4.x/).

#### 6. Wanjiru's app in the field

The farmer app now shows a leaf outline guide, checks blur and brightness before predicting, works offline, and syncs uncertain photos (with farmers' consent) when a connection is available. Agronomists review them weekly; corrected labels feed monthly retraining. After the rainy season begins, the "not sure" rate jumps from 8% to 15%: wet leaves with glare. The team adds glare examples and guidance ("shake water off the leaf"), and the rate falls back.

#### Your turn

1. Draw your application's pipeline with all seven stages.
2. Add an image quality check (blur and brightness) and test it on good and bad photos.
3. Build a small API (or app) around your model with a "not sure" path and the model version in responses.
4. List four things you'll monitor and what would trigger retraining.

> **Free route:** FastAPI, OpenCV and Pillow are free; run the API locally or on a free-plan host.

#### Official pages to bookmark

- [OpenCV documentation](https://docs.opencv.org/4.x/)
- [FastAPI: request files](https://fastapi.tiangolo.com/tutorial/request-files/)
- [Pillow: ImageOps](https://pillow.readthedocs.io/en/stable/reference/ImageOps.html): including exif_transpose`,
          lecture_notes: `#### Key points
- Pipeline: capture, quality check, preprocess, predict, post-process, decide and act, log and learn.
- Capture guidance and quality checks often beat model tweaks.
- APIs: fix EXIF rotation, convert to RGB, limit sizes, offer "not sure", return the model version.
- Humans in the loop for low confidence, high stakes and quality samples; feed corrections back.
- Monitor inputs, confidence, sampled accuracy and segments; retrain on a schedule.

#### Words to know
- **Human in the loop:** people reviewing or deciding at defined points.
- **Blur score:** a measure of image sharpness used to reject poor photos.
- **EXIF:** metadata stored in photos, including orientation.
- **Retraining:** updating a model with new data.`,
          duration_seconds: 3600,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_05_03',
          section_id: 'sec_cve_05',
          title: '5.3 Module 5 quiz',
          type: 'quiz',
          summary: 'Check your understanding of deploying vision systems.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_21',
              lesson_id: 'les_cve_05_03',
              question: 'What does 8-bit quantisation typically do to a model?',
              options: [
                'Makes it smaller and often faster, with a small accuracy loss',
                'Removes the need to evaluate it again',
                'Makes it larger but much more accurate, because extra precision is added to every weight',
                'Converts it into a different task',
              ],
              position: 1,
            },
            {
              id: 'q_cve_22',
              lesson_id: 'les_cve_05_03',
              question: 'After exporting to ONNX, what must you check?',
              options: [
                'That the file name is short',
                'That outputs match the original model on the same inputs',
                'That the model still needs PyTorch installed on every machine where it runs',
                'That the model has more layers',
              ],
              position: 2,
            },
            {
              id: 'q_cve_23',
              lesson_id: 'les_cve_05_03',
              question: 'Production accuracy is lower than in testing, and the app resizes images differently. What is the cause?',
              options: [
                'A preprocessing mismatch between training and production',
                'The test set was too large',
                'The model has forgotten its training',
                'The phone screens are too small',
              ],
              position: 3,
            },
            {
              id: 'q_cve_24',
              lesson_id: 'les_cve_05_03',
              question: 'Why add a blur and brightness check before prediction?',
              options: [
                'To make every photo look more attractive before it is shown back to the user',
                'To replace the model',
                'To compress images for storage',
                'To catch unusable photos before they cause wrong answers',
              ],
              position: 4,
            },
            {
              id: 'q_cve_25',
              lesson_id: 'les_cve_05_03',
              question: 'A vision system’s “not sure” rate suddenly rises. What might it signal?',
              options: [
                'Nothing worth investigating',
                'The model has become more accurate',
                'The input images have changed, such as new conditions or devices',
                'Users are taking better photos',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_06',
      course_id: 'crs_computer_vision_31',
      title: 'Module 6: Responsible vision',
      position: 7,
      lessons: [
        {
          id: 'les_cve_06_01',
          section_id: 'sec_cve_06',
          title: '6.1 Bias, privacy and surveillance',
          type: 'article',
          summary: 'Bias in vision systems, images as personal data, surveillance law and questions to ask before building.',
          implementation_tip: 'Ask whether the system needs to analyse people at all.',
          content: `### Bias, privacy and surveillance

Cameras see people. Vision systems can identify, track and judge them, often without their knowledge. Building them responsibly is a legal requirement in many places, and essential to avoid real harm.

#### 1. Bias in vision systems

Well-known research has shown commercial face analysis systems with **much higher error rates for darker-skinned women** than for lighter-skinned men, because of unrepresentative training data and evaluation. Similar problems appear elsewhere: skin-condition models trained mostly on lighter skin, pedestrian detectors less accurate for some groups, and image generators reproducing stereotypes.

What to do:

- **Collect representative data** for the people, places and conditions the system will serve.
- **Evaluate by group** (skin tone, age, gender, region, device) wherever people are involved, and set minimum performance for every group, not just an average.
- **Document** data and models (datasheets and model cards), including known limitations.
- **Involve affected communities** in design and testing.

#### 2. Images as personal data

Under data protection laws in most countries, an image of an identifiable person is **personal data**. **Biometric data** used to uniquely identify someone (such as face templates) is often a **special category** with stricter rules, such as under the EU and UK GDPR, and is specifically regulated in some US states and other countries. Practical steps:

- **Minimise:** collect only what's needed; crop; lower resolution where possible.
- **Anonymise** where identity isn't needed: blur faces and number plates automatically.
- **Have a lawful basis and inform people**, with clear signs and notices for cameras.
- **Limit retention** and access; secure storage.
- **Assess impact** (a data protection impact assessment) before deploying cameras or face analysis.

#### 3. Surveillance and the law

Some uses are restricted or banned:

- The **EU AI Act** prohibits, among other practices, **untargeted scraping** of facial images to build recognition databases, **emotion recognition in workplaces and education** (with narrow exceptions), **biometric categorisation** to infer sensitive traits such as race or political opinions, and **real-time remote biometric identification in public spaces by police**, except in narrowly defined cases. Many other biometric systems are classed as **high risk**.
- Several **cities and states** elsewhere restrict government use of facial recognition, and biometric privacy laws in some places allow individuals to sue.
- Regulators have **fined companies** for scraping faces from the internet.

> **Changes often (last checked December 2026).** Biometric and surveillance laws are changing quickly in many countries, and the EU AI Act applies in stages. For the current details, see [the European Commission’s AI Act page](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai).

#### 4. Questions before you build

- Does this system need to identify or analyse **people** at all? Can it work on objects instead?
- Would the people affected **expect and accept** it?
- Who could **misuse** it, and how (stalking, discrimination, protest surveillance)?
- What happens to someone if it's **wrong**?
- Is it **legal** in every place it will be used?

Sometimes the responsible answer is **not to build it**, or to build something narrower.

#### 5. Wanjiru's privacy check

Farmers' photos sometimes include faces, children and homes in the background. Wanjiru's team adds automatic face blurring before any photo is uploaded, stores GPS location only at district level, deletes raw uploads after labelling, and explains this in plain Swahili and English in the app. The avocado line cameras point only at the conveyor, away from workers, a decision made with the workers' representatives.

#### Your turn

1. List every way people could appear in your project's images, even accidentally.
2. Design privacy protections: minimisation, anonymisation, notice, retention and access.
3. If people are involved, plan an evaluation by group with a minimum performance for each.
4. Check your use case against the EU AI Act's prohibited and high-risk categories (even if you're outside the EU, it's a useful benchmark).

#### Official pages to bookmark

- [Gender Shades project (MIT Media Lab)](https://www.media.mit.edu/projects/gender-shades/overview/)
- [European Commission: AI Act overview](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai)
- [EU General Data Protection Regulation (official text)](https://eur-lex.europa.eu/eli/reg/2016/679/oj): biometric data as a special category
- [Model Cards for Model Reporting (paper)](https://arxiv.org/abs/1810.03993)`,
          lecture_notes: `#### Key points
- Vision systems can perform worse for some groups; collect representative data, evaluate by group with minimums, document, involve communities.
- Identifiable images are personal data; biometric identification data is often specially protected.
- Minimise, anonymise (blur faces and plates), inform, limit retention, assess impact.
- The EU AI Act bans some biometric and surveillance uses and classes many others as high risk; other places restrict facial recognition too.
- Ask whether people need to be analysed at all; sometimes don't build it.

#### Words to know
- **Biometric data:** data from physical or behavioural characteristics used to identify people.
- **Anonymisation:** removing information that identifies people.
- **Data protection impact assessment (DPIA):** an assessment of privacy risks before processing.
- **Remote biometric identification:** identifying people at a distance, such as from camera feeds.`,
          duration_seconds: 3300,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_06_02',
          section_id: 'sec_cve_06',
          title: '6.2 Robustness and real-world evaluation',
          type: 'article',
          summary: 'Distribution shift, stress tests, adversarial risks, error costs and oversight, and documentation.',
          implementation_tip: 'Run a field trial before a full release.',
          content: `### Robustness and real-world evaluation

Vision models that score well in the lab often stumble in the field. Robustness is about knowing **where and how** your model fails before users find out.

#### 1. Distribution shift

The deployment world differs from the training data in ways that are easy to miss:

- **Devices and sensors:** new phones, cameras, lenses, compression.
- **Conditions:** light, weather, seasons, dust, rain on the lens.
- **Places and populations:** new regions, crop varieties, products, people.
- **Time:** gradual changes in what's normal.
- **User behaviour:** people photographing things the model never saw.

**Test on data from the deployment setting,** ideally collected after the training data and from new sites.

#### 2. Stress-testing

Deliberately test the model on harder conditions: blur, low light, unusual angles, partial occlusion, compression, and **out-of-distribution** images (things that aren't any of your classes). Measure how performance degrades, and set rules (such as "not sure" thresholds or capture guidance) for the conditions where it fails.

#### 3. Adversarial and safety considerations

Small, deliberate changes to an image, or physical **adversarial patches**, can fool models. For most agricultural or retail apps this is a minor risk; for **security, safety or identity** applications it's serious. Assess who might want to fool your system and why, and add defences (multiple signals, human review, rate limits) in proportion.

#### 4. Costs of errors and human oversight

Write down the cost of each kind of error and design for it:

| Application | Worse error | Design response |
|---|---|---|
| Crop disease app | Missing a serious disease | Favour recall; "see an agronomist" for uncertain cases |
| Fruit grading | Rejecting good fruit (waste) | Flag uncertain fruit for a human grader |
| Safety helmet detection | Missing a person without a helmet | High recall; alerts to a supervisor, not automatic penalties |
| Medical image triage | Missing a serious finding | Assist clinicians, never replace them; regulatory approval |

Systems that affect people's safety, health, money or rights need **meaningful human oversight** and, in many sectors, **regulatory approval** (for example, medical device rules).

#### 5. Documentation and ongoing evaluation

Keep a living record: dataset datasheets, model cards with results by condition and group, known failure modes, intended and out-of-scope uses, and an evaluation schedule. Re-evaluate when anything changes: model, data, devices, or the population served.

> **Changes often (last checked December 2026).** Benchmarks for robustness and evaluation practices for vision systems continue to evolve. For the current details, see [the Datasheets for Datasets paper](https://arxiv.org/abs/1803.09010).

#### 6. Wanjiru's field trial

Before nationwide release, Wanjiru runs a four-week field trial in two new regions with 60 farmers and 4 agronomists. Accuracy is 4 points lower than the test set; the main causes are a local maize variety with different leaf colour and photos taken at midday glare. The team adds data from both regions, strengthens capture guidance, and documents the variety issue in the model card. The release goes ahead with agronomist review for all "serious disease" predictions in the first three months.

#### Your turn

1. Collect or simulate a deployment-like test set (new devices, places or conditions) and compare results with your original test set.
2. Stress-test your model with at least four kinds of degradation and plot accuracy against severity.
3. Write an error-cost table for your application and the design responses.
4. Write a one-page model card, including results by condition (and by group, if people are involved).

#### Official pages to bookmark

- [Datasheets for Datasets (paper)](https://arxiv.org/abs/1803.09010)
- [Model Cards for Model Reporting (paper)](https://arxiv.org/abs/1810.03993)
- [Benchmarking Neural Network Robustness to Common Corruptions (paper)](https://arxiv.org/abs/1903.12261)`,
          lecture_notes: `#### Key points
- Distribution shift: devices, conditions, places, time and user behaviour; test on deployment-like data.
- Stress-test with degradations and out-of-distribution images; set rules where the model fails.
- Assess adversarial risks in proportion to the application.
- Design for error costs; meaningful human oversight; regulatory approval in sensitive sectors.
- Keep datasheets and model cards current; re-evaluate when anything changes.

#### Words to know
- **Distribution shift:** differences between training and deployment data.
- **Out-of-distribution:** inputs unlike anything in the training data.
- **Adversarial example:** an input deliberately altered to fool a model.
- **Field trial:** a limited real-world test before full release.`,
          duration_seconds: 3300,
          position: 2,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_06_03',
          section_id: 'sec_cve_06',
          title: '6.3 Module 6 quiz',
          type: 'quiz',
          summary: 'Check your understanding of responsible computer vision.',
          duration_seconds: 420,
          position: 3,
          is_free_preview: false,
          is_completed: false,
          quiz_questions: [
            {
              id: 'q_cve_26',
              lesson_id: 'les_cve_06_03',
              question: 'Why evaluate a face-related vision model by demographic group?',
              options: [
                'To make the model run faster',
                'Because results for every group are always identical, so one check confirms it',
                'Because averages are not allowed by law',
                'Average accuracy can hide much worse results for some groups',
              ],
              position: 1,
            },
            {
              id: 'q_cve_27',
              lesson_id: 'les_cve_06_03',
              question: 'Which is a privacy-protecting step for images uploaded to an app?',
              options: [
                'Automatically blurring faces when identity isn’t needed',
                'Collecting exact home locations for all users',
                'Storing every image forever at full resolution',
                'Sharing raw images with every partner',
              ],
              position: 2,
            },
            {
              id: 'q_cve_28',
              lesson_id: 'les_cve_06_03',
              question: 'Under the EU AI Act, which practice is prohibited?',
              options: [
                'Counting fruit on a conveyor belt',
                'Reading text from shipping labels',
                'Untargeted scraping of faces to build recognition databases',
                'Detecting rust on maize leaves from photos sent in by farmers on their phones',
              ],
              position: 3,
            },
            {
              id: 'q_cve_29',
              lesson_id: 'les_cve_06_03',
              question: 'A crop disease model is 4 points less accurate in a new region. What is the most likely cause?',
              options: [
                'Farmers in that region type differently',
                'Distribution shift, such as a local variety or different conditions',
                'The model has been hacked',
                'The test set was too accurate',
              ],
              position: 4,
            },
            {
              id: 'q_cve_30',
              lesson_id: 'les_cve_06_03',
              question: 'For a safety-helmet detector, which design is most responsible?',
              options: [
                'High recall, with alerts to a supervisor rather than penalties',
                'Automatic fines for every detection, with no human review of the footage at all',
                'No human involvement at all',
                'Low recall so fewer alerts are sent',
              ],
              position: 5,
            },
          ],
        },
      ],
    },
    {
      id: 'sec_cve_07',
      course_id: 'crs_computer_vision_31',
      title: 'Module 7: Capstone and final test',
      position: 8,
      lessons: [
        {
          id: 'les_cve_07_01',
          section_id: 'sec_cve_07',
          title: '7.1 Capstone: an evaluated vision project',
          type: 'article',
          summary: 'Build a complete vision system: data, model, foundation-model comparison, evaluation, deployment and responsibility.',
          implementation_tip: 'Test on deployment-like data before you call it done.',
          content: `### Capstone: an evaluated vision project

Bring the course together by building a complete, evaluated vision system for a real problem.

#### 1. Choose a problem

Ideas: plant or crop health, defect detection on products, counting objects (fruit, vehicles, wildlife) from images or video, reading labels or meters, recycling sorting, accessibility (describing scenes or reading text), or a problem from your work. Avoid projects that identify or analyse people unless you can meet every requirement in Module 6.

#### 2. Requirements

1. **Problem definition:** the exact output, error costs, where it runs, speed and legal context (Module 1).
2. **Data:** a licensed or self-collected dataset, annotation guidelines, an agreement check on a sample, and a group-based split without leakage (Module 1).
3. **Model:** a trained or fine-tuned model for your task type (classification, detection or segmentation) with a justified choice (Modules 2 and 3).
4. **Comparison:** at least one foundation-model approach (zero-shot, embeddings plus a small classifier, or a multimodal model) compared with your trained model (Module 4).
5. **Evaluation:** task-appropriate metrics, per-class results, calibration or thresholds, error analysis, and explanation maps or visual checks (Modules 2 and 3).
6. **Deployment:** an exported, optimised model or a small API/app with quality checks, a "not sure" path and versioning (Module 5).
7. **Robustness:** a deployment-like test or stress tests, with results (Module 6).
8. **Responsibility:** a privacy and fairness review (and group evaluation if people appear), and an error-cost table (Module 6).
9. **Model card and datasheet** (Module 6).
10. **Report** (800–1,200 words): decisions, results, limitations and next steps.

> **Free route:** train and evaluate in free cloud notebooks with public datasets or your own photos; use open models for the foundation-model comparison.

#### 3. Self-check rubric

| Area | Strong work |
|---|---|
| **Data** | Representative, well labelled, leakage-free |
| **Modelling** | Justified choices; fair comparison with foundation models |
| **Evaluation** | Right metrics; per-class and per-condition results; honest error analysis |
| **Deployment** | Matches the target; preprocessing consistent; handles bad inputs |
| **Responsibility** | Privacy protected; fairness and error costs addressed |
| **Documentation** | Clear model card, datasheet and report |

#### 4. Share it (optional)

Share your evaluation table and one lesson learned in the lesson's **Q&A** tab (no images of identifiable people), and review another learner's project.

#### Your turn

Build, evaluate and document your system. Mark this lesson complete when it's finished.`,
          lecture_notes: `#### Key points
- Ten parts: problem, data, model, foundation-model comparison, evaluation, deployment, robustness, responsibility, documentation, report.
- Avoid people-analysis projects unless you can meet every Module 6 requirement.
- Free notebooks, public datasets and open models make it achievable at no cost.

#### Your checklist
- Problem and data ready, without leakage.
- Model trained and compared with a foundation-model approach.
- Evaluation, robustness and responsibility checks done.
- Deployment, model card, datasheet and report complete.`,
          duration_seconds: 9000,
          position: 1,
          is_free_preview: false,
          is_completed: false,
        },
        {
          id: 'les_cve_07_02',
          section_id: 'sec_cve_07',
          title: '7.2 Course review and final test preparation',
          type: 'article',
          summary: 'The big ideas from every module, ten self-test questions and test tips.',
          implementation_tip: 'Answer the ten self-test questions without notes before starting the final test.',
          content: `### Course review and final test preparation

Revise the lasting ideas from every module before the final test.

#### 1. The big ideas, module by module

**Module 1: Images and data.** Images as (channels, height, width) tensors; BGR vs RGB; EXIF rotation. Tasks: classification, detection, semantic/instance segmentation, keypoints, tracking, OCR, image-text. Approaches: classical, train, pretrained, foundation models. Data like deployment; guidelines and agreement; split by group to avoid leakage; realistic augmentation; per-class evaluation for imbalance.

**Module 2: Classification.** Backbones and heads; feature extraction vs fine-tuning at lower learning rates; matching preprocessing; model size for the target. Per-class precision, recall, F1, confusion matrices, calibration, "not sure" thresholds and an "other" class; hunt shortcuts with error review and explanation maps; test set once.

**Module 3: Detection and segmentation.** Boxes, confidence, NMS, IoU; two-stage, one-stage, transformer and open-vocabulary detectors; fine-tuning formats; licences; mAP plus task metrics; tiling and tracking. Semantic, instance and panoptic segmentation; U-Net, Mask R-CNN; promptable segmentation for labelling; mIoU and Dice.

**Module 4: Foundation models.** CLIP-style shared embeddings for zero-shot classification, search and deduplication; wording matters; linear probes. Multimodal language models for description and extraction; validate structured output; compare with trained models on cost, volume, offline needs, precision, consistency and privacy; evaluate and keep humans in the loop.

**Module 5: Deployment.** Optimise for the target; quantisation, pruning, distillation; ONNX export with output checks; identical preprocessing. Pipelines with capture guidance, quality checks, "not sure" paths, humans in the loop, monitoring and retraining.

**Module 6: Responsible vision.** Group evaluation; images as personal data and biometrics as special data; minimise and anonymise; EU AI Act prohibitions and high-risk uses. Distribution shift; stress tests; adversarial risks in proportion; error costs and human oversight; datasheets and model cards.

#### 2. Ten questions to test yourself

1. What shape is a batch of RGB images in PyTorch?
2. Why split data by group, and what groups might you use?
3. Compare feature extraction and fine-tuning.
4. Why check calibration, and how do you use confidence in an app?
5. What do NMS and IoU do in detection?
6. What is the difference between semantic and instance segmentation?
7. When is a CLIP-style model a good choice, and when not?
8. Name three ways to make a model faster on a phone.
9. Name four privacy protections for images.
10. What is distribution shift, and how do you test for it?

#### 3. Test tips

- Read every option; several may sound reasonable, and one fits best.
- Think in principles: data like deployment, no leakage, per-class and per-group metrics, identical preprocessing, error costs and privacy by design.
- Flag uncertain questions and return to them.

#### 4. Keep learning

- **Follow official documentation** for torchvision, your detection and segmentation libraries, and runtimes.
- **Read model cards and licences** for every model you use.
- **Next steps at ReactJav:** [Deploying AI Apps to the Cloud](/courses/deploying-ai-apps-to-the-cloud-mlops-basics), [AI Governance, Risk and Data Protection](/courses/ai-governance-risk-and-data-protection) and [AI Capstone: Solve a Real Problem](/courses/ai-capstone-solve-a-real-problem).

Good luck with the final test!`,
          lecture_notes: `#### Key points
- Revise each module: images and data; classification; detection and segmentation; foundation models; deployment; responsible vision.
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
