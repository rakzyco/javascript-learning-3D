/**
 * Language Module — Centralized EN / KH (Khmer) translations & safe localStorage persistence.
 * Technical terms (JavaScript, Three.js, DOM, Array, Object, Function, Animation) are kept in English where appropriate.
 */

const LANG_STORAGE_KEY = 'js3d_lang';
const DEFAULT_LANG = 'en';

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Gracefully ignore storage errors in restricted browsing contexts
  }
}

function removeStorage(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    // Gracefully ignore storage errors
  }
}

export const TRANSLATIONS = {
  en: {
    'brand.tag': '3D Dev Platform',
    'sidebar.toggle': 'Collapse or expand sidebar',
    'sidebar.stageBadge': 'Stage 2 · Interactive Lessons',

    'aria.primaryNav': 'Primary Navigation',
    'aria.openNav': 'Open navigation menu',
    'aria.closeNav': 'Close navigation menu',
    'aria.langSwitcher': 'Language switcher',
    'aria.cubePreview': 'Interactive CSS 3D Cube Preview',
    'aria.filterCategories': 'Filter categories',
    'aria.filterLessons': 'Filter lessons',
    'aria.filterPractice': 'Filter practice challenges',
    'aria.weeklyChart': 'Weekly study minutes chart',

    'nav.dashboard': 'Dashboard',
    'nav.learningPath': 'Learning Path',
    'nav.lessons': 'JavaScript Lessons',
    'nav.playground': '3D Playground',
    'nav.practice': 'Practice',
    'nav.progress': 'Progress',
    'nav.settings': 'Settings',

    'topbar.toggleTheme': 'Switch Dark / Light theme',
    'topbar.dashboardSubtitle': 'Overview of your JavaScript & 3D learning journey',
    'topbar.learningPathSubtitle': 'Step-by-step curriculum from JavaScript fundamentals to Three.js',
    'topbar.lessonsSubtitle': 'Interactive bilingual JavaScript lessons with sandboxed code and Three.js 3D demos',
    'topbar.playgroundSubtitle': 'Standalone 3D workspace shell for upcoming free-form projects',
    'topbar.practiceSubtitle': 'Reinforce core JavaScript concepts with hands-on challenges',
    'topbar.progressSubtitle': 'Track your skill growth and weekly study consistency',
    'topbar.settingsSubtitle': 'Customize theme, language, and workspace layout',

    'common.viewDetails': 'View details',
    'common.viewAll': 'View all',
    'common.continue': 'Continue',
    'common.close': 'Close',
    'common.demoData': 'Sample Data',
    'common.liveProgress': 'Live Progress',

    'status.completed': 'Completed',
    'status.inProgress': 'In Progress',
    'status.upcoming': 'Upcoming',

    'filters.all': 'All',
    'filters.core': 'Core',
    'filters.data': 'Data',
    'filters.threeD': '3D & Motion',

    'dashboard.welcomeBadge': 'Interactive JavaScript 3D Track',
    'dashboard.welcomeTitle': 'Welcome back, Developer',
    'dashboard.welcomeDesc': 'Master core JavaScript concepts and build interactive Three.js 3D scenes step by step. Run live code examples and interactive 3D visual lessons in Stage 2.',
    'dashboard.resumeBtn': 'Open Interactive Lessons',
    'dashboard.openPlaygroundBtn': 'Preview 3D Playground',
    'dashboard.currentTrackLabel': 'Current Track',
    'dashboard.currentTrackValue': 'DOM & Interactive Logic',
    'dashboard.nextMilestoneLabel': 'Next Milestone',
    'dashboard.nextMilestoneValue': 'Three.js Scene Basics',
    'dashboard.progressOverview': 'Learning Progress Overview',
    'dashboard.continueLabel': 'Continue Learning',
    'dashboard.continueMeta': 'Stages 01–04 Ready',
    'dashboard.continueTitle': 'JavaScript Fundamentals to Loops',
    'dashboard.continueDesc': 'Run editable JavaScript code in an isolated sandbox and see Variables, Conditions, and Loops control real Three.js 3D objects in real time.',
    'dashboard.moduleProgress': 'Stage 01–04 completion',
    'dashboard.playgroundLabel': '3D Playground Preview',
    'dashboard.cssPreviewBadge': 'CSS 3D Visual Preview',
    'dashboard.cubeHudLabel': 'CSS 3D Transform · Preview',
    'dashboard.launchWorkspace': 'Open Workspace',
    'dashboard.learningPaths': 'Learning Paths',
    'dashboard.categoriesTitle': 'JavaScript Learning Categories',
    'dashboard.recentActivity': 'Recent Learning Activity',

    'stats.overallProgress': 'Overall Progress',
    'stats.lessonsCompleted': 'Lessons Completed',
    'stats.lessonsCaption': 'Active Stage 01–04 lessons',
    'stats.practiceSolved': 'Practice Solved',
    'stats.practiceCaption': 'Validated coding challenges',
    'stats.studyStreak': 'Active Streak',
    'stats.streakStatus': 'Active',
    'stats.daysUnit': 'days',
    'stats.streakCaption': 'Daily goal: 25 min',
    'stats.scenesBuilt': '3D Concepts Ready',
    'stats.scenesCaption': 'Vector, Mesh & Animation',

    'paths.fundamentalsTitle': 'JavaScript Fundamentals',
    'paths.fundamentalsDesc': 'Variables, Function scope, Array transformations, and Object structures.',
    'paths.domTitle': 'DOM & Interactive Logic',
    'paths.domDesc': 'DOM manipulation, event loops, state updates, and modular ES6+ architecture.',
    'paths.threejsTitle': 'Three.js & 3D Animation',
    'paths.threejsDesc': '3D coordinates, lighting, meshes, materials, and smooth Animation loops.',

    'modules.m01': '01. Variables & Types',
    'modules.m02': '02. Function & Scope',
    'modules.m03': '03. Array Methods',
    'modules.m04': '04. Object & Prototypes',
    'modules.m05': '05. DOM Selection',
    'modules.m06': '06. Event Listeners',
    'modules.m07': '07. State Patterns',
    'modules.m08': '08. ES6 Modules',
    'modules.m09': '09. 3D Coordinates',
    'modules.m10': '10. Scene & Camera',
    'modules.m11': '11. Materials & Lights',
    'modules.m12': '12. Animation Loops',

    'categories.variablesTitle': 'Variables & Types',
    'categories.variablesDesc': 'Primitives, references, and clean state declarations.',
    'categories.functionsTitle': 'Function & Scope',
    'categories.functionsDesc': 'Arrow functions, closures, callbacks, and reusable modules.',
    'categories.arraysTitle': 'Array & Iteration',
    'categories.arraysDesc': 'Map, filter, reduce, and transforming 3D vertex collections.',
    'categories.objectsTitle': 'Object & Classes',
    'categories.objectsDesc': 'Structuring properties, methods, and 3D scene entities.',
    'categories.domTitle': 'DOM & Events',
    'categories.domDesc': 'Connecting UI controls, keyboard input, and pointer events.',
    'categories.animationTitle': '3D & Animation',
    'categories.animationDesc': 'requestAnimationFrame, transforms, and Three.js fundamentals.',
    'categories.threeLessons': '3 lessons',
    'categories.fourLessons': '4 lessons',
    'categories.fiveLessons': '5 lessons',

    'activity.item1Title': 'Completed: Array Methods for Data Transformation',
    'activity.item1Meta': 'JavaScript Lessons · 2 hours ago',
    'activity.item2Title': 'Solved Practice: Object Coordinates Challenge',
    'activity.item2Meta': 'Practice · Yesterday',
    'activity.item3Title': 'Explored 3D Playground UI Workspace',
    'activity.item3Meta': '3D Playground · 2 days ago',
    'activity.item4Title': 'Completed: Function Closures & Callbacks',
    'activity.item4Meta': 'JavaScript Lessons · 4 days ago',
    'activity.previewTag': 'Preview',

    'learningPathPage.title': 'Structured JavaScript to 3D Roadmap',
    'learningPathPage.desc': 'Follow a progressive curriculum designed to build strong JavaScript engineering habits before moving into interactive Three.js 3D graphics.',
    'learningPathPage.track1Desc': 'Master syntax, data structures (Array, Object), and clean Function composition.',
    'learningPathPage.track2Desc': 'Build responsive interfaces, manage DOM events, and structure modular ES6+ code.',
    'learningPathPage.track3Desc': 'Apply JavaScript logic to Three.js scenes, cameras, geometry, lighting, and Animation loops.',
    'learningPathPage.reviewBtn': 'Review Lessons',
    'learningPathPage.previewBtn': 'Preview Track',

    'lessonsPage.title': 'Interactive JavaScript Lessons',
    'lessonsPage.subtitle': 'Stages 01–04 are live with bilingual lessons, isolated code execution, and real Three.js 3D visual demos.',

    /* ---------- Stage 2 Interactive Learning System UI ---------- */
    'lessonsUI.catFundamentals': 'Fundamentals',
    'lessonsUI.catData': 'Functions & Data',
    'lessonsUI.catDom': 'DOM & Browser',
    'lessonsUI.catMotion': 'Math & Animation',
    'lessonsUI.catThreejs': 'Three.js 3D',
    'lessonsUI.bookmarkedFilter': 'Bookmarked',

    'lessonsUI.curriculumTitle': '20-Stage Curriculum',
    'lessonsUI.openCurriculumBtn': 'Curriculum (01–20)',
    'lessonsUI.closeCurriculumBtn': 'Close curriculum',
    'lessonsUI.progressLabel': 'Stage 01–04 Progress',
    'lessonsUI.searchPlaceholder': 'Search lessons (EN / ខ្មែរ)...',
    'lessonsUI.searchAria': 'Search lessons',
    'lessonsUI.noMatches': 'No lessons match your search or category filter.',
    'lessonsUI.comingSoon': 'Upcoming',
    'lessonsUI.stageLabel': 'Stage',

    'lessonsUI.markCompleteBtn': 'Mark as Completed',
    'lessonsUI.completedBtn': 'Completed',
    'lessonsUI.bookmarkBtn': 'Bookmark',
    'lessonsUI.bookmarkedBtn': 'Bookmarked',
    'lessonsUI.prevLesson': 'Previous Lesson',
    'lessonsUI.nextLesson': 'Next Lesson',

    'lessonsUI.jumpConcept': 'Concept',
    'lessonsUI.jumpCode': 'Code & 3D',
    'lessonsUI.jumpVisualSteps': 'Step Trace',
    'lessonsUI.jumpMistakes': 'Mistakes',
    'lessonsUI.jumpExercise': 'Exercise',
    'lessonsUI.jumpNotes': 'My Notes',

    'lessonsUI.secObjectives': '1. Learning Objectives',
    'lessonsUI.secConcept': '2. What is this concept?',
    'lessonsUI.secKhmer': '3. Khmer Explanation',
    'lessonsUI.secTerms': '4. English Technical Terms',
    'lessonsUI.secSyntax': '5. Syntax',
    'lessonsUI.secInteractiveCode': '6. Interactive Code Example & Sandbox',
    'lessonsUI.secSteps': '7. Step-by-Step Code Explanation',
    'lessonsUI.secExpectedOutput': '8. Expected Output',
    'lessonsUI.secMistakes': '9. Common Mistakes',
    'lessonsUI.secExercise': '10. Practice Exercise',

    'lessonsUI.codeModeAria': 'Choose code mode',
    'lessonsUI.tabExample': 'Lesson Example',
    'lessonsUI.tabExercise': 'Practice Exercise',
    'lessonsUI.hintLabel': 'Hint',
    'lessonsUI.resetCode': 'Reset',
    'lessonsUI.runCode': 'Run Code',
    'lessonsUI.editorAria': 'Editable JavaScript code editor',
    'lessonsUI.consoleOutput': 'Console Output',
    'lessonsUI.statusReady': 'Ready',
    'lessonsUI.statusSuccess': 'Executed',
    'lessonsUI.statusError': 'Error',
    'lessonsUI.clickRunHint': 'Edit the JavaScript code above and click Run Code to see the output.',
    'lessonsUI.noConsoleOutput': '(Code ran successfully with no console.log output)',
    'lessonsUI.timeoutError': 'Execution timed out (possible infinite loop). Check your loop condition and try again.',
    'lessonsUI.live3DTag': 'Live Three.js 3D',
    'lessonsUI.loading3D': 'Loading Three.js 3D viewport...',
    'lessonsUI.threeLoadError': 'Could not load Three.js from CDN. Check your internet connection and reload.',
    'lessonsUI.avoidLabel': 'Avoid',
    'lessonsUI.correctLabel': 'Better',
    'lessonsUI.loadExerciseBtn': 'Load Exercise in Editor',
    'lessonsUI.showSolutionBtn': 'Show Model Solution',
    'lessonsUI.hideSolutionBtn': 'Hide Model Solution',
    'lessonsUI.modelSolutionTitle': 'Model Solution',
    'lessonsUI.loadSolutionBtn': 'Load Solution in Editor',
    'lessonsUI.secTopicGuide': 'Complete Topic-by-Topic Reference Guide',
    'lessonsUI.secTopicGuideDesc': 'Expand any topic below for syntax, expected output, common mistakes, and a quick practice task.',
    'lessonsUI.topicSyntaxLabel': 'Syntax Example',
    'lessonsUI.topicOutputLabel': 'Expected Output',
    'lessonsUI.topicExerciseLabel': 'Quick Practice',
    'lessonsUI.arrayVizTitle': 'Interactive Array Visualizer',
    'lessonsUI.arrayVizSynced3D': 'Synced with 3D Cubes',
    'lessonsUI.arrayVizDesc': 'Inspect indices and values live, compare Before vs. After states, and watch the 3D array cubes update automatically.',
    'lessonsUI.arrayVizReset': 'Reset Array',
    'lessonsUI.arrayVizEmpty': 'Array is currently empty [] — use push() or unshift() to add items.',
    'lessonsUI.arrayVizTabMutate': 'push / pop / shift / unshift',
    'lessonsUI.arrayVizTabEdit': 'Add / Update / Remove',
    'lessonsUI.arrayVizTabTransform': 'map / filter / find / search',
    'lessonsUI.arrayVizValueLabel': 'Value',
    'lessonsUI.arrayVizIndexLabel': 'Index',
    'lessonsUI.arrayVizParamLabel': 'Target / N',
    'lessonsUI.arrayVizAddBtn': 'Add at Index',
    'lessonsUI.arrayVizUpdateBtn': 'Update Index',
    'lessonsUI.arrayVizRemoveBtn': 'Remove Index',
    'lessonsUI.arrayVizSearchBtn': 'Search Value',
    'lessonsUI.arrayVizBefore': 'Before',
    'lessonsUI.arrayVizAfter': 'After',
    'lessonsUI.arrayVizMutates': 'Mutates Original',
    'lessonsUI.arrayVizNonMutating': 'Non-Mutating (New Result)',
    'lessonsUI.arrayVizLiveCode': 'Live JavaScript',
    'lessonsUI.arrayVizReturn': 'Returns',
    'lessonsUI.objVizTitle': 'Interactive Object Visualizer',
    'lessonsUI.objVizSynced3D': 'Synced with 3D Scene',
    'lessonsUI.objVizDesc': 'Inspect key-value cards and nested objects, run Object.keys/values/entries, or query Arrays of Objects to transform the 3D scene live.',
    'lessonsUI.objVizReset': 'Reset Object',
    'lessonsUI.objVizEmpty': 'Object is currently empty {} — add a key and value below.',
    'lessonsUI.objVizTabEdit': 'Add / Update / Delete',
    'lessonsUI.objVizTabInspect': 'Object.keys / values / entries',
    'lessonsUI.objVizTabList': 'Arrays of Objects',
    'lessonsUI.objVizKeyLabel': 'Property Key',
    'lessonsUI.objVizValLabel': 'Value',
    'lessonsUI.objVizSetBtn': 'Set Property',
    'lessonsUI.objVizDelBtn': 'Delete Key',
    'lessonsUI.objVizNestedLabel': 'nested keys',
    'lessonsUI.objVizShowAll': 'Show All in 3D',

    /* Editor Layout & 3D Controls */
    'lessonsUI.layoutModeAria': 'Workspace layout mode',
    'lessonsUI.layoutSplit': 'Split',
    'lessonsUI.layoutEditor': 'Larger Editor',
    'lessonsUI.layoutPreview': 'Larger 3D',
    'lessonsUI.layoutResizeAria': 'Drag to resize editor and 3D preview panels',
    'lessonsUI.resetViewBtn': 'Reset View',
    'lessonsUI.autoSpinOn': 'Pause Spin',
    'lessonsUI.autoSpinOff': 'Auto Spin',

    /* Visual Code Explanation Stepper */
    'lessonsUI.visualStepperTitle': 'Visual Code Execution Stepper',
    'lessonsUI.simulationBadge': 'Guided Step Simulation',
    'lessonsUI.loadingTitle': 'Loading lesson module...',
    'lessonsUI.loadingDesc': 'Fetching interactive examples, explanations, and visual demos on demand.',
    'lessonsUI.loadErrorTitle': 'Unable to load this lesson module',
    'lessonsUI.loadErrorDesc': 'Check your connection or hosting path, then try loading the module again.',
    'lessonsUI.retryLoadBtn': 'Retry Loading',
    'lessonsUI.unavailableError': 'This lesson stage is not published yet.',
    'lessonsUI.visualStepperDesc': 'Walk through the starter code one step at a time (guided trace, not a full live JS debugger) and inspect active variable values.',
    'lessonsUI.stepOf': 'Step',
    'lessonsUI.prevStep': 'Prev',
    'lessonsUI.nextStep': 'Next',
    'lessonsUI.playSteps': 'Play',
    'lessonsUI.pauseSteps': 'Pause',
    'lessonsUI.resetSteps': 'Reset',
    'lessonsUI.variablesWatch': 'Variables & State',
    'lessonsUI.noVarsAtStep': 'No variables modified on this line.',
    'lessonsUI.lineLabel': 'Line',

    /* XYZ Coordinate Visualizer */
    'lessonsUI.xyzTitle': 'XYZ Coordinate Visualizer',
    'lessonsUI.xyzShowAxes': 'Show X/Y/Z Axes',
    'lessonsUI.xyzCenterBtn': 'Center (0, 0, 0)',
    'lessonsUI.xyzCodeHint': 'Live Three.js position:',

    /* Personal Learning Notes */
    'lessonsUI.notesTitle': 'Personal Learning Notes',
    'lessonsUI.notesDesc': 'Write reminders, questions, or snippets for this lesson. Saved automatically in your browser.',
    'lessonsUI.notesPlaceholder': 'Write your notes for this stage here...',
    'lessonsUI.saveNoteBtn': 'Save Note',
    'lessonsUI.clearNoteBtn': 'Clear',
    'lessonsUI.noteSaved': 'Saved',
    'lessonsUI.noteEmpty': 'Not saved yet',

    'playground.stageNoticeBadge': 'Live Three.js WebGL · Sandbox',
    'playground.title': 'Interactive Three.js 3D Playground',
    'playground.desc': 'Write real JavaScript in the isolated sandbox to control the Three.js 3D scene, or adjust Position, Rotation, and Scale live with the XYZ sliders.',
    'playground.editorStageBadge': 'Isolated Sandbox',
    'playground.viewportLabel': 'Live Three.js WebGL Viewport',
    'playground.transformTitle': '3D Transform Controls (Position · Rotation · Scale)',
    'playground.positionLabel': 'Position (X, Y, Z)',
    'playground.rotationLabel': 'Rotation (deg)',
    'playground.scaleLabel': 'Scale (X, Y, Z)',
    'playground.resetTransforms': 'Reset Transforms',
    'playground.pauseMotion': 'Pause Motion',
    'playground.resumeMotion': 'Resume Motion',
    'playground.wireframe': 'Wireframe',
    'playground.solid': 'Solid',
    'playground.reset': 'Reset',

    'practicePage.title': 'JavaScript Practice Challenges',
    'practicePage.subtitle': 'Sharpen your problem-solving skills with targeted exercises.',
    'practicePage.beginner': 'Beginner',
    'practicePage.intermediate': 'Intermediate',
    'practicePage.viewChallenge': 'Start Challenge',
    'practicePage.startChallenge': 'Start Challenge',
    'practicePage.reviewChallenge': 'Review Solution',
    'practicePage.solvedBadge': 'Solved',
    'practicePage.submitSolution': 'Submit Solution',
    'practicePage.validationPassed': 'Challenge Passed! Progress saved.',
    'practicePage.validationFailed': 'Not quite yet — check this hint:',
    'practicePage.c1Meta': 'Array · 10 min',
    'practicePage.c1Title': 'Filter Active 3D Objects',
    'practicePage.c1Desc': 'Use Array.filter to return only visible meshes from a scene list.',
    'practicePage.c2Meta': 'Object · 12 min',
    'practicePage.c2Title': 'Vector3 Position Updater',
    'practicePage.c2Desc': 'Write a Function that updates an Object containing x, y, and z coordinates.',
    'practicePage.c3Meta': 'DOM · 15 min',
    'practicePage.c3Title': 'Keyboard Camera Controller',
    'practicePage.c3Desc': 'Handle keydown events to adjust direction state without memory leaks.',
    'practicePage.c4Meta': 'Functions · 12 min',
    'practicePage.c4Title': 'Order Total Calculator',
    'practicePage.c4Desc': 'Write a reusable function with default parameters to compute discounted totals.',
    'practicePage.c5Meta': 'Arrays · 14 min',
    'practicePage.c5Title': 'Passing Score Pipeline',
    'practicePage.c5Desc': 'Combine filter(), map(), and reduce() without mutating the original score array.',
    'practicePage.c6Meta': 'Objects · 15 min',
    'practicePage.c6Title': '3D Scene Catalog Summary',
    'practicePage.c6Desc': 'Filter in-stock objects and build a structured summary object with count, totalValue, and names.',
    'practicePage.c7Meta': 'Strings · 10 min',
    'practicePage.c7Title': 'Username Formatter',
    'practicePage.c7Desc': 'Trim spaces, convert to lowercase, replace inner spaces with underscores, and format a clean @username.',
    'practicePage.c8Meta': 'Strings · 12 min',
    'practicePage.c8Title': 'Text Search',
    'practicePage.c8Desc': 'Check whether a sentence contains a keyword case-insensitively and return a formatted status string.',
    'practicePage.c9Meta': 'Strings · 14 min',
    'practicePage.c9Title': 'Product Text Formatter',
    'practicePage.c9Desc': 'Clean product names, replace selected words, and build a final display label with Template Literals.',
    'practicePage.c10Meta': 'Numbers · 10 min',
    'practicePage.c10Title': 'Price Tax & Rounding Calculator',
    'practicePage.c10Desc': 'Add percentage tax to a price and round cleanly to 2 decimal places as a Number.',
    'practicePage.c11Meta': 'Math & Rounding · 12 min',
    'practicePage.c11Title': 'Rounding & Math Methods: 2D Distance & Clamp',
    'practicePage.c11Desc': 'Calculate 2D Euclidean distance with Math.sqrt(), clamp with Math.min/Math.max, and round to 2 decimals.',
    'practicePage.c12Meta': 'Conversion & Validation · 14 min',
    'practicePage.c12Title': 'Number Conversion & Validation: Safe Parser',
    'practicePage.c12Desc': 'Parse numeric strings with parseFloat() and protect against NaN or Infinity using Number.isFinite().',
    'practicePage.showSolutionBtn': 'Show Model Solution',
    'practicePage.hideSolutionBtn': 'Hide Model Solution',
    'practicePage.modelSolutionLabel': 'Reference Model Solution',
    'practicePage.loadSolutionBtn': 'Load in Editor',

    /* Stage 08 Topic Guide & String Visualizer (Phase 3C.1) */
    'lessonsUI.topicUseCaseLabel': 'Real-World Use Case',
    'strViz.title': 'Interactive String Visualizer',
    'strViz.subtitle': 'Click any character block or run a String method to inspect indices, Before/After snapshots, return values, and live 3D character blocks.',
    'strViz.immutableBadge': 'Immutable (returns new string)',
    'strViz.resetBtn': 'Reset String',
    'strViz.charStripLabel': 'Character Index Map',
    'strViz.spaceLegend': '␣ = space character',
    'strViz.emptyState': 'Empty string "" (length 0)',
    'strViz.splitResultLabel': 'split() Array Result',
    'strViz.groupInput': '1. String Value & Index Lookup',
    'strViz.textPlaceholder': 'Type any string...',
    'strViz.setBtn': 'Apply',
    'strViz.indexPlaceholder': 'idx',
    'strViz.groupSearch': '2. Search & Prefix/Suffix',
    'strViz.searchPlaceholder': 'Search text...',
    'strViz.groupExtract': '3. Extract (slice / substring)',
    'strViz.groupTransform': '4. Case & Whitespace',
    'strViz.groupReplace': '5. Replace Text',
    'strViz.findPlaceholder': 'Find...',
    'strViz.replacePlaceholder': 'Replace with...',
    'strViz.groupSplit': '6. Split into Array',
    'strViz.splitPlaceholder': 'Separator',
    'strViz.beforeLabel': 'Before',
    'strViz.afterLabel': 'After',
    'strViz.returnValueLabel': 'Return Value',
    'strViz.liveCodeLabel': 'Live JavaScript Code',

    /* Stage 09 Number & Math Visualizer (Phase 3C.2) */
    'numViz.title': 'Interactive Number & Math Visualizer',
    'numViz.subtitle': 'Experiment with arithmetic, rounding, random integers, powers, conversions, and NaN/Infinity inspection with live 3D math pillar sync.',
    'numViz.integerBadge': 'Integer',
    'numViz.floatBadge': 'Decimal (Float)',
    'numViz.resetBtn': 'Reset Number',
    'numViz.currentValueLabel': 'Current Number Value',
    'numViz.groupInput': '1. Set Working Number',
    'numViz.setBtn': 'Apply',
    'numViz.groupArithmetic': '2. Arithmetic Operators (+ - * / % **)',
    'numViz.operandPlaceholder': 'Operand',
    'numViz.groupRounding': '3. Rounding & Powers',
    'numViz.compareRoundingBtn': 'Compare 4x Rounding (3D)',
    'numViz.groupRandomMinMax': '4. Random Integer & Min / Max',
    'numViz.groupConvert': '5. String to Number Conversion',
    'numViz.groupInspect': '6. NaN & Infinity Inspector',
    'numViz.inspectCurrentBtn': 'Inspect Current',
    'numViz.beforeLabel': 'Before',
    'numViz.afterLabel': 'After',
    'numViz.returnValueLabel': 'Return Value',
    'numViz.liveCodeLabel': 'Live JavaScript Code',

    'progressPage.demoNotice': 'The metrics and charts below use sample data for the dashboard layout. Your real Stage 01–04 lesson completion progress is saved automatically in JavaScript Lessons.',
    'progressPage.liveProgressTitle': 'Real Learning Progress',
    'progressPage.skillBreakdown': 'Skill Mastery Breakdown',
    'progressPage.skillCore': 'Variables & Function',
    'progressPage.skillData': 'Array & Object',
    'progressPage.skillDom': 'DOM & Events',
    'progressPage.skillThree': 'Three.js & Animation',
    'progressPage.weeklyStudy': 'Weekly Study Activity',
    'progressPage.weeklyDesc': 'Minutes spent practicing JavaScript concepts over the past 7 days.',

    'days.mon': 'M',
    'days.tue': 'T',
    'days.wed': 'W',
    'days.thu': 'T',
    'days.fri': 'F',
    'days.sat': 'S',
    'days.sun': 'S',

    'settingsPage.appearanceTitle': 'Appearance',
    'settingsPage.appearanceDesc': 'Choose your preferred color theme. Changes are saved automatically.',
    'settingsPage.darkTheme': 'Dark Theme',
    'settingsPage.lightTheme': 'Light Theme',
    'settingsPage.languageTitle': 'Language',
    'settingsPage.languageDesc': 'Switch the interface between English and Khmer.',
    'settingsPage.interfaceTitle': 'Interface Preferences',
    'settingsPage.compactSidebar': 'Compact Sidebar',
    'settingsPage.compactSidebarDesc': 'Collapse the desktop sidebar to icon-only mode for more workspace.',
    'settingsPage.reducedMotion': 'Reduce 3D Preview Motion',
    'settingsPage.reducedMotionDesc': 'Pause automatic rotation on 3D preview elements.',
    'settingsPage.resetTitle': 'Reset Preferences',
    'settingsPage.resetDesc': 'Restore default theme, language, and layout settings.',
    'settingsPage.resetBtn': 'Reset Defaults',

    'modal.stageNote': 'Standalone practice runner connects in a later stage. Try live interactive exercises inside JavaScript Lessons Stages 01–04 right now.',
    'modal.challengeBadge': 'Practice Challenge',

    'toast.themeDark': 'Switched to Dark theme',
    'toast.themeLight': 'Switched to Light theme',
    'toast.langEn': 'Language set to English',
    'toast.langKm': 'បានប្តូរភាសាទៅជាភាសាខ្មែរ',
    'toast.settingsReset': 'Preferences restored to defaults',
    'toast.cubeReset': '3D preview reset to default state'
  },

  km: {
    'brand.tag': 'វេទិកាអភិវឌ្ឍន៍ 3D',
    'sidebar.toggle': 'បង្រួម ឬ ពង្រីករបារចំហៀង',
    'sidebar.stageBadge': 'ដំណាក់កាលទី ២ · មេរៀនអន្តរកម្ម',

    'aria.primaryNav': 'ម៉ឺនុយរុករកចម្បង',
    'aria.openNav': 'បើកម៉ឺនុយរុករក',
    'aria.closeNav': 'បិទម៉ឺនុយរុករក',
    'aria.langSwitcher': 'ប៊ូតុងប្តូរភាសា',
    'aria.cubePreview': 'ទិដ្ឋភាពគូប CSS 3D អន្តរកម្ម',
    'aria.filterCategories': 'ចម្រោះប្រភេទមេរៀន',
    'aria.filterLessons': 'ចម្រោះមេរៀន',
    'aria.filterPractice': 'ចម្រោះលំហាត់អនុវត្តន៍',
    'aria.weeklyChart': 'គំនូសតាងនាទីសិក្សាប្រចាំសប្តាហ៍',

    'nav.dashboard': 'ផ្ទាំងគ្រប់គ្រង',
    'nav.learningPath': 'ផ្លូវសិក្សា',
    'nav.lessons': 'មេរៀន JavaScript',
    'nav.playground': 'កន្លែងសាកល្បង 3D',
    'nav.practice': 'អនុវត្តន៍',
    'nav.progress': 'វឌ្ឍនភាព',
    'nav.settings': 'ការកំណត់',

    'topbar.toggleTheme': 'ប្តូរផ្ទៃងងឹត ឬ ភ្លឺ',
    'topbar.dashboardSubtitle': 'ទិដ្ឋភាពទូទៅនៃដំណើរសិក្សា JavaScript និង 3D របស់អ្នក',
    'topbar.learningPathSubtitle': 'កម្មវិធីសិក្សាជាជំហានៗពីមូលដ្ឋាន JavaScript ទៅកាន់ Three.js',
    'topbar.lessonsSubtitle': 'មេរៀន JavaScript អន្តរកម្មពីរភាសា ជាមួយកូដសាកល្បងផ្ទាល់ និងទិដ្ឋភាព 3D Three.js',
    'topbar.playgroundSubtitle': 'ទម្រង់ផ្ទៃការងារ 3D ដាច់ដោយឡែកសម្រាប់គម្រោងសេរីនាពេលខាងមុខ',
    'topbar.practiceSubtitle': 'ពង្រឹងចំណេះដឹង JavaScript តាមរយៈលំហាត់អនុវត្តន៍ជាក់ស្តែង',
    'topbar.progressSubtitle': 'តាមដានការរីកចម្រើននៃជំនាញ និងភាពទៀងទាត់នៃការសិក្សាប្រចាំសប្តាហ៍',
    'topbar.settingsSubtitle': 'កំណត់ផ្ទៃពណ៌ ភាសា និងទម្រង់ផ្ទៃការងារតាមតម្រូវការ',

    'common.viewDetails': 'មើលលម្អិត',
    'common.viewAll': 'មើលទាំងអស់',
    'common.continue': 'បន្តសិក្សា',
    'common.close': 'បិទ',
    'common.demoData': 'ទិន្នន័យសាកល្បង',
    'common.liveProgress': 'វឌ្ឍនភាពពិតប្រាកដ',

    'status.completed': 'បានបញ្ចប់',
    'status.inProgress': 'កំពុងសិក្សា',
    'status.upcoming': 'នឹងមកដល់',

    'filters.all': 'ទាំងអស់',
    'filters.core': 'មូលដ្ឋាន',
    'filters.data': 'ទិន្នន័យ',
    'filters.threeD': '3D និង Animation',

    'dashboard.welcomeBadge': 'កម្មវិធីសិក្សា JavaScript 3D អន្តរកម្ម',
    'dashboard.welcomeTitle': 'សូមស្វាគមន៍ការត្រឡប់មកវិញ, អ្នកអភិវឌ្ឍន៍',
    'dashboard.welcomeDesc': 'ស្ទាត់ជំនាញគោលគំនិតស្នូលនៃ JavaScript និងបង្កើតឈុត 3D អន្តរកម្មជាមួយ Three.js ជាជំហានៗ។ សាកល្បងដំណើរការកូដផ្ទាល់ និងមេរៀន 3D នៅក្នុងដំណាក់កាលទី ២។',
    'dashboard.resumeBtn': 'បើកមេរៀនអន្តរកម្ម',
    'dashboard.openPlaygroundBtn': 'មើលកន្លែងសាកល្បង 3D',
    'dashboard.currentTrackLabel': 'ផ្លូវសិក្សាបច្ចុប្បន្ន',
    'dashboard.currentTrackValue': 'DOM និងតក្កវិជ្ជាអន្តរកម្ម',
    'dashboard.nextMilestoneLabel': 'គោលដៅបន្ទាប់',
    'dashboard.nextMilestoneValue': 'មូលដ្ឋានឈុត Three.js',
    'dashboard.progressOverview': 'ទិដ្ឋភាពទូទៅនៃវឌ្ឍនភាពសិក្សា',
    'dashboard.continueLabel': 'បន្តការសិក្សា',
    'dashboard.continueMeta': 'ដំណាក់កាល ០១–០៤ រួចរាល់',
    'dashboard.continueTitle': 'មូលដ្ឋានគ្រឹះ JavaScript រហូតដល់ Loops',
    'dashboard.continueDesc': 'ដំណើរការកូដ JavaScript ដែលអាចកែសម្រួលបានក្នុងប្រអប់សុវត្ថិភាព ហើយមើល Variables, Conditions និង Loops បញ្ជាវត្ថុ 3D ពិតប្រាកដក្នុង Three.js។',
    'dashboard.moduleProgress': 'វឌ្ឍនភាពដំណាក់កាល ០១–០៤',
    'dashboard.playgroundLabel': 'ទិដ្ឋភាពសាកល្បង 3D Playground',
    'dashboard.cssPreviewBadge': 'ទិដ្ឋភាព CSS 3D',
    'dashboard.cubeHudLabel': 'បម្លែង CSS 3D · ទិដ្ឋភាពសាកល្បង',
    'dashboard.launchWorkspace': 'បើកផ្ទៃការងារ',
    'dashboard.learningPaths': 'ផ្លូវសិក្សា',
    'dashboard.categoriesTitle': 'ប្រភេទមេរៀន JavaScript',
    'dashboard.recentActivity': 'សកម្មភាពសិក្សាថ្មីៗ',

    'stats.overallProgress': 'វឌ្ឍនភាពសរុប',
    'stats.lessonsCompleted': 'មេរៀនដែលបានបញ្ចប់',
    'stats.lessonsCaption': 'មេរៀនដំណាក់កាល ០១–០៤',
    'stats.practiceSolved': 'លំហាត់ដែលបានដោះស្រាយ',
    'stats.practiceCaption': 'លំហាត់កូដដែលបានផ្ទៀងផ្ទាត់',
    'stats.studyStreak': 'ការសិក្សាជាប់គ្នា',
    'stats.streakStatus': 'សកម្ម',
    'stats.daysUnit': 'ថ្ងៃ',
    'stats.streakCaption': 'គោលដៅប្រចាំថ្ងៃ៖ ២៥ នាទី',
    'stats.scenesBuilt': 'គោលគំនិត 3D ដែលបានត្រៀម',
    'stats.scenesCaption': 'Vector, Mesh និង Animation',

    'paths.fundamentalsTitle': 'មូលដ្ឋានគ្រឹះ JavaScript',
    'paths.fundamentalsDesc': 'អថេរ, ដែនកំណត់ Function, ការបំប្លែង Array និងរចនាសម្ព័ន្ធ Object។',
    'paths.domTitle': 'DOM និងតក្កវិជ្ជាអន្តរកម្ម',
    'paths.domDesc': 'ការគ្រប់គ្រង DOM, ព្រឹត្តិការណ៍, ការធ្វើបច្ចុប្បន្នភាពស្ថានភាព និងរចនាសម្ព័ន្ធម៉ូឌុល ES6+។',
    'paths.threejsTitle': 'Three.js និង 3D Animation',
    'paths.threejsDesc': 'កូអរដោនេ 3D, ពន្លឺ, រូបរាង, វត្ថុធាតុ និងវដ្ត Animation រលូន។',

    'modules.m01': '០១. អថេរ និងប្រភេទទិន្នន័យ',
    'modules.m02': '០២. Function និង Scope',
    'modules.m03': '០៣. មេតូដ Array',
    'modules.m04': '០៤. Object និង Prototypes',
    'modules.m05': '០៥. ការជ្រើសរើស DOM',
    'modules.m06': '០៦. Event Listeners',
    'modules.m07': '០៧. គំរូគ្រប់គ្រងស្ថានភាព',
    'modules.m08': '០៨. ម៉ូឌុល ES6',
    'modules.m09': '០៩. កូអរដោនេ 3D',
    'modules.m10': '១០. ឈុត និងកាមេរ៉ា',
    'modules.m11': '១១. វត្ថុធាតុ និងពន្លឺ',
    'modules.m12': '១២. វដ្ត Animation',

    'categories.variablesTitle': 'អថេរ និងប្រភេទទិន្នន័យ',
    'categories.variablesDesc': 'ប្រភេទទិន្នន័យមូលដ្ឋាន និងការប្រកាសអថេរយ៉ាងស្អាត។',
    'categories.functionsTitle': 'Function និង Scope',
    'categories.functionsDesc': 'Arrow Function, Closure, Callback និងម៉ូឌុលដែលអាចប្រើឡើងវិញបាន។',
    'categories.arraysTitle': 'Array និងការធ្វើដដែលៗ',
    'categories.arraysDesc': 'ប្រើ map, filter, reduce និងការបំប្លែងសំណុំចំណុច 3D។',
    'categories.objectsTitle': 'Object និង Class',
    'categories.objectsDesc': 'ការរៀបចំលក្ខណៈសម្បត្តិ មេតូដ និងវត្ថុក្នុងឈុត 3D។',
    'categories.domTitle': 'DOM និងព្រឹត្តិការណ៍',
    'categories.domDesc': 'ភ្ជាប់ប៊ូតុងបញ្ជា គ្រាប់ចុចក្តារចុច និងចលនាម៉ៅស៍។',
    'categories.animationTitle': '3D និង Animation',
    'categories.animationDesc': 'requestAnimationFrame, ការបំប្លែងទីតាំង និងមូលដ្ឋាន Three.js។',
    'categories.threeLessons': '៣ មេរៀន',
    'categories.fourLessons': '៤ មេរៀន',
    'categories.fiveLessons': '៥ មេរៀន',

    'activity.item1Title': 'បានបញ្ចប់៖ មេតូដ Array សម្រាប់បំប្លែងទិន្នន័យ',
    'activity.item1Meta': 'មេរៀន JavaScript · ២ ម៉ោងមុន',
    'activity.item2Title': 'បានដោះស្រាយលំហាត់៖ កូអរដោនេ Object',
    'activity.item2Meta': 'អនុវត្តន៍ · ម្សិលមិញ',
    'activity.item3Title': 'បានមើលផ្ទៃការងារ 3D Playground',
    'activity.item3Meta': 'កន្លែងសាកល្បង 3D · ២ ថ្ងៃមុន',
    'activity.item4Title': 'បានបញ្ចប់៖ Function Closures និង Callbacks',
    'activity.item4Meta': 'មេរៀន JavaScript · ៤ ថ្ងៃមុន',
    'activity.previewTag': 'មើលជាមុន',

    'learningPathPage.title': 'ផែនទីសិក្សាពី JavaScript ទៅកាន់ 3D',
    'learningPathPage.desc': 'អនុវត្តតាមកម្មវិធីសិក្សាជាជំហានៗ ដើម្បីកសាងគ្រឹះសរសេរកូដ JavaScript ឱ្យរឹងមាំ មុននឹងឈានទៅកាន់ក្រាហ្វិក 3D ជាមួយ Three.js។',
    'learningPathPage.track1Desc': 'ស្ទាត់ជំនាញវេយ្យាករណ៍កូដ រចនាសម្ព័ន្ធទិន្នន័យ (Array, Object) និងការផ្សំ Function។',
    'learningPathPage.track2Desc': 'បង្កើតផ្ទៃប្រើប្រាស់ឆ្លើយតប គ្រប់គ្រងព្រឹត្តិការណ៍ DOM និងរៀបចំកូដម៉ូឌុល ES6+។',
    'learningPathPage.track3Desc': 'អនុវត្តតក្កវិជ្ជា JavaScript លើឈុត Three.js កាមេរ៉ា ពន្លឺ និងវដ្ត Animation។',
    'learningPathPage.reviewBtn': 'រំលឹកមេរៀន',
    'learningPathPage.previewBtn': 'មើលកម្មវិធីសិក្សា',

    'lessonsPage.title': 'មេរៀន JavaScript អន្តរកម្ម',
    'lessonsPage.subtitle': 'ដំណាក់កាលទី ០១ ដល់ ០៤ ដំណើរការពេញលេញជាមួយខ្លឹមសារពីរភាសា ការដំណើរការកូដផ្ទាល់ និងទិដ្ឋភាព 3D ពិតប្រាកដក្នុង Three.js។',

    /* ---------- Stage 2 Interactive Learning System UI (Khmer) ---------- */
    'lessonsUI.catFundamentals': 'មូលដ្ឋានគ្រឹះ',
    'lessonsUI.catData': 'Function និងទិន្នន័យ',
    'lessonsUI.catDom': 'DOM និង Browser',
    'lessonsUI.catMotion': 'គណិតវិទ្យា និង Animation',
    'lessonsUI.catThreejs': 'Three.js 3D',
    'lessonsUI.bookmarkedFilter': 'បានរក្សាទុក',

    'lessonsUI.curriculumTitle': 'កម្មវិធីសិក្សា ២០ ដំណាក់កាល',
    'lessonsUI.openCurriculumBtn': 'កម្មវិធីសិក្សា (០១–២០)',
    'lessonsUI.closeCurriculumBtn': 'បិទបញ្ជីមេរៀន',
    'lessonsUI.progressLabel': 'វឌ្ឍនភាពដំណាក់កាល ០១–០៤',
    'lessonsUI.searchPlaceholder': 'ស្វែងរកមេរៀន (ខ្មែរ / EN)...',
    'lessonsUI.searchAria': 'ស្វែងរកមេរៀន',
    'lessonsUI.noMatches': 'មិនមានមេរៀនដែលត្រូវនឹងពាក្យស្វែងរក ឬប្រភេទនេះទេ។',
    'lessonsUI.comingSoon': 'នឹងមកដល់',
    'lessonsUI.stageLabel': 'ដំណាក់កាល',

    'lessonsUI.markCompleteBtn': 'សម្គាល់ថាបានបញ្ចប់',
    'lessonsUI.completedBtn': 'បានបញ្ចប់',
    'lessonsUI.bookmarkBtn': 'រក្សាទុកមេរៀន',
    'lessonsUI.bookmarkedBtn': 'បានរក្សាទុក',
    'lessonsUI.prevLesson': 'មេរៀនមុន',
    'lessonsUI.nextLesson': 'មេរៀនបន្ទាប់',

    'lessonsUI.jumpConcept': 'គោលគំនិត',
    'lessonsUI.jumpCode': 'កូដ និង 3D',
    'lessonsUI.jumpVisualSteps': 'តាមដានជំហាន',
    'lessonsUI.jumpMistakes': 'កំហុសញឹកញាប់',
    'lessonsUI.jumpExercise': 'លំហាត់',
    'lessonsUI.jumpNotes': 'កំណត់ចំណាំ',

    'lessonsUI.secObjectives': '១. គោលបំណងសិក្សា (Learning Objectives)',
    'lessonsUI.secConcept': '២. តើគោលគំនិតនេះជាអ្វី?',
    'lessonsUI.secKhmer': '៣. ការពន្យល់ជាភាសាខ្មែរ',
    'lessonsUI.secTerms': '៤. ពាក្យបច្ចេកទេសភាសាអង់គ្លេស',
    'lessonsUI.secSyntax': '៥. ទម្រង់កូដ (Syntax)',
    'lessonsUI.secInteractiveCode': '៦. ឧទាហរណ៍កូដអន្តរកម្ម និងប្រអប់ដំណើរការ',
    'lessonsUI.secSteps': '៧. ការពន្យល់កូដជាជំហានៗ',
    'lessonsUI.secExpectedOutput': '៨. លទ្ធផលដែលរំពឹងទុក (Expected Output)',
    'lessonsUI.secMistakes': '៩. កំហុសដែលជួបញឹកញាប់ (Common Mistakes)',
    'lessonsUI.secExercise': '១០. លំហាត់អនុវត្តន៍ (Practice Exercise)',

    'lessonsUI.codeModeAria': 'ជ្រើសរើសទម្រង់កូដ',
    'lessonsUI.tabExample': 'ឧទាហរណ៍មេរៀន',
    'lessonsUI.tabExercise': 'លំហាត់អនុវត្តន៍',
    'lessonsUI.hintLabel': 'ជំនួយ',
    'lessonsUI.resetCode': 'កំណត់ឡើងវិញ',
    'lessonsUI.runCode': 'ដំណើរការកូដ',
    'lessonsUI.editorAria': 'ប្រអប់កែសម្រួលកូដ JavaScript',
    'lessonsUI.consoleOutput': 'លទ្ធផល Console',
    'lessonsUI.statusReady': 'រួចរាល់',
    'lessonsUI.statusSuccess': 'បានដំណើរការ',
    'lessonsUI.statusError': 'មានកំហុស',
    'lessonsUI.clickRunHint': 'កែសម្រួលកូដ JavaScript ខាងលើ ហើយចុច «ដំណើរការកូដ» ដើម្បីមើលលទ្ធផល។',
    'lessonsUI.noConsoleOutput': '(កូដបានដំណើរការដោយជោគជ័យ ប៉ុន្តែគ្មានលទ្ធផល console.log ទេ)',
    'lessonsUI.timeoutError': 'កូដដំណើរការលើសពេលកំណត់ (អាចមាន Loop គ្មានទីបញ្ចប់)។ សូមពិនិត្យលក្ខខណ្ឌ Loop របស់អ្នកម្តងទៀត។',
    'lessonsUI.live3DTag': 'Three.js 3D ផ្ទាល់',
    'lessonsUI.loading3D': 'កំពុងផ្ទុកផ្ទៃបង្ហាញ 3D Three.js...',
    'lessonsUI.threeLoadError': 'មិនអាចផ្ទុក Three.js ពី CDN បានទេ។ សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត ហើយផ្ទុកឡើងវិញ។',
    'lessonsUI.avoidLabel': 'គួរជៀសវាង',
    'lessonsUI.correctLabel': 'ត្រឹមត្រូវជាង',
    'lessonsUI.loadExerciseBtn': 'បញ្ចូលលំហាត់ទៅក្នុងកម្មវិធីកូដ',
    'lessonsUI.showSolutionBtn': 'បង្ហាញដំណោះស្រាយគំរូ',
    'lessonsUI.hideSolutionBtn': 'លាក់ដំណោះស្រាយគំរូ',
    'lessonsUI.modelSolutionTitle': 'ដំណោះស្រាយគំរូ (Model Solution)',
    'lessonsUI.loadSolutionBtn': 'បញ្ចូលដំណោះស្រាយទៅក្នុងកម្មវិធីកូដ',
    'lessonsUI.secTopicGuide': 'មគ្គុទ្ទេសក៍មេរៀនលម្អិតតាមប្រធានបទ',
    'lessonsUI.secTopicGuideDesc': 'ចុចបើកប្រធានបទណាមួយខាងក្រោម ដើម្បីមើលទម្រង់កូដ លទ្ធផល កំហុសញឹកញាប់ និងលំហាត់ខ្លីៗ។',
    'lessonsUI.topicSyntaxLabel': 'ឧទាហរណ៍កូដ',
    'lessonsUI.topicOutputLabel': 'លទ្ធផលរំពឹងទុក',
    'lessonsUI.topicExerciseLabel': 'លំហាត់ខ្លី',
    'lessonsUI.arrayVizTitle': 'កម្មវិធីមើលដំណើរការ Array (Array Visualizer)',
    'lessonsUI.arrayVizSynced3D': 'ភ្ជាប់ជាមួយគូប 3D',
    'lessonsUI.arrayVizDesc': 'ពិនិត្យលេខរៀង Index និងតម្លៃផ្ទាល់ ប្រៀបធៀបមុន និងក្រោយប្រតិបត្តិការ ហើយមើលគូប 3D ផ្លាស់ប្តូរដោយស្វ័យប្រវត្តិ។',
    'lessonsUI.arrayVizReset': 'កំណត់ Array ឡើងវិញ',
    'lessonsUI.arrayVizEmpty': 'Array កំពុងទទេ [] — ប្រើ push() ឬ unshift() ដើម្បីបន្ថែមធាតុ។',
    'lessonsUI.arrayVizTabMutate': 'push / pop / shift / unshift',
    'lessonsUI.arrayVizTabEdit': 'បន្ថែម / កែប្រែ / លុបតាម Index',
    'lessonsUI.arrayVizTabTransform': 'map / filter / find / ស្វែងរក',
    'lessonsUI.arrayVizValueLabel': 'តម្លៃ (Value)',
    'lessonsUI.arrayVizIndexLabel': 'លេខរៀង (Index)',
    'lessonsUI.arrayVizParamLabel': 'តម្លៃ / N',
    'lessonsUI.arrayVizAddBtn': 'បន្ថែមនៅ Index',
    'lessonsUI.arrayVizUpdateBtn': 'កែប្រែនៅ Index',
    'lessonsUI.arrayVizRemoveBtn': 'លុបនៅ Index',
    'lessonsUI.arrayVizSearchBtn': 'ស្វែងរកតម្លៃ',
    'lessonsUI.arrayVizBefore': 'មុន (Before)',
    'lessonsUI.arrayVizAfter': 'ក្រោយ (After)',
    'lessonsUI.arrayVizMutates': 'កែ Array ដើម (Mutates)',
    'lessonsUI.arrayVizNonMutating': 'មិនកែ Array ដើម (New Result)',
    'lessonsUI.arrayVizLiveCode': 'កូដ JavaScript ផ្ទាល់',
    'lessonsUI.arrayVizReturn': 'តម្លៃត្រឡប់ (Returns)',
    'lessonsUI.objVizTitle': 'កម្មវិធីមើលដំណើរការ Object (Object Visualizer)',
    'lessonsUI.objVizSynced3D': 'ភ្ជាប់ជាមួយឈុត 3D',
    'lessonsUI.objVizDesc': 'ពិនិត្យកាត Key-Value និង Nested Objects, សាកល្បង Object.keys/values/entries ឬ Arrays of Objects ដើម្បីផ្លាស់ប្តូរឈុត 3D ផ្ទាល់។',
    'lessonsUI.objVizReset': 'កំណត់ Object ឡើងវិញ',
    'lessonsUI.objVizEmpty': 'Object កំពុងទទេ {} — សូមបន្ថែម Key និង Value ខាងក្រោម។',
    'lessonsUI.objVizTabEdit': 'បន្ថែម / កែប្រែ / លុប Property',
    'lessonsUI.objVizTabInspect': 'Object.keys / values / entries',
    'lessonsUI.objVizTabList': 'Arrays of Objects',
    'lessonsUI.objVizKeyLabel': 'ឈ្មោះ Key',
    'lessonsUI.objVizValLabel': 'តម្លៃ (Value)',
    'lessonsUI.objVizSetBtn': 'កំណត់ Property',
    'lessonsUI.objVizDelBtn': 'លុប Key',
    'lessonsUI.objVizNestedLabel': 'Key ខាងក្នុង',
    'lessonsUI.objVizShowAll': 'បង្ហាញទាំងអស់ក្នុង 3D',

    /* Editor Layout & 3D Controls (Khmer) */
    'lessonsUI.layoutModeAria': 'ទម្រង់ផ្ទៃការងារកូដ និង 3D',
    'lessonsUI.layoutSplit': 'ចែកស្មើ',
    'lessonsUI.layoutEditor': 'ពង្រីកកូដ',
    'lessonsUI.layoutPreview': 'ពង្រីក 3D',
    'lessonsUI.layoutResizeAria': 'អូសដើម្បីប្តូរទំហំប្រអប់កូដ និងផ្ទៃ 3D',
    'lessonsUI.resetViewBtn': 'កំណត់មុំដើម',
    'lessonsUI.autoSpinOn': 'ផ្អាកបង្វិល',
    'lessonsUI.autoSpinOff': 'បង្វិលស្វ័យប្រវត្តិ',

    /* Visual Code Explanation Stepper (Khmer) */
    'lessonsUI.visualStepperTitle': 'ការតាមដានដំណើរការកូដជាជំហានៗ',
    'lessonsUI.simulationBadge': 'ការណែនាំជាជំហាន (Simulation)',
    'lessonsUI.loadingTitle': 'កំពុងផ្ទុកមេរៀន...',
    'lessonsUI.loadingDesc': 'កំពុងទាញយកឧទាហរណ៍កូដ ការពន្យល់ និងឈុត 3D តាមតម្រូវការ។',
    'lessonsUI.loadErrorTitle': 'មិនអាចផ្ទុកមេរៀននេះបានទេ',
    'lessonsUI.loadErrorDesc': 'សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត ឬផ្លូវឯកសារ រួចសាកល្បងផ្ទុកម្តងទៀត។',
    'lessonsUI.retryLoadBtn': 'សាកល្បងផ្ទុកម្តងទៀត',
    'lessonsUI.unavailableError': 'មេរៀននេះមិនទាន់ដាក់ឱ្យសិក្សានៅឡើយទេ។',
    'lessonsUI.visualStepperDesc': 'មើលដំណើរការកូដឧទាហរណ៍ម្តងមួយជំហាន (ការពន្យល់ជាជំហាន មិនមែនជា Debugger ពេញលេញទេ) និងពិនិត្យតម្លៃអថេរ។',
    'lessonsUI.stepOf': 'ជំហាន',
    'lessonsUI.prevStep': 'មុន',
    'lessonsUI.nextStep': 'បន្ទាប់',
    'lessonsUI.playSteps': 'ចាក់ស្វ័យប្រវត្តិ',
    'lessonsUI.pauseSteps': 'ផ្អាក',
    'lessonsUI.resetSteps': 'ចាប់ផ្តើមវិញ',
    'lessonsUI.variablesWatch': 'អថេរ និងស្ថានភាព',
    'lessonsUI.noVarsAtStep': 'គ្មានអថេរផ្លាស់ប្តូរនៅជួរនេះទេ។',
    'lessonsUI.lineLabel': 'ជួរ',

    /* XYZ Coordinate Visualizer (Khmer) */
    'lessonsUI.xyzTitle': 'ឧបករណ៍មើលកូអរដោនេ X, Y, Z',
    'lessonsUI.xyzShowAxes': 'បង្ហាញអ័ក្ស X/Y/Z',
    'lessonsUI.xyzCenterBtn': 'កណ្តាល (0, 0, 0)',
    'lessonsUI.xyzCodeHint': 'ទីតាំង Three.js ផ្ទាល់៖',

    /* Personal Learning Notes (Khmer) */
    'lessonsUI.notesTitle': 'កំណត់ចំណាំសិក្សាផ្ទាល់ខ្លួន',
    'lessonsUI.notesDesc': 'សរសេរចំណាំ សំណួរ ឬកូដសំខាន់ៗសម្រាប់មេរៀននេះ។ រក្សាទុកដោយស្វ័យប្រវត្តិក្នុង Browser។',
    'lessonsUI.notesPlaceholder': 'សរសេរកំណត់ចំណាំរបស់អ្នកសម្រាប់ដំណាក់កាលនេះ...',
    'lessonsUI.saveNoteBtn': 'រក្សាទុកចំណាំ',
    'lessonsUI.clearNoteBtn': 'សម្អាត',
    'lessonsUI.noteSaved': 'បានរក្សាទុក',
    'lessonsUI.noteEmpty': 'មិនទាន់មានចំណាំ',

    'playground.stageNoticeBadge': 'Three.js WebGL ផ្ទាល់ · Sandbox',
    'playground.title': 'កន្លែងសាកល្បង Three.js 3D អន្តរកម្ម',
    'playground.desc': 'សរសេរកូដ JavaScript ពិតប្រាកដក្នុងប្រអប់សុវត្ថិភាពដើម្បីបញ្ជាឈុត Three.js ឬកែប្រែ Position, Rotation និង Scale ផ្ទាល់តាមរយៈរបាររំកិល XYZ។',
    'playground.editorStageBadge': 'ប្រអប់សុវត្ថិភាព Sandbox',
    'playground.viewportLabel': 'ផ្ទៃបង្ហាញ Three.js WebGL ផ្ទាល់',
    'playground.transformTitle': 'ឧបករណ៍បញ្ជា 3D (Position · Rotation · Scale)',
    'playground.positionLabel': 'ទីតាំង Position (X, Y, Z)',
    'playground.rotationLabel': 'ការបង្វិល Rotation (ដឺក្រេ)',
    'playground.scaleLabel': 'ទំហំ Scale (X, Y, Z)',
    'playground.resetTransforms': 'កំណត់ទីតាំងដើម',
    'playground.pauseMotion': 'ផ្អាកចលនា',
    'playground.resumeMotion': 'បន្តចលនា',
    'playground.wireframe': 'ខ្សែគ្រោង',
    'playground.solid': 'ផ្ទៃពេញ',
    'playground.reset': 'កំណត់ឡើងវិញ',

    'practicePage.title': 'លំហាត់អនុវត្តន៍ JavaScript',
    'practicePage.subtitle': 'ហ្វឹកហាត់ជំនាញដោះស្រាយបញ្ហាជាមួយលំហាត់គោលដៅជាក់លាក់។',
    'practicePage.beginner': 'កម្រិតដំបូង',
    'practicePage.intermediate': 'កម្រិតមធ្យម',
    'practicePage.viewChallenge': 'ចាប់ផ្តើមលំហាត់',
    'practicePage.startChallenge': 'ចាប់ផ្តើមលំហាត់',
    'practicePage.reviewChallenge': 'មើលចម្លើយឡើងវិញ',
    'practicePage.solvedBadge': 'បានដោះស្រាយ',
    'practicePage.submitSolution': 'បញ្ជូនចម្លើយ',
    'practicePage.validationPassed': 'ត្រឹមត្រូវហើយ! វឌ្ឍនភាពត្រូវបានរក្សាទុក។',
    'practicePage.validationFailed': 'មិនទាន់ត្រឹមត្រូវទេ — សូមពិនិត្យជំនួយនេះ៖',
    'practicePage.c1Meta': 'Array · ១០ នាទី',
    'practicePage.c1Title': 'ចម្រោះវត្ថុ 3D ដែលកំពុងបង្ហាញ',
    'practicePage.c1Desc': 'ប្រើ Array.filter ដើម្បីជ្រើសរើសតែវត្ថុដែលមើលឃើញពីបញ្ជីឈុត។',
    'practicePage.c2Meta': 'Object · ១២ នាទី',
    'practicePage.c2Title': 'ធ្វើបច្ចុប្បន្នភាពទីតាំង Vector3',
    'practicePage.c2Desc': 'សរសេរ Function ដែលធ្វើបច្ចុប្បន្នភាព Object ដែលមានកូអរដោនេ x, y និង z។',
    'practicePage.c3Meta': 'DOM · ១៥ នាទី',
    'practicePage.c3Title': 'បញ្ជាកាមេរ៉ាតាមក្តារចុច',
    'practicePage.c3Desc': 'គ្រប់គ្រងព្រឹត្តិការណ៍ keydown ដើម្បីប្តូរទិសដៅដោយមិនបង្កបញ្ហាអង្គចងចាំ។',
    'practicePage.c4Meta': 'Functions · ១២ នាទី',
    'practicePage.c4Title': 'គណនាតម្លៃសរុបការបញ្ជាទិញ',
    'practicePage.c4Desc': 'សរសេរ Function ដែលមាន Default Parameters ដើម្បីគណនាតម្លៃបន្ទាប់ពីបញ្ចុះតម្លៃ។',
    'practicePage.c5Meta': 'Arrays · ១៤ នាទី',
    'practicePage.c5Title': 'គណនាពិន្ទុជាប់ដោយ Array Pipeline',
    'practicePage.c5Desc': 'ផ្សំ filter(), map() និង reduce() ដោយមិនកែប្រែ Array ពិន្ទុដើម។',
    'practicePage.c6Meta': 'Objects · ១៥ នាទី',
    'practicePage.c6Title': 'សង្ខេបបញ្ជីវត្ថុ 3D Catalog',
    'practicePage.c6Desc': 'ចម្រោះទំនិញមានក្នុងស្តុក ហើយបង្កើត Object សង្ខេបដែលមាន count, totalValue និង names។',
    'practicePage.c7Meta': 'Strings · ១០ នាទី',
    'practicePage.c7Title': 'រៀបចំទម្រង់ Username',
    'practicePage.c7Desc': 'លុបដកឃ្លា បម្លែងជាអក្សរតូច ជំនួសដកឃ្លាខាងក្នុងដោយ "_" និងបង្កើត @username ស្អាត។',
    'practicePage.c8Meta': 'Strings · ១២ នាទី',
    'practicePage.c8Title': 'ស្វែងរកពាក្យក្នុងអត្ថបទ',
    'practicePage.c8Desc': 'ពិនិត្យថាប្រយោគមានពាក្យគន្លឹះឬទេ (មិនប្រកាន់អក្សរធំ-តូច) ហើយត្រឡប់សារលទ្ធផល។',
    'practicePage.c9Meta': 'Strings · ១៤ នាទី',
    'practicePage.c9Title': 'រៀបចំអក្សរស្លាកផលិតផល',
    'practicePage.c9Desc': 'សម្អាតឈ្មោះផលិតផល ជំនួសពាក្យដែលជ្រើស និងបង្កើតស្លាកតម្លៃដោយ Template Literals។',
    'practicePage.c10Meta': 'Numbers · ១០ នាទី',
    'practicePage.c10Title': 'គណនាតម្លៃបូកពន្ធ និងបង្គត់លេខ',
    'practicePage.c10Desc': 'បូកពន្ធជាភាគរយលើតម្លៃទំនិញ ហើយបង្គត់ ២ ខ្ទង់ក្រោយក្បៀសត្រឡប់ជា Number ស្អាត។',
    'practicePage.c11Meta': 'Math & Rounding · ១២ នាទី',
    'practicePage.c11Title': 'ការបង្គត់ និង Math Methods៖ ចម្ងាយ 2D និង Clamp',
    'practicePage.c11Desc': 'គណនាចម្ងាយ 2D ដោយ Math.sqrt(), កំណត់ព្រំដែនដោយ Math.min/Math.max និងបង្គត់ ២ ខ្ទង់។',
    'practicePage.c12Meta': 'Conversion & Validation · ១៤ នាទី',
    'practicePage.c12Title': 'ការបម្លែង និងពិនិត្យលេខ៖ Safe Number Parser',
    'practicePage.c12Desc': 'បម្លែង String ជាលេខដោយ parseFloat() និងការពារកំហុស NaN ឬ Infinity ដោយ Number.isFinite()។',
    'practicePage.showSolutionBtn': 'បង្ហាញចម្លើយគំរូ',
    'practicePage.hideSolutionBtn': 'លាក់ចម្លើយគំរូ',
    'practicePage.modelSolutionLabel': 'ចម្លើយគំរូយោង',
    'practicePage.loadSolutionBtn': 'ដាក់ចូលប្រអប់កូដ',

    /* Stage 08 Topic Guide & String Visualizer (Phase 3C.1) */
    'lessonsUI.topicUseCaseLabel': 'ការប្រើប្រាស់ក្នុងការងារពិត',
    'strViz.title': 'ឧបករណ៍បង្ហាញ String អន្តរកម្ម',
    'strViz.subtitle': 'ចុចលើប្រអប់តួអក្សរណាមួយ ឬសាកល្បង String Method ដើម្បីមើលលេខរៀង ការប្រៀបធៀបមុន/ក្រោយ តម្លៃត្រឡប់ និងដុំតួអក្សរ 3D ផ្ទាល់។',
    'strViz.immutableBadge': 'Immutable (បង្កើត String ថ្មី)',
    'strViz.resetBtn': 'កំណត់ String ដើម',
    'strViz.charStripLabel': 'ផែនទីលេខរៀងតួអក្សរ',
    'strViz.spaceLegend': '␣ = តួអក្សរដកឃ្លា',
    'strViz.emptyState': 'String ទទេ "" (ប្រវែង 0)',
    'strViz.splitResultLabel': 'លទ្ធផល Array ពី split()',
    'strViz.groupInput': '១. តម្លៃ String និងរកតាមលេខរៀង',
    'strViz.textPlaceholder': 'វាយអក្សរណាមួយ...',
    'strViz.setBtn': 'អនុវត្ត',
    'strViz.indexPlaceholder': 'លេខ',
    'strViz.groupSearch': '២. ស្វែងរក និងដើម/ចុង String',
    'strViz.searchPlaceholder': 'ពាក្យស្វែងរក...',
    'strViz.groupExtract': '៣. កាត់យកអក្សរ (slice / substring)',
    'strViz.groupTransform': '៤. អក្សរធំ-តូច និងលុបដកឃ្លា',
    'strViz.groupReplace': '៥. ជំនួសអក្សរ (Replace)',
    'strViz.findPlaceholder': 'ពាក្យត្រូវរក...',
    'strViz.replacePlaceholder': 'ពាក្យជំនួស...',
    'strViz.groupSplit': '៦. បំបែកជា Array (split)',
    'strViz.splitPlaceholder': 'សញ្ញាបំបែក',
    'strViz.beforeLabel': 'មុន (Before)',
    'strViz.afterLabel': 'ក្រោយ (After)',
    'strViz.returnValueLabel': 'តម្លៃត្រឡប់ (Return)',
    'strViz.liveCodeLabel': 'កូដ JavaScript ផ្ទាល់',

    /* Stage 09 Number & Math Visualizer (Phase 3C.2) */
    'numViz.title': 'ឧបករណ៍បង្ហាញ Number & Math អន្តរកម្ម',
    'numViz.subtitle': 'សាកល្បងប្រមាណវិធី ការបង្គត់ លេខចៃដន្យ ស្វ័យគុណ ការបម្លែងលេខ និងពិនិត្យ NaN/Infinity ជាមួយបង្គោលគណិតវិទ្យា 3D ផ្ទាល់។',
    'numViz.integerBadge': 'ចំនួនគត់ (Integer)',
    'numViz.floatBadge': 'ចំនួនទសភាគ (Float)',
    'numViz.resetBtn': 'កំណត់លេខដើម',
    'numViz.currentValueLabel': 'តម្លៃលេខបច្ចុប្បន្ន',
    'numViz.groupInput': '១. កំណត់លេខសាកល្បង',
    'numViz.setBtn': 'អនុវត្ត',
    'numViz.groupArithmetic': '២. ប្រមាណវិធីគណិតវិទ្យា (+ - * / % **)',
    'numViz.operandPlaceholder': 'តួលេខ',
    'numViz.groupRounding': '៣. ការបង្គត់ និងស្វ័យគុណ',
    'numViz.compareRoundingBtn': 'ប្រៀបធៀបការបង្គត់ទាំង ៤ (3D)',
    'numViz.groupRandomMinMax': '៤. លេខចៃដន្យ និង Min / Max',
    'numViz.groupConvert': '៥. បម្លែងអក្សរទៅជាលេខ',
    'numViz.groupInspect': '៦. ពិនិត្យ NaN និង Infinity',
    'numViz.inspectCurrentBtn': 'ពិនិត្យតម្លៃបច្ចុប្បន្ន',
    'numViz.beforeLabel': 'មុន (Before)',
    'numViz.afterLabel': 'ក្រោយ (After)',
    'numViz.returnValueLabel': 'តម្លៃត្រឡប់ (Return)',
    'numViz.liveCodeLabel': 'កូដ JavaScript ផ្ទាល់',

    'progressPage.demoNotice': 'តួលេខ និងគំនូសតាងខាងក្រោមជាទិន្នន័យសាកល្បងសម្រាប់ទម្រង់ផ្ទាំងគ្រប់គ្រង។ វឌ្ឍនភាពបញ្ចប់មេរៀនពិតប្រាកដនៃដំណាក់កាល ០១–០៤ ត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិក្នុងមេរៀន JavaScript។',
    'progressPage.liveProgressTitle': 'វឌ្ឍនភាពសិក្សាពិតប្រាកដ',
    'progressPage.skillBreakdown': 'ការវិភាគកម្រិតជំនាញ',
    'progressPage.skillCore': 'អថេរ និង Function',
    'progressPage.skillData': 'Array និង Object',
    'progressPage.skillDom': 'DOM និងព្រឹត្តិការណ៍',
    'progressPage.skillThree': 'Three.js និង Animation',
    'progressPage.weeklyStudy': 'សកម្មភាពសិក្សាប្រចាំសប្តាហ៍',
    'progressPage.weeklyDesc': 'ចំនួននាទីដែលបានអនុវត្តន៍គោលគំនិត JavaScript ក្នុងរយៈពេល ៧ ថ្ងៃចុងក្រោយ។',

    'days.mon': 'ច',
    'days.tue': 'អ',
    'days.wed': 'ព',
    'days.thu': 'ព្រ',
    'days.fri': 'សុ',
    'days.sat': 'ស',
    'days.sun': 'អា',

    'settingsPage.appearanceTitle': 'រូបរាងផ្ទៃកម្មវិធី',
    'settingsPage.appearanceDesc': 'ជ្រើសរើសផ្ទៃពណ៌ដែលអ្នកចូលចិត្ត។ ការផ្លាស់ប្តូរត្រូវបានរក្សាទុកដោយស្វ័យប្រវត្តិ។',
    'settingsPage.darkTheme': 'ផ្ទៃងងឹត (Dark)',
    'settingsPage.lightTheme': 'ផ្ទៃភ្លឺ (Light)',
    'settingsPage.languageTitle': 'ភាសា',
    'settingsPage.languageDesc': 'ប្តូរភាសានៃផ្ទៃកម្មវិធីរវាងភាសាអង់គ្លេស និងភាសាខ្មែរ។',
    'settingsPage.interfaceTitle': 'ការកំណត់ផ្ទៃប្រើប្រាស់',
    'settingsPage.compactSidebar': 'របារចំហៀងបង្រួម',
    'settingsPage.compactSidebarDesc': 'បង្រួមរបារចំហៀងលើកុំព្យូទ័រឱ្យនៅតែរូបតំណាង ដើម្បីទទួលបានផ្ទៃការងារធំជាងមុន។',
    'settingsPage.reducedMotion': 'កាត់បន្ថយចលនា 3D សាកល្បង',
    'settingsPage.reducedMotionDesc': 'ផ្អាកការបង្វិលដោយស្វ័យប្រវត្តិលើធាតុបង្ហាញ 3D។',
    'settingsPage.resetTitle': 'កំណត់ការជ្រើសរើសឡើងវិញ',
    'settingsPage.resetDesc': 'ស្ដារផ្ទៃពណ៌ ភាសា និងទម្រង់ផ្ទៃការងារទៅតាមលំនាំដើម។',
    'settingsPage.resetBtn': 'កំណត់តាមលំនាំដើម',

    'modal.stageNote': 'កម្មវិធីដំណើរការលំហាត់ដាច់ដោយឡែកនឹងភ្ជាប់នៅដំណាក់កាលបន្ទាប់។ អ្នកអាចអនុវត្តលំហាត់ផ្ទាល់នៅក្នុងមេរៀន JavaScript ដំណាក់កាល ០១–០៤ ឥឡូវនេះ។',
    'modal.challengeBadge': 'លំហាត់អនុវត្តន៍',

    'toast.themeDark': 'បានប្តូរទៅផ្ទៃងងឹត',
    'toast.themeLight': 'បានប្តូរទៅផ្ទៃភ្លឺ',
    'toast.langEn': 'Language set to English',
    'toast.langKm': 'បានប្តូរភាសាទៅជាភាសាខ្មែរ',
    'toast.settingsReset': 'បានកំណត់ការជ្រើសរើសឡើងវិញតាមលំនាំដើម',
    'toast.cubeReset': 'បានកំណត់ទិដ្ឋភាព 3D ឡើងវិញ'
  }
};

export function getSavedLanguage() {
  const saved = readStorage(LANG_STORAGE_KEY);
  return saved === 'km' || saved === 'en' ? saved : DEFAULT_LANG;
}

export function getCurrentLanguage() {
  return document.documentElement.getAttribute('data-lang') || DEFAULT_LANG;
}

export function t(key, lang = getCurrentLanguage()) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  return dict[key] ?? TRANSLATIONS[DEFAULT_LANG][key] ?? key;
}

const languageListeners = new Set();
let languageButtonsBound = false;

export function subscribeLanguage(listener) {
  if (typeof listener !== 'function') return () => {};
  languageListeners.add(listener);
  return () => languageListeners.delete(listener);
}

function notifyLanguageChange(lang) {
  languageListeners.forEach((listener) => {
    try {
      listener(lang);
    } catch {
      // Keep other subscribers unaffected if one throws
    }
  });
}

export function applyLanguage(lang, { notify = true } = {}) {
  const validLang = lang === 'km' ? 'km' : 'en';
  document.documentElement.setAttribute('data-lang', validLang);
  document.documentElement.setAttribute('lang', validLang);
  writeStorage(LANG_STORAGE_KEY, validLang);

  // Translate text nodes
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key, validLang);
    if (translated) el.textContent = translated;
  });

  // Translate placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translated = t(key, validLang);
    if (translated) el.setAttribute('placeholder', translated);
  });

  // Translate title/tooltip attributes
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const translated = t(key, validLang);
    if (translated) el.setAttribute('title', translated);
  });

  // Translate aria-label attributes for assistive technology
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    const translated = t(key, validLang);
    if (translated) el.setAttribute('aria-label', translated);
  });

  // Sync language buttons (header + settings)
  document.querySelectorAll('[data-lang-option]').forEach((btn) => {
    const isSelected = btn.dataset.langOption === validLang;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  if (notify) {
    notifyLanguageChange(validLang);
  }

  return validLang;
}

export function initLanguage(onLanguageChange) {
  if (typeof onLanguageChange === 'function') {
    subscribeLanguage(onLanguageChange);
  }

  applyLanguage(getSavedLanguage(), { notify: false });

  if (!languageButtonsBound) {
    languageButtonsBound = true;
    document.querySelectorAll('[data-lang-option]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.dataset.langOption, { notify: true });
      });
    });
  }
}

export function resetLanguage({ notify = true } = {}) {
  removeStorage(LANG_STORAGE_KEY);
  return applyLanguage(DEFAULT_LANG, { notify });
}
