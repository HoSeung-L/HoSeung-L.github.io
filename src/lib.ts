import { getCollection } from 'astro:content';

// 공개된 글을 최신순으로 반환합니다. draft 글은 배포 빌드에서만 제외됩니다.
export async function getWritings(collection: 'posts' | 'notes') {
  const entries = await getCollection(collection, ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// Posts와 Notes를 합쳐 최신순으로 반환합니다. (홈 최근 글, Archive, 태그 페이지)
export async function getAllWritings() {
  const all = [...(await getWritings('posts')), ...(await getWritings('notes'))];
  return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

// 태그 URL: "Spring Boot" → "spring-boot"
export function tagSlug(tag: string) {
  return tag.trim().toLowerCase().replace(/\s+/g, '-');
}

export function formatDate(date: Date) {
  return date.toISOString().slice(0, 10); // 2026-12-06
}
