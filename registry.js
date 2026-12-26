// Shared operational registry for the dashboard and weekly UI monitor.
// Domain ownership/configuration is distinct from search-engine verification.
globalThis.nwRegistry=[
  [
    "NINEWORKS",
    "https://9works.kr"
  ],
  [
    "TERRACLE",
    "https://terracle.im"
  ],
  [
    "S2H CORPORATION",
    "https://s2hcorp.com"
  ],
  [
    "TerraSAVE",
    "https://terrasave.co.kr"
  ],
  [
    "BRAMER",
    "https://bramer.cloud"
  ],
  [
    "ORIENTIVE",
    "https://orientive.co.kr"
  ],
  [
    "LUMIEL",
    "https://lumieltech.com"
  ],
  [
    "ELEVOS",
    "https://elevos.co.kr"
  ],
  [
    "듀미의 숲",
    "https://dyumi.site"
  ],
  [
    "PIPE GHOST · 배관고스트",
    "https://pipeghost.co.kr"
  ],
  [
    "PTG LAW · 펜타곤",
    "https://ptglaw.co.kr"
  ],
  [
    "태평제지 · TAEPYUNG PAPER",
    "https://tp1977.com"
  ],
  [
    "FINE.B · 파인비",
    "https://finebpkg.com"
  ],
  [
    "RECELLÉCLORE · 리셀에클로",
    "https://recelleclore.co.kr"
  ],
  [
    "RE:LIM · 리림",
    "https://re-lim.com"
  ],
  [
    "TNE · 티엔이",
    "https://tneepc.com"
  ],
  [
    "AM INTERNATIONAL · 에이엠인터내셔널",
    "https://aminternational.co.kr"
  ],
  [
    "BDLab · 브랜딩 디자인 랩",
    "https://bdlab.me"
  ],
  [
    "AESOST · 에이소스트",
    "https://aesost.com"
  ],
  [
    "NINEWORKS CRM",
    "https://9workscrm.cloud"
  ],
  [
    "SOST LABS",
    "https://sostlabs.com"
  ],
  [
    "JN COS TECH",
    "https://jncostech.com"
  ],
  [
    "박재영 · PARK JAEYOUNG",
    "https://parkjaeyoung.me"
  ],
  [
    "정월재",
    "https://jungwoljae.com"
  ],
  [
    "MYV · 마이브이",
    "https://myvbrand.com"
  ],
  [
    "KAISUNCELL",
    "https://kaisuncell.com"
  ],
  [
    "CLRX",
    "https://clrx.co.kr"
  ],
  [
    "S2H Seller Operations",
    "https://s2hcompany.co.kr"
  ],
  [
    "C-Finder · 씨파인더",
    "https://cfinder.co.kr"
  ],
  [
    "NINESTOCK · 나인스톡",
    "https://ninestock.cloud"
  ],
  [
    "건강미 세미나",
    "https://gangmisister.com"
  ],
  [
    "TERRACLE CI 관리",
    "https://ci-terracle.com"
  ],
  [
    "FORZA ELEVEN · 포르자일레븐",
    "https://forzaeleven.com"
  ],
  [
    "PRIVION · 프리비온",
    "https://www.privionlidar.com"
  ]
];
// Internal systems and intentional noindex properties: retain in the registry, never submit or capture automatically.
globalThis.nwRestrictedDomains=["9workscrm.cloud","s2hcompany.co.kr","gangmisister.com","ci-terracle.com"];
globalThis.nwNewDomainIds=["bdlab.me","aesost.com","9workscrm.cloud","sostlabs.com","jncostech.com","parkjaeyoung.me","jungwoljae.com","myvbrand.com","kaisuncell.com","clrx.co.kr","s2hcompany.co.kr","cfinder.co.kr","ninestock.cloud","gangmisister.com","ci-terracle.com","forzaeleven.com","www.privionlidar.com"];
globalThis.nwDomainWork={
  "bramer.cloud": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        1,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://bramer.cloud"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "BRAMER | 로고만 있다면, 가이드라인이 뚝딱!",
        "https://bramer.cloud/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://bramer.cloud/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://bramer.cloud/",
        "https://bramer.cloud/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://bramer.cloud/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://bramer.cloud/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 1개 loc 항목",
        "https://bramer.cloud/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "done",
        "llms.txt 운영 응답 HTTP 200",
        "https://bramer.cloud/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "BRAMER"
      ],
      [
        "한국어",
        "브랜드 가이드라인 제작",
        "로고 가이드라인",
        "브랜드 디자인 도구"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://bramer.cloud"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://bramer.cloud"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/brandcreator"
      ],
      [
        "robots.txt",
        "https://bramer.cloud/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://bramer.cloud/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://bramer.cloud/llms.txt"
      ]
    ]
  },
  "elevos.co.kr": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        14,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://elevos.co.kr"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "ELEVOS 일레보스 | 웹 축구게임 · 축구 감독 시뮬레이션",
        "https://elevos.co.kr/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://elevos.co.kr/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://elevos.co.kr/",
        "https://elevos.co.kr/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://elevos.co.kr/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://elevos.co.kr/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 14개 loc 항목",
        "https://elevos.co.kr/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "done",
        "llms.txt 운영 응답 HTTP 200",
        "https://elevos.co.kr/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "ELEVOS"
      ],
      [
        "한국어",
        "웹 축구 게임",
        "축구 감독 시뮬레이션",
        "축구 구단 운영"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://elevos.co.kr"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://elevos.co.kr"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/elevos"
      ],
      [
        "robots.txt",
        "https://elevos.co.kr/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://elevos.co.kr/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://elevos.co.kr/llms.txt"
      ]
    ]
  },
  "re-lim.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        20,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://re-lim.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "리림 RE:LIM | 용인 캠핑장·수영장·유수풀·당일 글램핑",
        "https://re-lim.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://re-lim.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://re-lim.com/",
        "https://re-lim.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://re-lim.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://re-lim.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 20개 loc 항목",
        "https://re-lim.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://re-lim.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "RE:LIM · 리림"
      ],
      [
        "한국어",
        "용인 캠핑장",
        "당일 글램핑",
        "수영장 캠핑"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://re-lim.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://re-lim.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/relim_site"
      ],
      [
        "robots.txt",
        "https://re-lim.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://re-lim.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://re-lim.com/llms.txt"
      ]
    ]
  },
  "tneepc.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        15,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://tneepc.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "TNE : 최고 품질의 태양광 발전소를 만듭니다.",
        "https://tneepc.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://tneepc.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "pending",
        "http://tneepc.com/",
        "https://tneepc.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://tneepc.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://tneepc.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 15개 loc 항목",
        "https://tneepc.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "done",
        "llms.txt 운영 응답 HTTP 200",
        "https://tneepc.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "TNE · 티엔이"
      ],
      [
        "한국어",
        "태양광 발전소",
        "태양광 EPC",
        "태양광 설비"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://tneepc.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://tneepc.com"
      ],
      [
        "robots.txt",
        "https://tneepc.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://tneepc.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://tneepc.com/llms.txt"
      ]
    ]
  },
  "bdlab.me": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        null,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://bdlab.me"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "BDLab | Branding Design Lab",
        "https://bdlab.me/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://bdlab.me/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "pending",
        "canonical 없음",
        "https://bdlab.me/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "pending",
        "JSON-LD 미발견",
        "https://bdlab.me/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "pending",
        "robots.txt HTTP 404 · 확인 또는 개선 필요",
        "https://bdlab.me/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "pending",
        "sitemap.xml HTTP 404 · 확인 또는 개선 필요",
        "https://bdlab.me/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://bdlab.me/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "BDLab · 브랜딩 디자인 랩"
      ],
      [
        "한국어",
        "브랜딩 디자인 스튜디오",
        "브랜드 아이덴티티",
        "브랜드 디자인 포트폴리오"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://bdlab.me"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://bdlab.me"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/project_bdlab"
      ],
      [
        "robots.txt",
        "https://bdlab.me/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://bdlab.me/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://bdlab.me/llms.txt"
      ]
    ]
  },
  "aesost.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        17,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://aesost.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "에이소스트 AESOST | 패키지디자인 · 샘플 · 인쇄제작 · 교육",
        "https://aesost.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://aesost.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://aesost.com/",
        "https://aesost.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://aesost.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://aesost.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 17개 loc 항목",
        "https://aesost.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://aesost.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "AESOST · 에이소스트"
      ],
      [
        "한국어",
        "패키지 디자인",
        "패키지 샘플제작",
        "인쇄 제작"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://aesost.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://aesost.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/wavelab"
      ],
      [
        "robots.txt",
        "https://aesost.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://aesost.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://aesost.com/llms.txt"
      ]
    ]
  },
  "9workscrm.cloud": {
    "updated": "2026-12-26",
    "restricted": true,
    "coverage": [
      [
        "등록 도메인",
        1,
        "운영 목록 등록"
      ],
      [
        "홈 HTTP 상태",
        200,
        "비로그인 응답 확인"
      ]
    ],
    "engines": [],
    "tasks": [
      [
        "domain",
        "운영",
        "HTTPS 운영 도메인 확인",
        "done",
        "공개 접점 HTTPS HTTP 200",
        "https://9workscrm.cloud"
      ],
      [
        "scope",
        "운영",
        "검색 최적화 제외",
        "done",
        "업무 시스템으로 분류 · 색인 유도 및 공용 스크린샷 금지"
      ],
      [
        "privacy",
        "보안",
        "접근 권한 및 noindex 정책 확인",
        "pending",
        "로그인 권한·내부 데이터 보호 정책 검토 필요. 검색 차단은 인증을 대체하지 않습니다."
      ],
      [
        "availability",
        "운영",
        "관리자 기능·접근성 확인",
        "pending",
        "승인된 테스트 계정으로 별도 검수"
      ]
    ],
    "keywords": [],
    "events": [
      [
        "2026-12-26",
        "운영 도메인 확인 및 검색·공용 화면 캡처 제외",
        "https://9workscrm.cloud"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://9workscrm.cloud"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/nineworks_crm"
      ]
    ]
  },
  "sostlabs.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        16,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://sostlabs.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "웹사이트 제작 50만원부터 | SOST LABS",
        "https://sostlabs.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://sostlabs.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://sostlabs.com/",
        "https://sostlabs.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://sostlabs.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://sostlabs.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 16개 loc 항목",
        "https://sostlabs.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://sostlabs.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "SOST LABS"
      ],
      [
        "한국어",
        "웹사이트 제작",
        "기업 홈페이지 제작",
        "웹 제작 가격"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://sostlabs.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://sostlabs.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/SOST-STABLE-LABS"
      ],
      [
        "robots.txt",
        "https://sostlabs.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://sostlabs.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://sostlabs.com/llms.txt"
      ]
    ]
  },
  "jncostech.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        12,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://jncostech.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "JN COS TECH | Cosmetic OEM ODM Manufacturer",
        "https://jncostech.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://jncostech.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://jncostech.com/",
        "https://jncostech.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://jncostech.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://jncostech.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 12개 loc 항목",
        "https://jncostech.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://jncostech.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "JN COS TECH"
      ],
      [
        "한국어",
        "화장품 OEM",
        "화장품 ODM",
        "화장품 제조"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://jncostech.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://jncostech.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/jncos"
      ],
      [
        "robots.txt",
        "https://jncostech.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://jncostech.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://jncostech.com/llms.txt"
      ]
    ]
  },
  "parkjaeyoung.me": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        27,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://parkjaeyoung.me"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "박재영 · PARK JAEYOUNG",
        "https://parkjaeyoung.me/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://parkjaeyoung.me/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://parkjaeyoung.me/",
        "https://parkjaeyoung.me/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "pending",
        "JSON-LD 미발견",
        "https://parkjaeyoung.me/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://parkjaeyoung.me/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 27개 loc 항목",
        "https://parkjaeyoung.me/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://parkjaeyoung.me/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "박재영 · PARK JAEYOUNG"
      ],
      [
        "한국어",
        "박재영 디자이너",
        "브랜드 디자인",
        "디자인 연구"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://parkjaeyoung.me"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://parkjaeyoung.me"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/parkjaeyoung"
      ],
      [
        "robots.txt",
        "https://parkjaeyoung.me/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://parkjaeyoung.me/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://parkjaeyoung.me/llms.txt"
      ]
    ]
  },
  "jungwoljae.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        35,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://jungwoljae.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "2027년 무료 신년운세·무료 사주·오늘의 운세 | 정월재",
        "https://jungwoljae.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://jungwoljae.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://jungwoljae.com/",
        "https://jungwoljae.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://jungwoljae.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://jungwoljae.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 35개 loc 항목",
        "https://jungwoljae.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://jungwoljae.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "정월재"
      ],
      [
        "한국어",
        "신년운세",
        "무료 사주",
        "오늘의 운세"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://jungwoljae.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://jungwoljae.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/jungwoljae"
      ],
      [
        "robots.txt",
        "https://jungwoljae.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://jungwoljae.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://jungwoljae.com/llms.txt"
      ]
    ]
  },
  "myvbrand.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        48,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://myvbrand.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "마이브이 MYV | 가치소비 플랫폼 · 브이슈머 · 브이포인트",
        "https://myvbrand.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://myvbrand.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://myvbrand.com/",
        "https://myvbrand.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://myvbrand.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://myvbrand.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 48개 loc 항목",
        "https://myvbrand.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "done",
        "llms.txt 운영 응답 HTTP 200",
        "https://myvbrand.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "MYV · 마이브이"
      ],
      [
        "한국어",
        "가치소비 플랫폼",
        "브이슈머",
        "브이포인트"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://myvbrand.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://myvbrand.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/myvbrand"
      ],
      [
        "robots.txt",
        "https://myvbrand.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://myvbrand.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://myvbrand.com/llms.txt"
      ]
    ]
  },
  "kaisuncell.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        54,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://kaisuncell.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "KAISUNCELL | KAISUNCELL",
        "https://kaisuncell.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://kaisuncell.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://kaisuncell.com/",
        "https://kaisuncell.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://kaisuncell.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://kaisuncell.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 54개 loc 항목",
        "https://kaisuncell.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://kaisuncell.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "KAISUNCELL"
      ],
      [
        "한국어",
        "KAISUNCELL",
        "카이선셀"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://kaisuncell.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://kaisuncell.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/kaisun"
      ],
      [
        "robots.txt",
        "https://kaisuncell.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://kaisuncell.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://kaisuncell.com/llms.txt"
      ]
    ]
  },
  "s2hcompany.co.kr": {
    "updated": "2026-12-26",
    "restricted": true,
    "coverage": [
      [
        "등록 도메인",
        1,
        "운영 목록 등록"
      ],
      [
        "홈 HTTP 상태",
        200,
        "비로그인 응답 확인"
      ]
    ],
    "engines": [],
    "tasks": [
      [
        "domain",
        "운영",
        "HTTPS 운영 도메인 확인",
        "done",
        "공개 접점 HTTPS HTTP 200",
        "https://s2hcompany.co.kr"
      ],
      [
        "scope",
        "운영",
        "검색 최적화 제외",
        "done",
        "업무 시스템으로 분류 · 색인 유도 및 공용 스크린샷 금지"
      ],
      [
        "privacy",
        "보안",
        "접근 권한 및 noindex 정책 확인",
        "pending",
        "로그인 권한·내부 데이터 보호 정책 검토 필요. 검색 차단은 인증을 대체하지 않습니다."
      ],
      [
        "availability",
        "운영",
        "관리자 기능·접근성 확인",
        "pending",
        "승인된 테스트 계정으로 별도 검수"
      ]
    ],
    "keywords": [],
    "events": [
      [
        "2026-12-26",
        "운영 도메인 확인 및 검색·공용 화면 캡처 제외",
        "https://s2hcompany.co.kr"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://s2hcompany.co.kr"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/s2hcrm"
      ]
    ]
  },
  "cfinder.co.kr": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        7,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://cfinder.co.kr"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "C-Finder(씨파인더) | 중·고등학생용 통합 진로검사",
        "https://cfinder.co.kr/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://cfinder.co.kr/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://cfinder.co.kr/",
        "https://cfinder.co.kr/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://cfinder.co.kr/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://cfinder.co.kr/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 7개 loc 항목",
        "https://cfinder.co.kr/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "done",
        "llms.txt 운영 응답 HTTP 200",
        "https://cfinder.co.kr/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "C-Finder · 씨파인더"
      ],
      [
        "한국어",
        "진로검사",
        "중학생 진로검사",
        "고등학생 진로검사"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://cfinder.co.kr"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://cfinder.co.kr"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/cfinder"
      ],
      [
        "robots.txt",
        "https://cfinder.co.kr/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://cfinder.co.kr/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://cfinder.co.kr/llms.txt"
      ]
    ]
  },
  "ninestock.cloud": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        1,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://ninestock.cloud"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "나인스톡 Ninestock | 무료 모의투자·주식 시뮬레이션 게임",
        "https://ninestock.cloud/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://ninestock.cloud/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://ninestock.cloud/",
        "https://ninestock.cloud/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://ninestock.cloud/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "done",
        "robots.txt 운영 응답 HTTP 200",
        "https://ninestock.cloud/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "done",
        "sitemap.xml 운영 응답 HTTP 200 · 1개 loc 항목",
        "https://ninestock.cloud/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://ninestock.cloud/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "NINESTOCK · 나인스톡"
      ],
      [
        "한국어",
        "무료 모의투자",
        "주식 시뮬레이션",
        "주식 게임"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://ninestock.cloud"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://ninestock.cloud"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/bigshort"
      ],
      [
        "robots.txt",
        "https://ninestock.cloud/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://ninestock.cloud/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://ninestock.cloud/llms.txt"
      ]
    ]
  },
  "gangmisister.com": {
    "updated": "2026-12-26",
    "restricted": true,
    "coverage": [
      [
        "등록 도메인",
        1,
        "운영 목록 등록"
      ],
      [
        "홈 HTTP 상태",
        200,
        "비로그인 응답 확인"
      ]
    ],
    "engines": [],
    "tasks": [
      [
        "domain",
        "운영",
        "HTTPS 운영 도메인 확인",
        "done",
        "공개 접점 HTTPS HTTP 200",
        "https://gangmisister.com"
      ],
      [
        "scope",
        "운영",
        "검색 최적화 제외",
        "done",
        "현재 noindex 정책 유지"
      ],
      [
        "privacy",
        "보안",
        "접근 권한 및 noindex 정책 확인",
        "pending",
        "로그인 권한·내부 데이터 보호 정책 검토 필요. 검색 차단은 인증을 대체하지 않습니다."
      ],
      [
        "availability",
        "운영",
        "관리자 기능·접근성 확인",
        "pending",
        "승인된 테스트 계정으로 별도 검수"
      ]
    ],
    "keywords": [],
    "events": [
      [
        "2026-12-26",
        "운영 도메인 확인 및 검색·공용 화면 캡처 제외",
        "https://gangmisister.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://gangmisister.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/ggmsister"
      ]
    ]
  },
  "ci-terracle.com": {
    "updated": "2026-12-26",
    "restricted": true,
    "coverage": [
      [
        "등록 도메인",
        1,
        "운영 목록 등록"
      ],
      [
        "홈 HTTP 상태",
        200,
        "비로그인 응답 확인"
      ]
    ],
    "engines": [],
    "tasks": [
      [
        "domain",
        "운영",
        "HTTPS 운영 도메인 확인",
        "done",
        "공개 접점 HTTPS HTTP 200",
        "https://ci-terracle.com"
      ],
      [
        "scope",
        "운영",
        "검색 최적화 제외",
        "done",
        "현재 noindex 정책 유지"
      ],
      [
        "privacy",
        "보안",
        "접근 권한 및 noindex 정책 확인",
        "pending",
        "로그인 권한·내부 데이터 보호 정책 검토 필요. 검색 차단은 인증을 대체하지 않습니다."
      ],
      [
        "availability",
        "운영",
        "관리자 기능·접근성 확인",
        "pending",
        "승인된 테스트 계정으로 별도 검수"
      ]
    ],
    "keywords": [],
    "events": [
      [
        "2026-12-26",
        "운영 도메인 확인 및 검색·공용 화면 캡처 제외",
        "https://ci-terracle.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://ci-terracle.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/Terracle-Brand-Studio"
      ]
    ]
  },
  "forzaeleven.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        null,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        0,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "홈 HTTP 200 응답 확인",
        "https://forzaeleven.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "포르자일레븐 | 축구 구단 경영 시뮬레이션",
        "https://forzaeleven.com/"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://forzaeleven.com/"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://forzaeleven.com/",
        "https://forzaeleven.com/"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "pending",
        "JSON-LD 미발견",
        "https://forzaeleven.com/"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "pending",
        "robots.txt HTTP 404 · 확인 또는 개선 필요",
        "https://forzaeleven.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "pending",
        "sitemap.xml HTTP 404 · 확인 또는 개선 필요",
        "https://forzaeleven.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://forzaeleven.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "FORZA ELEVEN · 포르자일레븐"
      ],
      [
        "한국어",
        "축구 감독 게임",
        "축구 구단 운영 게임",
        "무료 웹 축구 게임"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://forzaeleven.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://forzaeleven.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/fifos"
      ],
      [
        "robots.txt",
        "https://forzaeleven.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://forzaeleven.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://forzaeleven.com/llms.txt"
      ]
    ]
  },
  "www.privionlidar.com": {
    "updated": "2026-12-26",
    "coverage": [
      [
        "사이트맵 URL",
        null,
        "공개 파일 loc 항목 수 · 실제 색인 수 아님"
      ],
      [
        "홈 HTTP 상태",
        200,
        "HTTPS 응답 확인"
      ],
      [
        "인증 태그 확인",
        1,
        "네이버·Google·Bing 태그 발견 수 · 계정 인증 아님"
      ]
    ],
    "engines": [
      [
        "네이버",
        "인증 태그 확인",
        "홈에서 인증 태그 발견 · 계정 소유권·사이트맵 제출 별도 확인",
        "https://searchadvisor.naver.com/",
        "실제 색인·노출 미확인"
      ],
      [
        "Google",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://search.google.com/search-console/",
        "실제 색인·노출 미확인"
      ],
      [
        "Bing",
        "미확인",
        "홈 인증 태그 미발견 · 다른 인증 방식 가능",
        "https://www.bing.com/webmasters/",
        "실제 색인·노출 미확인"
      ],
      [
        "IndexNow",
        "미확인",
        "키 검증 및 제출 결과 확인 필요",
        "https://www.indexnow.org/",
        "실제 색인 미확인"
      ]
    ],
    "tasks": [
      [
        "domain",
        "SEO",
        "운영 도메인 HTTPS 확인",
        "done",
        "루트 HTTP 200 · 국문/영문 전환, 국문 페이지 확인",
        "https://www.privionlidar.com"
      ],
      [
        "title",
        "SEO",
        "홈 검색 제목 확인",
        "done",
        "PRIVION 프리비온 | 동원그룹 산업용 FMCW 라이다",
        "https://www.privionlidar.com/kr/index.html"
      ],
      [
        "description",
        "SEO",
        "홈 메타 설명 확인",
        "done",
        "meta description 확인",
        "https://www.privionlidar.com/kr/index.html"
      ],
      [
        "canonical",
        "SEO",
        "대표 URL 설정 확인",
        "done",
        "https://www.privionlidar.com/kr/index.html",
        "https://www.privionlidar.com/kr/index.html"
      ],
      [
        "schema",
        "AEO",
        "홈 구조화 데이터 확인",
        "done",
        "JSON-LD 표기 발견 · 스키마 유효성 세부검증 필요",
        "https://www.privionlidar.com/kr/index.html"
      ],
      [
        "robots",
        "SEO/GEO",
        "robots.txt 및 크롤링 정책 점검",
        "pending",
        "robots.txt HTTP 404 · 확인 또는 개선 필요",
        "https://www.privionlidar.com/robots.txt"
      ],
      [
        "sitemap",
        "SEO",
        "사이트맵 파일 점검",
        "pending",
        "sitemap.xml HTTP 404 · 확인 또는 개선 필요",
        "https://www.privionlidar.com/sitemap.xml"
      ],
      [
        "llms",
        "GEO",
        "AI 참조용 llms.txt 점검 (선택)",
        "pending",
        "llms.txt HTTP 404 · 확인 또는 개선 필요",
        "https://www.privionlidar.com/llms.txt"
      ],
      [
        "gsc",
        "SEO",
        "Google Search Console 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "naver",
        "SEO",
        "네이버 서치어드바이저 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "bing",
        "SEO",
        "Bing Webmaster 소유권·사이트맵·색인 확인",
        "pending"
      ],
      [
        "indexnow",
        "SEO",
        "IndexNow 키 검증 및 제출 확인",
        "pending"
      ],
      [
        "faq",
        "AEO",
        "질문형 검색 콘텐츠·FAQ 보강 검토",
        "pending"
      ],
      [
        "geo",
        "GEO",
        "고정 질의 검색 노출·AI 인용 기준선 측정",
        "pending"
      ],
      [
        "ui",
        "UI/UX",
        "PC·모바일 주간 진단 및 전후 비교",
        "pending",
        "주간 검사에 포함됨 · 실제 결과 생성 대기"
      ],
      [
        "analytics",
        "분석",
        "방문 수집·검색 성과 연동 확인",
        "pending"
      ]
    ],
    "keywords": [
      [
        "브랜드",
        "PRIVION · 프리비온"
      ],
      [
        "한국어",
        "산업용 FMCW 라이다",
        "거리 측정 LiDAR",
        "PRIVION"
      ]
    ],
    "events": [
      [
        "2026-12-26",
        "운영 HTTPS 도메인 및 기본 SEO 파일/홈 메타데이터 기준선 점검 · 대시보드 등록",
        "https://www.privionlidar.com"
      ]
    ],
    "links": [
      [
        "홈페이지",
        "https://www.privionlidar.com"
      ],
      [
        "저장소",
        "https://github.com/jyhome1228-cyber/privion-homepage-v2"
      ],
      [
        "robots.txt",
        "https://www.privionlidar.com/robots.txt"
      ],
      [
        "sitemap.xml",
        "https://www.privionlidar.com/sitemap.xml"
      ],
      [
        "llms.txt",
        "https://www.privionlidar.com/llms.txt"
      ]
    ]
  }
};
globalThis.nwDomainAudit={
  "bramer.cloud": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: BRAMER | 로고만 있다면, 가이드라인이 뚝딱!"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://bramer.cloud/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "pass",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 200 · 유효 파일 확인"
    }
  },
  "elevos.co.kr": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: ELEVOS 일레보스 | 웹 축구게임 · 축구 감독 시뮬레이션"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://elevos.co.kr/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "pass",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 200 · 유효 파일 확인"
    }
  },
  "re-lim.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 리림 RE:LIM | 용인 캠핑장·수영장·유수풀·당일 글램핑"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://re-lim.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "tneepc.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: TNE : 최고 품질의 태양광 발전소를 만듭니다."
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "fail",
      "detail": "2026-12-26 기준 · 홈 canonical http://tneepc.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "pass",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 200 · 유효 파일 확인"
    }
  },
  "bdlab.me": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: BDLab | Branding Design Lab"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "fail",
      "detail": "2026-12-26 기준 · 홈 canonical 미발견"
    },
    "schema": {
      "status": "fail",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 미발견"
    },
    "robots": {
      "status": "fail",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 404"
    },
    "sitemap": {
      "status": "fail",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 404"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "aesost.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 에이소스트 AESOST | 패키지디자인 · 샘플 · 인쇄제작 · 교육"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://aesost.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "sostlabs.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 웹사이트 제작 50만원부터 | SOST LABS"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://sostlabs.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "jncostech.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: JN COS TECH | Cosmetic OEM ODM Manufacturer"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://jncostech.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "parkjaeyoung.me": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 박재영 · PARK JAEYOUNG"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://parkjaeyoung.me/"
    },
    "schema": {
      "status": "fail",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 미발견"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "jungwoljae.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 2027년 무료 신년운세·무료 사주·오늘의 운세 | 정월재"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://jungwoljae.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "myvbrand.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 마이브이 MYV | 가치소비 플랫폼 · 브이슈머 · 브이포인트"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://myvbrand.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "pass",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 200 · 유효 파일 확인"
    }
  },
  "kaisuncell.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: KAISUNCELL | KAISUNCELL"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://kaisuncell.com/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "cfinder.co.kr": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: C-Finder(씨파인더) | 중·고등학생용 통합 진로검사"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://cfinder.co.kr/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "pass",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 200 · 유효 파일 확인"
    }
  },
  "ninestock.cloud": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 나인스톡 Ninestock | 무료 모의투자·주식 시뮬레이션 게임"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://ninestock.cloud/"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "pass",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 200 · 유효 파일 확인"
    },
    "sitemap": {
      "status": "pass",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 200 · 유효 파일 확인"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "forzaeleven.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: 포르자일레븐 | 축구 구단 경영 시뮬레이션"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://forzaeleven.com/"
    },
    "schema": {
      "status": "fail",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 미발견"
    },
    "robots": {
      "status": "fail",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 404"
    },
    "sitemap": {
      "status": "fail",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 404"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  },
  "www.privionlidar.com": {
    "title": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 제목 확인: PRIVION 프리비온 | 동원그룹 산업용 FMCW 라이다"
    },
    "description": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 메타 설명 확인"
    },
    "canonical": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 canonical https://www.privionlidar.com/kr/index.html"
    },
    "schema": {
      "status": "pass",
      "detail": "2026-12-26 기준 · 홈 JSON-LD 표기 확인 (정확성 별도)"
    },
    "robots": {
      "status": "fail",
      "detail": "2026-12-26 기준 · robots.txt 운영 응답 404"
    },
    "sitemap": {
      "status": "fail",
      "detail": "2026-12-26 기준 · sitemap.xml 운영 응답 404"
    },
    "llms": {
      "status": "fail",
      "detail": "2026-12-26 기준 · llms.txt 운영 응답 404"
    }
  }
};
