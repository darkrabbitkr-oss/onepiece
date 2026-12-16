export interface PortalVideo {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  aspect: '16/9' | '9/16';
  tag: string;
  localSrc: string;
  youtubeId?: string;
  poster: string;
  publishedAt: string;
}

export interface PortalActionLink {
  label: string;
  href: string;
  downloadFilename?: string;
  external?: boolean;
}

export interface PortalEdition {
  id: string;
  platformKey: 'web' | 'windows' | 'macos' | 'android';
  platformLabel: string;
  badge: string;
  title: string;
  version: string;
  sizeText: string;
  summary: string;
  image: string;
  actionLabel: string;
  actionHref: string;
  downloadFilename?: string;
  secondaryAction?: PortalActionLink;
  external: boolean;
  requirement: string;
}

export interface PortalPreviewShot {
  id: string;
  title: string;
  caption: string;
  image: string;
}

export interface PortalReleaseDownload {
  label: string;
  href: string;
  filename: string;
  primary?: boolean;
}

export interface PortalRelease {
  version: string;
  date: string;
  isLatest: boolean;
  platform: string;
  sizeText: string;
  downloads: PortalReleaseDownload[];
  highlights: string[];
}

export interface PortalFaq {
  question: string;
  answer: string;
}

export interface PortalSystemCard {
  id: string;
  pillLabel: string;
  pillTone: 'gold' | 'crimson' | 'default';
  title: string;
  description: string;
}

export const PORTAL_META = {
  gameTitle: '원피스 : 위대한 항해',
  shortTitle: '원피스 : 위대한 항해',
  heroHeadline: '위대한 항로를 가르는 7카드의 일격.',
  heroDescription:
    '80%+ 와이드스크린 애니풍 살아 숨 쉬는 바다(THE LIVING SEA)와 [V] 나미 양피지 전략 월드 아틀라스 4모드, 전 캐릭터 147명 자유 항해(밀짚모자 일당·해군·칠무해·사황·초신성·무소속 실력자 포함), 실시간 해상 엔티티·3선택 보물 드래프트·세력 전쟁 원정·악마의 열매 동료 선택창, 순수 7카드 25장 대칭 정통 덱사(Deck-Out) & 패기 충돌 배틀, 그리고 마린포드 정상결전·3D2Y(Wave 5)까지 원피스 제1부 전 46아크를 한 편에 담았습니다.',
  latestVersion: 'v2.0.0',
  webPlayUrl: './play/',
  dmgDirectUrl:
    'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
  dmgFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
  winExeUrl:
    'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
  winExeFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
  androidApkUrl:
    'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
  androidApkFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
  gatekeeperCmd: 'xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"',
  legalNotice:
    '© Eiichiro Oda / SHUEISHA, Fuji TV, Toei Animation',
};

export const PORTAL_SYSTEMS: PortalSystemCard[] = [
  {
    id: 'rtk-all-147',
    pillLabel: '전 캐릭터 147명 자유 항해',
    pillTone: 'crimson',
    title: '전 캐릭터 147명 자유 출항 · 무소속 헌터 & 독립',
    description:
      '루피뿐 아니라 밀짚모자 일당 · 해군 3대장 · 가프 · 센고쿠 · 칠무해 · 사황 · 초신성 · 각 해역 무소속 실력자까지 전 147명 누구로든 출항합니다. 7개 세력 탭·역할 필터·정렬·실시간 검색, 무소속 현상금 사냥꾼 진로, 선술집 거병·독립 선언을 모두 지원합니다.',
  },
  {
    id: 'wave5-summit-war',
    pillLabel: 'Wave 5 제1부 완결 · 46아크',
    pillTone: 'crimson',
    title: '아마존 릴리~마린포드 정상결전·3D2Y 완결',
    description:
      '후샤 마을부터 알라바스타·하늘섬·워터세븐·에니에스 로비·스릴러 바크·샤본디 제도를 거쳐 아마존 릴리·임펠 다운·마린포드 정상결전·루스카이나 3D2Y까지 원피스 제1부 전 46아크 대서사와 7개 순수 1:1 결투를 완결했습니다.',
  },
  {
    id: 'deck-out-25',
    pillLabel: 'v1.5.0 · 15종 콤보 특수효과',
    pillTone: 'gold',
    title: '순수 7카드 25장 덱 & 569종 콤보 실전 개편',
    description:
      '약·강·특·광역·방어 5기본 카드와 고기·술 2서포트로 25장 덱을 구성합니다. 관통·가드 파괴·반격·빙결·출혈·화상·회복·패왕색 기절 등 15종 콤보 특수효과와 무장색·해루석 자연계 판정이 전투 깊이를 더합니다.',
  },
  {
    id: 'colored-manga-art',
    pillLabel: '원작 고증 · 100% 컬러 만화',
    pillTone: 'gold',
    title: '컬러 만화 초상화 307종 & 스토리 CG 101종',
    description:
      '전 147명 플레이어블 무장과 스토리 보스·전위 100%에 원작 디지털 컬러 만화 기반 PC-98 도트 초상화(307종)를 적용하고, Wave 5 신규 24종을 포함한 총 101종의 컬러 만화 스토리 CG를 수록했습니다.',
  },
  {
    id: 'great-voyage-world',
    pillLabel: 'v2.0.0 · THE LIVING SEA 하이브리드 해도',
    pillTone: 'gold',
    title: '80%+ 살아 숨 쉬는 바다 · [V] 전략 아틀라스 4모드 & 액티브 스킬',
    description:
      '화면의 86%를 채우는 애니풍 살아 숨 쉬는 바다 위에서 물결 카우스틱·구름 그림자·실시간 난파선/소용돌이/보급 통·3선택 보물 드래프트·[Q][E][R] 액티브 스킬·보아 행콕 유다 호를 즐기고, [V] 키로 나미 양피지 전략 아틀라스(항해도·세력도·교역도·탐험도)와 16개 세력 원정대를 한눈에 지휘합니다.',
  },
  {
    id: 'endgame-crossplay',
    pillLabel: '엔드 콘텐츠 · 3중 영구 저장',
    pillTone: 'default',
    title: '4대 시련 · 무한 임펠 다운 & 웹·PC·모바일 지원',
    description:
      '버스터 콜 생존전·무회복 지옥·랜덤 로그포스·무한 임펠 다운으로 육성한 덱을 시험하세요. WebGL(/play/)에서는 LocalStorage + IndexedDB + .json 백업 3중 영구 저장을 지원하며 v1.3.1 기존 세이브도 완벽 호환됩니다.',
  },
];

export const PORTAL_VIDEOS: PortalVideo[] = [
  {
    id: 'trailer-1080p',
    title: '원피스 : 위대한 항해 v1.4.0 공식 트레일러 (16:9 풀HD)',
    subtitle:
      '전 캐릭터 147명 자유 선택 · 25장 대칭 정통 덱사 · 100% 원작 컬러 만화 필살기 컷인 · Wave 5 마린포드 정상결전 완결',
    duration: '00:32',
    aspect: '16/9',
    tag: '대표 트레일러',
    localSrc: '',
    youtubeId: '0zSejeD7FTE',
    poster: './media/poster_opening.jpg',
    publishedAt: '2026. 12. 02.',
  },
  {
    id: 'v140-shorts-rtk147',
    title: '원피스 v1.4.0 쇼츠 ① — 등장인물 147명 전원 플레이! 전 세력 자유 출항',
    subtitle:
      '밀짚모자 일당 · 해군 3대장 · 칠무해 · 사황 · 초신성 · 조연 캐릭터까지 147명 전원 자유 선택 & 전용 25장 덱 실플레이 #Shorts',
    duration: '00:29',
    aspect: '9/16',
    tag: 'NEW · 전 147명 자유',
    localSrc: '',
    youtubeId: 'SIMxSjOccnw',
    poster: './media/poster_v140_rtk147.jpg',
    publishedAt: '2026. 12. 02.',
  },
  {
    id: 'v140-shorts-wave5',
    title: '원피스 v1.4.0 쇼츠 ② — Wave 5 마린포드 정상결전 & 3D2Y 제1부 완결',
    subtitle:
      '100% 원작 컬러 만화 여인섬 → 임펠 다운 → 마린포드 아카이누·센고쿠·가프 총력 보스전 · 3D2Y 46아크 완결 #Shorts',
    duration: '00:30',
    aspect: '9/16',
    tag: 'NEW · Wave 5 완결',
    localSrc: '',
    youtubeId: 'eFkalsH-Lco',
    poster: './media/poster_v140_wave5.jpg',
    publishedAt: '2026. 12. 02.',
  },
];

export const PORTAL_EDITIONS: PortalEdition[] = [
  {
    id: 'web-play',
    platformKey: 'web',
    platformLabel: 'Web Play',
    badge: 'INSTANT BROWSER',
    title: '웹에서 바로 플레이 (설치 불필요)',
    version: 'v2.0.0',
    sizeText: '브라우저 즉시 실행',
    summary:
      '별도 설치 없이 브라우저에서 즉시 플레이하는 WebGL 버전입니다. 경량 세이브(~200 KB/슬롯) + LocalStorage/IndexedDB 3중 영구 보호 및 .json 백업/복원을 지원합니다.',
    image: './media/shot_title.jpg',
    actionLabel: '▶ 웹에서 바로 플레이',
    actionHref: './play/',
    external: false,
    requirement: 'Chrome · Edge · Safari · Firefox',
  },
  {
    id: 'windows-exe',
    platformKey: 'windows',
    platformLabel: 'Windows EXE',
    badge: 'WINDOWS 64-BIT',
    title: 'Windows 원클릭 설치파일 (.exe)',
    version: 'v2.0.0',
    sizeText: '374 MB',
    summary:
      '압축을 풀 필요 없이 실행해 바로 설치·플레이할 수 있는 Windows x64 공식 설치파일입니다. 바탕화면 바로가기 자동 생성 및 기존 세이브 자동 유지.',
    image: './media/shot_battle_clash.jpg',
    actionLabel: '설치파일 (.exe) 받기',
    actionHref:
      'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
    downloadFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
    external: false,
    requirement: 'Windows 10 / 11 (x64)',
  },
  {
    id: 'macos-dmg',
    platformKey: 'macos',
    platformLabel: 'macOS DMG',
    badge: 'MACOS UNIVERSAL',
    title: 'macOS 설치용 패키지 (.dmg)',
    version: 'v2.0.0',
    sizeText: '403 MB',
    summary:
      'Unity 6 기반 단독 실행 앱번들(ONE PIECE GRAND VOYAGE.app)과 응용 프로그램 링크가 담긴 macOS용 디스크 이미지입니다.',
    image: './media/shot_port_plaza.jpg',
    actionLabel: 'DMG 받기',
    actionHref:
      'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
    downloadFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
    external: false,
    requirement: 'macOS 12+ (Apple Silicon / Intel)',
  },
  {
    id: 'android-apk',
    platformKey: 'android',
    platformLabel: 'Android APK',
    badge: 'ANDROID ARM64',
    title: 'Android 설치파일 (.apk)',
    version: 'v2.0.0',
    sizeText: '372 MB',
    summary:
      '스마트폰·태블릿용 64비트 ARM64 IL2CPP 네이티브 빌드입니다. 가로 화면 고정, 노치 SafeArea, 해도 2손가락 핀치 줌, 강화된 터치 버튼 및 뒤로가기 보호를 지원합니다.',
    image: './media/shot_sea_voyage.jpg',
    actionLabel: 'Android APK 받기',
    actionHref:
      'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
    downloadFilename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
    external: false,
    requirement: 'Android 8.0+ (ARM64)',
  },
];

export const PORTAL_PREVIEWS: PortalPreviewShot[] = [
  {
    id: 'battle-clash',
    title: 'v1.5.0 마린포드 정상결전 — 비겹침 마리타임 전투 UI',
    caption:
      '우측 적 카드와 콤보 패널 겹침 0px 제거, 보스 말풍선 분리, 전 7종 카드 프레임 통일과 15종 콤보 특수효과로 전략 배틀의 가독성과 깊이를 대폭 높였습니다.',
    image: './media/shot_battle_clash.jpg',
  },
  {
    id: 'char-select',
    title: '전 캐릭터 147명 자유 항해 선택 화면',
    caption:
      '딥 네이비-브라스 마리타임 테마 위에서 7개 세력 탭·실시간 검색·240×240 컬러 만화 초상화·25장 전용 덱 요약을 한눈에 보고 원하는 캐릭터로 출항합니다.',
    image: './media/shot_charselect.jpg',
  },
  {
    id: 'deck-builder',
    title: '단순·직관 순수 7카드 25장 덱 빌더 [D]',
    caption:
      '강공격 위주 폭딜 덱부터 약공격 콤보·광역 제압·고기·술 회복형까지 25장 비율을 취향대로 조합해 저장할 수 있습니다.',
    image: './media/shot_deck_builder.jpg',
  },
  {
    id: 'story-dialogue',
    title: '1~5부 원작 만화책 46아크 · 정상결전 1부 완결',
    caption:
      '후샤 마을 → 알라바스타 → 하늘섬·에니에스 로비 → 스릴러 바크·샤본디 제도 → 아마존 릴리·임펠 다운·마린포드 정상결전·3D2Y까지 원작 명대사와 컬러 만화 CG 101종을 수록했습니다.',
    image: './media/shot_story_dialogue.jpg',
  },
  {
    id: 'port-plaza',
    title: '항구 광장 & 7개 시설 — 마리타임 UI 전면 리디자인',
    caption:
      '브라스·네이비 9-슬라이스 프레임과 컴팩트 푯말·붉은 밀랍 인장 알림으로 픽셀 항구 전경 위에서 시장·보급·선술집·의뢰·조선소를 한눈에 드나듭니다.',
    image: './media/shot_port_plaza.jpg',
  },
  {
    id: 'port-tavern',
    title: '선술집 동료 영입 · 고기·술 카드 상점',
    caption:
      '동료를 만나거나 7일 주기·항구별 랜덤 한정 재고로 판매되는 「해적의 뼈 붙은 고기」「동료의 술」 카드를 구매해 덱에 편성합니다.',
    image: './media/shot_port_tavern.jpg',
  },
  {
    id: 'port-supplies',
    title: '7일 주기 보급 · 전투 휴대품 상점',
    caption:
      '식량·물·선원 보급과 함께 7일마다 재입고되는 특제 구급약·화약 폭탄·화염 다이얼·해루석 그물탄을 구비해 출항합니다.',
    image: './media/shot_port_supplies.jpg',
  },
  {
    id: 'sea-voyage',
    title: 'v2.0.0 THE LIVING SEA — 80%+ 와이드스크린 살아 숨 쉬는 바다',
    caption:
      '화면의 86%를 채우는 애니풍 살아 숨 쉬는 바다 위에서 흐르는 물결 카우스틱·난파선·소용돌이·녹 업 스트림·이동 함대·[Q][E][R] 액티브 스킬 독을 지휘하고, [V] 키로 나미 양피지 전략 월드 아틀라스 4모드로 즉시 전환합니다.',
    image: './media/shot_sea_voyage.jpg',
  },
  {
    id: 'challenge-mode',
    title: '엔드 콘텐츠 · 4대 시련 & 무한 임펠 다운',
    caption:
      '버스터 콜 생존전, 무회복 지옥, 랜덤 로그포스, 무한 임펠 다운까지 덱과 캐릭터 육성을 극한으로 시험할 수 있습니다.',
    image: './media/shot_challenge.jpg',
  },
  {
    id: 'title-screen',
    title: '원피스 : 위대한 항해 타이틀 & 뉴스쿠 공지',
    caption:
      '고잉 메리호 픽셀 키비주얼 위에서 스토리·자유 모드(전 147명)·챌린지·이어하기와 인게임 뉴스쿠 업데이트 알림을 바로 확인합니다.',
    image: './media/shot_title.jpg',
  },
];

export const PORTAL_RELEASES: PortalRelease[] = [
  {
    version: 'v2.0.0',
    date: '2026. 12. 16.',
    isLatest: true,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 374 MB / DMG 403 MB / APK 372 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v2.0.0/ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk',
      },
    ],
    highlights: [
      '80%+ 와이드스크린 애니풍 살아 숨 쉬는 바다 (Option A + C 하이브리드): 우측 고정 패널을 접이식 컨텍스트 드로어로 전환해 화면 86%를 개방하고, 2048×2048 애니풍 바다·물결 카우스틱·구름 그림자·해류 리본·보아 행콕 구사 해적단 유다 호(Perfume Yuda)를 추가했으며, [V] 키로 나미 양피지 전략 월드 아틀라스 4모드(항해도·세력도·교역도·탐험도) 전환 지원',
      '실시간 해상 엔티티 & 3선택 보물 드래프트 + 액티브 항해 스킬: 난파선·악마의 열매 잔해·소용돌이·녹 업 스트림·보급 통·해왕류 둥지·유령선·암시장 밀수선·조난 뗏목이 전 해역에 생성되며, [1] 전술 카드 / [2] 보물·열매 / [3] 보물지도(110~180 해리) 3선택 드래프트와 하단 [Q] 정찰·[E] 급가속/꾸 드 버스트·[R] 전술 카드/웨더 템포/비상 배급 액티브 스킬 독 도입',
      '가시적 현상금 추격전 · 동적 세력 전쟁 원정 · 외교 동맹 · 영토 경영: 해도에 직접 출현하는 추격 함대/네임드 라이벌 정찰·요격, 16개 세력 원정대 화살표, 항구 영토 수호/정복/해방·시장/조선소 투자·수비대/총독 임명 및 불가침·공동공격·입항허가 외교 동맹 신설',
      '악마의 열매 고유성 & 동료 선택창 + 전투 패기 충돌: 세계 유일 악마의 열매 규칙 및 항구 인터랙티브 동료 선택창(고요고요·눈눈·늪늪·배리어배리어·쿵쿵·숲숲 열매 고유 연계기 완비), 전투 RPS 예측/실행 100% 일치·패기 충돌 3선택 결단·가드 브레이크 연출 추가 (기존 v1.6.x~v1.3.1 세이브 자동 마이그레이션 완벽 호환)',
    ],
  },
  {
    version: 'v1.6.2',
    date: '2026. 12. 15.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 363 MB / DMG 392 MB / APK 361 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk',
      },
    ],
    highlights: [
      '직선 레드 라인 판정 정비: 지도에 그려진 세로 산맥(X≈500)에 맞춰 레드 라인 충돌 폭을 3칸(60u)으로 정밀화하고 사선 연장을 제거해 마린포드·샤본디·에니에스 로비·임펠 다운 및 노스/사우스 블루 연안 수역을 전면 복구 (이전 세이브 자동 수역 보정)',
      '전 147명 WASD·방향키 연안 슬라이드 조타 & 섬 재클릭 출항: 출항 직후 연안에 막히던 45명 캐릭터 조타 사각을 해소해 147/147 전원·95/95 섬 4방향 조타를 완성했으며, 선택한 섬을 다시 좌클릭하면 즉시 출항 (레드 라인 정면 충돌 시 관문 안내)',
      '본거지·우호 진영 입항 정상화: 도플라밍고(드레스로자), 모리아·호그백·압살롬(스릴러 바크), 해군 본부·세계정부·칠무해의 본거지 입항이 2일차 이후 잘못 차단되던 문제를 수정하고 기록지침 안내 문구를 정비',
      '나미의 양피지 고지도 & 95개 손그림 수채화 섬 그대로 유지 · 기존 v1.6.1 / v1.6.0 / v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환',
    ],
  },
  {
    version: 'v1.6.1',
    date: '2026. 12. 15.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 363 MB / DMG 391 MB / APK 361 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.1-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.1-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.1-Android.apk',
      },
    ],
    highlights: [
      '나미의 양피지 고지도 & 95개 손그림 수채화 섬 전면 리뉴얼: 2048×2048 마스터 월드맵·미니맵·6개 해역도·이스트 블루 해도를 앤티크 양피지 수채화 화풍으로 전면 교체 (95개 섬 100% 좌표 정합 · 입체 테라코타 레드 라인 · 리버스 마운틴 교차 수로 · 어인섬 해저 관문 · 캄 벨트 해왕류 삽화 · 황금 세피아 나침반 · 명조체 해역 워터마크)',
      '미개척 섬 깔끔 탐험 UI: 미개척 섬을 가리던 검정 ??? 박스와 ? 스티커를 완전히 제거해 손그림 섬 지형을 있는 그대로 감상하며, 커서를 올리거나 클릭할 때만 스포일러 없는 항로 안내 툴팁과 조준 링을 표시',
      '항해사 잉크 항로 & 선명한 양피지 리본 UI: 진홍-세피아 잉크 항로선, 선박 수면 그림자·물거품 항적, 2배 슈퍼샘플링 고대비 양피지 섬 명패, 95개 섬·해역명·말풍선 비겹침 스마트 배치, 전체 지도(1.0×) 클린 뷰 적용',
      '기존 v1.6.0 / v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환 (Windows · macOS · Android · WebGL)',
    ],
  },
  {
    version: 'v1.6.0',
    date: '2026. 12. 15.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 359 MB / DMG 387 MB / APK 356 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.0-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.0-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.6.0-Android.apk',
      },
    ],
    highlights: [
      '원작 한글 고증 전면 교정: 원피스 위키 & 대원씨아이 정발 기준으로 전 14개 런타임 JSON(13,128개 텍스트) 일괄 교정 — 센고쿠 「부처님」/「해군 원수」 분리, 누출 태그 1,220건 제거, 마르코 기술명·악마의 열매·6개 해역명·46아크 스토리·924건 소문·1,633건 선원 대사를 자연스러운 원작 문체로 개편',
      '마르코 및 전 147명 항해 이동 버그 완전 수정: 위대한 항로/신세계 지침 미보유 강제 출항 차단을 표류 경고로 전환하고 대각선 해안선 끼임·폭풍 항로 소실·해전 후 좌표 항로 증발 버그 제거 (전 147명×2개 시나리오 294개 시작점 & 95개 섬 17,860개 항로 쌍 자동 검증 100% 통과)',
      '세계 지도·해도·함선 22종 HD 리뉴얼: 22종 함선 HD 조선소 일러스트(1280×720) & 해상 전용 22종 투명 선박 스프라이트(모비 딕·고잉 메리호·사우전드 써니호·레드 포스·폴라 탱·해군 군함 등) 신설, 다층 수심·산호초·입체 레드 라인·캄 벨트·황동 나침반·물거품 항적·반투명 폭풍우 적용',
      '항해 조작성 강화: WASD/화살표 직접 조타, 섬 우클릭/더블클릭 즉시 출항, Frame-1 선박 중앙 스냅 및 세션 전환 말풍선 초기화 적용 · 기존 v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환',
    ],
  },
  {
    version: 'v1.5.0',
    date: '2026. 12. 14.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 328 MB / DMG 359 MB / APK 325 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.5.0-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.5.0-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.5.0-Android.apk',
      },
    ],
    highlights: [
      '세이브 안정성 대폭 강화: WebGL 슬롯 용량 1.2 MB→~200 KB 경량화 & 원자적 localStorage/IndexedDB 동기화, 데스크톱·Android 임시파일/.bak 원자적 교체 및 손상 JSON(해도 배열·셀 크기 포함) 엄격 차단',
      '전투·UI 전면 통일: 우측 적 카드↔콤보 패널 겹침 0px 완전 제거, 보스 말풍선 분리, 전 7종 카드 프레임 비율 통일, 항구 비겹침 전용 하단 토스트, 840×630 스토리 CG 확대, 전 화면 딥 네이비-브라스 마리타임 테마 통일',
      '교역·경제·진로 밸런스 대개편: 수량별 단계 매입·매각 단가 및 타 항구 원산지 명성 검증, 선술집 특훈 1일 경과·방문당 1회 제한, 간부 시작 자금·영지 보호세 정상화, 무소속 현상금 사냥꾼(free) 진로 & 자유 모드 해상 모험 개방',
      '전투·스토리 핵심 고증 & 버그 수정: 569종 콤보 15종 특수효과 실전 구현, 자연계 무장색·해루석·상성 개별 판정(광역 포함), 7개 1:1 결투 순수 솔로화, 40개 스토리 전투 아군 편성 반영, Wave 5 성장 곡선 및 강제 패배 무페널티, 전용 컷인 262종 100% 무결성 확보',
      '기존 v1.4.0 / v1.3.1 세이브 완벽 호환 (Windows / macOS / Android / WebGL)',
    ],
  },
  {
    version: 'v1.4.0',
    date: '2026. 12. 02.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 328 MB / DMG 321 MB / APK 325 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk',
      },
    ],
    highlights: [
      '전 캐릭터 147명 자유 선택 도입: 밀짚모자 일당 · 해군(가프/센고쿠/3대장) · 칠무해 · 사황 · 초신성 · 각 해역 조연 및 무소속 실력자까지 147명 전원 출항 가능 (세력 7탭 · 역할 필터 · 정렬 · 실시간 검색 · 랜덤 선택)',
      '전 15개 세력 개방 & 간부/선원 신분 출항 지원: 세력 동료 합류 요청 · 선술집 거병·독립 선언 · 전 캐릭터 25장 전용/아키타입 덱 & 569종 필살기 콤보 완비',
      '메인 스토리 Wave 5 [정상결전 사가 · 제1부 완결] 10아크 추가: 아마존 릴리(2) → 임펠 다운(3) → 마린포드 정상결전(4) → 루스카이나 3D2Y 제1부 에필로그(1)',
      '항구 UI 마리타임 전면 리디자인: 19종 커스텀 9-슬라이스 브라스·네이비 프레임, 통합 자원 리본, 컴팩트 항구 광장 푯말, 붉은 밀랍 인장 알림 및 7개 시설 내부 일관 테마 적용',
      '원작 디지털 컬러 만화 기반 Wave 5 스토리 CG 24종(총 101종) 및 신규 무장 초상화 23종(총 307종, 전 147명 100% 탑재)',
      '세이브 슬롯 주인공 초상화·이름·소속 표시 및 v1.3.1 기존 세이브 완벽 호환 (Windows / macOS / Android / WebGL)',
    ],
  },
  {
    version: 'v1.3.1',
    date: '2026. 12. 01.',
    isLatest: false,
    platform: '웹(WebGL) · Windows .exe · macOS .dmg · Android .apk',
    sizeText: 'EXE 301 MB / DMG 328 MB / APK 299 MB',
    downloads: [
      {
        label: 'Windows EXE',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe',
        primary: true,
      },
      {
        label: 'macOS DMG',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg',
      },
      {
        label: 'Android APK',
        href: 'https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk',
        filename: 'ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk',
      },
    ],
    highlights: [
      '25장 대칭 정통 덱사(Deck-Out) 전투 규칙 도입: 아군·적군 모두 25장 덱으로 싸우며 사용한 카드만 폐기, 미사용 패는 유지된 채 보충 · 덱과 손패가 0장이 되면 덱사 승패 판정',
      '1턴 한정 무료 첫 패 셔플([R], 덱 소모 0장) · 상단 2줄 실시간 내 덱/적 덱 현황 HUD · 잔여 5장 이하 경고 펄스 & 마지막 손패 경고 배너 · 결과 보고서 [덱 소진 승부] 연출 추가',
      '스토리 보스 33종 & 전위 60종 100% 원작 디지털 컬러 만화 PC-98 초상화 완성 (CP9·T본·파시피스타·디스코 등 11종 전면 교체) + 초반 전위 체력 밸런스 & 1부 고증 보완',
      '타이틀 화면 뉴스쿠(News Coo) 공지사항 · 버전별 업데이트 내역 게시판 & 새 버전 자동 알림 추가 (OS별 바로 받기 · 세이브 자동 유지)',
      '웹 브라우저 즉시 플레이(WebGL · IndexedDB/LocalStorage 3중 영구 저장 + .json 파일 백업/복원), Windows 원클릭 설치파일(.exe), Android ARM64(.apk, 핀치 줌·노치 SafeArea) 정식 지원',
    ],
  },
  {
    version: 'v1.3.0',
    date: '2026. 11. 26.',
    isLatest: false,
    platform: 'macOS · Windows (이전 아카이브)',
    sizeText: '이전 업데이트',
    downloads: [],
    highlights: [
      '순수 7카드(약·강·특·광역·방어 + 고기·술) 자유 비율 덱 & 전 캐릭터 고유 5태그 필살기 커맨드 체계 완성',
      '대항해시대풍 7일 주기 랜덤 한정 상점: 선술집 고기·술 카드(0~3장) 및 보급창 해루석 그물탄 등 항구별 희귀 재고 순환',
      '진영별 적대 거점 입항 제한 & 요새 강습 시스템: 해적은 해군 지부(쉘즈타운~뉴 마린포드) 강습으로 경험치·현상금(WANTED) 파밍, 해군·헌터는 해적 요새(아론파크~하치노스) 토벌로 명성·해군 전공·승진 획득 (제압 시 7일 주기 개방)',
      '1~4부(이스트 블루~알라바스타~하늘섬·워터세븐·에니에스 로비~스릴러 바크·샤본디 제도) 전 36개 아크 원작 만화책 고증 교정 및 진행 블로커 전면 해결',
    ],
  },
];

export const PORTAL_FAQS: PortalFaq[] = [
  {
    question: 'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',
    answer:
      '비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"</code>',
  },
  {
    question: 'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',
    answer:
      '비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다.',
  },
  {
    question: '웹 플레이(WebGL)에서 저장한 기록은 브라우저를 닫아도 유지되나요?',
    answer:
      '네! 저장 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되므로 탭이나 브라우저를 닫았다 열어도 그대로 이어하기가 가능합니다. 또한 인게임 저장/불러오기 창이나 웹 상단 바에서 <strong>⬇ 백업(.json) / ⬆ 복원(.json)</strong>을 누르면 파일로 보관하거나 다른 PC로 옮길 수도 있습니다.',
  },
  {
    question: 'Android에서 .apk 설치는 어떻게 하나요? 세이브 파일도 유지되나요?',
    answer:
      '다운로드한 <code>ONE-PIECE-GRAND-VOYAGE-v2.0.0-Android.apk</code>를 누른 뒤, 브라우저의 <strong>출처를 알 수 없는 앱 설치 허용</strong>을 켜고 설치하면 됩니다. 가로 화면·노치 SafeArea·2손가락 핀치 줌·터치 조작을 지원하며, 향후 새 버전 <code>.apk</code>를 덮어 설치해도 기존 세이브 파일이 그대로 유지됩니다.',
  },
  {
    question: '덱은 어떻게 짜고, 25장 덱사와 필살기는 어떻게 작동하나요?',
    answer:
      '전투 덱은 오직 7종(약·강·특·광역·방어 + 선술집에서 사 모으는 고기·술)의 비율을 25장 범위 내에서 원하는 대로 조합합니다. 아군과 적군 모두 25장 덱으로 싸우며, 1턴에는 <code>R</code> 키로 첫 패를 무료 셔플할 수 있습니다. 사용한 카드만 폐기되고 미사용 카드는 손패에 남으며, 덱과 손패가 모두 0장이 되면 덱사로 승패가 결정됩니다. 각 캐릭터의 5태그 커맨드 순서에 맞춰 카드를 배치하고 <code>Space</code>로 격돌하면 필살기와 컷인이 발동합니다.',
  },
  {
    question: '해적이나 해군으로 시작하면 적대 항구는 아예 못 들어가나요?',
    answer:
      '단순 입항은 거부되지만, 항구 봉쇄 화면에서 <strong>⚔ 요새 강습 개시!</strong>를 선택해 수비 사령관을 격파할 수 있습니다. 해적은 막대한 경험치와 현상금(WANTED)을, 해군·헌터는 명성과 해군 전공·승진 보상을 얻으며, 승리 후 이번 7일 주기 동안 해당 항구 시설을 자유롭게 이용할 수 있습니다.',
  },
  {
    question: '상업적 목적이나 수익 창출이 있는 프로젝트인가요?',
    answer:
      '아닙니다. 본 프로젝트는 원피스 원작과 대항해시대풍 전략 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다.',
  },
];
