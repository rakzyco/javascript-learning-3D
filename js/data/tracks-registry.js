/**
 * Phase 4.1 — Independent Learning Tracks Registry
 * Defines the 4 independent tracks across 59 total stages:
 *   - core    (20 Stages: stage-01..stage-20 / canonical core-stage-01..core-stage-20)
 *   - dom     (12 Stages: dom-stage-01..dom-stage-12)
 *   - css     (12 Stages: css-stage-01..css-stage-12)
 *   - threejs (15 Stages: three-stage-01..three-stage-15)
 */

import { CURRICULUM_STAGES } from './curriculum.js';

export const LEARNING_TRACKS = [
  {
    id: 'core',
    order: 1,
    stageCount: 20,
    categories: ['fundamentals', 'data'],
    title: {
      en: 'JavaScript Core',
      km: 'JavaScript ស្នូល (Core)'
    },
    shortBadge: {
      en: 'Core',
      km: 'Core'
    },
    description: {
      en: '20 completed stages from variables and control flow to Event Loop and Web Workers.',
      km: '២០ ដំណាក់កាលពេញលេញ ចាប់ពីអថេរ និងលំហូរត្រួតពិនិត្យ រហូតដល់ Event Loop និង Web Workers។'
    }
  },
  {
    id: 'dom',
    order: 2,
    stageCount: 12,
    categories: ['dom'],
    title: {
      en: 'DOM & Browser',
      km: 'DOM និង Browser'
    },
    shortBadge: {
      en: 'DOM',
      km: 'DOM'
    },
    description: {
      en: '12 independent stages covering DOM manipulation, events, forms, storage, Fetch API, and Observers.',
      km: '១២ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ DOM, Events, Forms, Storage, Fetch API និង Observers។'
    }
  },
  {
    id: 'css',
    order: 3,
    stageCount: 12,
    categories: ['css'],
    title: {
      en: 'CSS & Animation',
      km: 'CSS និង Animation'
    },
    shortBadge: {
      en: 'CSS',
      km: 'CSS'
    },
    description: {
      en: '12 independent stages covering CSSOM, CSS Variables, transforms, requestAnimationFrame, and Canvas.',
      km: '១២ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ CSSOM, CSS Variables, transforms, requestAnimationFrame និង Canvas។'
    }
  },
  {
    id: 'threejs',
    order: 4,
    stageCount: 15,
    categories: ['threejs'],
    title: {
      en: 'Three.js 3D',
      km: 'Three.js 3D'
    },
    shortBadge: {
      en: '3D',
      km: '3D'
    },
    description: {
      en: '15 independent stages covering Scene, Camera, Materials, Lighting, Raycasting, Shaders, and 3D Projects.',
      km: '១៥ ដំណាក់កាលដាច់ដោយឡែក គ្របដណ្តប់ Scene, Camera, Materials, Lighting, Raycasting, Shaders និងគម្រោង 3D។'
    }
  }
];

const TRACK_MAP = new Map(LEARNING_TRACKS.map((track) => [track.id, track]));

export function getLearningTracks() {
  return LEARNING_TRACKS;
}

export function getTrackById(trackId) {
  return TRACK_MAP.get(trackId) || null;
}

export function getStagesByTrack(trackId) {
  return CURRICULUM_STAGES.filter((stage) => (stage.track || 'core') === trackId);
}

export function getTrackProgress(trackId, completedLessonsSet = new Set()) {
  const stages = getStagesByTrack(trackId);
  const availableStages = stages.filter((s) => s.available);
  const completedCount = availableStages.filter((s) => completedLessonsSet.has(s.id)).length;
  const totalCount = stages.length;
  const availableCount = availableStages.length;
  const percent = availableCount > 0 ? Math.round((completedCount / availableCount) * 100) : 0;
  return {
    trackId,
    completedCount,
    availableCount,
    totalCount,
    percent
  };
}
