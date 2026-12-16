import {
  PORTAL_EDITIONS,
  PORTAL_FAQS,
  PORTAL_META,
  PORTAL_PREVIEWS,
  PORTAL_RELEASES,
  PORTAL_SYSTEMS,
  PORTAL_VIDEOS,
  type PortalVideo,
} from './data/portalData';
import { mountFeedbackBoard } from './feedbackBoard';
import { ICONS } from './icons';
import { classifyDownloadEvent, initHumanPresenceTracker, trackHumanEvent } from './telemetry';
import {
  initOwnerStatsFlag,
  isOwnerStatsEnabled,
  renderOwnerStatsPanel,
  setOwnerStatsFlag,
} from './ownerStats';

type ThemeMode = 'dark' | 'light';
type PlatformFilter = 'all' | 'windows' | 'macos' | 'android' | 'web';

const THEME_KEY = 'opgv-portal-theme';

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'dark';
}

function buildYoutubeEmbedIframe(youtubeId: string, title: string, autoplay = false): string {
  const params = new URLSearchParams({
    rel: '0',
    playsinline: '1',
  });
  if (autoplay) params.set('autoplay', '1');
  return `<iframe src="https://www.youtube.com/embed/${youtubeId}?${params.toString()}" title="${title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}

function youtubeWatchUrl(video: PortalVideo): string {
  if (!video.youtubeId) return '';
  return video.aspect === '9/16'
    ? `https://www.youtube.com/shorts/${video.youtubeId}`
    : `https://youtu.be/${video.youtubeId}`;
}

function renderVideoPlayerHtml(video: PortalVideo): string {
  if (video.youtubeId) {
    return buildYoutubeEmbedIframe(video.youtubeId, video.title, false);
  }
  return `<video controls preload="metadata" poster="${video.poster}" src="${video.localSrc}"></video>`;
}

function editionIcon(key: string): string {
  if (key === 'web') return ICONS.globe(15);
  if (key === 'android') return ICONS.smartphone(15);
  if (key === 'windows' || key === 'macos') return ICONS.monitor(15);
  return ICONS.cube(15);
}

function detectPrimaryDownload(): { label: string; href: string; filename: string } {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/Android/i.test(ua)) {
    return {
      label: 'Android APK 받기',
      href: PORTAL_META.androidApkUrl,
      filename: PORTAL_META.androidApkFilename,
    };
  }
  if (/Windows|Win64|WOW64/i.test(ua)) {
    return {
      label: 'Windows EXE 받기',
      href: PORTAL_META.winExeUrl,
      filename: PORTAL_META.winExeFilename,
    };
  }
  return {
    label: 'macOS DMG 받기',
    href: PORTAL_META.dmgDirectUrl,
    filename: PORTAL_META.dmgFilename,
  };
}

function renderChipLink(
  label: string,
  href: string,
  opts: { downloadFilename?: string; external?: boolean; secondary?: boolean } = {},
): string {
  const cls = opts.secondary ? 'btn-chip btn-chip-secondary' : 'btn-chip';
  if (opts.downloadFilename) {
    return `<a class="${cls}" href="${href}" download="${opts.downloadFilename}">${ICONS.download(13)}<span>${label}</span></a>`;
  }
  const attrs = opts.external ? 'target="_blank" rel="noopener noreferrer"' : '';
  return `<a class="${cls}" href="${href}" ${attrs}><span>${label}</span>${ICONS.external(13)}</a>`;
}

function mount(): void {
  const root = document.getElementById('app');
  if (!root) return;

  let currentTheme: ThemeMode = loadInitialTheme();
  let activeVideoId = PORTAL_VIDEOS[0].id;
  let activeFilter: PlatformFilter = 'all';
  let activeLightboxIdx: number | null = null;
  let drawerOpen = false;
  let copiedCmd = false;
  const primaryDl = detectPrimaryDownload();

  document.documentElement.setAttribute('data-theme', currentTheme);

  root.innerHTML = `
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="원피스 : 위대한 항해 아이콘" />
        <span>${PORTAL_META.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <a class="mobile-hub-btn" href="https://darkrabbitkr-oss.github.io/" aria-label="Darkrabbit 메인 허브로 이동">
          ${ICONS.home(15)}
          <span>메인</span>
        </a>
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${currentTheme === 'dark' ? ICONS.sun(17) : ICONS.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${ICONS.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="hub-back-link" href="https://darkrabbitkr-oss.github.io/">
          ${ICONS.arrowLeft(14)}
          <span>Darkrabbit 메인 허브</span>
        </a>

        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="원피스 : 위대한 항해 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${PORTAL_META.shortTitle}</span>
            <span class="brand-tag">대항해 · 카드 콤보 RPG</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${ICONS.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${ICONS.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${ICONS.gamepad(17)}<span>조작 가이드</span></a>
          <a class="nav-link" href="#videos" data-nav="videos">${ICONS.film(17)}<span>영상관</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${ICONS.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${ICONS.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${ICONS.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${ICONS.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${ICONS.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${ICONS.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${currentTheme === 'dark' ? ICONS.moon(16) : ICONS.sun(16)}</span>
              <span id="theme-label-slot">${currentTheme === 'dark' ? '다크 그랜드라인' : '라이트 항해도'}</span>
            </span>
            <span class="pill tabular">${PORTAL_META.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <nav class="portal-hub-bar" aria-label="Darkrabbit 스튜디오 탐색">
          <div class="hub-bar-left">
            <a class="hub-home-link" href="https://darkrabbitkr-oss.github.io/">
              ${ICONS.arrowLeft(14)}
              <span>Darkrabbit 메인 허브</span>
            </a>
            <span class="hub-bar-sep" aria-hidden="true">/</span>
            <span class="hub-bar-current">${PORTAL_META.gameTitle}</span>
          </div>
          <div class="hub-bar-games">
            <a class="hub-game-tab" href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
            <span class="hub-game-tab is-active" aria-current="page">원피스 : 위대한 항해</span>
          </div>
        </nav>

        <section id="discover" class="page-section">
          <div class="hero-card">
            <img class="hero-bg-pixel" src="./media/bg_grand_voyage_hero.jpg" alt="고잉 메리호 위대한 항로 키비주얼" />
            <div class="hero-scrim"></div>
            <div class="hero-inner">
              <img class="hero-logo-img" src="./media/logo_onepiece_gv.png" alt="원피스 : 위대한 항해 로고" />
              <h1 class="hero-title">${PORTAL_META.heroHeadline}</h1>
              <p class="hero-copy">${PORTAL_META.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${PORTAL_META.webPlayUrl}">
                  ${ICONS.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <button class="btn-secondary" id="open-hero-trailer" type="button">
                  ${ICONS.film(15)}
                  <span>소개 영상 · 00:32</span>
                </button>
                <a class="btn-secondary" href="#controls">
                  ${ICONS.gamepad(16)}
                  <span>전투 · 조작 가이드</span>
                </a>
              </div>
            </div>
          </div>

          <div class="app-strip">
            <div class="app-strip-top">
              <div class="app-identity">
                <img class="app-icon-lg" src="./media/icon.png" alt="원피스 : 위대한 항해 아이콘" />
                <div class="app-title-stack">
                  <h2>${PORTAL_META.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${PORTAL_META.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>대항해시대풍 전략 RPG · 전 147명 플레이어블 · 25장 정통 덱사 · Wave 5 정상결전 완결</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${primaryDl.href}" download="${primaryDl.filename}">
                ${ICONS.download(16)}
                <span>${primaryDl.label}</span>
              </a>
            </div>

            <div class="specs-bar">
              <div class="spec-cell">
                <span class="spec-label">플레이어블 · 세력</span>
                <span class="spec-value tabular">전 147명 · 15개 세력 자유 선택</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">덱 · 필살기 체계</span>
                <span class="spec-value tabular">순수 7카드 25장 · 569종 콤보</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">원작 스토리 · 아트워크</span>
                <span class="spec-value tabular">제1부 46아크 · 컬러 CG 101종</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">지원 환경 · 세이브</span>
                <span class="spec-value">Win · Mac · APK · Web (3중 저장)</span>
              </div>
            </div>
          </div>
        </section>

        <section id="systems" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">핵심 시스템 · v2.0.0 THE LIVING SEA 주요 특징</h2>
              <p class="section-desc">80%+ 와이드스크린 애니풍 살아 숨 쉬는 바다, [V] 전략 월드 아틀라스 4모드, 실시간 해상 엔티티·3선택 보물 드래프트, [Q][E][R] 액티브 항해 스킬, 동적 세력 전쟁·외교 동맹, 악마의 열매 동료 선택창과 패기 충돌 전투까지 최신 v2.0.0 핵심 특징입니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${PORTAL_META.latestVersion} 패치 내역</span>${ICONS.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${PORTAL_SYSTEMS.map((sys) => {
              const pillCls =
                sys.pillTone === 'crimson'
                  ? 'pill pill-crimson'
                  : sys.pillTone === 'gold'
                    ? 'pill pill-gold'
                    : 'pill';
              return `
                <article class="ctrl-pillar-card">
                  <div class="ctrl-pillar-head">
                    <span class="${pillCls}">${sys.pillLabel}</span>
                    <h3>${sys.title}</h3>
                  </div>
                  <p>${sys.description}</p>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">전투 규칙 · 조작 가이드</h2>
              <p class="section-desc">단 7종류의 카드로 25장 대칭 덱을 자유롭게 구성하고, 1턴 무료 첫 패 셔플과 캐릭터별 5태그 콤보 커맨드로 승부합니다.</p>
            </div>
            <a class="btn-chip" href="${PORTAL_META.webPlayUrl}">
              <span>웹에서 바로 체험</span>${ICONS.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-guide-deck">
            <div class="ctrl-keycap-board" aria-label="핵심 카드 태그 및 단축키">
              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">기본 전투 5태그 + 서포트 (25장 자유 비율)</span>
                <div class="keycap-rows">
                  <div class="keycap-row">
                    <div class="keycap-unit is-gold">
                      <kbd>약</kbd>
                      <span>기력·속공</span>
                    </div>
                    <div class="keycap-unit is-crimson">
                      <kbd>강</kbd>
                      <span>단일 폭딜</span>
                    </div>
                    <div class="keycap-unit is-cobalt">
                      <kbd>특</kbd>
                      <span>유틸·해제</span>
                    </div>
                  </div>
                  <div class="keycap-row keycap-row-shift">
                    <div class="keycap-unit is-orange">
                      <kbd>광역</kbd>
                      <span>다수 제압</span>
                    </div>
                    <div class="keycap-unit is-emerald">
                      <kbd>방어</kbd>
                      <span>보호막·반격</span>
                    </div>
                    <div class="keycap-unit is-muted">
                      <kbd>고기·술</kbd>
                      <span>선술집 구매</span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">전투 · 항해 주요 단축키</span>
                <div class="arrow-cluster">
                  <div class="arrow-top">
                    <div class="keycap-unit is-arrow"><kbd>1~5</kbd><span>패 카드 슬롯</span></div>
                    <div class="keycap-unit is-arrow"><kbd>R</kbd><span>1턴 무료 셔플</span></div>
                  </div>
                  <div class="arrow-bottom">
                    <div class="keycap-unit is-arrow"><kbd>Space</kbd><span>일시정지·격돌</span></div>
                    <div class="keycap-unit is-arrow"><kbd>Tab</kbd><span>선봉 교대</span></div>
                    <div class="keycap-unit is-arrow"><kbd>D</kbd><span>덱 빌더</span></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="ctrl-pillar-grid">
              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill pill-gold">덱 빌딩 완전 자유화</span>
                  <h3>순수 7카드 25장 비율 조합</h3>
                </div>
                <p>이름 다른 수십 장을 모으는 대신 <strong>약·강·특·광역·방어 5기본 카드</strong>와 <strong>뼈 붙은 고기·동료의 술 2서포트</strong>만으로 25장 덱을 짭니다. 강타 위주 폭딜 덱부터 속공·방어·회복 중심 덱까지 자유롭게 구성하세요.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill pill-crimson">캐릭터별 고유 커맨드</span>
                  <h3>5태그 조합 필살기 · 합체 오의</h3>
                </div>
                <p>전 147명 무장이 고유 5태그 콤보(총 569종, 예: <code>강→강</code>, <code>약→약→강</code>, <code>약→약→특→광역→강</code>)를 가집니다. 순서를 맞춰 카드를 내면 전용 한글 컷인 필살기와 동료 합체 오의가 터집니다.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill">정통 대칭 덱사</span>
                  <h3>1턴 무료 셔플 · 미사용 패 유지</h3>
                </div>
                <p>아군·적군 모두 25장 덱으로 싸우며 1턴 한정 <kbd>R</kbd> 키로 첫 패를 덱 소모 없이 무료 셔플합니다. 사용한 카드만 폐기되고 안 쓴 패는 손에 남아 콤보 각을 설계할 수 있으며, 덱과 손패가 모두 0장이 되면 덱사 승패가 갈립니다.</p>
              </article>
            </div>

            <div class="ctrl-side-compare">
              <div class="ctrl-side-box is-offense">
                <div class="ctrl-side-title">
                  <span class="pill pill-gold">☠ 해적 · 원작 루트</span>
                  <strong>해군 요새 강습 · 현상금(WANTED) 상승</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>차단 거점 (6곳)</span><span>쉘즈타운 · 에니에스 · 임펠다운 · G-5 · 마린포드</span></li>
                  <li><span>강습 보상</span><span>대량 EXP · 현상금 급등 · 베리 · 해루석 그물탄</span></li>
                  <li><span>제압 효과</span><span>이번 7일 주기 동안 항구 시설 개방 및 재강습 파밍</span></li>
                  <li><span>세계경제신문</span><span>현상수배서 갱신 호외 &amp; 1억~30억 베리 이정표</span></li>
                </ul>
              </div>

              <div class="ctrl-side-box is-defense">
                <div class="ctrl-side-title">
                  <span class="pill pill-crimson">⚓ 해군 · 현상금 사냥꾼 루트</span>
                  <strong>해적 요새 토벌 · 명성 &amp; 계급 승진</strong>
                </div>
                <ul class="ctrl-kv-list">
                  <li><span>차단 거점 (6곳)</span><span>아론파크 · 스릴러바크 · 드레스로자 · 토트랜드 · 와노쿠니 · 하치노스</span></li>
                  <li><span>해군 거점 이용</span><span>해군 지부·본부 입항 및 보급·정비 자유 이용</span></li>
                  <li><span>토벌 보상</span><span>해군 명성 · 전공 누적 · 일등병→대장/원수 진급</span></li>
                  <li><span>재편성 주기</span><span>7일마다 수비대 재편성으로 반복 EXP 토벌 가능</span></li>
                </ul>
              </div>
            </div>

            <div class="ctrl-pad-footnote">
              <span><strong>단축키 &amp; 모바일 지원:</strong> 항해·항구 화면 <code>D</code> 덱 빌더 · <code>N</code> 세계경제신문/수배서 · 전투 중 <code>1~5</code> 손패 배치 · <code>R</code> 1턴 무료 셔플 · <code>E</code> 턴 넘기기 · <code>Space</code> 합 결산/일시정지 · <code>Tab</code> 선봉 교대 · 모바일 가로 화면 노치 SafeArea &amp; 2손가락 핀치 줌 지원</span>
            </div>
          </div>
        </section>

        <section id="videos" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">트레일러 · 개발 영상관</h2>
              <p class="section-desc">실제 인게임 플레이, 타이틀 BGM, 인게임 효과음만으로 편집한 트레일러와 쇼츠입니다.</p>
            </div>
          </div>

          <div class="theater-grid">
            <div class="theater-stage">
              <div class="theater-viewport" id="theater-viewport"></div>
              <div class="theater-caption">
                <div>
                  <div class="theater-caption-title" id="theater-title"></div>
                  <div class="theater-caption-sub" id="theater-sub"></div>
                </div>
                <div class="theater-caption-actions">
                  <span class="pill tabular" id="theater-badge"></span>
                  <a class="btn-chip btn-chip-secondary" id="theater-yt-link" href="#" target="_blank" rel="noopener" hidden>
                    <span>YouTube에서 보기</span>${ICONS.external(13)}
                  </a>
                </div>
              </div>
            </div>

            <div class="playlist-col" id="video-playlist"></div>
          </div>
        </section>

        <section id="editions" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">실행 환경별 배포</h2>
              <p class="section-desc">Windows, macOS, Android 설치 파일을 페이지 이동 없이 바로 내려받거나 웹 브라우저에서 즉시 실행하세요.</p>
            </div>
            <div class="filter-pills" id="edition-filters" role="group" aria-label="플랫폼 필터">
              <button class="filter-btn is-active" data-filter="all" type="button">전체 <span class="tabular">4</span></button>
              <button class="filter-btn" data-filter="windows" type="button">Windows</button>
              <button class="filter-btn" data-filter="macos" type="button">macOS</button>
              <button class="filter-btn" data-filter="android" type="button">Android</button>
              <button class="filter-btn" data-filter="web" type="button">Web</button>
            </div>
          </div>

          <div class="editions-grid" id="editions-grid"></div>
        </section>

        <section id="preview" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">인게임 스크린샷 미리보기</h2>
              <p class="section-desc">클릭하면 큰 화면으로 실게임 장면을 자세히 살펴볼 수 있습니다.</p>
            </div>
          </div>

          <div class="gallery-grid" id="preview-grid"></div>
        </section>

        <section id="downloads" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">다운로드 및 버전 내역</h2>
              <p class="section-desc">원하는 플랫폼 버튼을 누르면 즉시 파일이 다운로드되며, macOS 보안 해제 가이드를 함께 제공합니다.</p>
            </div>
          </div>

          <div class="owner-stats-panel" id="owner-stats-panel" hidden></div>

          <div class="releases-list" id="releases-list"></div>

          <div class="gatekeeper-box">
            <div>
              <div class="spec-label">macOS 최초 실행 시 보안 경고 해제 명령어</div>
              <div class="gatekeeper-code">${PORTAL_META.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${ICONS.copy(15)}</span>
              <span id="copy-label-slot">명령어 복사</span>
            </button>
          </div>

          <div class="faq-list" id="faq-list"></div>
        </section>

        <section id="board" class="page-section">
          <div id="feedback-board-root"></div>
        </section>

        <footer class="portal-footer">
          <div class="footer-legal-box" role="note" aria-label="비영리 팬게임 및 저작권 고지">
            <strong class="footer-legal-title">비영리 팬게임 · 원저작권자 권리 귀속 고지</strong>
            <p class="footer-legal-body">
              본 프로젝트는 비영리·비상업 개인 팬게임이며, 『원피스(ONE PIECE)』의 캐릭터·스토리·원작 만화 이미지·음원 등 모든 저작권 및 지식재산권은 원작자 오다 에이이치로(Eiichiro Oda), 출판사 슈에이샤(SHUEISHA), 후지 TV(Fuji TV), 도에이 애니메이션(Toei Animation) 및 각 원저작권자에게 귀속됩니다. (한국 정발: 대원씨아이) 원저작권자의 요청 시 즉시 배포를 중단·삭제합니다.
            </p>
            <p class="footer-legal-copy">${PORTAL_META.legalNotice}</p>
          </div>
          <div class="footer-bottom-row">
            <span>Darkrabbit Fan Game Archive · Non-Commercial Fan Project</span>
            <div class="footer-links-inline">
              <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
              <a href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
              <a href="#downloads">최신 빌드 ${PORTAL_META.latestVersion}</a>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="trailer-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-trailer-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="modal-trailer-title">원피스 : 위대한 항해 공식 소개 영상 · 00:32</span>
          <button class="modal-close" id="close-trailer-modal" type="button" aria-label="영상 닫기">${ICONS.close(18)}</button>
        </div>
        <div class="modal-video-wrap" id="modal-video-wrap"></div>
      </div>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${ICONS.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_battle_clash.jpg" alt="1인칭 카드 콤보 배틀" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${ICONS.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${ICONS.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  function renderTheater(): void {
    const vid = PORTAL_VIDEOS.find((v) => v.id === activeVideoId) || PORTAL_VIDEOS[0];
    const vp = document.getElementById('theater-viewport');
    const titleEl = document.getElementById('theater-title');
    const subEl = document.getElementById('theater-sub');
    const badgeEl = document.getElementById('theater-badge');
    const ytLink = document.getElementById('theater-yt-link') as HTMLAnchorElement | null;
    const listEl = document.getElementById('video-playlist');
    if (!vp || !titleEl || !subEl || !badgeEl || !listEl) return;

    vp.classList.toggle('is-vertical', vid.aspect === '9/16' && !vid.youtubeId);
    vp.innerHTML = renderVideoPlayerHtml(vid);
    titleEl.textContent = vid.title;
    subEl.textContent = vid.subtitle;
    badgeEl.textContent = `${vid.aspect} · ${vid.duration}`;
    if (ytLink) {
      if (vid.youtubeId) {
        ytLink.href = youtubeWatchUrl(vid);
        ytLink.hidden = false;
      } else {
        ytLink.hidden = true;
      }
    }

    listEl.innerHTML =
      PORTAL_VIDEOS.map(
        (item) => `
      <button class="video-item ${item.id === vid.id ? 'is-selected' : ''}" data-video-id="${item.id}" type="button">
        <div class="video-thumb-wrap">
          <img src="${item.poster}" alt="${item.title}" />
          <span class="video-dur-badge tabular">${item.duration}</span>
        </div>
        <div class="video-item-meta">
          <h3>${item.title}</h3>
          <p>${item.subtitle}</p>
        </div>
      </button>
    `,
      ).join('') +
      `
      <div class="playlist-note">
        <strong>개발 영상 업데이트:</strong> 실플레이 트레일러와 주요 기능 쇼츠, 향후 신세계(2부) 확장 프리뷰가 순차적으로 추가됩니다.
      </div>
    `;

    listEl.querySelectorAll<HTMLButtonElement>('[data-video-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextId = btn.dataset.videoId;
        if (nextId && nextId !== activeVideoId) {
          activeVideoId = nextId;
          renderTheater();
        }
      });
    });
  }

  function renderEditions(): void {
    const grid = document.getElementById('editions-grid');
    if (!grid) return;
    const rows =
      activeFilter === 'all'
        ? PORTAL_EDITIONS
        : PORTAL_EDITIONS.filter((e) => e.platformKey === activeFilter);

    grid.innerHTML = rows
      .map(
        (ed) => `
      <article class="edition-card">
        <div class="edition-media">
          <img src="${ed.image}" alt="${ed.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${editionIcon(ed.platformKey)}<span>${ed.platformLabel} · ${ed.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${ed.title}</h3>
          <p>${ed.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${ed.requirement} · ${ed.sizeText}</span>
            <div class="edition-actions">
              ${renderChipLink(ed.actionLabel, ed.actionHref, {
                downloadFilename: ed.downloadFilename,
                external: ed.external,
              })}
              ${
                ed.secondaryAction
                  ? renderChipLink(ed.secondaryAction.label, ed.secondaryAction.href, {
                      downloadFilename: ed.secondaryAction.downloadFilename,
                      external: ed.secondaryAction.external,
                      secondary: true,
                    })
                  : ''
              }
            </div>
          </div>
        </div>
      </article>
    `,
      )
      .join('');
  }

  function renderGallery(): void {
    const grid = document.getElementById('preview-grid');
    if (!grid) return;
    grid.innerHTML = PORTAL_PREVIEWS.map(
      (shot, idx) => `
      <button class="shot-card" type="button" data-shot-idx="${idx}">
        <div class="shot-thumb">
          <img src="${shot.image}" alt="${shot.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${shot.title}</h3>
          <p>${shot.caption}</p>
        </div>
      </button>
    `,
    ).join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-shot-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.shotIdx ?? '0');
        openLightbox(i);
      });
    });
  }

  function renderReleasesAndFaq(): void {
    const relEl = document.getElementById('releases-list');
    const faqEl = document.getElementById('faq-list');
    if (relEl && PORTAL_RELEASES.length > 0) {
      const latest = PORTAL_RELEASES[0];
      const past = PORTAL_RELEASES.slice(1);
      relEl.innerHTML = `
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${latest.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${latest.platform} · ${latest.sizeText} · ${latest.date}</span>
            </div>
            <div class="release-downloads">
              ${latest.downloads
                .map((dl) =>
                  renderChipLink(dl.label, dl.href, {
                    downloadFilename: dl.filename,
                    secondary: !dl.primary,
                  }),
                )
                .join('')}
            </div>
          </div>
          <ul class="release-notes">
            ${latest.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>
        </article>
        ${
          past.length > 0
            ? `
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${past.length}개 버전)</span>
              ${ICONS.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${past
                .map(
                  (rel) => `
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${rel.version}</span>
                    <span class="release-sub tabular">${rel.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${rel.highlights.map((h) => `<li>${h}</li>`).join('')}
                  </ul>
                </article>
              `,
                )
                .join('')}
            </div>
          </details>
        `
            : ''
        }
      `;
    }
    if (faqEl) {
      faqEl.innerHTML = PORTAL_FAQS.map(
        (fq, i) => `
        <details class="faq-item" ${i === 0 ? 'open' : ''}>
          <summary>
            <span>${fq.question}</span>
            ${ICONS.chevronDown(16)}
          </summary>
          <div class="faq-body">${fq.answer}</div>
        </details>
      `,
      ).join('');
    }
  }

  function applyTheme(next: ThemeMode): void {
    currentTheme = next;
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // ignore
    }
    const iconSlot = document.getElementById('theme-icon-slot');
    const labelSlot = document.getElementById('theme-label-slot');
    const mobTheme = document.getElementById('mobile-theme-btn');
    if (iconSlot) iconSlot.innerHTML = next === 'dark' ? ICONS.moon(16) : ICONS.sun(16);
    if (labelSlot) labelSlot.textContent = next === 'dark' ? '다크 그랜드라인' : '라이트 항해도';
    if (mobTheme) mobTheme.innerHTML = next === 'dark' ? ICONS.sun(17) : ICONS.moon(17);
  }

  function openTrailerModal(): void {
    const modal = document.getElementById('trailer-modal');
    const wrap = document.getElementById('modal-video-wrap');
    if (!modal || !wrap) return;
    const heroVid = PORTAL_VIDEOS[0];
    if (heroVid.youtubeId) {
      wrap.innerHTML = buildYoutubeEmbedIframe(heroVid.youtubeId, heroVid.title, true);
    } else {
      wrap.innerHTML = `<video controls autoplay playsinline src="${heroVid.localSrc}" poster="${heroVid.poster}"></video>`;
    }
    modal.hidden = false;
  }

  function closeTrailerModal(): void {
    const modal = document.getElementById('trailer-modal');
    const wrap = document.getElementById('modal-video-wrap');
    if (!modal || !wrap) return;
    modal.hidden = true;
    wrap.innerHTML = '';
  }

  function openLightbox(idx: number): void {
    const modal = document.getElementById('lightbox-modal');
    const imgEl = document.getElementById('lightbox-img') as HTMLImageElement | null;
    const capTitle = document.getElementById('lightbox-cap-title');
    const capDesc = document.getElementById('lightbox-cap-desc');
    const barTitle = document.getElementById('lightbox-title');
    if (!modal || !imgEl || !capTitle || !capDesc || !barTitle) return;

    const total = PORTAL_PREVIEWS.length;
    const safeIdx = ((idx % total) + total) % total;
    activeLightboxIdx = safeIdx;
    const shot = PORTAL_PREVIEWS[safeIdx];
    imgEl.src = shot.image;
    imgEl.alt = shot.title;
    barTitle.textContent = `${safeIdx + 1} / ${total} · ${shot.title}`;
    capTitle.textContent = shot.title;
    capDesc.textContent = shot.caption;
    modal.hidden = false;
  }

  function closeLightbox(): void {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.hidden = true;
    activeLightboxIdx = null;
  }

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
  document.getElementById('mobile-theme-btn')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  const sidebar = document.getElementById('portal-sidebar');
  document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    drawerOpen = !drawerOpen;
    sidebar?.classList.toggle('is-open', drawerOpen);
  });
  document.querySelectorAll('#sidebar-nav .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      drawerOpen = false;
      sidebar?.classList.remove('is-open');
    });
  });

  document.getElementById('open-hero-trailer')?.addEventListener('click', openTrailerModal);
  document.getElementById('close-trailer-modal')?.addEventListener('click', closeTrailerModal);
  document.getElementById('trailer-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeTrailerModal();
  });

  document.getElementById('close-lightbox-modal')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    if (activeLightboxIdx !== null) openLightbox(activeLightboxIdx - 1);
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    if (activeLightboxIdx !== null) openLightbox(activeLightboxIdx + 1);
  });

  document.addEventListener('keydown', (e) => {
    if (e.altKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
      e.preventDefault();
      toggleOwnerStats();
      return;
    }
    if (e.key === 'Escape') {
      closeTrailerModal();
      closeLightbox();
    } else if (activeLightboxIdx !== null && e.key === 'ArrowLeft') {
      openLightbox(activeLightboxIdx - 1);
    } else if (activeLightboxIdx !== null && e.key === 'ArrowRight') {
      openLightbox(activeLightboxIdx + 1);
    }
  });

  document.querySelectorAll<HTMLButtonElement>('#edition-filters .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = (btn.dataset.filter ?? 'all') as PlatformFilter;
      activeFilter = f;
      document.querySelectorAll('#edition-filters .filter-btn').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
      renderEditions();
    });
  });

  document.getElementById('copy-gatekeeper-btn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PORTAL_META.gatekeeperCmd);
      copiedCmd = true;
      const ic = document.getElementById('copy-icon-slot');
      const lbl = document.getElementById('copy-label-slot');
      if (ic) ic.innerHTML = ICONS.check(15);
      if (lbl) lbl.textContent = '복사 완료';
      setTimeout(() => {
        if (!copiedCmd) return;
        copiedCmd = false;
        if (ic) ic.innerHTML = ICONS.copy(15);
        if (lbl) lbl.textContent = '명령어 복사';
      }, 2000);
    } catch {
      // ignore clipboard block
    }
  });

  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('#sidebar-nav .nav-link')];
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
        }
      }
    },
    { rootMargin: '-22% 0px -65% 0px', threshold: 0.05 },
  );
  ['discover', 'systems', 'controls', 'videos', 'editions', 'preview', 'downloads', 'board'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });

  const ownerPanelEl = document.getElementById('owner-stats-panel');
  const ownerPillEl = document.getElementById('owner-total-pill');

  function hideOwnerStats(): void {
    setOwnerStatsFlag(false);
    if (ownerPanelEl) {
      ownerPanelEl.hidden = true;
      ownerPanelEl.innerHTML = '';
    }
    if (ownerPillEl) {
      ownerPillEl.hidden = true;
      ownerPillEl.textContent = '';
    }
  }

  function showOwnerStats(force = false): void {
    if (!ownerPanelEl) return;
    setOwnerStatsFlag(true);
    void renderOwnerStatsPanel(ownerPanelEl, ownerPillEl, hideOwnerStats, force);
  }

  function toggleOwnerStats(): void {
    if (isOwnerStatsEnabled()) {
      hideOwnerStats();
    } else {
      showOwnerStats(true);
    }
  }

  renderTheater();
  renderEditions();
  renderGallery();
  renderReleasesAndFaq();

  const boardRoot = document.getElementById('feedback-board-root');
  if (boardRoot) {
    mountFeedbackBoard(boardRoot, PORTAL_META.latestVersion);
  }

  if (initOwnerStatsFlag()) {
    showOwnerStats(false);
  }

  // Real-human-only download click tracking (bots and owner browser auto-excluded)
  initHumanPresenceTracker();
  document.addEventListener('click', (ev) => {
    if (!ev.isTrusted) return;
    const target = ev.target instanceof Element ? ev.target.closest('a[href]') : null;
    if (!target) return;
    const href = target.getAttribute('href') || '';
    const dlEv = classifyDownloadEvent(href);
    if (dlEv) {
      trackHumanEvent(dlEv, PORTAL_META.latestVersion, 'portal', ev);
    }
  });
}

mount();
