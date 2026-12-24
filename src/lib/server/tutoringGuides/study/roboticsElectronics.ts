import type { GuideLessonStudy, GuideSource } from '@/types/tutoringGuide';

/**
 * Study notes and sources for the Robotics & Electronics guide (track id
 * robotics-electronics: circuits, micro:bit, Arduino, a simple robot), keyed
 * by lesson number. Staff only. Low-voltage battery and USB projects only.
 * Every link was checked when it was added (December 2026).
 */

const s = (label: string, url: string, note: string): GuideSource => ({ label, url, note });
const SF = 'https://learn.sparkfun.com/tutorials';
const MC = 'https://makecode.microbit.org/reference';
const AR = 'https://docs.arduino.cc';

const MICROBIT_START = s('Getting started with the micro:bit (official)', 'https://microbit.org/get-started/getting-started/introduction/', 'The Micro:bit Educational Foundation’s own introduction.');
const MAKECODE = s('Microsoft MakeCode for micro:bit', 'https://makecode.microbit.org/', 'The free block and JavaScript editor, with a built-in simulator if no board is to hand.');
const MICROBIT_FEATURES = s('micro:bit features overview (official)', 'https://microbit.org/get-started/features/overview/', 'What each part of the board does: LEDs, buttons, sensors, pins.');
const MICROBIT_PROJECTS = s('micro:bit Make it: code it projects', 'https://microbit.org/projects/make-it-code-it/', 'Official project ideas with step-by-step instructions.');
const AR_START = s('Getting started with Arduino (official)', `${AR}/learn/starting-guide/getting-started-arduino/`, 'Arduino’s own guide to boards, the IDE and uploading code.');
const AR_REF = s('Arduino language reference', `${AR}/language-reference/`, 'Official reference for every Arduino function.');
const TINKERCAD = s('Tinkercad Circuits (Autodesk)', 'https://www.tinkercad.com/circuits', 'Free online circuit and Arduino simulator. Great for practising without a kit.');
const WOKWI = s('Wokwi simulator', 'https://wokwi.com/', 'Free online Arduino simulator with servos, sensors and displays.');

export const ROBOTICS_ELECTRONICS_STUDY: Record<number, GuideLessonStudy> = {
  1: {
    notes: [
      'Safety first: this track uses only low-voltage batteries and USB power, never mains electricity. Rules: never connect a battery’s two ends directly (a short circuit makes it hot), unplug before changing wires, keep drinks away and ask before touching anything that feels warm.',
      'An LED (light-emitting diode) lights only one way round: the long leg (anode, +) goes towards positive, the short leg (cathode, −) towards negative. It needs a resistor in series, or too much current flows and it burns out.',
    ],
    keyTerms: [
      { term: 'LED', meaning: 'A small light that only works one way round.' },
      { term: 'Short circuit', meaning: 'A path with almost no resistance between + and −; dangerous, it gets hot.' },
      { term: 'Resistor', meaning: 'A part that limits current, protecting the LED.' },
    ],
    misconceptions: [
      { idea: 'An LED that does not light is broken.', correction: 'Usually it is the wrong way round. Turn it around first.' },
      { idea: 'Low voltage means nothing can go wrong.', correction: 'Short circuits can still make batteries hot. Follow the rules.' },
    ],
    questions: ['Which leg of the LED is positive?', 'Why do we need a resistor?'],
    sources: [s('Light-emitting diodes (SparkFun)', `${SF}/light-emitting-diodes-leds/all`, 'How LEDs work, polarity and choosing a resistor.'), s('All about batteries (Adafruit)', 'https://learn.adafruit.com/all-about-batteries', 'Battery types and safety.'), TINKERCAD],
  },
  2: {
    notes: [
      'A circuit is a complete loop from the positive side of the power source, through the parts, back to the negative side. If the loop is broken anywhere, nothing works.',
      'Voltage is the “push” (measured in volts, V). Current is the flow (amps, A; small currents in milliamps, mA). Resistance slows the flow (ohms, Ω). Ohm’s law: V = I × R. For an LED on 5 V, a 220–330 Ω resistor keeps the current safe.',
    ],
    keyTerms: [
      { term: 'Circuit', meaning: 'A complete loop that electricity flows around.' },
      { term: 'Voltage (V)', meaning: 'The push that makes current flow.' },
      { term: 'Current (A)', meaning: 'How much electricity flows.' },
      { term: 'Resistance (Ω)', meaning: 'How much a part resists the flow.' },
    ],
    misconceptions: [
      { idea: 'Electricity is used up by the bulb.', correction: 'Current flows all the way round; energy is transferred, not the current used up.' },
      { idea: 'Only one wire is needed.', correction: 'There must be a complete loop back to the battery.' },
    ],
    questions: ['Where is the gap in this circuit?', 'What happens if we use a bigger resistor?'],
    sources: [s('What is a circuit? (SparkFun)', `${SF}/what-is-a-circuit/all`, 'Clear introduction to circuits.'), s('Voltage, current, resistance and Ohm’s law (SparkFun)', `${SF}/voltage-current-resistance-and-ohms-law/all`, 'The three ideas with a water analogy.'), TINKERCAD],
  },
  3: {
    notes: [
      'A switch opens or closes the gap in a circuit. In series, parts are in one line: the same current flows through each, and if one breaks, all go off. In parallel, each part has its own path: if one breaks, the others stay on.',
      'Two LEDs in series need more voltage to light; in parallel, each needs its own resistor.',
    ],
    keyTerms: [
      { term: 'Series', meaning: 'Parts connected one after another in a single loop.' },
      { term: 'Parallel', meaning: 'Parts on separate branches, each with its own path.' },
      { term: 'Switch', meaning: 'Opens or closes a circuit.' },
    ],
    misconceptions: [{ idea: 'Series and parallel are the same if the LEDs light.', correction: 'Remove one LED: in series all go off; in parallel the other stays on.' }],
    questions: ['What happens if one LED is removed in series? In parallel?', 'Which is used in house lights, and why?'],
    sources: [s('Series and parallel circuits (SparkFun)', `${SF}/series-and-parallel-circuits/all`, 'Both kinds explained with diagrams.'), TINKERCAD, s('What is a circuit? (SparkFun)', `${SF}/what-is-a-circuit/all`, 'Review of circuit basics.')],
  },
  4: {
    notes: [
      'A breadboard connects parts without soldering. The short rows of 5 holes in the middle are connected; the long rails down the sides are for power (+) and ground (−). The gap down the middle separates the two halves.',
      'A circuit diagram (schematic) uses symbols: battery, resistor, LED, switch and lines for wires. Reading one and building it on a breadboard is a key skill.',
    ],
    keyTerms: [
      { term: 'Breadboard', meaning: 'A board for building circuits without soldering.' },
      { term: 'Rail', meaning: 'The long strips at the side for power and ground.' },
      { term: 'Schematic', meaning: 'A circuit diagram using symbols.' },
    ],
    misconceptions: [
      { idea: 'All holes in a row across the board are connected.', correction: 'Each 5-hole strip is separate, and the middle gap splits rows in two.' },
      { idea: 'The rails are connected all the way along on every board.', correction: 'On some large boards the rails are split in the middle. Check or add a jumper.' },
    ],
    questions: ['Which holes are connected to this one?', 'Which symbol is the resistor?'],
    sources: [s('How to use a breadboard (SparkFun)', `${SF}/how-to-use-a-breadboard/all`, 'Detailed guide with photos.'), s('How to read a schematic (SparkFun)', `${SF}/how-to-read-a-schematic/all`, 'Symbols and reading diagrams.'), TINKERCAD],
  },
  5: {
    notes: [
      'The micro:bit is a small programmable board with a 5×5 LED grid, two buttons, sensors and a radio. Code is written in MakeCode (blocks or JavaScript) and downloaded to the board over USB. The simulator shows the result before downloading.',
      '“show leds”, “show icon”, “show string” and “show number” display things. Pauses control animation speed.',
    ],
    keyTerms: [
      { term: 'micro:bit', meaning: 'A small programmable board for learning.' },
      { term: 'Simulator', meaning: 'An on-screen micro:bit that runs your code.' },
      { term: 'Download / flash', meaning: 'Copy the program onto the board.' },
    ],
    misconceptions: [{ idea: 'Code runs on the board as soon as you write it.', correction: 'You must download it to the micro:bit (or use the simulator).' }],
    questions: ['How would you make a heart beat?', 'What does pause change?'],
    sources: [MICROBIT_START, MAKECODE, s('show leds (MakeCode reference)', `${MC}/basic/show-leds`, 'Drawing pictures on the LED grid.')],
  },
  6: {
    notes: [
      'Events start code when something happens: “on button A pressed”, “on button B pressed”, “on shake”. This is like Scratch’s hat blocks.',
      'The dice example uses a variable and “pick random 1 to 6”. Discuss why each shake gives a different number.',
    ],
    keyTerms: [
      { term: 'Event', meaning: 'Something that happens, like a button press, that starts code.' },
      { term: 'Gesture', meaning: 'A movement the micro:bit can detect, like shake or tilt.' },
      { term: 'Random', meaning: 'A number the program picks unpredictably.' },
    ],
    misconceptions: [{ idea: '“pick random 1 to 6” never gives 6.', correction: 'In MakeCode both ends are included.' }],
    questions: ['What starts this code?', 'How could you make a coin-toss instead?'],
    sources: [s('on gesture (MakeCode reference)', `${MC}/input/on-gesture`, 'Shake and other gestures.'), MAKECODE, MICROBIT_PROJECTS],
  },
  7: {
    notes: [
      'The micro:bit has a light sensor (the LEDs themselves), a temperature sensor (inside the processor, so it reads a bit warm) and an accelerometer that measures movement and tilt.',
      'Show values with “show number” in a forever loop, then use an if to react, for example a night light when light level is below 50.',
    ],
    keyTerms: [
      { term: 'Sensor', meaning: 'A part that measures something in the world.' },
      { term: 'Accelerometer', meaning: 'A sensor that measures movement and tilt.' },
      { term: 'Reading', meaning: 'The value a sensor gives.' },
    ],
    misconceptions: [{ idea: 'The temperature sensor gives the exact room temperature.', correction: 'It measures the chip, which can be a little warmer than the room.' }],
    questions: ['What number does the light sensor give in the dark?', 'What threshold would you choose?'],
    sources: [s('light level (MakeCode reference)', `${MC}/input/light-level`, 'How the light sensor works.'), s('temperature (MakeCode reference)', `${MC}/input/temperature`, 'Temperature reading.'), s('acceleration (MakeCode reference)', `${MC}/input/acceleration`, 'Accelerometer values.')],
  },
  8: {
    notes: [
      'A step counter uses a variable called steps, set to 0 at start, and “on shake” to change steps by 1 and show it. Button A can reset it.',
      'Real step counters filter out small movements; discuss why shaking the board is not exactly like walking.',
    ],
    keyTerms: [{ term: 'Variable', meaning: 'A named value that can change.' }, { term: 'Reset', meaning: 'Set a value back to its start.' }],
    misconceptions: [{ idea: 'The variable remembers its value after unplugging.', correction: 'Variables reset when the board restarts.' }],
    questions: ['Where do we set steps to 0?', 'Why might it count too many steps?'],
    sources: [s('Step counter project (MakeCode)', 'https://makecode.microbit.org/projects/step-counter', 'Official step counter tutorial.'), MAKECODE, MICROBIT_FEATURES],
  },
  9: {
    notes: ['Project 1 is the step counter or a reaction game. Plan inputs (buttons, shake), outputs (LEDs, sound) and variables, then build and test in the simulator before downloading.'],
    keyTerms: [{ term: 'Input / output', meaning: 'What goes into the device (buttons) and what comes out (lights, sound).' }],
    misconceptions: [{ idea: 'If it works in the simulator, it works on the board.', correction: 'Real sensors are noisier. Always test on the board.' }],
    questions: ['What are the inputs and outputs?', 'What happens on the real board that did not in the simulator?'],
    sources: [MICROBIT_PROJECTS, MAKECODE, MICROBIT_FEATURES],
  },
  10: {
    notes: ['Finish and present project 1, explaining inputs, outputs and variables. Add a stretch feature if time allows, such as sound or a high score.'],
    keyTerms: [{ term: 'Demo', meaning: 'Showing a project working.' }],
    misconceptions: [{ idea: 'A demo can be unrehearsed.', correction: 'Practise the demo once so it works on the day.' }],
    questions: ['What would you add next?', 'What was the hardest part?'],
    sources: [MICROBIT_PROJECTS, MAKECODE, MICROBIT_START],
  },
  11: {
    notes: [
      'Arduino programs (sketches) are written in C++ in the Arduino IDE. setup() runs once at start; loop() runs again and again. pinMode sets a pin as OUTPUT; digitalWrite turns it HIGH (on) or LOW (off); delay pauses in milliseconds.',
      'Pin 13 on an Arduino Uno has a built-in LED, so blink works with no wiring. Every statement ends with a semicolon.',
    ],
    keyTerms: [
      { term: 'Sketch', meaning: 'An Arduino program.' },
      { term: 'setup() / loop()', meaning: 'setup runs once; loop repeats forever.' },
      { term: 'Pin', meaning: 'A connection on the board that can be on/off or read a value.' },
      { term: 'Millisecond', meaning: 'One thousandth of a second. delay(500) is half a second.' },
    ],
    walkthrough: ['Open File > Examples > Basics > Blink and upload it.', 'Explain setup, loop, pinMode and digitalWrite.', 'Change both delays to 100, upload, then try a heartbeat pattern.', 'Remove a semicolon to show a compile error and read it together.'],
    misconceptions: [{ idea: 'delay(1) is one second.', correction: 'delay uses milliseconds: 1000 is one second.' }],
    questions: ['What runs once and what repeats?', 'How would you make it blink twice as fast?'],
    sources: [s('Blink example (Arduino)', `${AR}/built-in-examples/basics/Blink/`, 'Official Blink walkthrough.'), AR_START, WOKWI],
  },
  12: {
    notes: [
      'digitalRead reads a button as HIGH or LOW. A button needs a defined state when not pressed: use a pull-down resistor, or pinMode(pin, INPUT_PULLUP), which makes the pin HIGH when not pressed and LOW when pressed.',
      'Use if (digitalRead(2) == LOW) to react. Buttons can “bounce” (flicker on and off), so very fast counting may count extra presses.',
    ],
    keyTerms: [{ term: 'digitalRead', meaning: 'Reads whether a pin is HIGH or LOW.' }, { term: 'Pull-up resistor', meaning: 'Keeps a pin HIGH until a button pulls it LOW.' }, { term: 'Bounce', meaning: 'A button flickering on and off as it is pressed.' }],
    misconceptions: [{ idea: 'With INPUT_PULLUP, pressed is HIGH.', correction: 'With a pull-up, pressed reads LOW.' }],
    questions: ['What does the pin read when the button is not pressed?', 'Why might one press count twice?'],
    sources: [s('Button example (Arduino)', `${AR}/built-in-examples/digital/Button/`, 'Reading a button with a resistor.'), s('Input pull-up serial example (Arduino)', `${AR}/built-in-examples/digital/InputPullupSerial/`, 'Using INPUT_PULLUP.'), TINKERCAD],
  },
  13: {
    notes: [
      'analogRead reads a voltage on pins A0–A5 as a number from 0 to 1023. A light sensor (LDR with a resistor) or a potentiometer (dial) gives changing values.',
      'Serial.begin(9600) in setup and Serial.println(value) in loop send values to the Serial Monitor, which is the main debugging tool for Arduino.',
    ],
    keyTerms: [{ term: 'Analog', meaning: 'A value that can be anywhere in a range, not just on/off.' }, { term: 'analogRead', meaning: 'Reads a pin as 0–1023.' }, { term: 'Serial Monitor', meaning: 'A window that shows messages from the Arduino.' }],
    misconceptions: [{ idea: 'The Serial Monitor shows nothing because the code is broken.', correction: 'Check the baud rate matches Serial.begin (e.g. 9600).' }],
    questions: ['What value do you get when you cover the sensor?', 'What is the range of analogRead?'],
    sources: [s('AnalogReadSerial example (Arduino)', `${AR}/built-in-examples/basics/AnalogReadSerial/`, 'Reading a sensor and printing values.'), s('Serial Monitor (Arduino IDE 2)', `${AR}/software/ide-v2/tutorials/ide-v2-serial-monitor/`, 'Using the Serial Monitor.'), AR_REF],
  },
  14: {
    notes: ['A passive buzzer plays tones with tone(pin, frequency, duration); noTone stops it. Higher frequency means a higher note. Combine with sensors for alarms.', 'Keep volumes and durations short so lessons stay pleasant.'],
    keyTerms: [{ term: 'Frequency', meaning: 'How many vibrations per second (Hz). Higher is a higher note.' }, { term: 'tone()', meaning: 'Plays a note on a buzzer.' }],
    misconceptions: [{ idea: 'Any buzzer can play tunes.', correction: 'Active buzzers make one sound; passive buzzers can play different notes with tone().' }],
    questions: ['How would you make an alarm sound?', 'What frequency gives a higher note?'],
    sources: [s('toneMelody example (Arduino)', `${AR}/built-in-examples/digital/toneMelody/`, 'Playing a melody.'), AR_REF, WOKWI],
  },
  15: {
    notes: ['Project 2 is a night light (light sensor turns an LED on in the dark) or a plant monitor (soil sensor triggers a buzzer). Choose a threshold by printing readings first.', 'Build and test the circuit in parts: sensor readings first, then the output, then the logic.'],
    keyTerms: [{ term: 'Threshold', meaning: 'The value where the program changes what it does.' }],
    misconceptions: [{ idea: 'Pick the threshold by guessing.', correction: 'Print real readings and choose a value between “light” and “dark”.' }],
    questions: ['What readings did you get in light and dark?', 'Which threshold will you use?'],
    sources: [s('AnalogReadSerial example (Arduino)', `${AR}/built-in-examples/basics/AnalogReadSerial/`, 'Reading sensors.'), TINKERCAD, AR_REF],
  },
  16: {
    notes: ['Finish and present project 2. Explain the circuit, the readings and how the threshold was chosen.'],
    keyTerms: [{ term: 'Calibrate', meaning: 'Adjust settings to match real conditions.' }],
    misconceptions: [{ idea: 'It will work the same in every room.', correction: 'Lighting changes; calibrate where it will be used.' }],
    questions: ['How would you make it work in a brighter room?', 'What would you improve?'],
    sources: [AR_REF, TINKERCAD, WOKWI],
  },
  17: {
    notes: ['A servo motor turns to an exact angle (usually 0–180°) using the Servo library: attach it to a pin, then servo.write(90). It has three wires: power, ground and signal.', 'Small servos can run from the Arduino’s 5 V for testing; several servos need a separate battery pack with a shared ground.'],
    keyTerms: [{ term: 'Servo', meaning: 'A motor that moves to a set angle.' }, { term: 'Library', meaning: 'Ready-made code you include, such as Servo.h.' }, { term: 'Common ground', meaning: 'Connecting the negative sides of all power supplies together.' }],
    misconceptions: [{ idea: 'A servo spins round and round.', correction: 'Standard servos move to an angle; continuous-rotation servos are different.' }],
    questions: ['What does servo.write(0) do?', 'Why connect the grounds together?'],
    sources: [s('Servo motors (Arduino)', `${AR}/learn/electronics/servo-motors/`, 'Official servo guide.'), s('Hobby servo tutorial (SparkFun)', `${SF}/hobby-servo-tutorial/all`, 'How servos work inside.'), WOKWI],
  },
  18: {
    notes: ['DC motors spin continuously and need more current than an Arduino pin can give, so a motor driver (such as an L298N or L9110) sits between them. Two control pins per motor set direction; a PWM pin can set speed.', 'Turning a two-wheeled robot: both forwards to go straight, one forwards and one backwards to spin.'],
    keyTerms: [{ term: 'DC motor', meaning: 'A motor that spins continuously.' }, { term: 'Motor driver', meaning: 'A board that supplies power to motors under Arduino control.' }, { term: 'PWM', meaning: 'Switching on and off very fast to control speed.' }],
    misconceptions: [{ idea: 'Connect motors straight to Arduino pins.', correction: 'This can damage the board. Always use a motor driver.' }],
    questions: ['How do you make the robot turn left?', 'Why do we need a motor driver?'],
    sources: [s('DC motor reversing (Adafruit)', 'https://learn.adafruit.com/adafruit-arduino-lesson-15-dc-motor-reversing', 'Controlling motor direction with a driver chip.'), AR_REF, TINKERCAD],
  },
  19: {
    notes: ['An ultrasonic sensor (HC-SR04) sends a sound pulse and times the echo. Distance in cm ≈ time in microseconds ÷ 58. pulseIn reads the echo time.', 'Readings can jump; take a few and use the middle or average value.'],
    keyTerms: [{ term: 'Ultrasonic', meaning: 'Sound too high for people to hear.' }, { term: 'Echo', meaning: 'Sound bouncing back from an object.' }, { term: 'pulseIn', meaning: 'Measures how long a pin stays HIGH.' }],
    misconceptions: [{ idea: 'The sensor works on any surface.', correction: 'Soft or angled surfaces can absorb or deflect the sound.' }],
    questions: ['What distance does it read for your hand at 10 cm?', 'Why do readings jump?'],
    sources: [s('Ultrasonic sensor HC-SR04 guide (Random Nerd Tutorials)', 'https://randomnerdtutorials.com/complete-guide-for-ultrasonic-sensor-hc-sr04/', 'Wiring, code and how the sensor works.'), WOKWI, AR_REF],
  },
  20: {
    notes: ['Robot design: decide the behaviour (e.g. drive forward, stop and turn when something is close), then the wiring and the code structure as functions: forward(), turnLeft(), stopMotors(), readDistance().', 'A simple diagram of parts and pins saves wiring mistakes later.'],
    keyTerms: [{ term: 'Behaviour', meaning: 'What the robot does in response to what it senses.' }, { term: 'Function', meaning: 'A named block of code you can reuse.' }],
    misconceptions: [{ idea: 'Write all the code in loop().', correction: 'Functions make the robot code shorter and easier to test.' }],
    questions: ['What should the robot do when an object is close?', 'Which functions will you need?'],
    sources: [AR_REF, TINKERCAD, s('How to read a schematic (SparkFun)', `${SF}/how-to-read-a-schematic/all`, 'For drawing the wiring plan.')],
  },
  21: {
    notes: ['Wire the robot one part at a time and test each part on its own with a small test sketch: motors, then the distance sensor. This finds wiring faults early.', 'Use tidy wire colours (red for power, black for ground).'],
    keyTerms: [{ term: 'Unit test (hardware)', meaning: 'Testing one part on its own before joining it up.' }],
    misconceptions: [{ idea: 'Wire everything, then test.', correction: 'If it fails you will not know which part is wrong. Test each part.' }],
    questions: ['Which part have we tested?', 'Do both motors spin the same way?'],
    sources: [s('How to use a breadboard (SparkFun)', `${SF}/how-to-use-a-breadboard/all`, 'Wiring tips.'), AR_REF, WOKWI],
  },
  22: {
    notes: ['Combine sensing and moving: in loop(), read the distance; if it is below a threshold, stop, back up and turn; otherwise drive forward. Print the distance to the Serial Monitor while testing.'],
    keyTerms: [{ term: 'Control loop', meaning: 'Sense, decide, act, repeated many times a second.' }],
    misconceptions: [{ idea: 'Long delays are fine.', correction: 'During delay the robot cannot sense. Keep delays short.' }],
    questions: ['What does the robot do when the distance is 15 cm?', 'Where could a long delay cause a crash?'],
    sources: [AR_REF, s('Ultrasonic sensor HC-SR04 guide (Random Nerd Tutorials)', 'https://randomnerdtutorials.com/complete-guide-for-ultrasonic-sensor-hc-sr04/', 'Sensor code for the robot.'), WOKWI],
  },
  23: {
    notes: ['Tuning: adjust thresholds, speeds and turn times so the robot works reliably on the test course. Change one number at a time and test three times.', 'Low batteries cause strange behaviour; check them first when things go wrong.'],
    keyTerms: [{ term: 'Tuning', meaning: 'Adjusting numbers to improve performance.' }, { term: 'Reliable', meaning: 'Works the same way every time.' }],
    misconceptions: [{ idea: 'If it worked once, it is done.', correction: 'Test several times; real robots vary.' }],
    questions: ['Which number will you change first?', 'Are the batteries fresh?'],
    sources: [AR_REF, s('All about batteries (Adafruit)', 'https://learn.adafruit.com/all-about-batteries', 'Why battery level matters.'), WOKWI],
  },
  24: {
    notes: ['Demonstrate the robot and explain its behaviour, wiring and code. Next steps: more sensors, line following, or Python on the Raspberry Pi; App Development or Applied AI Engineering for older learners.'],
    keyTerms: [{ term: 'Robotics', meaning: 'Building machines that sense, decide and act.' }],
    misconceptions: [{ idea: 'Robots are only for engineers.', correction: 'Anyone can learn step by step, as this track shows.' }],
    questions: ['What would you add to the robot next?', 'What was the hardest bug?'],
    sources: [MICROBIT_PROJECTS, AR_START, TINKERCAD],
  },
};
