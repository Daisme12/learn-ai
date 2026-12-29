import { module1 } from './module1.js';
import { module2 } from './module2.js';
import { module3 } from './module3.js';
import { module4 } from './module4.js';
import { module5 } from './module5.js';
import { module6 } from './module6.js';
import { module7 } from './module7.js';
import { MODULE_PLANS } from './modulePlans.js';
import { LESSON_ENRICHMENT } from './algorithms.js';
import { THEORY_ALGOS_PART1 } from './theoryAlgorithmsPart1.js';
import { THEORY_ALGOS_PART2 } from './theoryAlgorithmsPart2.js';
import { REPO_GUIDES } from './repoGuides.js';

const THEORY_ALGOS = { ...THEORY_ALGOS_PART1, ...THEORY_ALGOS_PART2 };

const RAW_MODULES = [
  module1,
  module2,
  module3,
  module4,
  module5,
  module6,
  module7,
];

function enrichRepo(repo) {
  const guide = REPO_GUIDES[repo.url] || {};
  return {
    ...repo,
    howToUse: repo.howToUse || guide.howToUse || 'Tham khảo tài liệu README và ví dụ mẫu trong repository để áp dụng vào bài lab.',
    cmd: repo.cmd || guide.cmd || '',
  };
}

export const MODULES = RAW_MODULES.map((m) => ({
  ...m,
  plan: MODULE_PLANS[m.id],
  lessons: m.lessons.map((l) => {
    const extra = LESSON_ENRICHMENT[l.id] || {};
    const detailedAlgos = THEORY_ALGOS[l.id];
    return {
      ...l,
      syllabusGoal: extra.syllabusGoal || l.summary,
      algorithms: detailedAlgos || extra.algorithms || [],
      repos: (l.repos || []).map(enrichRepo),
    };
  }),
}));

export const ALL_LESSONS = MODULES.flatMap((m) =>
  m.lessons.map((l) => ({
    ...l,
    moduleId: m.id,
    moduleTitle: m.title,
    modulePlan: m.plan,
  }))
);

export function getAllRepos() {
  const map = new Map();
  for (const lesson of ALL_LESSONS) {
    for (const repo of lesson.repos || []) {
      const existing = map.get(repo.url);
      if (existing) {
        existing.sessions.push(lesson.id);
      } else {
        map.set(repo.url, {
          ...repo,
          moduleId: lesson.moduleId,
          moduleTitle: lesson.moduleTitle,
          sessions: [lesson.id],
        });
      }
    }
  }
  return Array.from(map.values());
}
