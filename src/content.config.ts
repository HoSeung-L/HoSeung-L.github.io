import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts와 Notes는 같은 Frontmatter를 사용합니다.
// 필수: title, pubDate / 나머지는 모두 선택
const writing = z.object({
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false), // true면 배포 빌드에서 제외 (개발 서버에서는 보임)
  project: reference('projects').optional(), // 관련 프로젝트 파일명 (예: click-checker)
});

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: writing,
});

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.md' }),
  schema: writing,
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()).default([]),
    url: z.string().url().optional(),
    github: z.string().url().optional(),
    period: z.string().optional(), // 기간. 예: '2025.03 — 2025.06', '2025.03 — 진행 중'
    role: z.string().optional(), // 역할. 예: '1인 개발', '팀 4명 · 백엔드'
    highlights: z.array(z.string()).default([]), // 핵심 포인트 2~3줄 (목록과 상세 상단에 표시)
    order: z.number().default(0), // 작은 숫자가 먼저 표시
  }),
});

export const collections = { posts, notes, projects };
