# SEO / AEO / GEO 체크리스트 — 성북동양조장

검색 순위나 AI 인용을 **보장하지 않습니다.** 이 문서는 Google Search, schema.org, 네이버 서치어드바이저 공식 가이드라인과 화면에 표시되는 실제 사실을 일치시키기 위한 개발·운영 점검표입니다.

키워드 반복(keyword stuffing), 숨긴 텍스트(hidden text), 도어웨이 페이지, 대량 자동 생성 페이지는 만들지 않습니다.

## 1. 신규 페이지를 추가할 때

1. **사실 확인 (Single Source of Truth)**
   `src/data/business-info.ts`와 실제 메뉴판(`src/data/menu.ts`)에 없는 영업시간·전화·주차·할인·메뉴를 쓰지 않습니다. 대표자 개인 휴대폰 번호(`010-8926-xxxx`)는 노출하지 않습니다.

2. **고유 URL & 로케일 구조**
   `/{locale}/...` 한 주소가 한 주제를 가리키도록 유지합니다(`localePrefix: 'always'`).

3. **Metadata**
   - 페이지마다 고유한 `title`, `description` 작성 (복사 금지)
   - 핵심 제목·설명 앞부분에 브랜드 / 지역(성북동·한성대입구역) / 음식 종류 / 대표 메뉴가 자연스럽게 드러나도록 구성
   - `alternates.canonical` = 해당 로케일 경로
   - `alternates.languages` = `hreflangLanguages('/path')`
   - 색인할 페이지는 `robots.index: true`, QR/게이트(`/menu-start`)는 `index: false, follow: true`

4. **H1 & 시맨틱 HTML**
   - 페이지당 `<h1>` 하나만 사용하며, CSS 스타일링을 위해 heading 태그를 오용하지 않습니다.
   - 주소·전화·영업시간·메뉴 가격은 이미지 안에만 두지 않고 HTML 텍스트로 제공합니다.

5. **JSON-LD 구조화 데이터**
   - 식당 실체는 사이트 전체에서 항상 동일한 `@id`: `https://seongbukdongmakgeollibrewery.com/#restaurant`
   - 화면에 실제로 보이는 사실만 마크업합니다.
   - 네이버·구글·카카오맵 별점을 `aggregateRating`으로 옮기지 않으며, 외부 후기를 `Restaurant.review`로 복사하지 않습니다.
   - `FAQPage`는 해당 페이지 본문에 질문과 답변이 실제로 보일 때만 출력합니다.

6. **Sitemap & RSS**
   - 색인할 canonical URL만 `src/app/sitemap.ts`에 추가합니다(`/menu-start`, `/api` 제외).
   - `lastmod`는 블로그처럼 실제 게시·수정 시점이 확인된 페이지에만 부여합니다.
   - 신규 블로그 글 발행 시 `src/data/blog-posts.ts`에 추가하면 `/rss.xml`과 `/sitemap.xml`에 자동 반영됩니다.

7. **이미지 SEO**
   - `public/images/` 아래 설명형 영문 파일명 사용 (`scripts/prepare-images.py` 참고)
   - 실제 사진 내용을 담은 자연스러운 `alt` 작성(키워드 반복 금지)
   - `next/image` + 적절한 `sizes`, 첫 화면 LCP 이미지는 `priority` 지정

8. **내부 링크**
   - 홈 ↔ 성북동막걸리 ↔ 메뉴 ↔ 핵심 메뉴 상세 ↔ 방문 안내 ↔ 오시는 길 ↔ 블로그 ↔ FAQ가 문맥 있는 앵커 텍스트로 서로 이어지게 합니다.

9. **추후 다국어 번역 확장 시**
   - `src/i18n/routing.ts`의 `locales` 배열에 `'en'`, `'ja'`, `'zh-TW'` 등 추가
   - `messages/{locale}.json` 작성 및 각 데이터 파일 다국어 필드 추가
   - `hreflang`, `sitemap.xml`, `/menu-start`가 자동으로 모든 활성 로케일을 반영합니다.
   - 언어가 달라도 NAP(상호·주소·전화)는 동일한 성북동양조장을 가리키도록 유지합니다.

## 2. 배포 후 운영자가 직접 수행할 작업

- **도메인 연결 및 HTTPS 설정**: `https://seongbukdongmakgeollibrewery.com` 연결 및 `www` → apex(또는 반대) 단일 301 리다이렉트 고정
- **환경변수 등록**:
  - `NEXT_PUBLIC_SITE_URL=https://seongbukdongmakgeollibrewery.com`
  - `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (Google Search Console HTML 태그 content 값)
  - `NEXT_PUBLIC_NAVER_SITE_VERIFICATION` (네이버 서치어드바이저 HTML 태그 content 값)
  - `NEXT_PUBLIC_GA_ID` (Google Analytics 4 측정 ID)
- **외부 3대 플랫폼 NAP·영업시간 동기화 (중요)**:
  - 네이버 플레이스, 구글 비즈니스 프로필, 카카오맵의 주소(`서울 성북구 성북로 64 1층`), 전화(`02-742-1008`), 영업시간(`매일 11:00–22:00 / 브레이크 15:00–17:00 / 라스트오더 21:00`), 공식 웹사이트 주소를 100% 동일하게 업데이트
- **검색엔진 등록 & 제출**:
  - Google Search Console: 사이트맵 `https://seongbukdongmakgeollibrewery.com/sitemap.xml` 제출
  - 네이버 서치어드바이저: 사이트맵 `sitemap.xml` + RSS `https://seongbukdongmakgeollibrewery.com/rss.xml` 제출
  - IndexNow(Bing/ChatGPT Search): 배포 후 `python scripts/ping-indexnow.py /ko /ko/makgeolli /ko/menu ...` 실행
- **검증 도구 테스트**:
  - [Google Rich Results Test](https://search.google.com/test/rich-results)
  - [Schema.org Validator](https://validator.schema.org/)
  - 배포 후 로컬/스테이징에서 `python scripts/verify-seo.py` 실행
- **WAF / Cloudflare 확인**:
  - Cloudflare 등 보안 솔루션을 사용하는 경우 `Googlebot`, `Yeti`, `OAI-SearchBot`이 JS challenge나 403으로 차단되지 않는지 확인
