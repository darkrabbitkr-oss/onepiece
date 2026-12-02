import { ICONS } from './icons';
import { TELEMETRY_ENDPOINT } from './telemetry';

export const OWNER_STATS_KEY = 'dr-owner-stats';
const OWNER_READ_KEY_STORAGE = 'dr-opgv-owner-read-key-v1';
const OWNER_STATS_CACHE_KEY = 'dr-opgv-dl-cache-v3';
const HUMAN_STATS_CACHE_KEY = 'dr-opgv-human-cache-v1';
const CACHE_TTL_MS = 30_000;
const RELEASES_API_URL = 'https://api.github.com/repos/darkrabbitkr-oss/onepiece/releases?per_page=30';

export interface OwnerAssetCount {
  label: string;
  name: string;
  count: number;
  humanCount: number;
}

export interface OwnerReleaseStats {
  tag: string;
  publishedAt: string;
  total: number;
  humanTotal: number;
  botTotal: number;
  assets: OwnerAssetCount[];
}

export interface OwnerDownloadStats {
  total: number;
  humanTotal: number;
  botTotal: number;
  byPlatform: {
    winExe: number;
    macDmg: number;
    androidApk: number;
    other: number;
  };
  humanByPlatform: {
    winExe: number;
    macDmg: number;
    androidApk: number;
    other: number;
  };
  releases: OwnerReleaseStats[];
  fetchedAt: number;
}

export interface HumanTelemetryCounts {
  total: number;
  webPlay: number;
  downloads: number;
  dlWinExe: number;
  dlMacDmg: number;
  dlAndroidApk: number;
  appLaunch: number;
  appWin: number;
  appMac: number;
  appAndroid: number;
}

export interface HumanDailyBucket {
  date: string;
  webPlayUsers: number;
  downloadUsers: number;
  appLaunchUsers: number;
  webPlayRuns: number;
  downloads: number;
  appLaunches: number;
  totalEvents: number;
}

export interface HumanTelemetryStats {
  ok: boolean;
  error?: string;
  updatedAt: string;
  sheetUrl?: string;
  uniqueHumans: HumanTelemetryCounts;
  totalEvents: HumanTelemetryCounts;
  today: HumanDailyBucket;
  last7Days: HumanDailyBucket[];
  recentEvents: Array<{ ts: string; ev: string; uid: string; ver: string; src: string }>;
  fetchedAt: number;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function classifyAssetLabel(name: string): string {
  const lower = name.toLowerCase();
  if (lower.endsWith('.exe')) return 'Win 설치파일 (.exe)';
  if (lower.endsWith('.dmg')) return 'macOS (.dmg)';
  if (lower.endsWith('.apk')) return 'Android (.apk)';
  if (lower.endsWith('.zip')) return 'Win 포터블 (.zip)';
  return name;
}

function eventLabelKo(ev: string): string {
  switch (ev) {
    case 'web_play':
      return '웹 플레이';
    case 'dl_win_exe':
      return '다운 · Win(.exe)';
    case 'dl_mac_dmg':
      return '다운 · macOS(.dmg)';
    case 'dl_android_apk':
      return '다운 · Android(.apk)';
    case 'app_launch_win':
      return '앱 실행 · Win';
    case 'app_launch_mac':
      return '앱 실행 · macOS';
    case 'app_launch_android':
      return '앱 실행 · Android';
    default:
      return ev;
  }
}

export function getOwnerReadKey(): string {
  try {
    return window.localStorage.getItem(OWNER_READ_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function setOwnerReadKey(key: string): void {
  try {
    const clean = key.trim();
    if (clean) window.localStorage.setItem(OWNER_READ_KEY_STORAGE, clean);
    else window.localStorage.removeItem(OWNER_READ_KEY_STORAGE);
    sessionStorage.removeItem(HUMAN_STATS_CACHE_KEY);
  } catch {
    // ignore storage failures
  }
}

export function initOwnerStatsFlag(): boolean {
  try {
    const url = new URL(window.location.href);
    const param = url.searchParams.get('stats');
    const keyParam = url.searchParams.get('key');
    let mutated = false;
    if (keyParam && keyParam.trim().length >= 8) {
      setOwnerReadKey(keyParam.trim());
      url.searchParams.delete('key');
      mutated = true;
    }
    if (param === '1' || param === 'true') {
      localStorage.setItem(OWNER_STATS_KEY, '1');
      url.searchParams.delete('stats');
      mutated = true;
    } else if (param === '0' || param === 'false') {
      localStorage.removeItem(OWNER_STATS_KEY);
      url.searchParams.delete('stats');
      mutated = true;
    }
    if (mutated) {
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    return localStorage.getItem(OWNER_STATS_KEY) === '1';
  } catch {
    return false;
  }
}

export function setOwnerStatsFlag(enabled: boolean): void {
  try {
    if (enabled) localStorage.setItem(OWNER_STATS_KEY, '1');
    else localStorage.removeItem(OWNER_STATS_KEY);
  } catch {
    // ignore
  }
}

export function isOwnerStatsEnabled(): boolean {
  try {
    return localStorage.getItem(OWNER_STATS_KEY) === '1';
  } catch {
    return false;
  }
}

async function fetchHumanTelemetryStats(ownerKey: string, force = false): Promise<HumanTelemetryStats | null> {
  if (!ownerKey) return null;
  if (!force) {
    try {
      const raw = sessionStorage.getItem(HUMAN_STATS_CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as HumanTelemetryStats;
        if (cached && cached.ok && Date.now() - cached.fetchedAt < CACHE_TTL_MS) return cached;
      }
    } catch {
      // ignore invalid cache
    }
  }

  const url = `${TELEMETRY_ENDPOINT}?a=stats&key=${encodeURIComponent(ownerKey)}&t=${Date.now()}`;
  const res = await fetch(url, { method: 'GET', cache: 'no-store' });
  if (!res.ok) throw new Error(`Apps Script HTTP ${res.status}`);
  const data = (await res.json()) as HumanTelemetryStats;
  data.fetchedAt = Date.now();
  if (data.ok) {
    try {
      sessionStorage.setItem(HUMAN_STATS_CACHE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }
  return data;
}

export async function fetchReleaseDownloadStats(force = false): Promise<OwnerDownloadStats> {
  if (!force) {
    try {
      const raw = sessionStorage.getItem(OWNER_STATS_CACHE_KEY);
      if (raw) {
        const cached = JSON.parse(raw) as OwnerDownloadStats;
        if (cached && typeof cached.fetchedAt === 'number' && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
          return cached;
        }
      }
    } catch {
      // ignore
    }
  }

  const res = await fetch(RELEASES_API_URL, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
  const json = (await res.json()) as Array<{
    tag_name?: string;
    published_at?: string;
    assets?: Array<{ name?: string; download_count?: number }>;
  }>;

  const byPlatform = { winExe: 0, macDmg: 0, androidApk: 0, other: 0 };
  const humanByPlatform = { winExe: 0, macDmg: 0, androidApk: 0, other: 0 };
  let total = 0;
  let humanTotal = 0;
  let botTotal = 0;

  const releases: OwnerReleaseStats[] = (Array.isArray(json) ? json : []).map((rel) => {
    const tag = String(rel.tag_name ?? '');
    const publishedAt = rel.published_at ? rel.published_at.slice(0, 10) : '';
    const rawAssets = Array.isArray(rel.assets) ? rel.assets : [];
    const rawCounts = rawAssets.map((a) => Number(a.download_count ?? 0) || 0);
    const botSweep = rawCounts.length >= 2 ? Math.min(...rawCounts) : 0;

    let relTotal = 0;
    let relHuman = 0;
    let relBot = 0;

    const assets: OwnerAssetCount[] = rawAssets.map((asset) => {
      const name = String(asset.name ?? '');
      const count = Number(asset.download_count ?? 0) || 0;
      const hCount = Math.max(0, count - botSweep);
      const bCount = count - hCount;
      relTotal += count;
      relHuman += hCount;
      relBot += bCount;
      total += count;
      humanTotal += hCount;
      botTotal += bCount;

      const lower = name.toLowerCase();
      if (lower.endsWith('.exe')) {
        byPlatform.winExe += count;
        humanByPlatform.winExe += hCount;
      } else if (lower.endsWith('.dmg')) {
        byPlatform.macDmg += count;
        humanByPlatform.macDmg += hCount;
      } else if (lower.endsWith('.apk')) {
        byPlatform.androidApk += count;
        humanByPlatform.androidApk += hCount;
      } else {
        byPlatform.other += count;
        humanByPlatform.other += hCount;
      }
      return { label: classifyAssetLabel(name), name, count, humanCount: hCount };
    });

    return { tag, publishedAt, total: relTotal, humanTotal: relHuman, botTotal: relBot, assets };
  });

  const stats: OwnerDownloadStats = {
    total,
    humanTotal,
    botTotal,
    byPlatform,
    humanByPlatform,
    releases,
    fetchedAt: Date.now(),
  };

  try {
    sessionStorage.setItem(OWNER_STATS_CACHE_KEY, JSON.stringify(stats));
  } catch {
    // ignore
  }
  return stats;
}

function formatTime(ts: number): string {
  try {
    return new Date(ts).toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  } catch {
    return '';
  }
}

export async function renderOwnerStatsPanel(
  container: HTMLElement,
  pillSlot: HTMLElement | null,
  onHide: () => void,
  force = false,
): Promise<void> {
  container.hidden = false;
  container.innerHTML = `
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 비공개 뷰</span>
        <h3 class="owner-stats-title">실유저 전용 웹 실행 · 다운로드 · 앱 실행 현황</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    <p class="owner-stats-status">비공개 Google 시트 실유저 집계 및 GitHub 릴리스 통계를 불러오는 중...</p>
  `;
  container.querySelector('#owner-stats-hide')?.addEventListener('click', onHide);

  const ownerKey = getOwnerReadKey();
  let ghStats: OwnerDownloadStats | null = null;
  let humanStats: HumanTelemetryStats | null = null;
  let humanErr = '';

  const [ghRes, huRes] = await Promise.allSettled([
    fetchReleaseDownloadStats(force),
    ownerKey ? fetchHumanTelemetryStats(ownerKey, force) : Promise.resolve(null),
  ]);

  if (ghRes.status === 'fulfilled') ghStats = ghRes.value;
  if (huRes.status === 'fulfilled') {
    humanStats = huRes.value;
    if (humanStats && !humanStats.ok) {
      humanErr = humanStats.error === 'unauthorized' ? '비밀키가 일치하지 않습니다.' : (humanStats.error || '조회 실패');
      humanStats = null;
    }
  } else {
    humanErr = huRes.reason instanceof Error ? huRes.reason.message : '요청 실패';
  }

  if (!isOwnerStatsEnabled()) return;

  if (pillSlot) {
    if (humanStats && humanStats.ok) {
      pillSlot.textContent = `실유저 ${humanStats.uniqueHumans.total.toLocaleString('ko-KR')}명 (웹 ${humanStats.uniqueHumans.webPlay} · 다운 ${humanStats.uniqueHumans.downloads})`;
      pillSlot.hidden = false;
    } else if (ghStats) {
      pillSlot.textContent = `추정 실유저 다운 ${ghStats.humanTotal.toLocaleString('ko-KR')}회`;
      pillSlot.hidden = false;
    }
  }

  const humanBlock = humanStats && humanStats.ok
    ? `
      <div class="owner-human-section">
        <div class="owner-subhead">
          <strong>★ 실제 사람 전용 집계 (봇·헤드리스·본인 브라우저 제외)</strong>
          <span class="owner-stats-meta">갱신 ${escapeHtml(humanStats.updatedAt)}${
            humanStats.sheetUrl
              ? ` · <a href="${escapeHtml(humanStats.sheetUrl)}" target="_blank" rel="noopener noreferrer">비공개 Google 시트 열기 ↗</a>`
              : ''
          }</span>
        </div>

        <div class="owner-kpi-grid">
          <div class="owner-kpi-cell owner-kpi-total">
            <span class="spec-label">전체 실유저 (고유)</span>
            <strong class="owner-kpi-val tabular">${humanStats.uniqueHumans.total.toLocaleString('ko-KR')}명</strong>
            <span class="owner-kpi-sub tabular">누적 ${humanStats.totalEvents.total.toLocaleString('ko-KR')}회</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">웹 바로 플레이</span>
            <strong class="owner-kpi-val tabular">${humanStats.uniqueHumans.webPlay.toLocaleString('ko-KR')}명</strong>
            <span class="owner-kpi-sub tabular">${humanStats.totalEvents.webPlay}회 · 오늘 ${humanStats.today.webPlayUsers}명</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">설치파일 다운로드</span>
            <strong class="owner-kpi-val tabular">${humanStats.uniqueHumans.downloads.toLocaleString('ko-KR')}명</strong>
            <span class="owner-kpi-sub tabular">Win ${humanStats.uniqueHumans.dlWinExe} · Mac ${humanStats.uniqueHumans.dlMacDmg} · And ${humanStats.uniqueHumans.dlAndroidApk}</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">설치앱 실제 실행</span>
            <strong class="owner-kpi-val tabular">${humanStats.uniqueHumans.appLaunch.toLocaleString('ko-KR')}명</strong>
            <span class="owner-kpi-sub tabular">Win ${humanStats.uniqueHumans.appWin} · Mac ${humanStats.uniqueHumans.appMac} · And ${humanStats.uniqueHumans.appAndroid}</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">오늘 (${escapeHtml(humanStats.today.date.slice(5))})</span>
            <strong class="owner-kpi-val tabular">${(humanStats.today.webPlayUsers + humanStats.today.downloadUsers + humanStats.today.appLaunchUsers).toLocaleString('ko-KR')}명</strong>
            <span class="owner-kpi-sub tabular">웹 ${humanStats.today.webPlayUsers} · 다운 ${humanStats.today.downloadUsers} · 앱 ${humanStats.today.appLaunchUsers}</span>
          </div>
        </div>

        <div class="owner-daily-table-wrap">
          <table class="owner-daily-table tabular">
            <thead>
              <tr>
                <th>최근 7일 (KST)</th>
                <th>웹 플레이 (명/회)</th>
                <th>다운로드 (명/회)</th>
                <th>설치앱 실행 (명/회)</th>
              </tr>
            </thead>
            <tbody>
              ${humanStats.last7Days
                .slice()
                .reverse()
                .map(
                  (d) => `
                <tr>
                  <td>${escapeHtml(d.date)}</td>
                  <td><b>${d.webPlayUsers}</b>명 / ${d.webPlayRuns}회</td>
                  <td><b>${d.downloadUsers}</b>명 / ${d.downloads}회</td>
                  <td><b>${d.appLaunchUsers}</b>명 / ${d.appLaunches}회</td>
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>
        </div>

        ${
          humanStats.recentEvents.length > 0
            ? `<div class="owner-recent-list">
                <span class="spec-label">최근 실유저 이벤트</span>
                <div class="owner-rel-chips">
                  ${humanStats.recentEvents
                    .slice(0, 8)
                    .map(
                      (r) =>
                        `<span class="owner-asset-chip tabular">${escapeHtml(r.ts.slice(5, 16))} · <b>${escapeHtml(eventLabelKo(r.ev))}</b> (${escapeHtml(r.uid)})</span>`,
                    )
                    .join('')}
                </div>
              </div>`
            : ''
        }
      </div>
    `
    : `
      <div class="owner-key-gate">
        <div>
          <strong>🔒 본인 전용 실유저 시트 연결</strong>
          <p class="owner-stats-meta">${
            humanErr
              ? `오류: ${escapeHtml(humanErr)} — 발급된 비밀키를 다시 입력해 주세요.`
              : '비밀키를 한 번만 입력하면 이 브라우저에 저장되어 웹 플레이·다운로드·앱 실행 실유저 숫자를 바로 확인할 수 있습니다.'
          }</p>
        </div>
        <form class="owner-key-form" id="owner-key-form">
          <input class="owner-key-input" id="owner-key-input" type="password" placeholder="OWNER_READ_KEY 입력" value="${escapeHtml(ownerKey)}" autocomplete="off" />
          <button class="btn-chip" type="submit">연결</button>
        </form>
      </div>
    `;

  const ghBlock = ghStats
    ? `
      <div class="owner-gh-section">
        <div class="owner-subhead">
          <strong>GitHub Releases 참고 집계 (봇 스윕 차감 추정 ${ghStats.humanTotal.toLocaleString('ko-KR')}회 · 원본 ${ghStats.total.toLocaleString('ko-KR')}회)</strong>
          <span class="owner-stats-meta">갱신 ${escapeHtml(formatTime(ghStats.fetchedAt))}</span>
        </div>
        <div class="owner-release-breakdown">
          ${ghStats.releases
            .map(
              (rel) => `
            <div class="owner-rel-row">
              <div class="owner-rel-head">
                <strong class="tabular">${escapeHtml(rel.tag)}</strong>
                <span class="owner-rel-total tabular">실유저 추정 ${rel.humanTotal.toLocaleString('ko-KR')}회 (원본 ${rel.total.toLocaleString('ko-KR')})</span>
              </div>
              <div class="owner-rel-chips">
                ${rel.assets
                  .map(
                    (a) =>
                      `<span class="owner-asset-chip tabular" title="${escapeHtml(a.name)}">${escapeHtml(a.label)} <b>${a.humanCount}</b> <small>(원본 ${a.count})</small></span>`,
                  )
                  .join('')}
              </div>
            </div>`,
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  container.innerHTML = `
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용 (Alt+Shift+D · 본인 접속 자동 제외)</span>
        <h3 class="owner-stats-title">원피스 : 위대한 항해 실유저 통계 대시보드</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip" id="owner-stats-refresh" type="button">${ICONS.download(13)}<span>새로고침</span></button>
        ${ownerKey ? '<button class="btn-chip btn-chip-secondary" id="owner-key-reset" type="button">키 재설정</button>' : ''}
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    ${humanBlock}
    ${ghBlock}
  `;

  container.querySelector('#owner-stats-refresh')?.addEventListener('click', () => {
    void renderOwnerStatsPanel(container, pillSlot, onHide, true);
  });
  container.querySelector('#owner-stats-hide')?.addEventListener('click', onHide);
  container.querySelector('#owner-key-reset')?.addEventListener('click', () => {
    setOwnerReadKey('');
    void renderOwnerStatsPanel(container, pillSlot, onHide, true);
  });
  container.querySelector('#owner-key-form')?.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const input = container.querySelector<HTMLInputElement>('#owner-key-input');
    const val = input?.value.trim() || '';
    if (!val) return;
    setOwnerReadKey(val);
    void renderOwnerStatsPanel(container, pillSlot, onHide, true);
  });
}
