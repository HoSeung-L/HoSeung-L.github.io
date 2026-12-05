// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 사용자 사이트(<username>.github.io 저장소) 기준 설정입니다.
// 프로젝트 사이트(<username>.github.io/<repo>)로 배포한다면 README의 "배포" 항목을 참고하세요.
export default defineConfig({
  site: 'https://USERNAME.github.io', // TODO: 본인 GitHub 사용자명으로 변경
  markdown: {
    shikiConfig: {
      // 라이트/다크 테마를 함께 생성하고, CSS에서 시스템 설정에 따라 전환합니다.
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: false,
    },
  },
});
