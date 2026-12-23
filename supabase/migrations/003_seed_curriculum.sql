-- ============================================================================
-- COOZAI Learning Platform — Phase 5.0.2
-- Migration 003: Idempotent Seed for 4 Tracks, 59 Lessons, 56 Challenges,
--                Default Platform Settings & Welcome Announcement
-- ============================================================================

-- 1. Seed 4 Preserved Learning Tracks into public.courses
INSERT INTO public.courses (id, slug, course_type, title_en, title_km, badge_en, badge_km, description_en, description_km, stage_count, sort_order, is_public, is_published)
VALUES
  ('core', 'core', 'track', 'JavaScript Core', 'JavaScript ស្នូល (Core)', 'Core', 'Core', '20 completed stages from variables and control flow to Event Loop and Web Workers.', '២០ ដំណាក់កាលពេញលេញ ចាប់ពីអថេរ និងលំហូរត្រួតពិនិត្យ រហូតដល់ Event Loop និង Web Workers។', 20, 1, TRUE, TRUE),
  ('dom', 'dom', 'track', 'DOM & Browser', 'DOM និង Browser', 'DOM', 'DOM', '12 independent stages covering DOM manipulation, events, forms, storage, Fetch API, and Observers.', '១២ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ DOM, Events, Forms, Storage, Fetch API និង Observers។', 12, 2, TRUE, TRUE),
  ('css', 'css', 'track', 'CSS & Animation', 'CSS និង Animation', 'CSS', 'CSS', '12 independent stages covering CSSOM, CSS Variables, transforms, requestAnimationFrame, and Canvas.', '១២ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ CSSOM, CSS Variables, transforms, requestAnimationFrame និង Canvas។', 12, 3, TRUE, TRUE),
  ('threejs', 'threejs', 'track', 'Three.js 3D', 'Three.js 3D', '3D', '3D', '15 independent stages covering Scene, Camera, Materials, Lighting, Raycasting, Shaders, and 3D Projects.', '១៥ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ Scene, Camera, Materials, Lighting, Raycasting, Shaders និងគម្រោង 3D។', 15, 4, TRUE, TRUE)
ON CONFLICT (id) DO UPDATE SET
  title_en = EXCLUDED.title_en,
  title_km = EXCLUDED.title_km,
  badge_en = EXCLUDED.badge_en,
  badge_km = EXCLUDED.badge_km,
  description_en = EXCLUDED.description_en,
  description_km = EXCLUDED.description_km,
  stage_count = EXCLUDED.stage_count,
  sort_order = EXCLUDED.sort_order;

-- 2. Seed All 59 Preserved Canonical Lessons into public.lessons
INSERT INTO public.lessons (id, course_id, stage_number, title_en, title_km, has_3d, visualizer_type, content_source, sort_order, is_published)
VALUES
  ('stage-01', 'core', '01', 'JavaScript Fundamentals', 'មូលដ្ឋានគ្រឹះ JavaScript', FALSE, 'none', 'static', 1, TRUE),
  ('stage-02', 'core', '02', 'Variables and Data Types', 'អថេរ (Variables) និងប្រភេទទិន្នន័យ', TRUE, 'threejs', 'static', 2, TRUE),
  ('stage-03', 'core', '03', 'Operators and Conditions', 'សញ្ញាប្រមាណវិធី (Operators) និងលក្ខខណ្ឌ', TRUE, 'threejs', 'static', 3, TRUE),
  ('stage-04', 'core', '04', 'Loops', 'រង្វិលជុំ (Loops)', TRUE, 'threejs', 'static', 4, TRUE),
  ('stage-05', 'core', '05', 'Functions', 'អនុគមន៍ (Functions)', TRUE, 'threejs', 'static', 5, TRUE),
  ('stage-06', 'core', '06', 'Arrays', 'បញ្ជីទិន្នន័យ (Arrays)', TRUE, 'threejs', 'static', 6, TRUE),
  ('stage-07', 'core', '07', 'Objects', 'វត្ថុទិន្នន័យ (Objects)', TRUE, 'threejs', 'static', 7, TRUE),
  ('stage-08', 'core', '08', 'Strings', 'ខ្សែអក្សរ (Strings)', TRUE, 'threejs', 'static', 8, TRUE),
  ('stage-09', 'core', '09', 'Numbers & Math', 'ចំនួនលេខ និងគណិតវិទ្យា (Numbers & Math)', TRUE, 'threejs', 'static', 9, TRUE),
  ('stage-10', 'core', '10', 'Dates & Time', 'កាលបរិច្ឆេទ និងពេលវេលា (Dates & Time)', TRUE, 'threejs', 'static', 10, TRUE),
  ('stage-11', 'core', '11', 'Regular Expressions (RegExp)', 'កន្សោមធម្មតា (Regular Expressions / RegExp)', TRUE, 'threejs', 'static', 11, TRUE),
  ('stage-12', 'core', '12', 'JSON (JavaScript Object Notation)', 'ទិន្នន័យ JSON (JavaScript Object Notation)', TRUE, 'threejs', 'static', 12, TRUE),
  ('stage-13', 'core', '13', 'Map & Set', 'រចនាសម្ព័ន្ធ Map និង Set', TRUE, 'threejs', 'static', 13, TRUE),
  ('stage-14', 'core', '14', 'WeakMap & WeakSet', 'រចនាសម្ព័ន្ធ WeakMap និង WeakSet', TRUE, 'threejs', 'static', 14, TRUE),
  ('stage-15', 'core', '15', 'Classes & Inheritance', 'ថ្នាក់ និងការបន្តពូជ (Classes)', TRUE, 'threejs', 'static', 15, TRUE),
  ('stage-16', 'core', '16', 'JavaScript Prototypes & Prototype Chain', 'Prototype និងខ្សែសង្វាក់ Prototype ក្នុង JavaScript', TRUE, 'threejs', 'static', 16, TRUE),
  ('stage-17', 'core', '17', 'JavaScript Proxy & Reflect', 'Proxy និង Reflect ក្នុង JavaScript', TRUE, 'threejs', 'static', 17, TRUE),
  ('stage-18', 'core', '18', 'JavaScript Iterators & Generators', 'Iterators និង Generators ក្នុង JavaScript', TRUE, 'threejs', 'static', 18, TRUE),
  ('stage-19', 'core', '19', 'JavaScript Event Loop & Concurrency', 'Event Loop និងភាពស្របគ្នាក្នុង JavaScript', TRUE, 'threejs', 'static', 19, TRUE),
  ('stage-20', 'core', '20', 'JavaScript Web Workers & Multithreading', 'Web Workers និង Multithreading ក្នុង JavaScript', TRUE, 'threejs', 'static', 20, TRUE),
  ('dom-stage-01', 'dom', '01', 'DOM Fundamentals', 'មូលដ្ឋានគ្រឹះនៃ DOM', TRUE, 'threejs', 'static', 21, TRUE),
  ('dom-stage-02', 'dom', '02', 'Selecting HTML Elements', 'ការជ្រើសរើសធាតុ HTML', FALSE, 'none', 'static', 22, TRUE),
  ('dom-stage-03', 'dom', '03', 'DOM Traversal', 'ការដើរក្នុងដើមឈើ DOM', TRUE, 'threejs', 'static', 23, TRUE),
  ('dom-stage-04', 'dom', '04', 'Changing HTML & Text', 'ការផ្លាស់ប្តូរ HTML និងអត្ថបទ', FALSE, 'none', 'static', 24, TRUE),
  ('dom-stage-05', 'dom', '05', 'CSS Manipulation', 'ការគ្រប់គ្រងរចនាប័ទ្ម CSS', FALSE, 'none', 'static', 25, TRUE),
  ('dom-stage-06', 'dom', '06', 'DOM Events', 'DOM Events', FALSE, 'none', 'static', 26, TRUE),
  ('dom-stage-07', 'dom', '07', 'Event Bubbling & Event Delegation', 'Event Bubbling និង Event Delegation', TRUE, 'threejs', 'static', 27, TRUE),
  ('dom-stage-08', 'dom', '08', 'Forms & Validation', 'ទម្រង់ HTML និងការផ្ទៀងផ្ទាត់', FALSE, 'none', 'static', 28, TRUE),
  ('dom-stage-09', 'dom', '09', 'Creating & Removing Elements', 'ការបង្កើត និងលុបធាតុ HTML', TRUE, 'threejs', 'static', 29, TRUE),
  ('dom-stage-10', 'dom', '10', 'Browser Storage', 'ការផ្ទុកទិន្នន័យក្នុង Browser Storage', FALSE, 'none', 'static', 30, TRUE),
  ('dom-stage-11', 'dom', '11', 'Fetch API & HTTP', 'Fetch API និង HTTP', FALSE, 'none', 'static', 31, TRUE),
  ('dom-stage-12', 'dom', '12', 'DOM Mini Projects', 'គម្រោងតូចៗជាមួយ DOM', TRUE, 'threejs', 'static', 32, TRUE),
  ('css-stage-01', 'css', '01', 'CSSOM & CSS Architecture', 'CSSOM និងស្ថាបត្យកម្ម CSS', FALSE, 'none', 'static', 33, TRUE),
  ('css-stage-02', 'css', '02', 'CSS Selectors & Computed Styles', 'CSS Selectors និង Computed Styles', FALSE, 'none', 'static', 34, TRUE),
  ('css-stage-03', 'css', '03', 'CSS Variables & Dynamic Styling', 'CSS Variables និងការរចនាថាមវន្ត', FALSE, 'none', 'static', 35, TRUE),
  ('css-stage-04', 'css', '04', 'Box Model & Layout Geometry', 'Box Model និងធរណីមាត្រប្លង់', TRUE, 'threejs', 'static', 36, TRUE),
  ('css-stage-05', 'css', '05', '2D Transforms', '2D Transforms', TRUE, 'threejs', 'static', 37, TRUE),
  ('css-stage-06', 'css', '06', '3D Transforms & Perspective', '3D Transforms និង Perspective', TRUE, 'threejs', 'static', 38, TRUE),
  ('css-stage-07', 'css', '07', 'CSS Transitions', 'CSS Transitions', TRUE, 'threejs', 'static', 39, TRUE),
  ('css-stage-08', 'css', '08', 'CSS Keyframe Animations', 'CSS Keyframe Animations', TRUE, 'threejs', 'static', 40, TRUE),
  ('css-stage-09', 'css', '09', 'JavaScript Animation & requestAnimationFrame', 'JavaScript Animation និង requestAnimationFrame', TRUE, 'threejs', 'static', 41, TRUE),
  ('css-stage-10', 'css', '10', 'Scroll & Intersection Animations', 'Scroll និង Intersection Animations', FALSE, 'none', 'static', 42, TRUE),
  ('css-stage-11', 'css', '11', 'SVG, Canvas & Visual Effects', 'SVG, Canvas និង Visual Effects', FALSE, 'none', 'static', 43, TRUE),
  ('css-stage-12', 'css', '12', 'Interactive Animation Projects', 'គម្រោង Animation អន្តរកម្ម', TRUE, 'threejs', 'static', 44, TRUE),
  ('three-stage-01', 'threejs', '01', 'Three.js Fundamentals — Scene, Camera, Renderer', 'មូលដ្ឋានគ្រឹះ Three.js — Scene, Camera, Renderer', TRUE, 'threejs', 'static', 45, TRUE),
  ('three-stage-02', 'threejs', '02', '3D Objects — Mesh, Geometry & Materials', 'វត្ថុ 3D — Mesh, Geometry និង Materials', TRUE, 'threejs', 'static', 46, TRUE),
  ('three-stage-03', 'threejs', '03', '3D Coordinates — Position, Rotation & Scale', 'កូអរដោនេ 3D — Position, Rotation និង Scale', TRUE, 'threejs', 'static', 47, TRUE),
  ('three-stage-04', 'threejs', '04', 'Lighting & Shadows', 'ពន្លឺ និងស្រមោល 3D', TRUE, 'threejs', 'static', 48, TRUE),
  ('three-stage-05', 'threejs', '05', 'Groups & Scene Graph', 'Groups និង Scene Graph', TRUE, 'threejs', 'static', 49, TRUE),
  ('three-stage-06', 'threejs', '06', 'Cameras & Projection', 'Cameras និង Projection', TRUE, 'threejs', 'static', 50, TRUE),
  ('three-stage-07', 'threejs', '07', 'Textures & UV Mapping', 'Textures និង UV Mapping', TRUE, 'threejs', 'static', 51, TRUE),
  ('three-stage-08', 'threejs', '08', 'Custom Geometry & BufferGeometry', 'Custom Geometry និង BufferGeometry', TRUE, 'threejs', 'static', 52, TRUE),
  ('three-stage-09', 'threejs', '09', 'Animation & AnimationMixer', 'Animation និង AnimationMixer', TRUE, 'threejs', 'static', 53, TRUE),
  ('three-stage-10', 'threejs', '10', 'Mouse Interaction & Raycasting', 'Mouse Interaction និង Raycasting', TRUE, 'threejs', 'static', 54, TRUE),
  ('three-stage-11', 'threejs', '11', 'OrbitControls & Camera Navigation', 'OrbitControls និងការបញ្ជាកាមេរ៉ា', TRUE, 'threejs', 'static', 55, TRUE),
  ('three-stage-12', 'threejs', '12', 'Loading 3D Models — GLTF/GLB', 'ការផ្ទុកម៉ូដែល 3D — GLTF/GLB', TRUE, 'threejs', 'static', 56, TRUE),
  ('three-stage-13', 'threejs', '13', 'Particles & InstancedMesh', 'Particles និង InstancedMesh', TRUE, 'threejs', 'static', 57, TRUE),
  ('three-stage-14', 'threejs', '14', 'Post-processing & Visual Effects', 'Post-processing និង Visual Effects', TRUE, 'threejs', 'static', 58, TRUE),
  ('three-stage-15', 'threejs', '15', 'Complete Interactive 3D Projects', 'គម្រោង 3D អន្តរកម្មពេញលេញ', TRUE, 'threejs', 'static', 59, TRUE)
ON CONFLICT (id) DO UPDATE SET
  course_id = EXCLUDED.course_id,
  stage_number = EXCLUDED.stage_number,
  title_en = EXCLUDED.title_en,
  title_km = EXCLUDED.title_km,
  has_3d = EXCLUDED.has_3d,
  visualizer_type = EXCLUDED.visualizer_type,
  sort_order = EXCLUDED.sort_order;

-- 3. Seed All 56 Preserved Practice Challenges (c1..c56) into public.challenges
INSERT INTO public.challenges (id, course_id, difficulty, title_en, title_km, sort_order, is_published)
VALUES
  ('c1', 'core', 'beginner', 'Filter Active 3D Objects', 'ចម្រោះវត្ថុ 3D ដែលកំពុងបង្ហាញ', 1, TRUE),
  ('c2', 'core', 'beginner', 'Vector3 Position Updater', 'ធ្វើបច្ចុប្បន្នភាពទីតាំង Vector3', 2, TRUE),
  ('c3', 'core', 'intermediate', 'Keyboard Camera Controller', 'បញ្ជាកាមេរ៉ាតាមក្តារចុច', 3, TRUE),
  ('c4', 'core', 'beginner', 'Order Total Calculator', 'គណនាតម្លៃសរុបការបញ្ជាទិញ', 4, TRUE),
  ('c5', 'core', 'beginner', 'Passing Score Pipeline', 'គណនាពិន្ទុជាប់ដោយ Array Pipeline', 5, TRUE),
  ('c6', 'core', 'intermediate', '3D Scene Catalog Summary', 'សង្ខេបបញ្ជីវត្ថុ 3D Catalog', 6, TRUE),
  ('c7', 'core', 'beginner', 'Username Formatter', 'រៀបចំទម្រង់ Username', 7, TRUE),
  ('c8', 'core', 'beginner', 'Text Search', 'ស្វែងរកពាក្យក្នុងអត្ថបទ', 8, TRUE),
  ('c9', 'core', 'intermediate', 'Product Text Formatter', 'រៀបចំអក្សរស្លាកផលិតផល', 9, TRUE),
  ('c10', 'core', 'beginner', 'Price Tax & Rounding Calculator', 'គណនាតម្លៃបូកពន្ធ និងបង្គត់លេខ', 10, TRUE),
  ('c11', 'core', 'beginner', 'Rounding & Math Methods: 2D Distance & Clamp', 'ការបង្គត់ និង Math Methods៖ ចម្ងាយ 2D និង Clamp', 11, TRUE),
  ('c12', 'core', 'intermediate', 'Number Conversion & Validation: Safe Parser', 'ការបម្លែង និងពិនិត្យលេខ៖ Safe Number Parser', 12, TRUE),
  ('c13', 'core', 'beginner', 'Birthday Calculator', 'កម្មវិធីគណនាថ្ងៃខួបកំណើតបន្ទាប់', 13, TRUE),
  ('c14', 'core', 'beginner', 'Countdown Timer Calculator', 'កម្មវិធីគណនា Countdown Timer', 14, TRUE),
  ('c15', 'core', 'intermediate', 'Date Difference Calculator', 'កម្មវិធីគណនាគម្លាតរវាងកាលបរិច្ឆេទពីរ', 15, TRUE),
  ('c16', 'core', 'beginner', 'Email Format Validator', 'កម្មវិធីផ្ទៀងផ្ទាត់ទម្រង់អ៊ីមែល', 16, TRUE),
  ('c17', 'core', 'beginner', 'Hashtag Extractor', 'កម្មវិធីដកស្រង់ Hashtags', 17, TRUE),
  ('c18', 'core', 'intermediate', 'Phone Number Masker (Capturing Groups)', 'កម្មវិធីបិទបាំងលេខទូរស័ព្ទ (Capturing Groups)', 18, TRUE),
  ('c19', 'core', 'beginner', 'Convert JavaScript Object to JSON', 'បម្លែង JavaScript Object ទៅជា JSON', 19, TRUE),
  ('c20', 'core', 'beginner', 'Parse JSON and Access Nested Data', 'អាន JSON និងចូលប្រើទិន្នន័យជាន់គ្នា', 20, TRUE),
  ('c21', 'core', 'intermediate', 'Save and Load Data with localStorage', 'រក្សាទុក និងអានទិន្នន័យជាមួយ localStorage', 21, TRUE),
  ('c22', 'core', 'beginner', 'Map-Based Product Inventory', 'ប្រព័ន្ធគ្រប់គ្រងស្តុកទំនិញដោយ Map', 22, TRUE),
  ('c23', 'core', 'beginner', 'Remove Duplicate Values Using Set', 'លុបតម្លៃស្ទួនដោយប្រើ Set', 23, TRUE),
  ('c24', 'core', 'intermediate', 'Unique User Tracker', 'កម្មវិធីតាមដានអ្នកប្រើមិនស្ទួន (Set Tracker)', 24, TRUE),
  ('c25', 'core', 'beginner', 'WeakMap Private Metadata Store', 'ឃ្លាំង Metadata ឯកជនដោយ WeakMap', 25, TRUE),
  ('c26', 'core', 'beginner', 'WeakSet Object Tracker', 'កម្មវិធីតាមដាន Object ដោយ WeakSet', 26, TRUE),
  ('c27', 'core', 'intermediate', 'Object Reference Manager (WeakMap + WeakSet)', 'កម្មវិធីគ្រប់គ្រងឯកសារយោង Object (WeakMap + WeakSet)', 27, TRUE),
  ('c28', 'core', 'beginner', 'Create a Student Class', 'បង្កើត Class សិស្ស (Student Class)', 28, TRUE),
  ('c29', 'core', 'beginner', 'Build an Inheritance System', 'បង្កើតប្រព័ន្ធបន្តពូជ Class (Inheritance)', 29, TRUE),
  ('c30', 'core', 'intermediate', 'Private Bank Account Class', 'Class គណនីធនាគារឯកជន (Private Fields #)', 30, TRUE),
  ('c31', 'core', 'beginner', 'Object Prototype Inspector', 'ឧបករណ៍ពិនិត្យ Prototype របស់ Object', 31, TRUE),
  ('c32', 'core', 'beginner', 'Create an Object Using Object.create()', 'បង្កើត Object ដោយប្រើ Object.create()', 32, TRUE),
  ('c33', 'core', 'intermediate', 'Build a Prototype Inheritance System', 'បង្កើតប្រព័ន្ធ Prototype Inheritance', 33, TRUE),
  ('c34', 'core', 'beginner', 'Build a Proxy with a get Trap', 'បង្កើត Proxy ជាមួយ get Trap', 34, TRUE),
  ('c35', 'core', 'intermediate', 'Create a Validated Object with Proxy', 'បង្កើត Object មានការផ្ទៀងផ្ទាត់ដោយ Proxy', 35, TRUE),
  ('c36', 'core', 'intermediate', 'Use Proxy and Reflect Together', 'ប្រើ Proxy និង Reflect រួមគ្នា', 36, TRUE),
  ('c37', 'core', 'beginner', 'Build a Custom Iterator', 'បង្កើត Custom Iterator', 37, TRUE),
  ('c38', 'core', 'intermediate', 'Create a Generator Function', 'បង្កើត Generator Function', 38, TRUE),
  ('c39', 'core', 'intermediate', 'Use Async Iterators', 'ប្រើប្រាស់ Async Iterators', 39, TRUE),
  ('c40', 'core', 'beginner', 'Understand the Call Stack', 'យល់ដឹងពី Call Stack', 40, TRUE),
  ('c41', 'core', 'intermediate', 'Microtask vs Task Queue', 'Microtask ទល់នឹង Task Queue', 41, TRUE),
  ('c42', 'core', 'intermediate', 'Predict the Event Loop Output', 'ទស្សន៍ទាយលទ្ធផល Event Loop', 42, TRUE),
  ('c43', 'core', 'intermediate', 'Dedicated Worker Communication', 'ការទាក់ទងជាមួយ Dedicated Worker', 43, TRUE),
  ('c44', 'core', 'intermediate', 'Transferable ArrayBuffer', 'Transferable ArrayBuffer', 44, TRUE),
  ('c45', 'core', 'advanced', 'Shared Memory and Atomics', 'Shared Memory និង Atomics', 45, TRUE),
  ('c46', 'dom', 'beginner', 'DOM Query & Safe Text', 'ការជ្រើសរើស DOM និងអត្ថបទសុវត្ថិភាព', 46, TRUE),
  ('c47', 'dom', 'intermediate', 'Event Delegation Router', 'Event Delegation Router', 47, TRUE),
  ('c48', 'dom', 'intermediate', 'Safe JSON Storage Helper', 'ឧបករណ៍ JSON Storage សុវត្ថិភាព', 48, TRUE),
  ('c49', 'css', 'beginner', 'CSS Variable Theme Controller', 'ឧបករណ៍គ្រប់គ្រង CSS Variable Theme', 49, TRUE),
  ('c50', 'css', 'intermediate', 'Interactive 3D Transform Controller', 'ឧបករណ៍គ្រប់គ្រង 3D Transform អន្តរកម្ម', 50, TRUE),
  ('c51', 'css', 'intermediate', 'JavaScript Animation Controller', 'ឧបករណ៍គ្រប់គ្រង JavaScript Animation', 51, TRUE),
  ('c52', 'threejs', 'beginner', 'Create a 3D Scene', 'បង្កើត Scene 3D', 52, TRUE),
  ('c53', 'threejs', 'beginner', 'Build a Geometry Controller', 'បង្កើត Geometry Controller', 53, TRUE),
  ('c54', 'threejs', 'intermediate', 'Control a 3D Object with XYZ Coordinates', 'បញ្ជាវត្ថុ 3D ដោយកូអរដោនេ XYZ', 54, TRUE),
  ('c55', 'threejs', 'intermediate', 'Create a Raycasting Interaction', 'បង្កើត Raycasting Interaction', 55, TRUE),
  ('c56', 'threejs', 'advanced', 'Build an Interactive 3D Scene', 'បង្កើត Interactive 3D Scene ពេញលេញ', 56, TRUE)
ON CONFLICT (id) DO UPDATE SET
  course_id = EXCLUDED.course_id,
  difficulty = EXCLUDED.difficulty,
  title_en = EXCLUDED.title_en,
  title_km = EXCLUDED.title_km,
  sort_order = EXCLUDED.sort_order;

-- 4. Seed Default Platform Settings (Public Branding + Owner-Only Security Controls)
INSERT INTO public.platform_settings (key, value, description, is_public, owner_only)
VALUES
  ('platform.identity', '{"name": "COOZAI Learning Platform", "owner_display_name": "COOZAI", "default_lang": "en", "supported_langs": ["en", "km"]}'::jsonb, 'Public platform branding and localization metadata.', TRUE, TRUE),
  ('platform.theme', '{"default_mode": "dark", "dark_background": "#252525", "accent_color": "#ff0000"}'::jsonb, 'Default Modern Dark UI palette for COOZAI Learning Platform.', TRUE, TRUE),
  ('auth.registration', '{"student_registration_open": true, "admin_registration_public": false, "require_email_verification": true}'::jsonb, 'Public signup policy: open for students, strictly private for admins.', TRUE, TRUE),
  ('migration.local_storage', '{"enabled": true, "preserve_local_until_confirmed": true, "strategy": "upsert_non_destructive"}'::jsonb, 'Safe localStorage to Supabase migration policy for existing learners.', TRUE, TRUE),
  ('security.admin_governance', '{"owner_only_admin_creation": true, "max_admins": 10, "audit_logging_enabled": true}'::jsonb, 'Private Owner-only governance policy for admin account management.', FALSE, TRUE)
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value,
  description = EXCLUDED.description,
  is_public = EXCLUDED.is_public,
  owner_only = EXCLUDED.owner_only;

-- 5. Seed Initial Bilingual Public Announcement (Idempotent via deterministic UUID)
INSERT INTO public.announcements (id, course_id, title_en, title_km, body_en, body_km, audience, priority, is_published, published_at)
VALUES (
  '00000000-0000-4000-8000-000000000001'::uuid,
  NULL,
  'Welcome to COOZAI Learning Platform',
  'សូមស្វាគមន៍មកកាន់ COOZAI Learning Platform',
  'All 59 interactive stages across JavaScript Core, DOM & Browser, CSS & Animation, and Three.js 3D plus 56 practice challenges are ready for you.',
  'មេរៀនអន្តរកម្មទាំង ៥៩ ដំណាក់កាល (JavaScript Core, DOM & Browser, CSS & Animation, Three.js 3D) និងលំហាត់អនុវត្ត ៥៦ ត្រូវបានរៀបចំរួចរាល់សម្រាប់អ្នក។',
  'public',
  'normal',
  TRUE,
  NOW()
)
ON CONFLICT (id) DO NOTHING;
