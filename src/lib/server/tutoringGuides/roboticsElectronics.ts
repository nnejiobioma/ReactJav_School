import type { TutoringGuide } from '@/types/tutoringGuide';
import { CHILD_SAFEGUARDING, GENERAL_TEACHING_TIPS, STANDARD_LESSON_SHAPE, lesson, progressReport } from './shared';

/** Instructor guide: Robotics & Electronics (track id robotics-electronics). Staff only. */
export const ROBOTICS_ELECTRONICS_GUIDE: TutoringGuide = {
  trackId: 'robotics-electronics',
  updated: '2026-12-24',
  summary:
    'Robotics & Electronics teaches learners aged 10 and up to build circuits and code things that move, light up and sense the world. They start with simple circuits and the micro:bit (block coding), move to Arduino and text-based code, and finish by building a small robot. The track is 24 one-hour lessons, usually 2 a week for 12 weeks. Teaching hands-on work over video needs careful set-up: ask for a second camera angle or a phone pointed at the desk if possible.',
  atAGlance: [
    { label: 'Length', value: '24 one-hour lessons (about 12 weeks at 2 a week)' },
    { label: 'Learners', value: 'Ages 10 and up; no coding needed' },
    { label: 'Tools', value: 'micro:bit and MakeCode, Arduino Uno and the Arduino IDE, Tinkercad Circuits or Wokwi simulators' },
    { label: 'Kit', value: 'micro:bit starter kit, Arduino starter kit, then a 2-wheel robot chassis kit (the family buys these on your advice)' },
    { label: 'Projects', value: 'Step counter or reaction game (lesson 10), night light or plant monitor (lesson 16), small robot (lesson 24)' },
  ],
  beforeFirstLesson: [
    'Read the request: age, any electronics or coding experience, and whether the family already owns a kit.',
    'Send the parent a clear kit list with prices before lesson 1. Learners without a kit can start with Tinkercad Circuits or Wokwi (free simulators), so nobody waits for a parcel.',
    'Ask for a set-up where you can see the desk: a phone on a stand or a webcam pointed down helps a lot.',
    'Read the safety rules in this guide and plan to go through them in lesson 1.',
    'For learners under 13, ask that an adult is nearby during building lessons.',
  ],
  firstLesson: {
    intro: 'Start with safety and a quick win: by the end of lesson 1, the learner should light an LED, either for real or in a simulator.',
    questions: [
      'What kind of robot or gadget would you like to build?',
      'Have you used a micro:bit, Arduino or LEGO robotics before?',
      'Have you done any coding (Scratch, Python)?',
      'Do you have a kit yet? Can you show me what is in it?',
    ],
    placement: [
      { ifLearner: 'is 10–12 or new to coding', then: 'Spend longer on the micro:bit with blocks, and use the simulator before real circuits.' },
      { ifLearner: 'has coded before but not built circuits', then: 'Move faster through the micro:bit and give more time to Arduino circuits.' },
      { ifLearner: 'has used Arduino before', then: 'Skip to module 3 quickly and spend more time on the robot and stretch features.' },
    ],
  },
  lessonShape: STANDARD_LESSON_SHAPE,
  teachingTips: [
    ...GENERAL_TEACHING_TIPS,
    'Build in the simulator first, then for real. It avoids wiring mistakes and broken parts.',
    'Ask the learner to hold parts up to the camera and describe where each wire goes. Talking it through finds most mistakes.',
    'Use the same wire colours every time: red for power, black for ground.',
    'Unplug power before changing any wiring. Make it a habit from the first lesson.',
  ],
  modules: [
    {
      title: 'Electricity and circuits made simple, and how to work safely',
      lessons: [
        lesson(1, 'Welcome, kit check and safety', 'Know the safety rules and light an LED.', [
          [10, 'Get to know the learner with the first-lesson questions.'],
          [15, 'Safety rules: low voltage only, never mains; unplug before changing wires; batteries can get hot; small parts away from little siblings; no soldering without an adult.'],
          [10, 'Kit check: name each part as the learner holds it up.'],
          [20, 'Light an LED with a battery and a resistor (or in Tinkercad Circuits).'],
          [5, 'Wrap-up and homework.'],
        ], 'Can the learner say the safety rules back to you?', 'Find 3 things at home with circuits inside, and what powers them.'),
        lesson(2, 'What is a circuit?', 'Explain a complete circuit, current, voltage and why LEDs need resistors.', [
          [5, 'Share the homework.'],
          [15, 'Water-pipe comparison: voltage is pressure, current is flow, a resistor is a narrow pipe.'],
          [25, 'In the simulator: what happens without a resistor? With different resistors?'],
          [10, 'Check task: find the break in a broken circuit diagram.'],
          [5, 'Wrap-up and homework.'],
        ], 'The learner explains why the LED needs a resistor.', 'Draw a circuit with a switch.'),
        lesson(3, 'Switches, series and parallel', 'Build circuits with switches and two LEDs in series and in parallel.', [
          [5, 'Look at the drawing.'],
          [15, 'Series versus parallel: what happens to the brightness?'],
          [25, 'Build both with a push button (simulator first, then real).'],
          [10, 'Check task: predict what happens when one LED is removed in each circuit.'],
          [5, 'Wrap-up and homework.'],
        ], 'Predictions are right.', 'Look at a breadboard picture and work out which holes are connected.'),
        lesson(4, 'Breadboards and circuit diagrams', 'Use a breadboard and read a simple circuit diagram.', [
          [5, 'Talk about the breadboard picture.'],
          [15, 'How breadboard rows and power rails connect; circuit symbols.'],
          [25, 'Build three circuits from diagrams on the breadboard.'],
          [10, 'Check task: spot the wiring mistake in a photo.'],
          [5, 'Wrap-up and homework.'],
        ], 'Circuits match their diagrams.', 'Open makecode.microbit.org and explore the blocks.'),
      ],
      commonMistakes: [
        { mistake: 'LED in backwards', help: 'The long leg goes to the positive side.' },
        { mistake: 'Parts in the same breadboard row by accident', help: 'Trace the rows with a finger on camera.' },
        { mistake: 'No resistor with an LED', help: 'Always a resistor (220–330 Ω for most kits).' },
      ],
    },
    {
      title: 'Coding the micro:bit: lights, buttons and sensors',
      lessons: [
        lesson(5, 'micro:bit lights', 'Show pictures, text and animations on the LED grid.', [
          [5, 'What did the learner find in MakeCode?'],
          [15, 'MakeCode tour, simulator and downloading to the micro:bit.'],
          [25, 'Name badge and a beating-heart animation.'],
          [10, 'Check task: make a countdown from 5.'],
          [5, 'Wrap-up and homework.'],
        ], 'The program runs on the real micro:bit (or simulator).', 'Design a 5×5 icon on paper.'),
        lesson(6, 'Buttons and events', 'React to buttons A, B and shaking.', [
          [5, 'Code the paper icon.'],
          [15, 'Event blocks: on button pressed, on shake.'],
          [25, 'Dice that rolls when shaken; a counter on button presses.'],
          [10, 'Check task: A adds 1, B takes 1 away, A+B resets.'],
          [5, 'Wrap-up and homework.'],
        ], 'The counter works.', 'Think of a game that uses the buttons.',
        'on shake\n  set roll to pick random 1 to 6\n  show number roll'),
        lesson(7, 'Sensors', 'Read light, temperature and movement sensors.', [
          [5, 'Hear the game idea.'],
          [15, 'Built-in sensors and showing their values.'],
          [25, 'A thermometer, a night light that turns on in the dark, and a tilt detector.'],
          [10, 'Check task: show a different icon when it is cold or warm.'],
          [5, 'Wrap-up and homework.'],
        ], 'The sensor programs respond correctly.', 'Choose project 1: step counter or reaction game.'),
        lesson(8, 'Variables and a step counter', 'Use a variable to count steps with the accelerometer.', [
          [5, 'Talk about the project choice.'],
          [15, 'Variables in MakeCode; counting shakes.'],
          [25, 'Step counter: count steps and show the total on button A.'],
          [10, 'Check: walk 20 steps; is the count close?'],
          [5, 'Wrap-up and homework.'],
        ], 'The count is close to the real number.', 'Plan the project 1 features on paper.'),
        lesson(9, 'Project 1: building', 'Build the step counter or reaction game.', [
          [5, 'Look at the plan.'],
          [40, 'Build and test.'],
          [10, 'Test with real use (walking, or playing against the tutor).'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 1 marking guide.', 'Use the project for a day and note one improvement.'),
        lesson(10, 'Project 1: finish and show', 'Finish and present project 1.', [
          [5, 'Share the improvement idea.'],
          [25, 'Improve and finish.'],
          [20, 'Present: how it works and what each block does.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 1 meets every must-have item.', 'Install the Arduino IDE with a parent, or open Wokwi in the browser.'),
      ],
      commonMistakes: [
        { mistake: 'Program not downloaded to the micro:bit', help: 'Use the Download button and check the device is connected.' },
        { mistake: 'Variable not reset', help: 'Set it to 0 in “on start”.' },
        { mistake: 'Shake counts too many steps', help: 'Add a short pause after each count.' },
      ],
    },
    {
      title: 'Arduino basics: LEDs, buzzers and reading sensors',
      lessons: [
        lesson(11, 'Hello, Arduino: blink', 'Upload a program that blinks an LED and change its timing.', [
          [5, 'Check the IDE or Wokwi is ready.'],
          [15, 'The Arduino board, setup() and loop(), pins, uploading.'],
          [25, 'Blink the built-in LED, then an external LED on a pin; make traffic lights.'],
          [10, 'Check task: make an SOS pattern.'],
          [5, 'Wrap-up and homework.'],
        ], 'The traffic lights work in the right order.', 'Compare MakeCode blocks with Arduino code: what is the same?',
        'void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(500);\n  digitalWrite(13, LOW);\n  delay(500);\n}', 'cpp'),
        lesson(12, 'Buttons', 'Read a button and use if to react to it.', [
          [5, 'Talk about blocks versus code.'],
          [15, 'digitalRead, INPUT_PULLUP and if/else.'],
          [25, 'Button turns an LED on; then a button that toggles it.'],
          [10, 'Check task: two buttons, two LEDs.'],
          [5, 'Wrap-up and homework.'],
        ], 'Buttons work reliably.', 'Think of a gadget that uses light or a dial.'),
        lesson(13, 'Analog sensors and the serial monitor', 'Read a light sensor and a dial, and print values.', [
          [5, 'Hear the gadget idea.'],
          [15, 'analogRead, the 0–1023 range, Serial.println and the serial plotter.'],
          [25, 'Light sensor (LDR) values; a dial controls LED brightness with analogWrite.'],
          [10, 'Check task: an LED turns on below a light level the learner chooses.'],
          [5, 'Wrap-up and homework.'],
        ], 'Values print and the threshold works.', 'Choose project 2: smart night light or plant monitor.'),
        lesson(14, 'Sounds with a buzzer', 'Play tones and alarms with a buzzer.', [
          [5, 'Talk about the project choice.'],
          [15, 'tone() and noTone(); frequency and duration.'],
          [25, 'Play a short tune and a sensor alarm.'],
          [10, 'Check task: beep faster as it gets darker.'],
          [5, 'Wrap-up and homework.'],
        ], 'The alarm reacts to the sensor.', 'Plan project 2 on paper: parts, wiring and behaviour.'),
        lesson(15, 'Project 2: building', 'Build the night light or plant monitor.', [
          [5, 'Look at the plan.'],
          [40, 'Build in the simulator, then for real, and test.'],
          [10, 'Test in real conditions (dark room, dry soil).'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 2 marking guide.', 'Use it for a day and note what to improve.'),
        lesson(16, 'Project 2: finish and show', 'Finish and present project 2.', [
          [5, 'Share the notes.'],
          [25, 'Improve and tidy the wiring and code.'],
          [20, 'Present the gadget and the code.'],
          [5, 'Marking together.'],
          [5, 'Wrap-up and homework.'],
        ], 'Project 2 meets every must-have item.', 'Find a robot online and list its sensors and motors.'),
      ],
      commonMistakes: [
        { mistake: 'Wrong board or port selected', help: 'Check Tools → Board and Port before uploading.' },
        { mistake: 'Missing semicolons or braces', help: 'Read the first error message only, and check the line above it.' },
        { mistake: 'Button gives random readings', help: 'Use INPUT_PULLUP or a pull-down resistor.' },
        { mistake: 'Serial monitor speed does not match', help: 'Same number in Serial.begin and the monitor.' },
      ],
    },
    {
      title: 'Making things move with motors and servos',
      lessons: [
        lesson(17, 'Servos', 'Move a servo to set angles.', [
          [5, 'Share the robot research.'],
          [15, 'The Servo library, angles from 0 to 180.'],
          [25, 'Sweep a servo, then control it with a dial; build a pointer or waving arm.'],
          [10, 'Check task: move to 3 angles in order.'],
          [5, 'Wrap-up and homework.'],
        ], 'The servo moves to the right angles.', 'Check that the robot chassis kit has arrived, and lay out its parts.'),
        lesson(18, 'DC motors and a motor driver', 'Drive two motors forwards, backwards and turning with a motor driver.', [
          [5, 'Look at the chassis parts.'],
          [15, 'Why motors need a driver and their own batteries (never power motors from an Arduino pin).'],
          [25, 'Wire the motor driver and write forward, back, left, right and stop functions.'],
          [10, 'Check: the wheels turn the right way for each function.'],
          [5, 'Wrap-up and homework.'],
        ], 'All five functions work.', 'Build the chassis with a parent’s help (no wiring yet).'),
        lesson(19, 'Measuring distance', 'Read an ultrasonic distance sensor.', [
          [5, 'Look at the built chassis.'],
          [15, 'How the HC-SR04 sensor measures distance with sound.'],
          [25, 'Print distances, then an LED or buzzer that warns when something is close.'],
          [10, 'Check task: measure 3 objects and compare with a ruler.'],
          [5, 'Wrap-up and homework.'],
        ], 'Readings are close to the ruler.', 'Choose: obstacle-avoiding or line-following robot.'),
      ],
      commonMistakes: [
        { mistake: 'Arduino resets when motors start', help: 'Power the motors from their own batteries and connect the grounds.' },
        { mistake: 'One wheel turns the wrong way', help: 'Swap that motor’s two wires, or swap it in code.' },
        { mistake: 'Servo jitters', help: 'Give the servo enough power and avoid long delays in loop().' },
      ],
    },
    {
      title: 'Designing and building a simple robot',
      lessons: [
        lesson(20, 'Robot design', 'Plan the robot’s behaviour, wiring and code structure.', [
          [5, 'Talk about the choice.'],
          [20, 'Behaviour as a flowchart: sense, decide, act.'],
          [25, 'Wiring plan and a list of functions to write.'],
          [5, 'Check: the plan is complete.'],
          [5, 'Wrap-up and homework.'],
        ], 'Flowchart and wiring plan are ready.', 'Gather all the parts for wiring.'),
        lesson(21, 'Building and wiring the robot', 'Wire the robot and test each part on its own.', [
          [5, 'Parts check on camera.'],
          [40, 'Wire motors, driver and sensor; test each part with a small test program.'],
          [10, 'Check: every part passes its test.'],
          [5, 'Wrap-up and homework.'],
        ], 'Each part works on its own.', 'Charge or replace the batteries.'),
        lesson(22, 'Coding the robot', 'Combine sensing and moving into the robot’s behaviour.', [
          [5, 'Agree on today’s goal.'],
          [40, 'Code the behaviour from the flowchart (avoid obstacles or follow a line).'],
          [10, 'First test runs on the floor.'],
          [5, 'Wrap-up and homework.'],
        ], 'Use the project 3 marking guide.', 'Build a small test course at home.'),
        lesson(23, 'Testing and improving', 'Tune the robot to work reliably on the test course.', [
          [5, 'Look at the test course.'],
          [40, 'Run, observe, change one number at a time (speeds, distances, turn times).'],
          [10, 'Record how many runs succeed out of 5.'],
          [5, 'Wrap-up and homework.'],
        ], 'At least 4 of 5 runs succeed.', 'Prepare a short demo and explanation.'),
        lesson(24, 'Showcase and next steps', 'Demonstrate the robot and agree next steps.', [
          [20, 'Showcase: the robot on the test course, plus projects 1 and 2.'],
          [15, 'Final review: circuits, sensors, code and safety.'],
          [15, 'Certificate check.'],
          [10, 'Next steps: robotics competitions, Python Programming, or more sensors and a Raspberry Pi.'],
        ], 'Certificate requirements met, or a short plan to finish them.', 'None. Send the final progress report within 3 days.'),
      ],
      commonMistakes: [
        { mistake: 'Testing everything at once', help: 'Test each part on its own first.' },
        { mistake: 'Changing many numbers between tests', help: 'Change one number, then test.' },
        { mistake: 'Flat batteries cause strange behaviour', help: 'Check batteries first when the robot acts oddly.' },
      ],
    },
  ],
  projects: [
    {
      title: 'Project 1: a step counter or reaction game on the micro:bit',
      when: 'Lessons 8–10',
      brief: 'A useful or fun micro:bit program using buttons and sensors: a step counter, or a reaction-time game for two players.',
      mustHave: ['Uses at least one sensor or both buttons', 'Uses a variable', 'Shows clear output on the LED grid', 'Tested in real use'],
      stretch: ['Two micro:bits talking by radio', 'A daily goal with a celebration'],
      rubric: [
        { criterion: 'It works', secure: 'Reliable in real use.', developing: 'Works only sometimes.' },
        { criterion: 'Understanding', secure: 'Explains every block.', developing: 'Needs prompting.' },
      ],
    },
    {
      title: 'Project 2: a smart night light or plant monitor with Arduino',
      when: 'Lessons 13–16',
      brief: 'An Arduino gadget that senses something (light or soil moisture) and reacts with LEDs or a buzzer.',
      mustHave: ['Reads an analog sensor', 'Reacts at a sensible threshold', 'Tidy wiring matching a diagram', 'Prints readings to the serial monitor'],
      stretch: ['Adjustable threshold with a dial', 'Different colours for different levels'],
      rubric: [
        { criterion: 'Circuit', secure: 'Correct, tidy and safe.', developing: 'Messy or needs fixing.' },
        { criterion: 'Code', secure: 'Clear, with comments.', developing: 'Copied without understanding.' },
        { criterion: 'Testing', secure: 'Tested in real conditions.', developing: 'Only tested once.' },
      ],
    },
    {
      title: 'Project 3: a small robot that avoids obstacles or follows a line',
      when: 'Lessons 17–24',
      brief: 'A two-wheeled robot that senses its surroundings and moves by itself.',
      mustHave: ['Moves forwards, backwards and turns', 'Uses a sensor to decide what to do', 'Succeeds on a simple test course at least 4 out of 5 times', 'Code organised into functions'],
      stretch: ['Speed control', 'A second behaviour mode switched by a button'],
      rubric: [
        { criterion: 'Reliability', secure: '4 or 5 of 5 runs succeed.', developing: 'Fewer than 4.' },
        { criterion: 'Design', secure: 'Clear flowchart and wiring plan.', developing: 'Built without a plan.' },
        { criterion: 'Problem solving', secure: 'Tuned it one change at a time.', developing: 'Random changes.' },
      ],
    },
  ],
  adapting: [
    { learner: 'Ages 10–12', advice: 'Longer on the micro:bit, more simulator time and an adult nearby for building. Use ready-made robot kits with clear instructions.' },
    { learner: 'Teenagers and adults', advice: 'More Arduino depth: functions, timing with millis() and more sensors.' },
    { learner: 'Learners without a kit yet', advice: 'Use Tinkercad Circuits and Wokwi for everything until the kit arrives.' },
    { learner: 'Learners who move fast', advice: 'Add radio, displays, Bluetooth control or a competition challenge.' },
  ],
  certificate: {
    intro: 'Mark the track complete only when every requirement is met.',
    requirements: [
      'Attended at least 20 of the 24 lessons (or caught up)',
      'All three projects meet their must-have items',
      'Can explain a circuit, a sensor reading and how the robot decides what to do',
      'Follows the safety rules without reminders',
    ],
  },
  progressReport: progressReport('every 4 weeks (after lessons 8, 16 and 24)', true),
  safeguarding: [
    ...CHILD_SAFEGUARDING,
    'Electronics safety: low-voltage kits only, never mains electricity. Unplug power before changing wiring. No soldering or hot glue without an adult present.',
    'Lithium batteries can be dangerous if damaged or short-circuited. Use the battery holders in the kit and tell an adult if a battery gets hot or swells.',
    'Recommend kits, but never take payment or order parts yourself; the family buys them.',
  ],
  resources: [
    { label: 'micro:bit MakeCode', note: 'Free block and Python editor with a simulator', url: 'https://makecode.microbit.org/' },
    { label: 'Arduino IDE', note: 'Free software for Arduino boards', url: 'https://www.arduino.cc/en/software' },
    { label: 'Tinkercad Circuits', note: 'Free circuit and Arduino simulator (account needed; parent for under-13s)', url: 'https://www.tinkercad.com/circuits' },
    { label: 'Wokwi', note: 'Free Arduino simulator in the browser', url: 'https://wokwi.com/' },
    { label: 'Arduino documentation', note: 'Built-in examples and reference', url: 'https://docs.arduino.cc/' },
  ],
};
