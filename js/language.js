/**
 * Language Module — Centralized EN / KH (Khmer) translations & localStorage persistence.
 * Technical terms (JavaScript, Three.js, DOM, Array, Object, Function, Animation) are kept in English where appropriate.
 */

const LANG_STORAGE_KEY = 'js3d_lang';
const DEFAULT_LANG = 'en';

export const TRANSLATIONS = {
  en: {
    'brand.tag': '3D Dev Platform',
    'sidebar.toggle': 'Collapse or expand sidebar',
    'sidebar.stageBadge': 'Stage 1 · UI Foundation',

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
    'topbar.lessonsSubtitle': 'Explore structured JavaScript modules and interactive previews',
    'topbar.playgroundSubtitle': 'Stage 1 workspace shell for future live coding & Three.js scenes',
    'topbar.practiceSubtitle': 'Reinforce core JavaScript concepts with hands-on challenges',
    'topbar.progressSubtitle': 'Track your skill growth and weekly study consistency',
    'topbar.settingsSubtitle': 'Customize theme, language, and workspace layout',

    'common.viewDetails': 'View details',
    'common.viewAll': 'View all',
    'common.continue': 'Continue',
    'common.close': 'Close',

    'status.completed': 'Completed',
    'status.inProgress': 'In Progress',
    'status.upcoming': 'Upcoming',

    'filters.all': 'All',
    'filters.core': 'Core',
    'filters.data': 'Data',
    'filters.threeD': '3D & Motion',

    'dashboard.welcomeBadge': 'Interactive JavaScript 3D Track',
    'dashboard.welcomeTitle': 'Welcome back, Developer',
    'dashboard.welcomeDesc': 'Master core JavaScript concepts and build interactive Three.js 3D scenes step by step. Pick up where you left off or explore a learning category.',
    'dashboard.resumeBtn': 'Resume Lesson',
    'dashboard.openPlaygroundBtn': 'Preview 3D Playground',
    'dashboard.currentTrackLabel': 'Current Track',
    'dashboard.currentTrackValue': 'DOM & Interactive Logic',
    'dashboard.nextMilestoneLabel': 'Next Milestone',
    'dashboard.nextMilestoneValue': 'Three.js Scene Basics',
    'dashboard.progressOverview': 'Learning Progress Overview',
    'dashboard.continueLabel': 'Continue Learning',
    'dashboard.continueTitle': 'DOM Events & Interactive State',
    'dashboard.continueDesc': 'Learn how JavaScript Function handlers connect user input to real-time visual updates—the same pattern used to control Three.js cameras and objects.',
    'dashboard.moduleProgress': 'Module progress',
    'dashboard.playgroundLabel': '3D Playground Preview',
    'dashboard.launchWorkspace': 'Open Workspace',
    'dashboard.learningPaths': 'Learning Paths',
    'dashboard.categoriesTitle': 'JavaScript Learning Categories',
    'dashboard.recentActivity': 'Recent Learning Activity',

    'stats.overallProgress': 'Overall Progress',
    'stats.lessonsCompleted': 'Lessons Completed',
    'stats.lessonsCaption': '2 completed this week',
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

    'learningPathPage.title': 'Structured JavaScript to 3D Roadmap',
    'learningPathPage.desc': 'Follow a progressive curriculum designed to build strong JavaScript engineering habits before moving into interactive Three.js 3D graphics.',
    'learningPathPage.track1Desc': 'Master syntax, data structures (Array, Object), and clean Function composition.',
    'learningPathPage.track2Desc': 'Build responsive interfaces, manage DOM events, and structure modular ES6+ code.',
    'learningPathPage.track3Desc': 'Apply JavaScript logic to Three.js scenes, cameras, geometry, lighting, and Animation loops.',
    'learningPathPage.reviewBtn': 'Review Lessons',
    'learningPathPage.previewBtn': 'Preview Track',

    'lessonsPage.title': 'JavaScript Lessons Catalog',
    'lessonsPage.subtitle': 'Select a category to filter lessons. Interactive editor unlocks in Stage 2.',
    'lessonsPage.previewLessonBtn': 'Preview Lesson',

    'lessons.l1Title': 'Variables, Scope & Immutability',
    'lessons.l1Desc': 'Understand block scope with let and const to write predictable JavaScript.',
    'lessons.l2Title': 'Function Composition & Closures',
    'lessons.l2Desc': 'Write modular functions and closures to encapsulate reusable behavior.',
    'lessons.l3Title': 'Array Methods for Data Transformation',
    'lessons.l3Desc': 'Use map, filter, and reduce to process lists and coordinate data cleanly.',
    'lessons.l4Title': 'Object Modeling & Destructuring',
    'lessons.l4Desc': 'Model 3D positions, rotations, and configuration objects cleanly.',
    'lessons.l5Title': 'DOM Events & Interactive State',
    'lessons.l5Desc': 'Connect user controls and event listeners to live UI state changes.',
    'lessons.l6Title': 'Three.js Scene, Camera & Animation',
    'lessons.l6Desc': 'Prepare for Stage 2 by learning how scenes, meshes, and Animation frames work.',

    'playground.stageNoticeBadge': 'UI Shell Ready · Stage 1',
    'playground.title': '3D Playground Workspace',
    'playground.desc': 'This layout reserves the split-pane workspace for the live JavaScript code editor and Three.js WebGL viewport in upcoming stages. Test the interactive CSS 3D preview controls below.',
    'playground.editorStageBadge': 'Editor in Stage 2',
    'playground.viewportLabel': 'Viewport Preview (CSS 3D)',
    'playground.pauseMotion': 'Pause Motion',
    'playground.resumeMotion': 'Resume Motion',
    'playground.wireframe': 'Wireframe',
    'playground.solid': 'Solid',
    'playground.reset': 'Reset',

    'practicePage.title': 'JavaScript Practice Challenges',
    'practicePage.subtitle': 'Sharpen your problem-solving skills with targeted exercises.',
    'practicePage.beginner': 'Beginner',
    'practicePage.intermediate': 'Intermediate',
    'practicePage.viewChallenge': 'View Challenge',
    'practicePage.c1Title': 'Filter Active 3D Objects',
    'practicePage.c1Desc': 'Use Array.filter to return only visible meshes from a scene list.',
    'practicePage.c2Title': 'Vector3 Position Updater',
    'practicePage.c2Desc': 'Write a Function that updates an Object containing x, y, and z coordinates.',
    'practicePage.c3Title': 'Keyboard Camera Controller',
    'practicePage.c3Desc': 'Handle keydown events to adjust direction state without memory leaks.',

    'progressPage.skillBreakdown': 'Skill Mastery Breakdown',
    'progressPage.skillCore': 'Variables & Function',
    'progressPage.skillData': 'Array & Object',
    'progressPage.skillDom': 'DOM & Events',
    'progressPage.skillThree': 'Three.js & Animation',
    'progressPage.weeklyStudy': 'Weekly Study Activity',
    'progressPage.weeklyDesc': 'Minutes spent practicing JavaScript concepts over the past 7 days.',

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

    'modal.stageNote': 'Interactive code execution and Three.js rendering will be connected in Stage 2.',
    'modal.lessonBadge': 'Lesson Preview · Stage 1',
    'modal.challengeBadge': 'Practice Challenge · Stage 1',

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
    'sidebar.stageBadge': 'ដំណាក់កាលទី ១ · មូលដ្ឋាន UI',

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
    'topbar.lessonsSubtitle': 'ស្វែងយល់ពីមេរៀន JavaScript ដែលរៀបចំយ៉ាងមានរបៀប',
    'topbar.playgroundSubtitle': 'ទម្រង់ផ្ទៃការងារដំណាក់កាលទី ១ សម្រាប់កូដផ្ទាល់ និងឈុត Three.js',
    'topbar.practiceSubtitle': 'ពង្រឹងចំណេះដឹង JavaScript តាមរយៈលំហាត់អនុវត្តន៍ជាក់ស្តែង',
    'topbar.progressSubtitle': 'តាមដានការរីកចម្រើននៃជំនាញ និងភាពទៀងទាត់នៃការសិក្សាប្រចាំសប្តាហ៍',
    'topbar.settingsSubtitle': 'កំណត់ផ្ទៃពណ៌ ភាសា និងទម្រង់ផ្ទៃការងារតាមតម្រូវការ',

    'common.viewDetails': 'មើលលម្អិត',
    'common.viewAll': 'មើលទាំងអស់',
    'common.continue': 'បន្តសិក្សា',
    'common.close': 'បិទ',

    'status.completed': 'បានបញ្ចប់',
    'status.inProgress': 'កំពុងសិក្សា',
    'status.upcoming': 'នឹងមកដល់',

    'filters.all': 'ទាំងអស់',
    'filters.core': 'មូលដ្ឋាន',
    'filters.data': 'ទិន្នន័យ',
    'filters.threeD': '3D និង Animation',

    'dashboard.welcomeBadge': 'កម្មវិធីសិក្សា JavaScript 3D អន្តរកម្ម',
    'dashboard.welcomeTitle': 'សូមស្វាគមន៍ការត្រឡប់មកវិញ, អ្នកអភិវឌ្ឍន៍',
    'dashboard.welcomeDesc': 'ស្ទាត់ជំនាញគោលគំនិតស្នូលនៃ JavaScript និងបង្កើតឈុត 3D អន្តរកម្មជាមួយ Three.js ជាជំហានៗ។ បន្តមេរៀនដែលអ្នកបានផ្អាក ឬជ្រើសរើសប្រភេទមេរៀនខាងក្រោម។',
    'dashboard.resumeBtn': 'បន្តមេរៀន',
    'dashboard.openPlaygroundBtn': 'មើលកន្លែងសាកល្បង 3D',
    'dashboard.currentTrackLabel': 'ផ្លូវសិក្សាបច្ចុប្បន្ន',
    'dashboard.currentTrackValue': 'DOM និងតក្កវិជ្ជាអន្តរកម្ម',
    'dashboard.nextMilestoneLabel': 'គោលដៅបន្ទាប់',
    'dashboard.nextMilestoneValue': 'មូលដ្ឋានឈុត Three.js',
    'dashboard.progressOverview': 'ទិដ្ឋភាពទូទៅនៃវឌ្ឍនភាពសិក្សា',
    'dashboard.continueLabel': 'បន្តការសិក្សា',
    'dashboard.continueTitle': 'DOM Events និងស្ថានភាពអន្តរកម្ម',
    'dashboard.continueDesc': 'រៀនពីរបៀបដែល Function ក្នុង JavaScript ភ្ជាប់សកម្មភាពអ្នកប្រើប្រាស់ទៅនឹងការផ្លាស់ប្តូរលើអេក្រង់—ដែលជាគំរូដូចគ្នាសម្រាប់គ្រប់គ្រងកាមេរ៉ា និងវត្ថុក្នុង Three.js។',
    'dashboard.moduleProgress': 'វឌ្ឍនភាពនៃម៉ូឌុល',
    'dashboard.playgroundLabel': 'ទិដ្ឋភាពសាកល្បង 3D Playground',
    'dashboard.launchWorkspace': 'បើកផ្ទៃការងារ',
    'dashboard.learningPaths': 'ផ្លូវសិក្សា',
    'dashboard.categoriesTitle': 'ប្រភេទមេរៀន JavaScript',
    'dashboard.recentActivity': 'សកម្មភាពសិក្សាថ្មីៗ',

    'stats.overallProgress': 'វឌ្ឍនភាពសរុប',
    'stats.lessonsCompleted': 'មេរៀនដែលបានបញ្ចប់',
    'stats.lessonsCaption': 'បានបញ្ចប់ ២ មេរៀនសប្តាហ៍នេះ',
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

    'learningPathPage.title': 'ផែនទីសិក្សាពី JavaScript ទៅកាន់ 3D',
    'learningPathPage.desc': 'អនុវត្តតាមកម្មវិធីសិក្សាជាជំហានៗ ដើម្បីកសាងគ្រឹះសរសេរកូដ JavaScript ឱ្យរឹងមាំ មុននឹងឈានទៅកាន់ក្រាហ្វិក 3D ជាមួយ Three.js។',
    'learningPathPage.track1Desc': 'ស្ទាត់ជំនាញវេយ្យាករណ៍កូដ រចនាសម្ព័ន្ធទិន្នន័យ (Array, Object) និងការផ្សំ Function។',
    'learningPathPage.track2Desc': 'បង្កើតផ្ទៃប្រើប្រាស់ឆ្លើយតប គ្រប់គ្រងព្រឹត្តិការណ៍ DOM និងរៀបចំកូដម៉ូឌុល ES6+។',
    'learningPathPage.track3Desc': 'អនុវត្តតក្កវិជ្ជា JavaScript លើឈុត Three.js កាមេរ៉ា ពន្លឺ និងវដ្ត Animation។',
    'learningPathPage.reviewBtn': 'រំលឹកមេរៀន',
    'learningPathPage.previewBtn': 'មើលកម្មវិធីសិក្សា',

    'lessonsPage.title': 'បញ្ជីមេរៀន JavaScript',
    'lessonsPage.subtitle': 'ជ្រើសរើសប្រភេទដើម្បីចម្រោះមេរៀន។ កម្មវិធីសរសេរកូដផ្ទាល់នឹងបើកនៅដំណាក់កាលទី ២។',
    'lessonsPage.previewLessonBtn': 'មើលមេរៀនជាមុន',

    'lessons.l1Title': 'អថេរ, Scope និងភាពមិនផ្លាស់ប្តូរ',
    'lessons.l1Desc': 'ស្វែងយល់ពីដែនកំណត់ជាមួយ let និង const ដើម្បីសរសេរ JavaScript ឱ្យច្បាស់លាស់។',
    'lessons.l2Title': 'ការផ្សំ Function និង Closures',
    'lessons.l2Desc': 'សរសេរ Function ជាម៉ូឌុល និង Closure ដើម្បីរៀបចំមុខងារប្រើឡើងវិញបាន។',
    'lessons.l3Title': 'មេតូដ Array សម្រាប់បំប្លែងទិន្នន័យ',
    'lessons.l3Desc': 'ប្រើ map, filter និង reduce ដើម្បីដំណើរការបញ្ជី និងទិន្នន័យកូអរដោនេ។',
    'lessons.l4Title': 'ការរៀបចំ Object និង Destructuring',
    'lessons.l4Desc': 'កំណត់រចនាសម្ព័ន្ធទីតាំង 3D ការបង្វិល និងការកំណត់ Object ឱ្យមានរបៀប។',
    'lessons.l5Title': 'DOM Events និងស្ថានភាពអន្តរកម្ម',
    'lessons.l5Desc': 'ភ្ជាប់ប៊ូតុងបញ្ជា និង Event Listener ទៅនឹងការផ្លាស់ប្តូរស្ថានភាព UI ផ្ទាល់។',
    'lessons.l6Title': 'ឈុត Three.js កាមេរ៉ា និង Animation',
    'lessons.l6Desc': 'ត្រៀមសម្រាប់ដំណាក់កាលទី ២ ដោយសិក្សាពីឈុត វត្ថុ និងហ្វ្រេម Animation។',

    'playground.stageNoticeBadge': 'ផ្ទៃ UI រួចរាល់ · ដំណាក់កាលទី ១',
    'playground.title': 'ផ្ទៃការងារ 3D Playground',
    'playground.desc': 'ទម្រង់នេះត្រូវបានរៀបចំទុកសម្រាប់កម្មវិធីសរសេរកូដ JavaScript ផ្ទាល់ និងផ្ទៃបង្ហាញ Three.js WebGL ក្នុងដំណាក់កាលបន្ទាប់។ អ្នកអាចសាកល្បងប៊ូតុងបញ្ជា CSS 3D ខាងក្រោមបាន។',
    'playground.editorStageBadge': 'កម្មវិធីកូដនៅដំណាក់កាលទី ២',
    'playground.viewportLabel': 'ផ្ទៃបង្ហាញសាកល្បង (CSS 3D)',
    'playground.pauseMotion': 'ផ្អាកចលនា',
    'playground.resumeMotion': 'បន្តចលនា',
    'playground.wireframe': 'ខ្សែគ្រោង',
    'playground.solid': 'ផ្ទៃពេញ',
    'playground.reset': 'កំណត់ឡើងវិញ',

    'practicePage.title': 'លំហាត់អនុវត្តន៍ JavaScript',
    'practicePage.subtitle': 'ហ្វឹកហាត់ជំនាញដោះស្រាយបញ្ហាជាមួយលំហាត់គោលដៅជាក់លាក់។',
    'practicePage.beginner': 'កម្រិតដំបូង',
    'practicePage.intermediate': 'កម្រិតមធ្យម',
    'practicePage.viewChallenge': 'មើលលំហាត់',
    'practicePage.c1Title': 'ចម្រោះវត្ថុ 3D ដែលកំពុងបង្ហាញ',
    'practicePage.c1Desc': 'ប្រើ Array.filter ដើម្បីជ្រើសរើសតែវត្ថុដែលមើលឃើញពីបញ្ជីឈុត។',
    'practicePage.c2Title': 'ធ្វើបច្ចុប្បន្នភាពទីតាំង Vector3',
    'practicePage.c2Desc': 'សរសេរ Function ដែលធ្វើបច្ចុប្បន្នភាព Object ដែលមានកូអរដោនេ x, y និង z។',
    'practicePage.c3Title': 'បញ្ជាកាមេរ៉ាតាមក្តារចុច',
    'practicePage.c3Desc': 'គ្រប់គ្រងព្រឹត្តិការណ៍ keydown ដើម្បីប្តូរទិសដៅដោយមិនបង្កបញ្ហាអង្គចងចាំ។',

    'progressPage.skillBreakdown': 'ការវិភាគកម្រិតជំនាញ',
    'progressPage.skillCore': 'អថេរ និង Function',
    'progressPage.skillData': 'Array និង Object',
    'progressPage.skillDom': 'DOM និងព្រឹត្តិការណ៍',
    'progressPage.skillThree': 'Three.js និង Animation',
    'progressPage.weeklyStudy': 'សកម្មភាពសិក្សាប្រចាំសប្តាហ៍',
    'progressPage.weeklyDesc': 'ចំនួននាទីដែលបានអនុវត្តន៍គោលគំនិត JavaScript ក្នុងរយៈពេល ៧ ថ្ងៃចុងក្រោយ។',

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

    'modal.stageNote': 'ការដំណើរការកូដផ្ទាល់ និងការបង្ហាញ Three.js នឹងត្រូវបានភ្ជាប់នៅដំណាក់កាលទី ២។',
    'modal.lessonBadge': 'មើលមេរៀនជាមុន · ដំណាក់កាលទី ១',
    'modal.challengeBadge': 'លំហាត់អនុវត្តន៍ · ដំណាក់កាលទី ១',

    'toast.themeDark': 'បានប្តូរទៅផ្ទៃងងឹត',
    'toast.themeLight': 'បានប្តូរទៅផ្ទៃភ្លឺ',
    'toast.langEn': 'Language set to English',
    'toast.langKm': 'បានប្តូរភាសាទៅជាភាសាខ្មែរ',
    'toast.settingsReset': 'បានកំណត់ការជ្រើសរើសឡើងវិញតាមលំនាំដើម',
    'toast.cubeReset': 'បានកំណត់ទិដ្ឋភាព 3D ឡើងវិញ'
  }
};

export function getSavedLanguage() {
  const saved = localStorage.getItem(LANG_STORAGE_KEY);
  return saved === 'km' || saved === 'en' ? saved : DEFAULT_LANG;
}

export function getCurrentLanguage() {
  return document.documentElement.getAttribute('data-lang') || DEFAULT_LANG;
}

export function t(key, lang = getCurrentLanguage()) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
  return dict[key] ?? TRANSLATIONS[DEFAULT_LANG][key] ?? key;
}

export function applyLanguage(lang) {
  const validLang = lang === 'km' ? 'km' : 'en';
  document.documentElement.setAttribute('data-lang', validLang);
  document.documentElement.setAttribute('lang', validLang);
  localStorage.setItem(LANG_STORAGE_KEY, validLang);

  // Translate text nodes
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key, validLang);
    if (translated) el.textContent = translated;
  });

  // Translate title/tooltip attributes
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const translated = t(key, validLang);
    if (translated) el.setAttribute('title', translated);
  });

  // Sync language buttons (header + settings)
  document.querySelectorAll('[data-lang-option]').forEach((btn) => {
    const isSelected = btn.dataset.langOption === validLang;
    btn.classList.toggle('active', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });

  return validLang;
}

export function initLanguage(onLanguageChange) {
  applyLanguage(getSavedLanguage());

  document.querySelectorAll('[data-lang-option]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = applyLanguage(btn.dataset.langOption);
      if (typeof onLanguageChange === 'function') onLanguageChange(next);
    });
  });
}

export function resetLanguage() {
  localStorage.removeItem(LANG_STORAGE_KEY);
  return applyLanguage(DEFAULT_LANG);
}
