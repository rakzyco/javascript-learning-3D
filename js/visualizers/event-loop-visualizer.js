/**
 * JS3D Studio — Stage 19 Interactive Event Loop & Concurrency Visualizer
 * Executes real JavaScript (Call Stack, Web APIs / setTimeout, Promise.then / queueMicrotask,
 * async/await, nested microtasks, and mixed queues) to capture true runtime execution order
 * and build step-by-step interactive snapshots synchronized with the shared Three.js 3D stage.
 */

import { t } from '../language.js';

export const EVENT_LOOP_MODES = [
  'sync',
  'timeout-vs-promise',
  'microtask-priority',
  'async-await',
  'nested-microtasks',
  'mixed'
];

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getScenarioCode(mode) {
  switch (mode) {
    case 'sync':
      return [
        'function greet() {',
        '  console.log("2. inside greet()");',
        '}',
        'console.log("1. start");',
        'greet();',
        'console.log("3. end");'
      ].join('\n');
    case 'timeout-vs-promise':
      return [
        'console.log("1. sync start");',
        'setTimeout(() => console.log("4. setTimeout task"), 0);',
        'Promise.resolve().then(() => console.log("3. Promise microtask"));',
        'console.log("2. sync end");'
      ].join('\n');
    case 'microtask-priority':
      return [
        'console.log("1. script start");',
        'setTimeout(() => console.log("5. timer task"), 0);',
        'Promise.resolve().then(() => console.log("3. microtask A"));',
        'queueMicrotask(() => console.log("4. microtask B"));',
        'console.log("2. script end");'
      ].join('\n');
    case 'async-await':
      return [
        'async function loadScene() {',
        '  console.log("2. before await");',
        '  await Promise.resolve("ready");',
        '  console.log("4. after await (microtask)");',
        '}',
        'console.log("1. start");',
        'loadScene();',
        'console.log("3. sync after call");'
      ].join('\n');
    case 'nested-microtasks':
      return [
        'console.log("1. sync start");',
        'setTimeout(() => console.log("5. timer task"), 0);',
        'Promise.resolve().then(() => {',
        '  console.log("3. outer microtask");',
        '  Promise.resolve().then(() => console.log("4. nested microtask"));',
        '});',
        'console.log("2. sync end");'
      ].join('\n');
    case 'mixed':
    default:
      return [
        'console.log("1. sync start");',
        'setTimeout(() => {',
        '  console.log("5. task 1");',
        '  Promise.resolve().then(() => console.log("6. microtask inside task 1"));',
        '}, 0);',
        'setTimeout(() => console.log("7. task 2"), 0);',
        'Promise.resolve().then(() => console.log("3. microtask 1"));',
        'queueMicrotask(() => console.log("4. microtask 2"));',
        'console.log("2. sync end");'
      ].join('\n');
  }
}

/**
 * Executes real JavaScript for the selected Event Loop scenario and records
 * every actual runtime transition (Call Stack, Web APIs, Microtask Queue, Task Queue, Output).
 */
export async function executeEventLoopScenario(mode = 'timeout-vs-promise') {
  const safeMode = EVENT_LOOP_MODES.includes(mode) ? mode : 'timeout-vs-promise';
  const callStack = [];
  const webApis = [];
  const microtaskQueue = [];
  const taskQueue = [];
  const output = [];
  const steps = [];

  function record(phase, activeFlow, currentAction, en, km, loopState = 'running') {
    steps.push({
      index: steps.length,
      phase,
      activeFlow,
      loopState,
      callStack: callStack.slice(),
      webApis: webApis.slice(),
      microtaskQueue: microtaskQueue.slice(),
      taskQueue: taskQueue.slice(),
      output: output.slice(),
      currentAction,
      explanation: { en, km }
    });
  }

  function pushStack(frame) {
    callStack.push(frame);
  }
  function popStack() {
    callStack.pop();
  }
  function removeItem(arr, label) {
    const idx = arr.indexOf(label);
    if (idx !== -1) arr.splice(idx, 1);
  }

  record(
    'init',
    'idle',
    'Ready to run script',
    'Initial state: Call Stack, Web APIs, Microtask Queue, and Task Queue are empty.',
    'ស្ថានភាពដំបូង៖ Call Stack, Web APIs, Microtask Queue និង Task Queue នៅទទេ។',
    'waiting'
  );

  if (safeMode === 'sync') {
    pushStack('global()');
    record(
      'sync',
      'stack',
      'Push global()',
      'Synchronous script starts executing inside the global() execution context on the Call Stack.',
      'កូដសមកាលិកចាប់ផ្តើមដំណើរការក្នុង global() នៅលើ Call Stack។'
    );

    output.push('1. start');
    record(
      'sync',
      'stack',
      'console.log("1. start")',
      'Logs "1. start" immediately on the Call Stack.',
      'បង្ហាញ "1. start" ភ្លាមៗនៅលើ Call Stack។'
    );

    const greet = () => {
      pushStack('greet()');
      output.push('2. inside greet()');
      record(
        'sync',
        'stack',
        'Push greet() & log',
        'greet() is pushed onto the Call Stack (LIFO) and logs "2. inside greet()".',
        'greet() ត្រូវបានរុញចូល Call Stack (LIFO) ហើយបង្ហាញ "2. inside greet()"។'
      );
      popStack();
      record(
        'sync',
        'stack',
        'Pop greet()',
        'greet() finishes and pops off the Call Stack, returning control to global().',
        'greet() បញ្ចប់ហើយចេញពី Call Stack ត្រឡប់ទៅ global()។'
      );
    };

    greet();
    output.push('3. end');
    record(
      'sync',
      'stack',
      'console.log("3. end")',
      'Logs "3. end" synchronously after greet() returns.',
      'បង្ហាញ "3. end" បន្ទាប់ពី greet() ត្រឡប់មកវិញ។'
    );

    popStack();
    record(
      'complete',
      'idle',
      'Call Stack empty',
      'global() finishes and pops off. No async callbacks were scheduled.',
      'global() បញ្ចប់ហើយ Call Stack ទទេ។ គ្មាន callback អសមកាលិកទេ។',
      'completed'
    );
  } else if (safeMode === 'timeout-vs-promise') {
    await new Promise((resolveDone) => {
      pushStack('global()');
      output.push('1. sync start');
      record(
        'sync',
        'stack',
        'console.log("1. sync start")',
        'Synchronous code runs first on the Call Stack and logs "1. sync start".',
        'កូដសមកាលិកដំណើរការមុនគេលើ Call Stack ហើយបង្ហាញ "1. sync start"។'
      );

      webApis.push('Timer(0ms)');
      record(
        'webapi',
        'stack->webapi',
        'setTimeout(cb, 0) -> Web APIs',
        'setTimeout registers a 0ms timer in Web APIs so the Call Stack is not blocked.',
        'setTimeout ចុះឈ្មោះកម្មវិធីកំណត់ម៉ោង 0ms ក្នុង Web APIs ដើម្បីកុំឱ្យរាំងស្ទះ Call Stack។'
      );

      setTimeout(() => {
        removeItem(webApis, 'Timer(0ms)');
        taskQueue.push('timeout cb');
        record(
          'task-enqueue',
          'webapi->task',
          'Timer ready -> Task Queue',
          'Web API timer completes and moves its callback into the Task Queue (Macrotask Queue).',
          'កម្មវិធីកំណត់ម៉ោង Web API បញ្ចប់ហើយបញ្ជូន callback ចូល Task Queue។'
        );

        removeItem(taskQueue, 'timeout cb');
        pushStack('timeout cb()');
        output.push('4. setTimeout task');
        record(
          'task-run',
          'task->stack',
          'Event Loop runs setTimeout task',
          'After all microtasks finish, the Event Loop moves the timer callback from Task Queue to Call Stack.',
          'បន្ទាប់ពី microtask ទាំងអស់ចប់ Event Loop យក timer callback ពី Task Queue ទៅដំណើរការលើ Call Stack។'
        );
        popStack();
        record(
          'complete',
          'idle',
          'All queues drained',
          'Task callback finishes and Call Stack is empty. Execution order: 1 -> 2 -> 3 -> 4.',
          'Task callback បញ្ចប់ហើយ queue ទាំងអស់ទទេ។ លំដាប់ដំណើរការ៖ 1 -> 2 -> 3 -> 4។',
          'completed'
        );
        resolveDone();
      }, 0);

      microtaskQueue.push('Promise.then');
      record(
        'microtask-enqueue',
        'stack->microtask',
        'Promise.then -> Microtask Queue',
        'Promise.resolve().then(...) queues its callback in the high-priority Microtask Queue.',
        'Promise.resolve().then(...) ដាក់ callback ចូលក្នុង Microtask Queue ដែលមានអាទិភាពខ្ពស់។'
      );

      Promise.resolve().then(() => {
        removeItem(microtaskQueue, 'Promise.then');
        pushStack('Promise.then()');
        output.push('3. Promise microtask');
        record(
          'microtask-run',
          'microtask->stack',
          'Event Loop drains Microtask Queue',
          'Call Stack is empty, so Event Loop runs Promise.then() BEFORE any Task Queue timer.',
          'Call Stack ទទេ ដូច្នេះ Event Loop ដំណើរការ Promise.then() មុន Task Queue timer។'
        );
        popStack();
      });

      output.push('2. sync end');
      record(
        'sync',
        'stack',
        'console.log("2. sync end")',
        'Remaining synchronous code finishes and logs "2. sync end" before any async callback.',
        'កូដសមកាលិកដែលនៅសល់បញ្ចប់ហើយបង្ហាញ "2. sync end" មុន callback អសមកាលិកណាមួយ។'
      );
      popStack();
    });
  } else if (safeMode === 'microtask-priority') {
    await new Promise((resolveDone) => {
      pushStack('global()');
      output.push('1. script start');
      record(
        'sync',
        'stack',
        'console.log("1. script start")',
        'Main script starts on the Call Stack and logs "1. script start".',
        'ស្គ្រីបមេចាប់ផ្តើមលើ Call Stack ហើយបង្ហាញ "1. script start"។'
      );

      webApis.push('Timer(0ms)');
      record(
        'webapi',
        'stack->webapi',
        'setTimeout -> Web APIs',
        'setTimeout schedules a timer task in Web APIs.',
        'setTimeout កំណត់ timer task ក្នុង Web APIs។'
      );

      setTimeout(() => {
        removeItem(webApis, 'Timer(0ms)');
        taskQueue.push('timer task');
        record(
          'task-enqueue',
          'webapi->task',
          'Timer -> Task Queue',
          'Timer callback waits in the Task Queue until EVERY microtask finishes.',
          'Timer callback រង់ចាំក្នុង Task Queue រហូតដល់ microtask ទាំងអស់ចប់។'
        );

        removeItem(taskQueue, 'timer task');
        pushStack('timer task()');
        output.push('5. timer task');
        record(
          'task-run',
          'task->stack',
          'Event Loop runs timer task',
          'Only after both Microtask A and Microtask B drain does the timer task run.',
          'លុះត្រាតែ Microtask A និង Microtask B ចប់ទាំងអស់ ទើប timer task ដំណើរការ។'
        );
        popStack();
        record(
          'complete',
          'idle',
          'Microtasks beat Task Queue',
          'Execution complete: sync (1, 2) -> all microtasks (3, 4) -> task (5).',
          'ដំណើរការចប់៖ សមកាលិក (1, 2) -> microtask ទាំងអស់ (3, 4) -> task (5)។',
          'completed'
        );
        resolveDone();
      }, 0);

      microtaskQueue.push('microtask A');
      Promise.resolve().then(() => {
        removeItem(microtaskQueue, 'microtask A');
        pushStack('microtask A()');
        output.push('3. microtask A');
        record(
          'microtask-run',
          'microtask->stack',
          'Run microtask A',
          'Event Loop dequeues Promise.then (microtask A) in FIFO order.',
          'Event Loop ដំណើរការ Promise.then (microtask A) តាមលំដាប់ FIFO។'
        );
        popStack();
      });

      microtaskQueue.push('microtask B');
      queueMicrotask(() => {
        removeItem(microtaskQueue, 'microtask B');
        pushStack('microtask B()');
        output.push('4. microtask B');
        record(
          'microtask-run',
          'microtask->stack',
          'Run microtask B',
          'Event Loop immediately drains the next microtask (queueMicrotask) before checking Task Queue.',
          'Event Loop ដំណើរការ microtask បន្ទាប់ (queueMicrotask) ភ្លាមៗមុនពិនិត្យ Task Queue។'
        );
        popStack();
      });

      record(
        'microtask-enqueue',
        'stack->microtask',
        'Queued microtask A & B',
        'Both Promise.then and queueMicrotask enter the Microtask Queue.',
        'ទាំង Promise.then និង queueMicrotask ចូលក្នុង Microtask Queue។'
      );

      output.push('2. script end');
      record(
        'sync',
        'stack',
        'console.log("2. script end")',
        'Synchronous script ends; Call Stack clears so the Event Loop can drain microtasks.',
        'ស្គ្រីបសមកាលិកបញ្ចប់ ហើយ Call Stack ទទេដើម្បីឱ្យ Event Loop ដំណើរការ microtask។'
      );
      popStack();
    });
  } else if (safeMode === 'async-await') {
    await new Promise((resolveDone) => {
      pushStack('global()');
      output.push('1. start');
      record(
        'sync',
        'stack',
        'console.log("1. start")',
        'Global script logs "1. start" synchronously.',
        'ស្គ្រីបមេបង្ហាញ "1. start" ដោយសមកាលិក។'
      );

      async function loadScene() {
        pushStack('loadScene()');
        output.push('2. before await');
        record(
          'sync',
          'stack',
          'loadScene() runs until await',
          'An async function runs synchronously right up to its first await expression.',
          'អនុគមន៍ async ដំណើរការដោយសមកាលិករហូតដល់ពាក្យ await ដំបូង។'
        );

        microtaskQueue.push('await continuation');
        popStack();
        record(
          'microtask-enqueue',
          'stack->microtask',
          'Suspend at await -> Microtask',
          'await suspends loadScene() and schedules the rest of the function as a microtask.',
          'await ផ្អាក loadScene() ហើយដាក់ផ្នែកដែលនៅសល់ជា microtask។'
        );

        await Promise.resolve('ready');

        removeItem(microtaskQueue, 'await continuation');
        pushStack('loadScene() resume');
        output.push('4. after await (microtask)');
        record(
          'microtask-run',
          'microtask->stack',
          'Resume after await',
          'Once the Call Stack is empty, the Event Loop resumes loadScene() from the Microtask Queue.',
          'ពេល Call Stack ទទេ Event Loop បន្ត loadScene() ពី Microtask Queue។'
        );
        popStack();
        record(
          'complete',
          'idle',
          'async/await complete',
          'Real order: 1. start -> 2. before await -> 3. sync after call -> 4. after await.',
          'លំដាប់ពិត៖ 1. start -> 2. before await -> 3. sync after call -> 4. after await។',
          'completed'
        );
        resolveDone();
      }

      loadScene();
      output.push('3. sync after call');
      record(
        'sync',
        'stack',
        'console.log("3. sync after call")',
        'Because loadScene() yielded at await, synchronous code after loadScene() runs next.',
        'ដោយសារ loadScene() ផ្អាកនៅ await កូដសមកាលិកបន្ទាប់ដំណើរការមុន។'
      );
      popStack();
    });
  } else if (safeMode === 'nested-microtasks') {
    await new Promise((resolveDone) => {
      pushStack('global()');
      output.push('1. sync start');
      record(
        'sync',
        'stack',
        'console.log("1. sync start")',
        'Logs "1. sync start" on the Call Stack.',
        'បង្ហាញ "1. sync start" លើ Call Stack។'
      );

      webApis.push('Timer(0ms)');
      setTimeout(() => {
        removeItem(webApis, 'Timer(0ms)');
        taskQueue.push('timer task');
        record(
          'task-enqueue',
          'webapi->task',
          'Timer -> Task Queue',
          'Timer callback enters the Task Queue, waiting for ALL microtasks (including nested ones).',
          'Timer callback ចូល Task Queue រង់ចាំ microtask ទាំងអស់ (រួមទាំង nested) ចប់សិន។'
        );

        removeItem(taskQueue, 'timer task');
        pushStack('timer task()');
        output.push('5. timer task');
        record(
          'task-run',
          'task->stack',
          'Run timer task last',
          'Event Loop finally runs the timer task only after the nested microtask also finished.',
          'Event Loop ដំណើរការ timer task ចុងក្រោយបង្អស់ បន្ទាប់ពី nested microtask ចប់ផងដែរ។'
        );
        popStack();
        record(
          'complete',
          'idle',
          'Nested microtasks drained first',
          'Microtasks created inside microtasks still run before the next Task Queue callback.',
          'Microtask ដែលបង្កើតក្នុង microtask នៅតែដំណើរការមុន Task Queue callback បន្ទាប់។',
          'completed'
        );
        resolveDone();
      }, 0);

      microtaskQueue.push('outer microtask');
      Promise.resolve().then(() => {
        removeItem(microtaskQueue, 'outer microtask');
        pushStack('outer microtask()');
        output.push('3. outer microtask');
        microtaskQueue.push('nested microtask');
        record(
          'microtask-run',
          'microtask->stack',
          'Outer queues nested microtask',
          'Outer microtask logs "3. outer microtask" and queues a nested microtask while running.',
          'Outer microtask បង្ហាញ "3. outer microtask" ហើយបន្ថែម nested microtask ចូល queue។'
        );

        Promise.resolve().then(() => {
          removeItem(microtaskQueue, 'nested microtask');
          pushStack('nested microtask()');
          output.push('4. nested microtask');
          record(
            'microtask-run',
            'microtask->stack',
            'Run nested microtask before task',
            'Event Loop keeps draining the Microtask Queue until empty, running "4. nested microtask" before setTimeout.',
            'Event Loop បន្តដំណើរការ Microtask Queue រហូតទាល់តែទទេ ដោយរត់ "4. nested microtask" មុន setTimeout។'
          );
          popStack();
        });
        popStack();
      });

      output.push('2. sync end');
      record(
        'sync',
        'stack',
        'console.log("2. sync end")',
        'Synchronous code finishes; outer microtask is queued and timer is in Web APIs.',
        'កូដសមកាលិកបញ្ចប់ ខណៈ outer microtask នៅក្នុង Microtask Queue និង timer នៅក្នុង Web APIs។'
      );
      popStack();
    });
  } else {
    // 'mixed' — Mixed Task and Microtask Execution
    await new Promise((resolveDone) => {
      pushStack('global()');
      output.push('1. sync start');
      record(
        'sync',
        'stack',
        'console.log("1. sync start")',
        'Mixed scenario begins with synchronous code on the Call Stack.',
        'សេណារីយ៉ូចម្រុះចាប់ផ្តើមដោយកូដសមកាលិកលើ Call Stack។'
      );

      webApis.push('Timer 1 (0ms)', 'Timer 2 (0ms)');
      record(
        'webapi',
        'stack->webapi',
        'Register Timer 1 & Timer 2',
        'Two setTimeout timers are registered with Web APIs.',
        'កម្មវិធីកំណត់ម៉ោង setTimeout ពីរត្រូវបានចុះឈ្មោះក្នុង Web APIs។'
      );

      setTimeout(() => {
        removeItem(webApis, 'Timer 1 (0ms)');
        taskQueue.push('task 1');
        record(
          'task-enqueue',
          'webapi->task',
          'Timer 1 -> Task Queue',
          'Timer 1 finishes and enters the Task Queue.',
          'Timer 1 បញ្ចប់ហើយចូល Task Queue។'
        );

        removeItem(taskQueue, 'task 1');
        pushStack('task 1()');
        output.push('5. task 1');
        microtaskQueue.push('microtask inside task 1');
        record(
          'task-run',
          'task->stack',
          'Run task 1 & queue microtask',
          'Task 1 runs on the Call Stack and schedules a new microtask.',
          'Task 1 ដំណើរការលើ Call Stack ហើយបន្ថែម microtask ថ្មីមួយ។'
        );

        Promise.resolve().then(() => {
          removeItem(microtaskQueue, 'microtask inside task 1');
          pushStack('microtask inside task 1()');
          output.push('6. microtask inside task 1');
          record(
            'microtask-run',
            'microtask->stack',
            'Drain microtask before task 2',
            'Between Task 1 and Task 2, the Event Loop drains the newly queued microtask first.',
            'ចន្លោះ Task 1 និង Task 2 Event Loop ដំណើរការ microtask ថ្មីមុនសិន។'
          );
          popStack();
        });
        popStack();
      }, 0);

      setTimeout(() => {
        removeItem(webApis, 'Timer 2 (0ms)');
        taskQueue.push('task 2');
        removeItem(taskQueue, 'task 2');
        pushStack('task 2()');
        output.push('7. task 2');
        record(
          'task-run',
          'task->stack',
          'Run task 2',
          'After the microtask from Task 1 drains, the Event Loop picks up Task 2.',
          'បន្ទាប់ពី microtask ក្នុង Task 1 ចប់ ទើប Event Loop យក Task 2 មកដំណើរការ។'
        );
        popStack();
        record(
          'complete',
          'idle',
          'Mixed execution complete',
          'Full real order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 (microtasks drain after every task).',
          'លំដាប់ពិតពេញលេញ៖ 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 (microtask ចប់ក្រោយ task នីមួយៗ)។',
          'completed'
        );
        resolveDone();
      }, 0);

      microtaskQueue.push('microtask 1', 'microtask 2');
      Promise.resolve().then(() => {
        removeItem(microtaskQueue, 'microtask 1');
        pushStack('microtask 1()');
        output.push('3. microtask 1');
        record(
          'microtask-run',
          'microtask->stack',
          'Run microtask 1',
          'First microtask runs as soon as the synchronous Call Stack clears.',
          'Microtask ទី១ ដំណើរការភ្លាមៗពេល Call Stack សមកាលិកទទេ។'
        );
        popStack();
      });

      queueMicrotask(() => {
        removeItem(microtaskQueue, 'microtask 2');
        pushStack('microtask 2()');
        output.push('4. microtask 2');
        record(
          'microtask-run',
          'microtask->stack',
          'Run microtask 2',
          'Second microtask drains before Task 1 begins.',
          'Microtask ទី២ ដំណើរការចប់មុន Task 1 ចាប់ផ្តើម។'
        );
        popStack();
      });

      output.push('2. sync end');
      record(
        'sync',
        'stack',
        'console.log("2. sync end")',
        'Synchronous script completes with 2 microtasks and 2 timers pending.',
        'ស្គ្រីបសមកាលិកចប់ ដោយមាន microtask 2 និង timer 2 កំពុងរង់ចាំ។'
      );
      popStack();
    });
  }

  return {
    mode: safeMode,
    code: getScenarioCode(safeMode),
    steps,
    finalOutput: output.slice()
  };
}

export function createEventLoopVisualizerEngine() {
  let mode = 'timeout-vs-promise';
  let steps = [];
  let stepIndex = 0;
  let status = 'waiting'; // 'waiting' | 'running' | 'paused' | 'completed'
  let liveCode = getScenarioCode(mode);
  let expectedOutput = [];
  let beforeSnapshot = '';
  let afterSnapshot = '';
  let executionLog = [];
  let error = null;

  function makeSnapshot(stepObj) {
    if (!stepObj) {
      return JSON.stringify({ step: 0, callStack: [], webApis: [], microtaskQueue: [], taskQueue: [], output: [] });
    }
    return JSON.stringify({
      step: stepObj.index,
      callStack: stepObj.callStack,
      webApis: stepObj.webApis,
      microtaskQueue: stepObj.microtaskQueue,
      taskQueue: stepObj.taskQueue,
      output: stepObj.output
    });
  }

  function currentStepObj() {
    return steps[stepIndex] || {
      index: 0,
      phase: 'init',
      activeFlow: 'idle',
      loopState: 'waiting',
      callStack: [],
      webApis: [],
      microtaskQueue: [],
      taskQueue: [],
      output: [],
      currentAction: 'Ready',
      explanation: { en: 'Click Run or Step to inspect real Event Loop execution.', km: 'ចុច ដំណើរការ ឬ ជំហាន ដើម្បីមើលដំណើរការ Event Loop ពិត។' }
    };
  }

  async function loadMode(nextMode = mode) {
    mode = EVENT_LOOP_MODES.includes(nextMode) ? nextMode : 'timeout-vs-promise';
    error = null;
    try {
      const result = await executeEventLoopScenario(mode);
      steps = result.steps;
      liveCode = result.code;
      expectedOutput = result.finalOutput;
      stepIndex = 0;
      status = 'waiting';
      beforeSnapshot = makeSnapshot(steps[0]);
      afterSnapshot = beforeSnapshot;
      executionLog = [`[${mode}] Ready (${steps.length - 1} transitions captured from real JS execution).`];
      return getState();
    } catch (err) {
      error = err?.message || String(err);
      return getState();
    }
  }

  function step() {
    if (steps.length === 0) return getState();
    beforeSnapshot = makeSnapshot(currentStepObj());
    if (stepIndex < steps.length - 1) {
      stepIndex += 1;
      const cur = currentStepObj();
      status = stepIndex >= steps.length - 1 ? 'completed' : 'paused';
      afterSnapshot = makeSnapshot(cur);
      executionLog.push(`Step ${stepIndex}/${steps.length - 1}: ${cur.currentAction}`);
    } else {
      status = 'completed';
    }
    return getState();
  }

  function runAll() {
    if (steps.length === 0) return getState();
    beforeSnapshot = makeSnapshot(currentStepObj());
    while (stepIndex < steps.length - 1) {
      stepIndex += 1;
      const cur = currentStepObj();
      executionLog.push(`Step ${stepIndex}/${steps.length - 1}: ${cur.currentAction}`);
    }
    status = 'completed';
    afterSnapshot = makeSnapshot(currentStepObj());
    return getState();
  }

  function pause() {
    if (status === 'running') {
      status = 'paused';
      executionLog.push('Playback paused.');
    }
    return getState();
  }

  function resume() {
    if (stepIndex < steps.length - 1) {
      status = 'running';
      executionLog.push('Playback resumed.');
    } else if (steps.length > 0) {
      status = 'completed';
    }
    return getState();
  }

  function reset() {
    stepIndex = 0;
    status = 'waiting';
    error = null;
    beforeSnapshot = makeSnapshot(steps[0]);
    afterSnapshot = beforeSnapshot;
    executionLog = [`[${mode}] Reset to initial state.`];
    return getState();
  }

  function syncFromCode(payload = {}) {
    if (!payload || typeof payload !== 'object') return getState();
    const nextMode = EVENT_LOOP_MODES.includes(payload.mode) ? payload.mode : mode;
    mode = nextMode;
    const syncedStep = {
      index: 1,
      phase: payload.status === 'completed' ? 'complete' : 'sync',
      activeFlow: typeof payload.activeFlow === 'string' ? payload.activeFlow : 'microtask->stack',
      loopState: typeof payload.status === 'string' ? payload.status : 'completed',
      callStack: Array.isArray(payload.callStack) ? payload.callStack.slice(0, 6).map(String) : [],
      webApis: Array.isArray(payload.webApis) ? payload.webApis.slice(0, 6).map(String) : [],
      microtaskQueue: Array.isArray(payload.microtaskQueue) ? payload.microtaskQueue.slice(0, 6).map(String) : [],
      taskQueue: Array.isArray(payload.taskQueue) ? payload.taskQueue.slice(0, 6).map(String) : [],
      output: Array.isArray(payload.output) ? payload.output.slice(0, 10).map(String) : [],
      currentAction: typeof payload.currentAction === 'string' ? payload.currentAction : 'Synced from Lesson Code Editor',
      explanation: {
        en: 'Synchronized directly from your lesson code execution via sceneAPI.syncEventLoop().',
        km: 'បានធ្វើសមកាលកម្មដោយផ្ទាល់ពីកូដមេរៀនរបស់អ្នកតាម sceneAPI.syncEventLoop()។'
      }
    };
    beforeSnapshot = makeSnapshot(currentStepObj());
    steps = [steps[0] || syncedStep, syncedStep];
    stepIndex = steps.length - 1;
    status = ['waiting', 'running', 'paused', 'completed'].includes(payload.status) ? payload.status : 'completed';
    expectedOutput = syncedStep.output.slice();
    afterSnapshot = makeSnapshot(syncedStep);
    executionLog = Array.isArray(payload.log) && payload.log.length > 0
      ? payload.log.slice(0, 8).map(String)
      : [`Synced from editor: ${syncedStep.output.join(' -> ')}`];
    return getState();
  }

  function get3DPayload() {
    const cur = currentStepObj();
    return {
      mode,
      status,
      activeFlow: cur.activeFlow || 'idle',
      stepIndex,
      totalSteps: Math.max(steps.length - 1, 0),
      callStack: cur.callStack.slice(),
      webApis: cur.webApis.slice(),
      microtaskQueue: cur.microtaskQueue.slice(),
      taskQueue: cur.taskQueue.slice(),
      output: cur.output.slice(),
      currentAction: cur.currentAction || 'Ready'
    };
  }

  function getState() {
    const cur = currentStepObj();
    return {
      mode,
      status,
      stepIndex,
      totalSteps: Math.max(steps.length - 1, 0),
      steps,
      currentStep: cur,
      callStack: cur.callStack,
      webApis: cur.webApis,
      microtaskQueue: cur.microtaskQueue,
      taskQueue: cur.taskQueue,
      output: cur.output,
      expectedOutput: expectedOutput.slice(),
      liveCode,
      beforeSnapshot,
      afterSnapshot,
      executionLog: executionLog.slice(-8),
      error
    };
  }

  return {
    loadMode,
    step,
    runAll,
    pause,
    resume,
    reset,
    syncFromCode,
    get3DPayload,
    getState
  };
}

export function mountEventLoopVisualizer(host, options = {}) {
  const getLang = typeof options.getLang === 'function' ? options.getLang : () => 'en';
  const onStateChange = typeof options.onStateChange === 'function' ? options.onStateChange : null;

  const engine = createEventLoopVisualizerEngine();
  let playTimer = null;
  let destroyed = false;

  function stopAutoPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
    }
  }

  function notify3D() {
    if (onStateChange && !destroyed) {
      onStateChange(engine.get3DPayload());
    }
  }

  function startAutoPlay() {
    stopAutoPlay();
    const st = engine.getState();
    if (st.stepIndex >= st.totalSteps) {
      engine.reset();
    }
    engine.resume();
    render();
    notify3D();
    playTimer = setInterval(() => {
      if (destroyed) {
        stopAutoPlay();
        return;
      }
      const next = engine.step();
      if (next.stepIndex >= next.totalSteps) {
        stopAutoPlay();
      } else {
        engine.resume();
      }
      render();
      notify3D();
    }, 950);
  }

  function renderQueueChips(items, emptyText, chipClass) {
    if (!items || items.length === 0) {
      return `<span class="evloop-viz-empty">${escapeHtml(emptyText)}</span>`;
    }
    return items.map((item) => `<span class="evloop-viz-chip ${chipClass}">${escapeHtml(item)}</span>`).join('');
  }

  function render() {
    if (!host || destroyed) return;
    const lang = getLang();
    const st = engine.getState();
    const cur = st.currentStep;
    const explainText = (cur.explanation && (cur.explanation[lang] || cur.explanation.en)) || '';

    const modeLabels = {
      sync: t('evLoopViz.modeSync'),
      'timeout-vs-promise': t('evLoopViz.modeTimeoutPromise'),
      'microtask-priority': t('evLoopViz.modeMicrotaskPriority'),
      'async-await': t('evLoopViz.modeAsyncAwait'),
      'nested-microtasks': t('evLoopViz.modeNestedMicrotasks'),
      mixed: t('evLoopViz.modeMixed')
    };

    const statusLabels = {
      waiting: t('evLoopViz.statusWaiting'),
      running: t('evLoopViz.statusRunning'),
      paused: t('evLoopViz.statusPaused'),
      completed: t('evLoopViz.statusCompleted')
    };

    host.innerHTML = `
      <div class="evloop-viz-root">
        <div class="evloop-viz-header">
          <div>
            <h3 class="evloop-viz-title">${escapeHtml(t('evLoopViz.title'))}</h3>
            <p class="evloop-viz-subtitle">${escapeHtml(t('evLoopViz.subtitle'))}</p>
          </div>
          <span class="evloop-viz-status-pill is-${escapeHtml(st.status)}">${escapeHtml(statusLabels[st.status] || st.status)}</span>
        </div>

        <div class="evloop-viz-modes" role="tablist">
          ${EVENT_LOOP_MODES.map((m) => `
            <button type="button" class="btn btn-sm ${st.mode === m ? 'btn-primary' : 'btn-secondary'} evloop-viz-mode-btn" data-mode="${m}" role="tab" aria-selected="${st.mode === m}">
              ${escapeHtml(modeLabels[m])}
            </button>
          `).join('')}
        </div>

        <div class="evloop-viz-controls">
          <button type="button" class="btn btn-primary btn-sm" data-evloop-action="run">${escapeHtml(t('evLoopViz.runBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-evloop-action="step">${escapeHtml(t('evLoopViz.stepBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-evloop-action="pause" ${st.status !== 'running' ? 'disabled' : ''}>${escapeHtml(t('evLoopViz.pauseBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-evloop-action="resume" ${st.status !== 'paused' ? 'disabled' : ''}>${escapeHtml(t('evLoopViz.resumeBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-evloop-action="runAll">${escapeHtml(t('evLoopViz.runAllBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" data-evloop-action="reset">${escapeHtml(t('evLoopViz.resetBtn'))}</button>
          <span class="evloop-viz-step-counter">${escapeHtml(t('evLoopViz.stepLabel'))} ${st.stepIndex} / ${st.totalSteps}</span>
        </div>

        <div class="evloop-viz-architecture-grid">
          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head">
              <strong>${escapeHtml(t('evLoopViz.callStackLabel'))}</strong>
              <span class="mono-meta">${st.callStack.length}</span>
            </div>
            <div class="evloop-viz-stack-list">
              ${renderQueueChips([...st.callStack].reverse(), t('evLoopViz.emptyQueue'), 'is-stack')}
            </div>
          </div>

          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head">
              <strong>${escapeHtml(t('evLoopViz.webApisLabel'))}</strong>
              <span class="mono-meta">${st.webApis.length}</span>
            </div>
            <div class="evloop-viz-queue-list">
              ${renderQueueChips(st.webApis, t('evLoopViz.emptyQueue'), 'is-webapi')}
            </div>
          </div>

          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head">
              <strong>${escapeHtml(t('evLoopViz.microtaskLabel'))}</strong>
              <span class="mono-meta">${st.microtaskQueue.length}</span>
            </div>
            <div class="evloop-viz-queue-list">
              ${renderQueueChips(st.microtaskQueue, t('evLoopViz.emptyQueue'), 'is-microtask')}
            </div>
          </div>

          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head">
              <strong>${escapeHtml(t('evLoopViz.taskQueueLabel'))}</strong>
              <span class="mono-meta">${st.taskQueue.length}</span>
            </div>
            <div class="evloop-viz-queue-list">
              ${renderQueueChips(st.taskQueue, t('evLoopViz.emptyQueue'), 'is-task')}
            </div>
          </div>
        </div>

        <div class="evloop-viz-loop-bar">
          <span class="evloop-viz-loop-badge is-${escapeHtml(st.status)}">${escapeHtml(t('evLoopViz.eventLoopLabel'))}</span>
          <span class="evloop-viz-action-text">${escapeHtml(cur.currentAction)}</span>
        </div>

        <div class="evloop-viz-explanation">
          <strong>${escapeHtml(t('evLoopViz.explanationLabel'))}:</strong> ${escapeHtml(explainText)}
        </div>

        <div class="evloop-viz-info-grid">
          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head"><strong>${escapeHtml(t('evLoopViz.liveCodeLabel'))}</strong></div>
            <pre class="evloop-viz-code">${escapeHtml(st.liveCode)}</pre>
          </div>

          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head">
              <strong>${escapeHtml(t('evLoopViz.outputLabel'))}</strong>
              <span class="mono-meta">${st.output.length} / ${st.expectedOutput.length}</span>
            </div>
            <ol class="evloop-viz-output-list">
              ${st.output.length > 0
                ? st.output.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join('')
                : `<li class="evloop-viz-empty">${escapeHtml(t('evLoopViz.emptyOutput'))}</li>`}
            </ol>
          </div>
        </div>

        <div class="evloop-viz-diff-grid">
          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head"><strong>${escapeHtml(t('evLoopViz.beforeLabel'))}</strong></div>
            <pre class="evloop-viz-snapshot">${escapeHtml(st.beforeSnapshot)}</pre>
          </div>
          <div class="evloop-viz-panel">
            <div class="evloop-viz-panel-head"><strong>${escapeHtml(t('evLoopViz.afterLabel'))}</strong></div>
            <pre class="evloop-viz-snapshot">${escapeHtml(st.afterSnapshot)}</pre>
          </div>
        </div>

        <div class="evloop-viz-panel">
          <div class="evloop-viz-panel-head"><strong>${escapeHtml(t('evLoopViz.logLabel'))}</strong></div>
          <ul class="evloop-viz-log-list">
            ${st.executionLog.map((entry) => `<li>${escapeHtml(entry)}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;

    host.querySelectorAll('.evloop-viz-mode-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        stopAutoPlay();
        await engine.loadMode(btn.dataset.mode);
        render();
        notify3D();
      });
    });

    host.querySelectorAll('[data-evloop-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.evloopAction;
        if (action === 'run') {
          startAutoPlay();
          return;
        }
        if (action === 'step') {
          stopAutoPlay();
          engine.step();
        } else if (action === 'pause') {
          stopAutoPlay();
          engine.pause();
        } else if (action === 'resume') {
          startAutoPlay();
          return;
        } else if (action === 'runAll') {
          stopAutoPlay();
          engine.runAll();
        } else if (action === 'reset') {
          stopAutoPlay();
          engine.reset();
        }
        render();
        notify3D();
      });
    });
  }

  engine.loadMode('timeout-vs-promise').then(() => {
    if (!destroyed) {
      render();
      notify3D();
    }
  });

  return {
    updateLanguage() {
      render();
    },
    syncFromCode(payload) {
      stopAutoPlay();
      engine.syncFromCode(payload);
      render();
      notify3D();
    },
    get3DPayload() {
      return engine.get3DPayload();
    },
    destroy() {
      destroyed = true;
      stopAutoPlay();
    }
  };
}
