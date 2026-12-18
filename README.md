# Lab241 홈페이지 리뉴얼

정적 HTML/CSS/JS 프로토타입입니다. 빌드 과정이 없습니다.

- `index.html`을 브라우저로 열면 바로 볼 수 있습니다.
- GitHub Pages로 공개하려면: Settings → Pages → Branch `main`, 폴더 `/ (root)`를 선택합니다.

## 구조

- `tokens.css` — 색·글자·여백·모서리·모션 값 (수치 조정은 이 파일만)
- `site.css` — 컴포넌트와 페이지 스타일
- `data.js` / `site.js` / `home.js` — 데이터, 공통 헤더·푸터·언어·테마, 메인 렌더링
- 페이지: `index` 메인 · `about` 회사 · `solution` 솔루션 · `products` 제품 목록 · `product` 제품 상세 · `cases` 구축사례·소식 · `support` 고객지원 · `ia` 정보구조 제안
- `design.md` — 디자인 명세
- `design/design.md` — 구글 스티치가 만든 디자인 시스템 원본 (색·글자·여백·모서리·모션·말투)
- `design-system/index.html` — 위 원본을 화면으로 보여 주는 디자인 시스템 페이지 (라이트/다크 전환)
