# NINEWORKS Search Console

NINEWORKS의 운영 웹사이트 통합 관리 도구입니다. GitHub Pages 정적 프런트엔드와 별도 Cloudflare Worker/D1 수집 API로 구성됩니다.

## 현재 기능
- 사이트 목록 등록·편집·삭제 및 브라우저 로컬 저장
- 기간별(오늘/7일/30일/90일) 실제 방문 세션·페이지뷰 집계
- 사이트별 이벤트 수신 상태와 유입 분류(검색·AI·소셜·직접/내부·외부)
- SEO/AEO/GEO 정적 HTML·robots.txt·sitemap.xml·llms.txt 검사 및 수동 체크리스트
- CSV 운영 리포트
- 관리자 API 인증 및 공개 저장소에서 비밀정보 분리

등록 사이트는 2026-12-26 기준 운영 도메인 34개(기존 17개 유지, 신규 17개 추가)입니다. 30개 공개 사이트는 주간 PC·모바일 UI 검사 대상이며, CRM·운영용·noindex 사이트 4개는 등록 목록에서만 관리하고 검색 및 자동 화면 수집에서 제외합니다. 도메인 등록은 검색엔진 소유권 인증 및 색인 완료와 다릅니다. 통계는 임의 숫자로 채우지 않습니다. 서버 미연결/미등록/미수집과 0건은 구별합니다.

## GitHub Pages
저장소 Settings → Pages에서 Deploy from a branch → main / root를 선택합니다.
예상 주소: https://jyhome1228-cyber.github.io/9workseo/
공개 페이지에는 내부 방문 통계나 관리자 토큰이 포함되지 않습니다. 메타 robots noindex를 사용합니다. 자체 로그인/계정 관리는 아직 없으므로 운영 시 접근 제어 서비스를 추가하는 것이 좋습니다.

## 실제 방문자 연결: Cloudflare Worker + D1
서버는 코드만 포함되어 있으며 자동 배포하지 않습니다. 다음은 계정 권한을 가진 운영자가 수행합니다.

1. Cloudflare에서 D1 데이터베이스를 만듭니다. 저장소의 `worker/schema.sql`을 실행합니다.
2. `worker/wrangler.toml`에서 D1 database_id를 실제 ID로 수정합니다. ADMIN_ORIGIN은 실제 관리자 사이트의 **origin**(경로 제외)으로 맞춥니다.
3. 저장소의 worker 디렉터리에서 Wrangler를 사용하여 `npx wrangler secret put ADMIN_TOKEN`으로 충분히 긴 랜덤 토큰을 등록하고, `npx wrangler deploy`로 배포합니다. 토큰을 저장소에 커밋하지 않습니다.
4. 대시보드 설정 및 연동에서 Worker URL과 관리자 토큰을 입력하고 연결 테스트합니다.
5. 웹사이트 관리에서 '서버에 등록 목록 동기화'를 실행합니다. 등록된 정확한 HTTPS origin에서만 이벤트가 수집됩니다.
6. 각 사이트에 설정 화면의 추적 스크립트를 설치합니다. 스크립트는 기본적으로 수집하지 않습니다. 개인정보 처리방침과 필요한 동의/적법한 수집 절차를 적용한 뒤 `NWAnalytics.start()`를 호출합니다. 동의 철회 시 `NWAnalytics.stop()`을 호출합니다. SPA는 라우트 전환 뒤 `NWAnalytics.pageview()`로 명시적 이벤트를 전송할 수 있습니다.
7. 대시보드에서 새로고침하여 이벤트를 확인합니다.

수집 이벤트는 origin, 익명 세션 ID, 수집 일자, 유입 유형만 저장합니다. 개인 식별자, 전체 referrer URL, IP, 방문 경로/쿼리 등은 저장하지 않습니다. 90일 보관 크론을 제공합니다. 사이트별 세션 합계는 사람 수/순방문자가 아닙니다. 다른 사이트를 방문한 동일 사용자는 별개 세션으로 집계될 수 있습니다. 브라우저 차단, 동의 거부, referrer 정책 등으로 실제 방문 및 AI 유입 일부가 누락될 수 있습니다. 공개 수집 엔드포인트에는 이벤트 위조 방지를 위한 Cloudflare WAF/Rate Limiting 설정이 별도로 필요합니다.

## 검색 최적화 검사
정적 HTML의 title/description/canonical/JSON-LD 존재 여부와 공개 파일 접근 상태를 확인합니다. 자동 검사는 리디렉션을 따라가지 않으며 등록 URL의 HTTPS 도메인으로만 요청합니다. 직접 입력하는 수동 체크 기록은 실제 검색엔진 색인 상태와 구분됩니다. llms.txt는 선택적인 참고 파일이며 AI 인용을 보장하지 않습니다.

## 미연동 및 운영 전 검증
- 기존 Firebase / GA4 통계, Google Search Console 검색 키워드/클릭수, 네이버·빙 계정 연동은 별도 권한 및 백엔드 연동 작업이 필요합니다.
- 검색 순위/AI 답변 인용 검증, 자동 GitHub 수정, 외부 사이트에 스크립트 배포, 운영 모니터링은 후속 작업입니다.
- 실서비스 배포 전 API 인증, rate limit, 오류 처리, 수집 동의, 개인정보 처리방침, 실제 데이터 테스트 및 계정 접근 제어를 검증해야 합니다.

관리자 앱의 운영 도메인은 다른 공개 프로젝트와 origin을 공유하지 않는 별도 HTTPS 도메인을 권장합니다. Cloudflare ADMIN_ORIGIN도 해당 도메인으로 변경하세요.

## 신규 도메인 SEO 배포 추적
- 2026-12-26: 공개 13개 프로젝트의 290개 HTML 소스 검증 및 SEO/AEO/GEO 보강, 내부 운영 4개 noindex 확인.
- `seo-rollout.js`에는 소스 수정 및 커밋 근거를 저장합니다. `seo-live.json`은 실제 대표 홈페이지, canonical, JSON-LD 및 robots/sitemap/llms 운영 응답의 별도 검증 기록입니다.
- GitHub Actions Weekly live SEO rollout check가 월요일 08:25 KST 및 설정 변경 시 검사합니다. 검색엔진 소유권·색인·검색 노출·AI 인용은 이 검사 결과와 별개입니다.

## 일일 검색 리포트

[일일 검색 리포트](https://jyhome1228-cyber.github.io/9workseo/#daily)는 한국 시간 기준으로 S2H와 테라클의 공개 검색 표본을 월별로 보관합니다. 날짜·사이트·언어를 선택해 결과를 확인할 수 있습니다. 월별 CSV는 두 사이트의 대조 검색까지 포함합니다. 2026년 12월 31일은 당시 S2H 재점검 자료에서 가져온 기록입니다.

- daily/queries.json에서 고정 검색어와 ID를 읽습니다. 각 검색어를 따로 웹 검색하고 반환 문서 최대 10건에서 공식 도메인 또는 www의 실제 공개 페이지를 확인합니다. 회사명이 들어간 brand는 대조용입니다. target은 안내 링크로만 사용합니다.
- n은 실제 표본 수입니다. 결과가 없거나 검색에 실패하면 n을 0으로 둡니다. url은 실제로 찾은 공식 주소 한 개이며 발견하지 못하면 null입니다. 10건 미만의 미발견은 판정에서 제외합니다. 구주소는 별도 legacy 목록에 호스트 이름만 저장합니다.
- citation은 독립적인 검색형 AI 답변에서 출처로 확인한 공식 주소입니다. 답변을 온전히 확인했을 때만 미인용을 false로 두고 나머지는 null로 둡니다. 공식 주소 발견과 AI 인용은 서로 별개입니다.
- 전일 변화는 양일 모두 10개 결과가 확보된 같은 검색어로 계산합니다. 실제 검색엔진 노출수, 클릭수, 색인수, 방문자수, 계정 데이터와 개인 정보는 공개 저장소에 기록하지 않습니다.
- 한국 날짜 하나를 키로, 두 사이트의 결과를 값으로 갖는 JSON을 준비합니다. 2027년 1월 파일과 같은 구조로 time, note, home, robots, sitemap, results를 작성합니다. 홈과 robots는 HTTP 응답 코드, sitemap은 대표 사이트맵의 URL 수입니다. 확인할 수 없는 기술 지표는 null입니다.
- 저장소 루트에서 `node daily/record.cjs /tmp/report.json`으로 당일 기록을 병합합니다. `node daily/record.cjs`와 `node --test daily/record.test.cjs`로 검증하고 해당 월 JSON만 최신 main에 반영합니다. 원격 변경이 있으면 새 버전에서 다시 병합합니다. Pages의 월 파일과 화면에서 날짜를 다시 확인합니다.

검색과 기록은 예약 작업이 실행합니다. 대시보드를 열어도 외부 사이트를 방문하거나 검색 요청을 생성하지 않습니다. 방문자 분석과 기존 주간 리포트는 각각 별도로 유지됩니다.
