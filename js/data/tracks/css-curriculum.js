/**
 * Phase 4.3 — CSS & Animation Track Curriculum Metadata (12 Unlocked Stages)
 * Namespace: css-stage-01 through css-stage-12 (moduleKey: 'css-01-12')
 */

export const CSS_TRACK_STAGES = [
  {
    id: 'css-stage-01',
    canonicalId: 'css-stage-01',
    track: 'css',
    number: '01',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: false,
    duration: { en: '25 min', km: '២៥ នាទី' },
    title: { en: 'CSSOM & CSS Architecture', km: 'CSSOM និងស្ថាបត្យកម្ម CSS' },
    summary: {
      en: 'Understand how browsers parse CSS into the CSSOM, combine it with the DOM into the Render Tree, and organize scalable stylesheets.',
      km: 'ស្វែងយល់ពីរបៀប Browser បម្លែង CSS ទៅជា CSSOM ផ្សំជាមួយ DOM ជា Render Tree និងរៀបចំរចនាសម្ព័ន្ធ CSS។'
    }
  },
  {
    id: 'css-stage-02',
    canonicalId: 'css-stage-02',
    track: 'css',
    number: '02',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: false,
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'CSS Selectors & Computed Styles', km: 'CSS Selectors និង Computed Styles' },
    summary: {
      en: 'Master selector specificity, cascade order, and reading resolved styles with getComputedStyle() in JavaScript.',
      km: 'ស្ទាត់ជំនាញអាទិភាព Selector, លំដាប់ Cascade និងការអានរចនាប័ទ្មពិតដោយ getComputedStyle()។'
    }
  },
  {
    id: 'css-stage-03',
    canonicalId: 'css-stage-03',
    track: 'css',
    number: '03',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: false,
    duration: { en: '28 min', km: '២៨ នាទី' },
    title: { en: 'CSS Variables & Dynamic Styling', km: 'CSS Variables និងការរចនាថាមវន្ត' },
    summary: {
      en: 'Drive themes, live sliders, and interactive UI states directly through CSS Custom Properties (--var) from JavaScript.',
      km: 'គ្រប់គ្រង Theme, slider និងស្ថានភាព UI ផ្ទាល់តាមរយៈ CSS Custom Properties (--var) ពី JavaScript។'
    }
  },
  {
    id: 'css-stage-04',
    canonicalId: 'css-stage-04',
    track: 'css',
    number: '04',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'Box Model & Layout Geometry', km: 'Box Model និងធរណីមាត្រប្លង់' },
    summary: {
      en: 'Calculate content, padding, border, and margin dimensions with box-sizing and measure live boxes via getBoundingClientRect().',
      km: 'គណនា content, padding, border, margin ជាមួយ box-sizing និងវាស់ទំហំធាតុដោយ getBoundingClientRect()។'
    }
  },
  {
    id: 'css-stage-05',
    canonicalId: 'css-stage-05',
    track: 'css',
    number: '05',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: '2D Transforms', km: '2D Transforms' },
    summary: {
      en: 'Move, rotate, scale, and skew elements smoothly on the GPU using translate(), rotate(), scale(), and transform-origin.',
      km: 'ផ្លាស់ទី បង្វិល ពង្រីក និងផ្អៀងធាតុដោយរលូនលើ GPU ជាមួយ translate(), rotate(), scale() និង transform-origin។'
    }
  },
  {
    id: 'css-stage-06',
    canonicalId: 'css-stage-06',
    track: 'css',
    number: '06',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: '3D Transforms & Perspective', km: '3D Transforms និង Perspective' },
    summary: {
      en: 'Bring UI into 3D space with perspective, translateZ(), rotateX()/rotateY(), transform-style: preserve-3d, and backface-visibility.',
      km: 'នាំ UI ចូលលំហ 3D ជាមួយ perspective, translateZ(), rotateX()/rotateY() និង preserve-3d។'
    }
  },
  {
    id: 'css-stage-07',
    canonicalId: 'css-stage-07',
    track: 'css',
    number: '07',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '30 min', km: '៣០ នាទី' },
    title: { en: 'CSS Transitions', km: 'CSS Transitions' },
    summary: {
      en: 'Animate state changes with transition-property, duration, cubic-bezier easing, transitionend events, and GPU-safe properties.',
      km: 'បង្កើតចលនាផ្លាស់ប្តូរស្ថានភាពដោយ transition-property, duration, cubic-bezier និង transitionend។'
    }
  },
  {
    id: 'css-stage-08',
    canonicalId: 'css-stage-08',
    track: 'css',
    number: '08',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'CSS Keyframe Animations', km: 'CSS Keyframe Animations' },
    summary: {
      en: 'Orchestrate multi-step @keyframes timelines, animation-fill-mode, Web Animations API, and prefers-reduced-motion accessibility.',
      km: 'គ្រប់គ្រង @keyframes ច្រើនជំហាន, animation-fill-mode, Web Animations API និង prefers-reduced-motion។'
    }
  },
  {
    id: 'css-stage-09',
    canonicalId: 'css-stage-09',
    track: 'css',
    number: '09',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '34 min', km: '៣៤ នាទី' },
    title: { en: 'JavaScript Animation & requestAnimationFrame', km: 'JavaScript Animation និង requestAnimationFrame' },
    summary: {
      en: 'Build smooth 60fps frame-rate-independent loops using delta time, linear interpolation (lerp), and cancelAnimationFrame() cleanup.',
      km: 'បង្កើតរង្វិលជុំ Animation 60fps រលូនដោយ delta time, lerp និងសម្អាតដោយ cancelAnimationFrame()។'
    }
  },
  {
    id: 'css-stage-10',
    canonicalId: 'css-stage-10',
    track: 'css',
    number: '10',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: false,
    duration: { en: '32 min', km: '៣២ នាទី' },
    title: { en: 'Scroll & Intersection Animations', km: 'Scroll និង Intersection Animations' },
    summary: {
      en: 'Trigger reveal animations and scroll-linked progress bars cleanly with IntersectionObserver, thresholds, and passive scroll listeners.',
      km: 'បង្កើតចលនាបង្ហាញតាមការរំកិល និង progress bar ដោយ IntersectionObserver, threshold និង passive listener។'
    }
  },
  {
    id: 'css-stage-11',
    canonicalId: 'css-stage-11',
    track: 'css',
    number: '11',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: false,
    duration: { en: '36 min', km: '៣៦ នាទី' },
    title: { en: 'SVG, Canvas & Visual Effects', km: 'SVG, Canvas និង Visual Effects' },
    summary: {
      en: 'Animate SVG stroke-dashoffset paths, draw high-DPI HTML5 Canvas particles, and apply CSS filters and blend modes.',
      km: 'បង្កើតចលនា SVG stroke-dashoffset, គូរភាគល្អិតលើ HTML5 Canvas និងប្រើ CSS filter។'
    }
  },
  {
    id: 'css-stage-12',
    canonicalId: 'css-stage-12',
    track: 'css',
    number: '12',
    category: 'css',
    moduleKey: 'css-01-12',
    available: true,
    has3D: true,
    duration: { en: '40 min', km: '៤០ នាទី' },
    title: { en: 'Interactive Animation Projects', km: 'គម្រោង Animation អន្តរកម្ម' },
    summary: {
      en: 'Combine CSS Variables, 3D Transforms, requestAnimationFrame(), and IntersectionObserver into complete interactive motion widgets.',
      km: 'ផ្សំ CSS Variables, 3D Transforms, requestAnimationFrame() និង IntersectionObserver ជាគម្រោងអន្តរកម្មពេញលេញ។'
    }
  }
];
