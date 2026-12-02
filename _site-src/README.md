# 정적 페이지 업데이트

GitHub Pages는 기존대로 `main` 브랜치의 루트를 배포합니다. Node.js 18 이상으로 빌드할 수 있으며 패키지 설치는 필요 없습니다.

1. 프로젝트는 `projects.json`, 칼럼은 `posts.json`에 추가합니다. 기존 파일 형식과 카테고리를 사용하고 항목마다 고유한 `id`를 지정합니다. 이미지 파일은 기존 `assets/` 경로에 둡니다.
2. 저장소 루트에서 `node _site-src/build.cjs`를 실행합니다. 메뉴와 상세 HTML, 메타데이터, 목록 링크, `sitemap.xml`이 함께 갱신됩니다.
3. `node _site-src/build.cjs --check`로 확인합니다. 브라우저에서 확인할 때는 저장소 루트에서 `python3 -m http.server 8000`을 실행합니다.
4. JSON과 생성된 HTML·sitemap 변경을 같은 커밋에 담습니다. PR 검사에서 빌드 결과가 일치하는지 확인합니다.

프로젝트 주소는 `/project/{id}/`, 칼럼 주소는 `/column/{id}/`입니다. 제목을 수정해도 주소는 그대로입니다. 기존 주소를 유지하려면 ID를 보존하세요. 빈 프로젝트 슬롯은 상세 주소에 접근할 수 있으며 `noindex`가 적용됩니다. 본문이 없는 기존 빈 칼럼 행은 목록에 유지됩니다.

대체 텍스트는 프로젝트의 `thumbAlt`와 `imageAlts`(이미지 경로를 키로 사용), 칼럼의 `imageAlt`에 입력합니다. 기본값은 해당 콘텐츠의 제목입니다. 공통 HTML은 `_site-src/page.html`, 스타일과 인터랙션은 `assets/site/site.css`와 `assets/site/site.js`에서 관리합니다.

브라우저 편집기의 저장은 계속 로컬 미리보기용입니다. 공개 URL이 필요한 변경은 JSON으로 반영한 뒤 위 빌드를 실행합니다. `isPrivate` 프로젝트는 빌드가 상세 페이지와 공개 목록에 포함하지 않습니다. 이 저장소와 원본 JSON은 공개되어 있으므로 기밀 데이터는 저장소에 올리지 않습니다.

검색 크롤러는 `robots.txt`의 기본 규칙으로 허용합니다. GPTBot 학습 크롤링을 허용하기로 결정하면 GPTBot 그룹의 `Disallow: /`를 `Allow: /`로 바꿉니다.
