(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))d(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&d(s)}).observe(document,{childList:!0,subtree:!0});function r(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function d(n){if(n.ep)return;n.ep=!0;const o=r(n);fetch(n.href,o)}})();const v={gameTitle:"ONE PIECE : GRAND VOYAGE",shortTitle:"GRAND VOYAGE",heroHeadline:"위대한 항로를 가르는 7카드의 일격.",heroDescription:"삼국지식 전 캐릭터 147명 자유 선택(나미·츄·해군·칠무해·사황·초신성 포함), 대항해시대풍 95개 항구 실시간 항해·교역, 순수 7카드 25장 대칭 정통 덱사(Deck-Out) 배틀, 그리고 이스트 블루부터 마린포드 정상결전·3D2Y(Wave 5)까지 원피스 제1부 전 46아크와 100% 원작 컬러 만화 초상화·CG를 한 편에 담았습니다.",latestVersion:"v1.4.0",webPlayUrl:"./play/",dmgDirectUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",dmgFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",winExeUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",winExeFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",androidApkUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",androidApkFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",gatekeeperCmd:'xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"',legalNotice:"비영리·비상업 개인 팬메이드 프로젝트 · ONE PIECE © Eiichiro Oda / Shueisha · Toei Animation"},F=[{id:"trailer-1080p",title:"원피스 : 위대한 항해 v1.3.1 공식 트레일러 (16:9 풀HD)",subtitle:"25장 대칭 정통 덱사 · 첫 패 무료 셔플 · 100% 원작 컬러 만화 초상화 · 1~4부 36아크 실플레이",duration:"00:32",aspect:"16/9",tag:"대표 트레일러",localSrc:"",youtubeId:"TkZAStkXMp8",poster:"./media/poster_opening.jpg",publishedAt:"2026. 12. 01."},{id:"trailer-shorts",title:"원피스 : 위대한 항해 v1.3.1 세로 쇼츠 (9:16)",subtitle:"모바일 세로 화면에 맞춘 25장 정통 덱사 콤보 & 100% 원작 컬러 만화 한글 컷인 하이라이트 #Shorts",duration:"00:32",aspect:"9/16",tag:"쇼츠 버전",localSrc:"",youtubeId:"WQTvn9fKQOg",poster:"./media/shot_battle_clash.jpg",publishedAt:"2026. 12. 01."}],ce=[{id:"web-play",platformKey:"web",platformLabel:"Web Play",badge:"INSTANT BROWSER",title:"웹에서 바로 플레이 (설치 불필요)",version:"v1.4.0",sizeText:"브라우저 즉시 실행",summary:"별도 설치 없이 브라우저에서 즉시 플레이하는 WebGL 버전입니다. 전 147명 자유 선택과 Wave 5 정상결전 완결을 포함하며 IndexedDB + LocalStorage 이중 영구 저장 및 .json 백업을 지원합니다.",image:"./media/shot_title.jpg",actionLabel:"▶ 웹에서 바로 플레이",actionHref:"./play/",external:!1,requirement:"Chrome · Edge · Safari · Firefox"},{id:"windows-exe",platformKey:"windows",platformLabel:"Windows EXE",badge:"WINDOWS 64-BIT",title:"Windows 원클릭 설치파일 (.exe)",version:"v1.4.0",sizeText:"327 MB",summary:"압축을 풀 필요 없이 실행해 바로 설치·플레이할 수 있는 Windows x64 공식 설치파일입니다. 바탕화면 바로가기 자동 생성 및 기존 세이브 자동 유지.",image:"./media/shot_battle_clash.jpg",actionLabel:"설치파일 (.exe) 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",external:!1,requirement:"Windows 10 / 11 (x64)"},{id:"macos-dmg",platformKey:"macos",platformLabel:"macOS DMG",badge:"MACOS UNIVERSAL",title:"macOS 설치용 패키지 (.dmg)",version:"v1.4.0",sizeText:"356 MB",summary:"Unity 6 기반 단독 실행 앱번들(ONE PIECE GRAND VOYAGE.app)과 응용 프로그램 링크가 담긴 macOS용 디스크 이미지입니다.",image:"./media/shot_port_plaza.jpg",actionLabel:"DMG 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",external:!1,requirement:"macOS 12+ (Apple Silicon / Intel)"},{id:"android-apk",platformKey:"android",platformLabel:"Android APK",badge:"ANDROID ARM64",title:"Android 설치파일 (.apk)",version:"v1.4.0",sizeText:"325 MB",summary:"스마트폰·태블릿용 64비트 ARM64 IL2CPP 네이티브 빌드입니다. 가로 화면 고정, 노치 SafeArea, 해도 2손가락 핀치 줌, 섬 터치 보정 및 터치 스킵을 지원합니다.",image:"./media/shot_sea_voyage.jpg",actionLabel:"Android APK 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",external:!1,requirement:"Android 8.0+ (ARM64)"}],J=[{id:"battle-clash",title:"25장 대칭 정통 덱사 · 순수 7카드 1인칭 배틀",caption:"약·강·특·광역·방어 5기본 카드 + 고기·술 서포트 2종으로 25장 덱을 짜고, 1턴 무료 첫 패 셔플과 미사용 패 유지·리필로 아군·적군 대칭 덱사 심리전을 펼칩니다.",image:"./media/shot_battle_clash.jpg"},{id:"deck-builder",title:"단순·직관 순수 7카드 25장 덱 빌더 [D]",caption:"강공격 위주 폭딜 덱부터 약공격 콤보·광역 제압·고기·술 회복형까지 25장 비율을 취향대로 조합해 저장할 수 있습니다.",image:"./media/shot_deck_builder.jpg"},{id:"story-dialogue",title:"1~5부 원작 만화책 46아크 · 정상결전 1부 완결",caption:"후샤 마을 → 알라바스타 → 하늘섬·에니에스 로비 → 스릴러 바크·샤본디 제도 → 아마존 릴리·임펠 다운·마린포드 정상결전·3D2Y까지 원작 명대사와 컬러 만화 CG 101종을 수록했습니다.",image:"./media/shot_story_dialogue.jpg"},{id:"port-plaza",title:"항구 광장 & 7개 시설 한눈에 탐색",caption:"시장·보급·선원·조선소·선술집·의뢰·섬 탐색·영구지침을 직관적인 항구 전경 위에서 곧바로 드나듭니다.",image:"./media/shot_port_plaza.jpg"},{id:"port-tavern",title:"선술집 동료 영입 · 고기·술 카드 상점",caption:"동료를 만나거나 7일 주기·항구별 랜덤 한정 재고로 판매되는 「해적의 뼈 붙은 고기」「동료의 술」 카드를 구매해 덱에 편성합니다.",image:"./media/shot_port_tavern.jpg"},{id:"port-supplies",title:"7일 주기 보급 · 전투 휴대품 상점",caption:"식량·물·선원 보급과 함께 7일마다 재입고되는 특제 구급약·화약 폭탄·화염 다이얼·해루석 그물탄을 구비해 출항합니다.",image:"./media/shot_port_supplies.jpg"},{id:"sea-voyage",title:"대항해시대풍 위대한 항로 실시간 항해",caption:"바람과 캄 벨트, 95개 섬의 교역 차익과 진영별 적대 거점(해군 지부 / 사황 해적 요새) 강습을 오가며 세력을 키웁니다.",image:"./media/shot_sea_voyage.jpg"},{id:"challenge-mode",title:"엔드 콘텐츠 · 4대 시련 & 무한 임펠 다운",caption:"버스터 콜 생존전, 무회복 지옥, 랜덤 로그포스, 무한 임펠 다운까지 덱과 캐릭터 육성을 극한으로 시험할 수 있습니다.",image:"./media/shot_challenge.jpg"}],Z=[{version:"v1.4.0",date:"2026. 12. 02.",isLatest:!0,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 327 MB / DMG 356 MB / APK 325 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk"}],highlights:["삼국지 무장제 스타일 [전 캐릭터 147명 자유 선택] 도입: 나미·츄·아론 일당·해군(가프/센고쿠/3대장)·칠무해·사황·초신성·재야 무장까지 누구로든 출항 가능 (세력 7탭 · 역할 필터 · 정렬 · 실시간 검색 · 랜덤 선택)","전 15개 세력 개방 & 간부/선원 신분 출항 지원: 세력 동료 합류 요청 · 선술집 거병·독립 선언 · 전 캐릭터 25장 전용/아키타입 덱 & 569종 필살기 콤보 완비","메인 스토리 Wave 5 [정상결전 사가 · 제1부 완결] 10아크 추가: 아마존 릴리(2) → 임펠 다운(3) → 마린포드 정상결전(4) → 루스카이나 3D2Y 제1부 에필로그(1)","원작 디지털 컬러 만화 기반 Wave 5 스토리 CG 24종(총 101종) 및 신규 무장 초상화 23종(총 307종, 전 147명 100% 탑재)","세이브 슬롯 주인공 초상화·이름·소속 표시 및 v1.3.1 기존 세이브 완벽 호환 (Windows / macOS / Android / WebGL)"]},{version:"v1.3.1",date:"2026. 12. 01.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 301 MB / DMG 328 MB / APK 299 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk"}],highlights:["25장 대칭 정통 덱사(Deck-Out) 전투 규칙 도입: 아군·적군 모두 25장 덱으로 싸우며 사용한 카드만 폐기, 미사용 패는 유지된 채 보충 · 덱과 손패가 0장이 되면 덱사 승패 판정","1턴 한정 무료 첫 패 셔플([R], 덱 소모 0장) · 상단 2줄 실시간 내 덱/적 덱 현황 HUD · 잔여 5장 이하 경고 펄스 & 마지막 손패 경고 배너 · 결과 보고서 [덱 소진 승부] 연출 추가","스토리 보스 33종 & 전위 60종 100% 원작 디지털 컬러 만화 PC-98 초상화 완성 (CP9·T본·파시피스타·디스코 등 11종 전면 교체) + 초반 전위 체력 밸런스 & 1부 고증 보완","타이틀 화면 뉴스쿠(News Coo) 공지사항 · 버전별 업데이트 내역 게시판 & 새 버전 자동 알림 추가 (OS별 바로 받기 · 세이브 자동 유지)","웹 브라우저 즉시 플레이(WebGL · IndexedDB/LocalStorage 3중 영구 저장 + .json 파일 백업/복원), Windows 원클릭 설치파일(.exe), Android ARM64(.apk, 핀치 줌·노치 SafeArea) 정식 지원"]},{version:"v1.3.0",date:"2026. 11. 26.",isLatest:!1,platform:"macOS .dmg · Windows x64 .zip",sizeText:"DMG 325 MB / ZIP 303 MB",downloads:[{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.0/ONE-PIECE-GRAND-VOYAGE-v1.3.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.0-macOS.dmg"},{label:"Windows ZIP",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.0/ONE-PIECE-GRAND-VOYAGE-v1.3.0-Windows-x64.zip",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.0-Windows-x64.zip"}],highlights:["순수 7카드(약·강·특·광역·방어 + 고기·술) 자유 비율 덱 & 전 캐릭터 고유 5태그 필살기 커맨드 체계 완성","대항해시대풍 7일 주기 랜덤 한정 상점: 선술집 고기·술 카드(0~3장) 및 보급창 해루석 그물탄 등 항구별 희귀 재고 순환","진영별 적대 거점 입항 제한 & 요새 강습 시스템: 해적은 해군 지부(쉘즈타운~뉴 마린포드) 강습으로 경험치·현상금(WANTED) 파밍, 해군·헌터는 해적 요새(아론파크~하치노스) 토벌로 명성·해군 전공·승진 획득 (제압 시 7일 주기 개방)","1~4부(이스트 블루~알라바스타~하늘섬·워터세븐·에니에스 로비~스릴러 바크·샤본디 제도) 전 36개 아크 원작 만화책 고증 교정 및 진행 블로커 전면 해결"]}],Se=[{question:'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',answer:'비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"</code>'},{question:'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',answer:"비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다."},{question:"웹 플레이(WebGL)에서 저장한 기록은 브라우저를 닫아도 유지되나요?",answer:"네! 저장 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되므로 탭이나 브라우저를 닫았다 열어도 그대로 이어하기가 가능합니다. 또한 인게임 저장/불러오기 창이나 웹 상단 바에서 <strong>⬇ 백업(.json) / ⬆ 복원(.json)</strong>을 누르면 파일로 보관하거나 다른 PC로 옮길 수도 있습니다."},{question:"Android에서 .apk 설치는 어떻게 하나요? 세이브 파일도 유지되나요?",answer:"다운로드한 <code>ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk</code>를 누른 뒤, 브라우저의 <strong>출처를 알 수 없는 앱 설치 허용</strong>을 켜고 설치하면 됩니다. 가로 화면·노치 SafeArea·2손가락 핀치 줌·터치 조작을 지원하며, 향후 새 버전 <code>.apk</code>를 덮어 설치해도 기존 세이브 파일이 그대로 유지됩니다."},{question:"덱은 어떻게 짜고, 25장 덱사와 필살기는 어떻게 작동하나요?",answer:"전투 덱은 오직 7종(약·강·특·광역·방어 + 선술집에서 사 모으는 고기·술)의 비율을 25장 범위 내에서 원하는 대로 조합합니다. 아군과 적군 모두 25장 덱으로 싸우며, 1턴에는 <code>R</code> 키로 첫 패를 무료 셔플할 수 있습니다. 사용한 카드만 폐기되고 미사용 카드는 손패에 남으며, 덱과 손패가 모두 0장이 되면 덱사로 승패가 결정됩니다. 각 캐릭터의 5태그 커맨드 순서에 맞춰 카드를 배치하고 <code>Space</code>로 격돌하면 필살기와 컷인이 발동합니다."},{question:"해적이나 해군으로 시작하면 적대 항구는 아예 못 들어가나요?",answer:"단순 입항은 거부되지만, 항구 봉쇄 화면에서 <strong>⚔ 요새 강습 개시!</strong>를 선택해 수비 사령관을 격파할 수 있습니다. 해적은 막대한 경험치와 현상금(WANTED)을, 해군·헌터는 명성과 해군 전공·승진 보상을 얻으며, 승리 후 이번 7일 주기 동안 해당 항구 시설을 자유롭게 이용할 수 있습니다."},{question:"상업적 목적이나 수익 창출이 있는 프로젝트인가요?",answer:"아닙니다. 본 프로젝트는 원피스 원작과 대항해시대풍 전략 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다."}];function h(e,t=18,r=""){return`<svg class="icon ${r}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const c={home:(e=18)=>h('<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-6h5v6" />',e),playSolid:(e=16)=>`<svg class="icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>`,film:(e=18)=>h('<rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M2 12h20" /><path d="M2 8h5" /><path d="M2 16h5" /><path d="M17 8h5" /><path d="M17 16h5" />',e),grid:(e=18)=>h('<rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />',e),download:(e=18)=>h('<path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />',e),sun:(e=17)=>h('<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M6.34 17.66l-1.41 1.41" /><path d="M19.07 4.93l-1.41 1.41" />',e),moon:(e=17)=>h('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />',e),monitor:(e=18)=>h('<rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />',e),smartphone:(e=18)=>h('<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M12 18h.01" />',e),globe:(e=18)=>h('<circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',e),cube:(e=18)=>h('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" /><path d="M12 22V12" /><path d="M20.5 7L12 12 3.5 7" />',e),external:(e=15)=>h('<path d="M15 3h6v6" /><path d="M10 14L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',e),close:(e=18)=>h('<path d="M18 6L6 18" /><path d="M6 6l12 12" />',e),arrowLeft:(e=18)=>h('<path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />',e),arrowRight:(e=18)=>h('<path d="M5 12h14" /><path d="M12 5l7 7-7 7" />',e),chevronDown:(e=16)=>h('<path d="M6 9l6 6 6-6" />',e),copy:(e=15)=>h('<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />',e),check:(e=15)=>h('<path d="M20 6L9 17l-5-5" />',e),menu:(e=20)=>h('<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />',e),messageSquare:(e=18)=>h('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',e),gamepad:(e=18)=>h('<rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4" /><path d="M8 10v4" /><circle cx="15.5" cy="11" r="0.9" fill="currentColor" /><circle cx="18" cy="13" r="0.9" fill="currentColor" />',e),refresh:(e=15)=>h('<path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" /><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />',e)},oe="darkrabbitkr-oss/onepiece",Oe=`https://api.github.com/repos/${oe}/issues?state=all&per_page=30`,xe=`https://github.com/${oe}/issues/new`,ee=`https://github.com/${oe}/issues`,Ie="https://youtu.be/mYITlp4nokw",pe="dr-opgv-board-cache-v1",Le=6e4,U={notice:{label:"공지",badgeClass:"board-badge-notice"},bug:{label:"버그 제보",badgeClass:"board-badge-bug",prefix:"[버그]",titlePlaceholder:"예: 예: 알라바스타 왕가의 묘 보스전 직전 대화 진행이 멈춤",bodyPlaceholder:"발생한 상황, 재현 순서, 사용 중인 기기/환경을 자세히 적어주세요."},typo:{label:"오타 · 고증",badgeClass:"board-badge-typo",prefix:"[오타/고증]",titlePlaceholder:"예: 예: 원작 기술명·현상금·캐릭터 어투 오타 제보",bodyPlaceholder:"오타가 보이는 화면 위치와 올바른 표기를 알려주세요."},feature:{label:"업데이트 희망",badgeClass:"board-badge-feature",prefix:"[업데이트 희망]",titlePlaceholder:"예: 새 작전 플레이 추가 또는 편의 기능 제안",bodyPlaceholder:"추가되길 원하는 기능, 전술, 밸런스 의견을 적어주세요."},feedback:{label:"자유 의견",badgeClass:"board-badge-feedback",prefix:"[의견]",titlePlaceholder:"예: 플레이 소감 및 전체적인 의견",bodyPlaceholder:"게임을 즐기며 느낀 점이나 응원의 메시지를 남겨주세요."}},Me=["bug","typo","feature","feedback"];function B(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ue(e){const t=e.trim();return t?B(t).replace(/\r?\n/g,"<br />"):'<span class="board-empty-inline">작성된 본문 내용이 없습니다.</span>'}function be(e){return e==="darkrabbitkr-oss"?"Darkrabbit (개발자)":e||"익명"}function me(e){if(!e)return"";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?`${t[1]}. ${t[2]}. ${t[3]}.`:e.slice(0,10)}function Ne(e){const t=new Set((Array.isArray(e)?e:[]).map(r=>String((r==null?void 0:r.name)??"").trim().toLowerCase()).filter(Boolean));return t.has("notice")?"notice":t.has("bug")?"bug":t.has("typo")?"typo":t.has("feature")?"feature":"feedback"}function he(e){return[...e].sort((t,r)=>{const d=t.category==="notice"?0:1,n=r.category==="notice"?0:1;if(d!==n)return d-n;const o=t.state==="open"?0:1,s=r.state==="open"?0:1;return o!==s?o-s:r.number-t.number})}async function Pe(e=!1){if(!e)try{const o=sessionStorage.getItem(pe);if(o){const s=JSON.parse(o);if(s&&typeof s.fetchedAt=="number"&&Array.isArray(s.issues)&&Date.now()-s.fetchedAt<Le)return he(s.issues)}}catch{}const t=await fetch(Oe,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub Issues API HTTP ${t.status}`);const r=await t.json(),d=(Array.isArray(r)?r:[]).filter(o=>!o.pull_request&&typeof o.number=="number").map(o=>{var s;return{id:Number(o.id??0),number:Number(o.number??0),title:String(o.title??""),body:String(o.body??""),state:o.state==="closed"?"closed":"open",category:Ne(o.labels),author:String(((s=o.user)==null?void 0:s.login)??""),createdAt:String(o.created_at??""),comments:Number(o.comments??0)||0,commentsUrl:String(o.comments_url??""),htmlUrl:String(o.html_url??ee)}}),n=he(d);try{sessionStorage.setItem(pe,JSON.stringify({fetchedAt:Date.now(),issues:n}))}catch{}return n}async function Te(e){if(!e)return[];const t=await fetch(e,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`Comments HTTP ${t.status}`);const r=await t.json();return(Array.isArray(r)?r:[]).map(d=>{var n;return{id:Number(d.id??0),author:String(((n=d.user)==null?void 0:n.login)??""),createdAt:String(d.created_at??""),body:String(d.body??"")}})}function _e(e){const t=U[e.category],r=e.title.trim(),d=r.startsWith("[")||!t.prefix?r:`${t.prefix} ${r}`,n=e.body.trim(),o=[`- 카테고리: ${t.label}`,`- 실행 환경: ${e.platform}`,`- 게임 버전: ${e.latestVersion}`,"","### 상세 내용",n||"(내용을 입력해 주세요)"].join(`
`),s=new URLSearchParams({labels:e.category,title:d,body:o});return`${xe}?${s.toString()}`}function Ge(e,t){let r=[],d=!0,n=null,o="all",s="bug";const w=new Set,I=new Map,E=new Set,A=new Map;e.innerHTML=`
    <div class="section-header">
      <div>
        <h2 class="section-title">제보 · 의견 게시판</h2>
        <p class="section-desc">버그·오타 제보, 원작 고증 수정, 업데이트 희망 사항을 자유롭게 남겨주세요. 등록된 글과 반영 상태가 실시간으로 표시됩니다.</p>
      </div>
      <div class="board-header-actions">
        <button class="btn-chip btn-chip-secondary" id="board-refresh-btn" type="button">
          ${c.refresh(14)}
          <span>새로고침</span>
        </button>
        <a class="btn-chip btn-chip-secondary" href="${ee}" target="_blank" rel="noopener noreferrer">
          <span>GitHub 전체 보기</span>
          ${c.external(13)}
        </a>
      </div>
    </div>

    <div class="board-grid">
      <div class="board-feed-col">
        <div class="filter-pills" id="board-filters" role="group" aria-label="게시판 카테고리 필터"></div>
        <div class="board-status-banner" id="board-status-banner" hidden></div>
        <div class="board-post-list" id="board-post-list" aria-live="polite"></div>
      </div>

      <aside class="board-composer-col" aria-label="새 제보 작성">
        <div class="board-composer-head">
          <h3>새 제보 · 의견 쓰기</h3>
          <p>작성 후 아래 버튼을 누르면 입력한 내용이 그대로 채워진 GitHub 등록 화면이 열립니다.</p>
        </div>

        <form id="board-composer-form" class="board-form" novalidate>
          <div class="board-field">
            <span class="board-label">카테고리</span>
            <div class="board-cat-pills" id="board-composer-cats" role="radiogroup" aria-label="제보 카테고리 선택">
              ${Me.map((u,i)=>`
                  <button
                    type="button"
                    class="board-cat-btn ${i===0?"is-active":""}"
                    data-cat="${u}"
                    role="radio"
                    aria-checked="${i===0?"true":"false"}"
                  >
                    ${U[u].label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-platform">실행 환경 <span class="tabular">(${B(t)})</span></label>
            <select id="board-platform" class="board-input board-select">
              <option value="Web (브라우저)">Web (브라우저)</option>
              <option value="Windows (EXE)">Windows (EXE)</option>
              <option value="macOS (DMG)">macOS (DMG)</option>
              <option value="Android (APK)">Android (APK)</option>
              <option value="기타 / 공통">기타 / 공통</option>
            </select>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-title">제목</label>
            <input
              id="board-title"
              class="board-input"
              type="text"
              maxlength="100"
              required
              placeholder="${B(U.bug.titlePlaceholder)}"
            />
          </div>

          <div class="board-field">
            <label class="board-label" for="board-body">상세 내용</label>
            <textarea
              id="board-body"
              class="board-input board-textarea"
              rows="5"
              maxlength="2000"
              placeholder="${B(U.bug.bodyPlaceholder)}"
            ></textarea>
          </div>

          <p class="board-form-error" id="board-form-error" role="alert" hidden></p>

          <button class="btn-primary board-submit-btn" type="submit">
            ${c.messageSquare(16)}
            <span>GitHub에 글 등록하기</span>
            ${c.external(14)}
          </button>
        </form>

        <div class="board-alt-box">
          <strong>GitHub 계정이 없으신가요?</strong>
          <p>로그인 없이 공식 유튜브 영상 댓글로 제보하셔도 확인 후 게임에 반영합니다.</p>
          <a class="btn-chip btn-chip-secondary" href="${Ie}" target="_blank" rel="noopener noreferrer">
            <span>유튜브 댓글로 제보하기 (@Darkrabbit-kr)</span>
            ${c.external(13)}
          </a>
        </div>
      </aside>
    </div>
  `;const $=e.querySelector("#board-filters"),N=e.querySelector("#board-status-banner"),L=e.querySelector("#board-post-list"),k=e.querySelector("#board-refresh-btn"),M=e.querySelector("#board-composer-form"),P=e.querySelector("#board-platform"),b=e.querySelector("#board-title"),f=e.querySelector("#board-body"),T=e.querySelector("#board-form-error"),_=[...e.querySelectorAll("#board-composer-cats .board-cat-btn")];function H(u){return u==="all"?r.length:r.filter(i=>i.category===u).length}function S(){if(!$)return;const u=[{key:"all",label:"전체"},{key:"bug",label:"버그 제보"},{key:"typo",label:"오타 · 고증"},{key:"feature",label:"업데이트 희망"},{key:"feedback",label:"자유 의견"}];$.innerHTML=u.map(i=>`
          <button
            type="button"
            class="filter-btn ${o===i.key?"is-active":""}"
            data-board-filter="${i.key}"
          >
            ${i.label} <span class="tabular">${H(i.key)}</span>
          </button>
        `).join("")}function G(u){if(u.comments===0)return"";if(E.has(u.number))return'<div class="board-comments-state">댓글을 불러오는 중...</div>';const i=A.get(u.number);if(i)return`<div class="board-comments-state">댓글을 불러오지 못했습니다 (${B(i)}). GitHub에서 직접 확인해 주세요.</div>`;const m=I.get(u.number);return!m||m.length===0?"":`
      <div class="board-comments-list">
        <div class="board-comments-heading tabular">댓글 ${m.length}</div>
        ${m.map(y=>`
              <div class="board-comment-item">
                <div class="board-comment-meta">
                  <strong>${B(be(y.author))}</strong>
                  <span class="tabular">${B(me(y.createdAt))}</span>
                </div>
                <div class="board-comment-body">${ue(y.body)}</div>
              </div>
            `).join("")}
      </div>
    `}function C(){if(!L||!N)return;if(n?(N.hidden=!1,N.innerHTML=`
        <span>게시글 목록을 불러오는 중 일시적인 오류가 발생했습니다 (${B(n)}).</span>
        <a href="${ee}" target="_blank" rel="noopener noreferrer">GitHub에서 직접 보기</a>
      `):(N.hidden=!0,N.innerHTML=""),d){L.innerHTML=`
        <div class="board-empty-card">
          <span>게시판 글을 불러오는 중입니다...</span>
        </div>
      `;return}const u=o==="all"?r:r.filter(i=>i.category===o);if(u.length===0){L.innerHTML=`
        <div class="board-empty-card">
          <strong>${o==="all"?"등록된 글이 아직 없습니다.":"선택한 카테고리에 등록된 글이 아직 없습니다."}</strong>
          <p>오른쪽 작성 양식에서 첫 번째 제보나 의견을 남겨보세요!</p>
        </div>
      `;return}L.innerHTML=u.map(i=>{const m=U[i.category],y=w.has(i.number),R=i.category==="notice"?i.state==="closed"?"보관 공지":"필독 공지":i.state==="closed"?"반영 완료":"접수 중",z=i.state==="closed"?"board-state-closed":i.category==="notice"?"board-state-notice":"board-state-open";return`
          <article class="board-post ${i.category==="notice"?"is-notice":""}" data-issue-number="${i.number}">
            <button
              type="button"
              class="board-post-head"
              data-toggle-issue="${i.number}"
              aria-expanded="${y?"true":"false"}"
            >
              <div class="board-post-main">
                <div class="board-post-badges">
                  <span class="board-badge ${m.badgeClass}">${m.label}</span>
                  <span class="board-state ${z}">${R}</span>
                  <span class="board-issue-num tabular">#${i.number}</span>
                </div>
                <h3 class="board-post-title">${B(i.title)}</h3>
                <div class="board-post-meta">
                  <span>${B(be(i.author))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${B(me(i.createdAt))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">댓글 ${i.comments}</span>
                </div>
              </div>
              <span class="board-chevron ${y?"is-open":""}">${c.chevronDown(16)}</span>
            </button>
            <div class="board-post-body" ${y?"":"hidden"}>
              <div class="board-post-content">${ue(i.body)}</div>
              ${G(i)}
              <div class="board-post-actions">
                <a class="btn-chip btn-chip-secondary" href="${B(i.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>GitHub에서 댓글 달기</span>
                  ${c.external(13)}
                </a>
              </div>
            </div>
          </article>
        `}).join("")}async function V(u){if(!(u.comments===0||I.has(u.number)||E.has(u.number))){E.add(u.number),A.delete(u.number),C();try{const i=await Te(u.commentsUrl);I.set(u.number,i)}catch(i){A.set(u.number,i instanceof Error?i.message:"요청 오류")}finally{E.delete(u.number),C()}}}async function K(u=!1){d=!0,n=null,k&&(k.disabled=!0),S(),C();try{r=await Pe(u)}catch(i){n=i instanceof Error?i.message:"네트워크 오류",r=[]}finally{d=!1,k&&(k.disabled=!1),S(),C()}}$==null||$.addEventListener("click",u=>{const i=u.target.closest("[data-board-filter]");i&&(o=i.dataset.boardFilter||"all",S(),C())}),L==null||L.addEventListener("click",u=>{const i=u.target.closest("[data-toggle-issue]");if(!i)return;const m=Number(i.dataset.toggleIssue);if(Number.isFinite(m))if(w.has(m))w.delete(m),C();else{w.add(m),C();const y=r.find(R=>R.number===m);y&&V(y)}}),k==null||k.addEventListener("click",()=>{I.clear(),K(!0)}),_.forEach(u=>{u.addEventListener("click",()=>{const i=u.dataset.cat;if(!i)return;s=i,_.forEach(y=>{const R=y===u;y.classList.toggle("is-active",R),y.setAttribute("aria-checked",R?"true":"false")});const m=U[i];b&&m.titlePlaceholder&&(b.placeholder=m.titlePlaceholder),f&&m.bodyPlaceholder&&(f.placeholder=m.bodyPlaceholder)})}),M==null||M.addEventListener("submit",u=>{u.preventDefault();const i=(b==null?void 0:b.value.trim())??"",m=(f==null?void 0:f.value.trim())??"",y=(P==null?void 0:P.value)??"Web (브라우저)";if(!i){T&&(T.hidden=!1,T.textContent="제목을 한 줄 이상 입력해 주세요."),b==null||b.focus();return}T&&(T.hidden=!0,T.textContent="");const R=_e({category:s,platform:y,latestVersion:t,title:i,body:m});M.dataset.lastIssueUrl=R,window.open(R,"_blank","noopener,noreferrer")}),K(!1)}const te="https://script.google.com/macros/s/AKfycbziyN7YxZ6kXw0agxBthZmgL2B3jNIw3G7t-53g3BN75_zsDv1lasvPKf90OJ-13h7N_g/exec",ve="opgv_anon_uid_v1",De="dr-owner-stats",Ce=/bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|go-http|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|telegrambot|bingpreview|lighthouse|gtmetrix|ahrefs|semrush|yandex|baidu|duckduckbot|applebot|bytespider/i,Re=Date.now();let we=!1,ge=!1;function Be(){if(typeof window>"u"||typeof navigator>"u"||navigator.webdriver===!0)return!0;const e=navigator.userAgent||"";return!!(!e||Ce.test(e)||!navigator.languages||navigator.languages.length===0||typeof screen<"u"&&(screen.width<200||screen.height<200))}function He(){try{return window.localStorage.getItem(De)==="1"}catch{return!1}}function We(){try{let e=window.localStorage.getItem(ve)||"";return/^[a-zA-Z0-9_-]{10,64}$/.test(e)||(e="w_"+(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,"").slice(0,16):(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,16)),window.localStorage.setItem(ve,e)),e}catch{return"w_"+Math.random().toString(36).slice(2,14)}}function qe(e,t){const r=`OPGV_HUMAN_V1:${e}:${t}`;let d=2166136261;for(let n=0;n<r.length;n++)d^=r.charCodeAt(n),d=Math.imul(d,16777619)>>>0;return d.toString(16).padStart(8,"0")}function Ve(){if(ge||typeof window>"u")return;ge=!0;const e=t=>{t.isTrusted&&(we=!0)};window.addEventListener("pointermove",e,{passive:!0,once:!0}),window.addEventListener("pointerdown",e,{passive:!0,once:!0}),window.addEventListener("touchstart",e,{passive:!0,once:!0}),window.addEventListener("keydown",e,{passive:!0,once:!0}),window.addEventListener("scroll",e,{passive:!0,once:!0})}function Ye(e,t,r="portal",d){if(Be()||He()||d&&!d.isTrusted)return!1;const n=Date.now()-Re;if(r==="portal"&&n<500&&!we)return!1;const o=We(),s=t.replace(/^v/i,""),w=qe(o,e),I=JSON.stringify({ev:e,uid:o,ver:s,src:r,hp:w});try{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const E=new Blob([I],{type:"text/plain;charset=utf-8"});if(navigator.sendBeacon(te,E))return!0}}catch{}try{return fetch(te,{method:"POST",mode:"no-cors",keepalive:!0,headers:{"Content-Type":"text/plain;charset=utf-8"},body:I}),!0}catch{return!1}}function Ue(e){const t=(e||"").toLowerCase();return t.endsWith(".exe")?"dl_win_exe":t.endsWith(".dmg")?"dl_mac_dmg":t.endsWith(".apk")?"dl_android_apk":null}const j="dr-owner-stats",ae="dr-opgv-owner-read-key-v1",fe="dr-opgv-dl-cache-v3",se="dr-opgv-human-cache-v1",Ee=3e4,je="https://api.github.com/repos/darkrabbitkr-oss/onepiece/releases?per_page=30";function D(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ke(e){const t=e.toLowerCase();return t.endsWith(".exe")?"Win 설치파일 (.exe)":t.endsWith(".dmg")?"macOS (.dmg)":t.endsWith(".apk")?"Android (.apk)":t.endsWith(".zip")?"Win 포터블 (.zip)":e}function Fe(e){switch(e){case"web_play":return"웹 플레이";case"dl_win_exe":return"다운 · Win(.exe)";case"dl_mac_dmg":return"다운 · macOS(.dmg)";case"dl_android_apk":return"다운 · Android(.apk)";case"app_launch_win":return"앱 실행 · Win";case"app_launch_mac":return"앱 실행 · macOS";case"app_launch_android":return"앱 실행 · Android";default:return e}}function ze(){try{return window.localStorage.getItem(ae)||""}catch{return""}}function ne(e){try{const t=e.trim();t?window.localStorage.setItem(ae,t):window.localStorage.removeItem(ae),sessionStorage.removeItem(se)}catch{}}function Xe(){try{const e=new URL(window.location.href),t=e.searchParams.get("stats"),r=e.searchParams.get("key");let d=!1;return r&&r.trim().length>=8&&(ne(r.trim()),e.searchParams.delete("key"),d=!0),t==="1"||t==="true"?(localStorage.setItem(j,"1"),e.searchParams.delete("stats"),d=!0):(t==="0"||t==="false")&&(localStorage.removeItem(j),e.searchParams.delete("stats"),d=!0),d&&window.history.replaceState({},"",e.pathname+e.search+e.hash),localStorage.getItem(j)==="1"}catch{return!1}}function ye(e){try{e?localStorage.setItem(j,"1"):localStorage.removeItem(j)}catch{}}function ke(){try{return localStorage.getItem(j)==="1"}catch{return!1}}async function Je(e,t=!1){if(!e)return null;if(!t)try{const o=sessionStorage.getItem(se);if(o){const s=JSON.parse(o);if(s&&s.ok&&Date.now()-s.fetchedAt<Ee)return s}}catch{}const r=`${te}?a=stats&key=${encodeURIComponent(e)}&t=${Date.now()}`,d=await fetch(r,{method:"GET",cache:"no-store"});if(!d.ok)throw new Error(`Apps Script HTTP ${d.status}`);const n=await d.json();if(n.fetchedAt=Date.now(),n.ok)try{sessionStorage.setItem(se,JSON.stringify(n))}catch{}return n}async function Ze(e=!1){if(!e)try{const A=sessionStorage.getItem(fe);if(A){const $=JSON.parse(A);if($&&typeof $.fetchedAt=="number"&&Date.now()-$.fetchedAt<Ee)return $}}catch{}const t=await fetch(je,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub API HTTP ${t.status}`);const r=await t.json(),d={winExe:0,macDmg:0,androidApk:0,other:0},n={winExe:0,macDmg:0,androidApk:0,other:0};let o=0,s=0,w=0;const I=(Array.isArray(r)?r:[]).map(A=>{const $=String(A.tag_name??""),N=A.published_at?A.published_at.slice(0,10):"",L=Array.isArray(A.assets)?A.assets:[],k=L.map(_=>Number(_.download_count??0)||0),M=k.length>=2?Math.min(...k):0;let P=0,b=0,f=0;const T=L.map(_=>{const H=String(_.name??""),S=Number(_.download_count??0)||0,G=Math.max(0,S-M),C=S-G;P+=S,b+=G,f+=C,o+=S,s+=G,w+=C;const V=H.toLowerCase();return V.endsWith(".exe")?(d.winExe+=S,n.winExe+=G):V.endsWith(".dmg")?(d.macDmg+=S,n.macDmg+=G):V.endsWith(".apk")?(d.androidApk+=S,n.androidApk+=G):(d.other+=S,n.other+=G),{label:Ke(H),name:H,count:S,humanCount:G}});return{tag:$,publishedAt:N,total:P,humanTotal:b,botTotal:f,assets:T}}),E={total:o,humanTotal:s,botTotal:w,byPlatform:d,humanByPlatform:n,releases:I,fetchedAt:Date.now()};try{sessionStorage.setItem(fe,JSON.stringify(E))}catch{}return E}function Qe(e){try{return new Date(e).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}async function X(e,t,r,d=!1){var N,L,k,M,P;e.hidden=!1,e.innerHTML=`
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
  `,(N=e.querySelector("#owner-stats-hide"))==null||N.addEventListener("click",r);const n=ze();let o=null,s=null,w="";const[I,E]=await Promise.allSettled([Ze(d),n?Je(n,d):Promise.resolve(null)]);if(I.status==="fulfilled"&&(o=I.value),E.status==="fulfilled"?(s=E.value,s&&!s.ok&&(w=s.error==="unauthorized"?"비밀키가 일치하지 않습니다.":s.error||"조회 실패",s=null)):w=E.reason instanceof Error?E.reason.message:"요청 실패",!ke())return;t&&(s&&s.ok?(t.textContent=`실유저 ${s.uniqueHumans.total.toLocaleString("ko-KR")}명 (웹 ${s.uniqueHumans.webPlay} · 다운 ${s.uniqueHumans.downloads})`,t.hidden=!1):o&&(t.textContent=`추정 실유저 다운 ${o.humanTotal.toLocaleString("ko-KR")}회`,t.hidden=!1));const A=s&&s.ok?`
      <div class="owner-human-section">
        <div class="owner-subhead">
          <strong>★ 실제 사람 전용 집계 (봇·헤드리스·본인 브라우저 제외)</strong>
          <span class="owner-stats-meta">갱신 ${D(s.updatedAt)}${s.sheetUrl?` · <a href="${D(s.sheetUrl)}" target="_blank" rel="noopener noreferrer">비공개 Google 시트 열기 ↗</a>`:""}</span>
        </div>

        <div class="owner-kpi-grid">
          <div class="owner-kpi-cell owner-kpi-total">
            <span class="spec-label">전체 실유저 (고유)</span>
            <strong class="owner-kpi-val tabular">${s.uniqueHumans.total.toLocaleString("ko-KR")}명</strong>
            <span class="owner-kpi-sub tabular">누적 ${s.totalEvents.total.toLocaleString("ko-KR")}회</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">웹 바로 플레이</span>
            <strong class="owner-kpi-val tabular">${s.uniqueHumans.webPlay.toLocaleString("ko-KR")}명</strong>
            <span class="owner-kpi-sub tabular">${s.totalEvents.webPlay}회 · 오늘 ${s.today.webPlayUsers}명</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">설치파일 다운로드</span>
            <strong class="owner-kpi-val tabular">${s.uniqueHumans.downloads.toLocaleString("ko-KR")}명</strong>
            <span class="owner-kpi-sub tabular">Win ${s.uniqueHumans.dlWinExe} · Mac ${s.uniqueHumans.dlMacDmg} · And ${s.uniqueHumans.dlAndroidApk}</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">설치앱 실제 실행</span>
            <strong class="owner-kpi-val tabular">${s.uniqueHumans.appLaunch.toLocaleString("ko-KR")}명</strong>
            <span class="owner-kpi-sub tabular">Win ${s.uniqueHumans.appWin} · Mac ${s.uniqueHumans.appMac} · And ${s.uniqueHumans.appAndroid}</span>
          </div>
          <div class="owner-kpi-cell">
            <span class="spec-label">오늘 (${D(s.today.date.slice(5))})</span>
            <strong class="owner-kpi-val tabular">${(s.today.webPlayUsers+s.today.downloadUsers+s.today.appLaunchUsers).toLocaleString("ko-KR")}명</strong>
            <span class="owner-kpi-sub tabular">웹 ${s.today.webPlayUsers} · 다운 ${s.today.downloadUsers} · 앱 ${s.today.appLaunchUsers}</span>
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
              ${s.last7Days.slice().reverse().map(b=>`
                <tr>
                  <td>${D(b.date)}</td>
                  <td><b>${b.webPlayUsers}</b>명 / ${b.webPlayRuns}회</td>
                  <td><b>${b.downloadUsers}</b>명 / ${b.downloads}회</td>
                  <td><b>${b.appLaunchUsers}</b>명 / ${b.appLaunches}회</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        ${s.recentEvents.length>0?`<div class="owner-recent-list">
                <span class="spec-label">최근 실유저 이벤트</span>
                <div class="owner-rel-chips">
                  ${s.recentEvents.slice(0,8).map(b=>`<span class="owner-asset-chip tabular">${D(b.ts.slice(5,16))} · <b>${D(Fe(b.ev))}</b> (${D(b.uid)})</span>`).join("")}
                </div>
              </div>`:""}
      </div>
    `:`
      <div class="owner-key-gate">
        <div>
          <strong>🔒 본인 전용 실유저 시트 연결</strong>
          <p class="owner-stats-meta">${w?`오류: ${D(w)} — 발급된 비밀키를 다시 입력해 주세요.`:"비밀키를 한 번만 입력하면 이 브라우저에 저장되어 웹 플레이·다운로드·앱 실행 실유저 숫자를 바로 확인할 수 있습니다."}</p>
        </div>
        <form class="owner-key-form" id="owner-key-form">
          <input class="owner-key-input" id="owner-key-input" type="password" placeholder="OWNER_READ_KEY 입력" value="${D(n)}" autocomplete="off" />
          <button class="btn-chip" type="submit">연결</button>
        </form>
      </div>
    `,$=o?`
      <div class="owner-gh-section">
        <div class="owner-subhead">
          <strong>GitHub Releases 참고 집계 (봇 스윕 차감 추정 ${o.humanTotal.toLocaleString("ko-KR")}회 · 원본 ${o.total.toLocaleString("ko-KR")}회)</strong>
          <span class="owner-stats-meta">갱신 ${D(Qe(o.fetchedAt))}</span>
        </div>
        <div class="owner-release-breakdown">
          ${o.releases.map(b=>`
            <div class="owner-rel-row">
              <div class="owner-rel-head">
                <strong class="tabular">${D(b.tag)}</strong>
                <span class="owner-rel-total tabular">실유저 추정 ${b.humanTotal.toLocaleString("ko-KR")}회 (원본 ${b.total.toLocaleString("ko-KR")})</span>
              </div>
              <div class="owner-rel-chips">
                ${b.assets.map(f=>`<span class="owner-asset-chip tabular" title="${D(f.name)}">${D(f.label)} <b>${f.humanCount}</b> <small>(원본 ${f.count})</small></span>`).join("")}
              </div>
            </div>`).join("")}
        </div>
      </div>
    `:"";e.innerHTML=`
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용 (Alt+Shift+D · 본인 접속 자동 제외)</span>
        <h3 class="owner-stats-title">원피스 : 위대한 항해 실유저 통계 대시보드</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip" id="owner-stats-refresh" type="button">${c.download(13)}<span>새로고침</span></button>
        ${n?'<button class="btn-chip btn-chip-secondary" id="owner-key-reset" type="button">키 재설정</button>':""}
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    ${A}
    ${$}
  `,(L=e.querySelector("#owner-stats-refresh"))==null||L.addEventListener("click",()=>{X(e,t,r,!0)}),(k=e.querySelector("#owner-stats-hide"))==null||k.addEventListener("click",r),(M=e.querySelector("#owner-key-reset"))==null||M.addEventListener("click",()=>{ne(""),X(e,t,r,!0)}),(P=e.querySelector("#owner-key-form"))==null||P.addEventListener("submit",b=>{b.preventDefault();const f=e.querySelector("#owner-key-input"),T=(f==null?void 0:f.value.trim())||"";T&&(ne(T),X(e,t,r,!0))})}const Ae="opgv-portal-theme";function et(){try{const e=localStorage.getItem(Ae);if(e==="light"||e==="dark")return e}catch{}return"dark"}function $e(e,t,r=!1){const d=new URLSearchParams({rel:"0",playsinline:"1"});return r&&d.set("autoplay","1"),`<iframe src="https://www.youtube.com/embed/${e}?${d.toString()}" title="${t}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}function tt(e){return e.youtubeId?e.aspect==="9/16"?`https://www.youtube.com/shorts/${e.youtubeId}`:`https://youtu.be/${e.youtubeId}`:""}function at(e){return e.youtubeId?$e(e.youtubeId,e.title,!1):`<video controls preload="metadata" poster="${e.poster}" src="${e.localSrc}"></video>`}function st(e){return e==="web"?c.globe(15):e==="android"?c.smartphone(15):e==="windows"||e==="macos"?c.monitor(15):c.cube(15)}function nt(){const e=typeof navigator<"u"?navigator.userAgent:"";return/Android/i.test(e)?{label:"Android APK 받기",href:v.androidApkUrl,filename:v.androidApkFilename}:/Windows|Win64|WOW64/i.test(e)?{label:"Windows 설치파일 (.exe) 받기",href:v.winExeUrl,filename:v.winExeFilename}:{label:"macOS DMG 받기",href:v.dmgDirectUrl,filename:v.dmgFilename}}function Q(e,t,r={}){const d=r.secondary?"btn-chip btn-chip-secondary":"btn-chip";if(r.downloadFilename)return`<a class="${d}" href="${t}" download="${r.downloadFilename}">${c.download(13)}<span>${e}</span></a>`;const n=r.external?'target="_blank" rel="noopener noreferrer"':"";return`<a class="${d}" href="${t}" ${n}><span>${e}</span>${c.external(13)}</a>`}function ot(){var K,u,i,m,y,R,z,re,ie,le,de;const e=document.getElementById("app");if(!e)return;let t=et(),r=F[0].id,d="all",n=null,o=!1,s=!1;const w=nt();document.documentElement.setAttribute("data-theme",t),e.innerHTML=`
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="ONE PIECE : GRAND VOYAGE 아이콘" />
        <span>${v.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${t==="dark"?c.sun(17):c.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${c.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="ONE PIECE : GRAND VOYAGE 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${v.shortTitle}</span>
            <span class="brand-tag">대항해 · 카드 콤보 SLG</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${c.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${c.gamepad(17)}<span>시스템 · 조작</span></a>
          <a class="nav-link" href="#videos" data-nav="videos">${c.film(17)}<span>영상관</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${c.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${c.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${c.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${c.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${c.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${c.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${t==="dark"?c.moon(16):c.sun(16)}</span>
              <span id="theme-label-slot">${t==="dark"?"다크 그랜드라인":"라이트 항해도"}</span>
            </span>
            <span class="pill tabular">${v.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <section id="discover" class="page-section">
          <div class="hero-card">
            <img class="hero-bg-pixel" src="./media/bg_grand_voyage_hero.jpg" alt="고잉 메리호 위대한 항로 키비주얼" />
            <div class="hero-scrim"></div>
            <div class="hero-inner">
              <img class="hero-logo-img" src="./media/logo_onepiece_gv.png" alt="ONE PIECE : GRAND VOYAGE 로고" />
              <h1 class="hero-title">${v.heroHeadline}</h1>
              <p class="hero-copy">${v.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${v.webPlayUrl}">
                  ${c.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <a class="btn-secondary" href="${w.href}" download="${w.filename}">
                  ${c.download(15)}
                  <span>${w.label}</span>
                </a>
                <button class="btn-secondary" id="open-hero-trailer" type="button">
                  ${c.film(15)}
                  <span>소개 영상 · 00:32</span>
                </button>
              </div>
            </div>
          </div>

          <div class="app-strip">
            <div class="app-strip-top">
              <div class="app-identity">
                <img class="app-icon-lg" src="./media/icon.png" alt="ONE PIECE : GRAND VOYAGE 아이콘" />
                <div class="app-title-stack">
                  <h2>${v.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${v.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>대항해시대풍 항해 SLG · 순수 7카드 콤보 · 원작 1~4부 36아크</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${v.webPlayUrl}">
                ${c.playSolid(14)}
                <span>웹에서 바로 플레이</span>
              </a>
            </div>

            <div class="specs-bar">
              <div class="spec-cell">
                <span class="spec-label">세계 · 항구</span>
                <span class="spec-value tabular">95개 섬 · 12적대 거점</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">덱 · 필살기 체계</span>
                <span class="spec-value tabular">순수 7카드 · 5태그 조합</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">원작 스토리</span>
                <span class="spec-value tabular">1~4부 36아크 완비</span>
              </div>
              <div class="spec-cell">
                <span class="spec-label">지원 플랫폼</span>
                <span class="spec-value">웹(WebGL) · Win · macOS · Android</span>
              </div>
            </div>
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">순수 7카드 덱 · 5태그 필살기 · 거점 강습</h2>
              <p class="section-desc">단 7종류의 카드로 20장 덱을 자유롭게 짜고, 캐릭터별 고유 커맨드와 대항해시대식 7일 주기 항해 루프를 즐깁니다.</p>
            </div>
            <a class="btn-chip" href="#videos">
              <span>실플레이 영상 보기</span>${c.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-guide-deck">
            <div class="ctrl-keycap-board" aria-label="핵심 카드 태그 및 단축키">
              <div class="ctrl-hand-col">
                <span class="ctrl-hand-label">기본 전투 5태그 (20장 자유 비율)</span>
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
                  <h3>순수 7카드 20장 비율 조합</h3>
                </div>
                <p>이름 다른 수십 장을 모으는 대신 <strong>약·강·특·광역·방어 5기본 카드</strong>와 <strong>뼈 붙은 고기·동료의 술 2서포트</strong>만으로 20장 덱을 짭니다. 강타 위주 폭딜 덱부터 속공·방어·회복 중심 덱까지 자유롭게 구성하세요.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill pill-crimson">캐릭터별 고유 커맨드</span>
                  <h3>5태그 조합 필살기 · 합체 오의</h3>
                </div>
                <p>모든 동료가 각자 다른 5태그 콤보(예: <code>강→강</code>, <code>약→약→강</code>, <code>약→약→특→광역→강</code>)를 가집니다. 순서를 맞춰 카드를 내면 전용 한글 컷인 필살기와 동료 합체 오의가 터집니다.</p>
              </article>

              <article class="ctrl-pillar-card">
                <div class="ctrl-pillar-head">
                  <span class="pill">대항해시대풍 주기</span>
                  <h3>7일 한정 상점 · 적대 거점 강습</h3>
                </div>
                <p>선술집 고기·술 카드(0~3장)와 보급창 해루석 그물탄 등은 <strong>7일마다 항구별로 랜덤 재입고</strong>됩니다. 해적은 해군 지부(현상금·EXP), 해군·헌터는 해적 요새(명성·전공)를 강습해 성장할 수 있습니다.</p>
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
              <span><strong>단축키 한눈에 보기:</strong> 항해·항구 화면 <code>D</code> 덱 빌더 · <code>N</code> 세계경제신문/수배서 · 전투 중 <code>1~5</code> 손패 배치 · <code>E</code> 턴 넘기기 · <code>Space</code> 합 결산/일시정지 · <code>Tab</code> 선봉 교대 · <code>[1·2·3·4]</code> 전투 휴대품 사용</span>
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
                    <span>YouTube에서 보기</span>${c.external(13)}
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
              <p class="section-desc">macOS와 Windows 64비트용 단독 설치 패키지를 바로 내려받을 수 있습니다.</p>
            </div>
            <div class="filter-pills" id="edition-filters" role="group" aria-label="플랫폼 필터">
              <button class="filter-btn is-active" data-filter="all" type="button">전체 <span class="tabular">4</span></button>
              <button class="filter-btn" data-filter="web" type="button">웹 플레이</button>
              <button class="filter-btn" data-filter="windows" type="button">Windows</button>
              <button class="filter-btn" data-filter="macos" type="button">macOS</button>
              <button class="filter-btn" data-filter="android" type="button">Android</button>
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
              <p class="section-desc">원하는 OS 버튼을 누르면 즉시 파일이 다운로드되며, 최초 실행 보안 해제 가이드를 함께 제공합니다.</p>
            </div>
          </div>

          <div class="owner-stats-panel" id="owner-stats-panel" hidden></div>

          <div class="releases-list" id="releases-list"></div>

          <div class="gatekeeper-box">
            <div>
              <div class="spec-label">macOS 최초 실행 시 보안 경고 해제 명령어</div>
              <div class="gatekeeper-code">${v.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${c.copy(15)}</span>
              <span id="copy-label-slot">명령어 복사</span>
            </button>
          </div>

          <div class="faq-list" id="faq-list"></div>
        </section>

        <section id="board" class="page-section">
          <div id="feedback-board-root"></div>
        </section>

        <footer class="portal-footer">
          <span>${v.legalNotice}</span>
          <a href="#downloads">최신 빌드 ${v.latestVersion}</a>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="trailer-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-trailer-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="modal-trailer-title">원피스 : 위대한 항해 v1.3.1 공식 소개 영상 · 00:32</span>
          <button class="modal-close" id="close-trailer-modal" type="button" aria-label="영상 닫기">${c.close(18)}</button>
        </div>
        <div class="modal-video-wrap" id="modal-video-wrap"></div>
      </div>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${c.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_battle_clash.jpg" alt="1인칭 카드 콤보 배틀" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${c.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${c.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;function I(){const a=F.find(x=>x.id===r)||F[0],p=document.getElementById("theater-viewport"),l=document.getElementById("theater-title"),g=document.getElementById("theater-sub"),O=document.getElementById("theater-badge"),W=document.getElementById("theater-yt-link"),Y=document.getElementById("video-playlist");!p||!l||!g||!O||!Y||(p.classList.toggle("is-vertical",a.aspect==="9/16"&&!a.youtubeId),p.innerHTML=at(a),l.textContent=a.title,g.textContent=a.subtitle,O.textContent=`${a.aspect} · ${a.duration}`,W&&(a.youtubeId?(W.href=tt(a),W.hidden=!1):W.hidden=!0),Y.innerHTML=F.map(x=>`
      <button class="video-item ${x.id===a.id?"is-selected":""}" data-video-id="${x.id}" type="button">
        <div class="video-thumb-wrap">
          <img src="${x.poster}" alt="${x.title}" />
          <span class="video-dur-badge tabular">${x.duration}</span>
        </div>
        <div class="video-item-meta">
          <h3>${x.title}</h3>
          <p>${x.subtitle}</p>
        </div>
      </button>
    `).join("")+`
      <div class="playlist-note">
        <strong>개발 영상 업데이트:</strong> 실플레이 트레일러와 주요 기능 쇼츠, 후속 스토리(정상전쟁~신세계) 프리뷰가 순차적으로 추가됩니다.
      </div>
    `,Y.querySelectorAll("[data-video-id]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.videoId;q&&q!==r&&(r=q,I())})}))}function E(){const a=document.getElementById("editions-grid");if(!a)return;const p=d==="all"?ce:ce.filter(l=>l.platformKey===d);a.innerHTML=p.map(l=>`
      <article class="edition-card">
        <div class="edition-media">
          <img src="${l.image}" alt="${l.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${st(l.platformKey)}<span>${l.platformLabel} · ${l.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${l.title}</h3>
          <p>${l.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${l.requirement} · ${l.sizeText}</span>
            <div class="edition-actions">
              ${Q(l.actionLabel,l.actionHref,{downloadFilename:l.downloadFilename,external:l.external})}
              ${l.secondaryAction?Q(l.secondaryAction.label,l.secondaryAction.href,{downloadFilename:l.secondaryAction.downloadFilename,external:l.secondaryAction.external,secondary:!0}):""}
            </div>
          </div>
        </div>
      </article>
    `).join("")}function A(){const a=document.getElementById("preview-grid");a&&(a.innerHTML=J.map((p,l)=>`
      <button class="shot-card" type="button" data-shot-idx="${l}">
        <div class="shot-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${p.title}</h3>
          <p>${p.caption}</p>
        </div>
      </button>
    `).join(""),a.querySelectorAll("[data-shot-idx]").forEach(p=>{p.addEventListener("click",()=>{const l=Number(p.dataset.shotIdx??"0");M(l)})}))}function $(){const a=document.getElementById("releases-list"),p=document.getElementById("faq-list");if(a&&Z.length>0){const l=Z[0],g=Z.slice(1);a.innerHTML=`
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${l.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${l.platform} · ${l.sizeText} · ${l.date}</span>
            </div>
            <div class="release-downloads">
              ${l.downloads.map(O=>Q(O.label,O.href,{downloadFilename:O.filename,secondary:!O.primary})).join("")}
            </div>
          </div>
          <ul class="release-notes">
            ${l.highlights.map(O=>`<li>${O}</li>`).join("")}
          </ul>
        </article>
        ${g.length>0?`
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${g.length}개 버전)</span>
              ${c.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${g.map(O=>`
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${O.version}</span>
                    <span class="release-sub tabular">${O.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${O.highlights.map(W=>`<li>${W}</li>`).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </details>
        `:""}
      `}p&&(p.innerHTML=Se.map((l,g)=>`
        <details class="faq-item" ${g===0?"open":""}>
          <summary>
            <span>${l.question}</span>
            ${c.chevronDown(16)}
          </summary>
          <div class="faq-body">${l.answer}</div>
        </details>
      `).join(""))}function N(a){t=a,document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem(Ae,a)}catch{}const p=document.getElementById("theme-icon-slot"),l=document.getElementById("theme-label-slot"),g=document.getElementById("mobile-theme-btn");p&&(p.innerHTML=a==="dark"?c.moon(16):c.sun(16)),l&&(l.textContent=a==="dark"?"다크 그랜드라인":"라이트 항해도"),g&&(g.innerHTML=a==="dark"?c.sun(17):c.moon(17))}function L(){const a=document.getElementById("trailer-modal"),p=document.getElementById("modal-video-wrap");if(!a||!p)return;const l=F[0];l.youtubeId?p.innerHTML=$e(l.youtubeId,l.title,!0):p.innerHTML=`<video controls autoplay playsinline src="${l.localSrc}" poster="${l.poster}"></video>`,a.hidden=!1}function k(){const a=document.getElementById("trailer-modal"),p=document.getElementById("modal-video-wrap");!a||!p||(a.hidden=!0,p.innerHTML="")}function M(a){const p=document.getElementById("lightbox-modal"),l=document.getElementById("lightbox-img"),g=document.getElementById("lightbox-cap-title"),O=document.getElementById("lightbox-cap-desc"),W=document.getElementById("lightbox-title");if(!p||!l||!g||!O||!W)return;const Y=J.length,x=(a%Y+Y)%Y;n=x;const q=J[x];l.src=q.image,l.alt=q.title,W.textContent=`${x+1} / ${Y} · ${q.title}`,g.textContent=q.title,O.textContent=q.caption,p.hidden=!1}function P(){const a=document.getElementById("lightbox-modal");a&&(a.hidden=!0),n=null}(K=document.getElementById("theme-toggle-btn"))==null||K.addEventListener("click",()=>{N(t==="dark"?"light":"dark")}),(u=document.getElementById("mobile-theme-btn"))==null||u.addEventListener("click",()=>{N(t==="dark"?"light":"dark")});const b=document.getElementById("portal-sidebar");(i=document.getElementById("mobile-menu-btn"))==null||i.addEventListener("click",()=>{o=!o,b==null||b.classList.toggle("is-open",o)}),document.querySelectorAll("#sidebar-nav .nav-link").forEach(a=>{a.addEventListener("click",()=>{o=!1,b==null||b.classList.remove("is-open")})}),(m=document.getElementById("open-hero-trailer"))==null||m.addEventListener("click",L),(y=document.getElementById("close-trailer-modal"))==null||y.addEventListener("click",k),(R=document.getElementById("trailer-modal"))==null||R.addEventListener("click",a=>{a.target===a.currentTarget&&k()}),(z=document.getElementById("close-lightbox-modal"))==null||z.addEventListener("click",P),(re=document.getElementById("lightbox-modal"))==null||re.addEventListener("click",a=>{a.target===a.currentTarget&&P()}),(ie=document.getElementById("lightbox-prev"))==null||ie.addEventListener("click",()=>{n!==null&&M(n-1)}),(le=document.getElementById("lightbox-next"))==null||le.addEventListener("click",()=>{n!==null&&M(n+1)}),document.addEventListener("keydown",a=>{if(a.altKey&&a.shiftKey&&(a.key==="D"||a.key==="d")){a.preventDefault(),C();return}a.key==="Escape"?(k(),P()):n!==null&&a.key==="ArrowLeft"?M(n-1):n!==null&&a.key==="ArrowRight"&&M(n+1)}),document.querySelectorAll("#edition-filters .filter-btn").forEach(a=>{a.addEventListener("click",()=>{d=a.dataset.filter??"all",document.querySelectorAll("#edition-filters .filter-btn").forEach(l=>{l.classList.toggle("is-active",l===a)}),E()})}),(de=document.getElementById("copy-gatekeeper-btn"))==null||de.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(v.gatekeeperCmd),s=!0;const a=document.getElementById("copy-icon-slot"),p=document.getElementById("copy-label-slot");a&&(a.innerHTML=c.check(15)),p&&(p.textContent="복사 완료"),setTimeout(()=>{s&&(s=!1,a&&(a.innerHTML=c.copy(15)),p&&(p.textContent="명령어 복사"))},2e3)}catch{}});const f=[...document.querySelectorAll("#sidebar-nav .nav-link")],T=new IntersectionObserver(a=>{for(const p of a)if(p.isIntersecting){const l=p.target.id;f.forEach(g=>g.classList.toggle("is-active",g.dataset.nav===l))}},{rootMargin:"-22% 0px -65% 0px",threshold:.05});["discover","controls","videos","editions","preview","downloads","board"].forEach(a=>{const p=document.getElementById(a);p&&T.observe(p)});const _=document.getElementById("owner-stats-panel"),H=document.getElementById("owner-total-pill");function S(){ye(!1),_&&(_.hidden=!0,_.innerHTML=""),H&&(H.hidden=!0,H.textContent="")}function G(a=!1){_&&(ye(!0),X(_,H,S,a))}function C(){ke()?S():G(!0)}I(),E(),A(),$();const V=document.getElementById("feedback-board-root");V&&Ge(V,v.latestVersion),Xe()&&G(!1),Ve(),document.addEventListener("click",a=>{if(!a.isTrusted)return;const p=a.target instanceof Element?a.target.closest("a[href]"):null;if(!p)return;const l=p.getAttribute("href")||"",g=Ue(l);g&&Ye(g,v.latestVersion,"portal",a)})}ot();
