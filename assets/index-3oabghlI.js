(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))d(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&d(s)}).observe(document,{childList:!0,subtree:!0});function o(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function d(n){if(n.ep)return;n.ep=!0;const r=o(n);fetch(n.href,r)}})();const m={gameTitle:"원피스 : 위대한 항해",shortTitle:"원피스 : 위대한 항해",heroHeadline:"위대한 항로를 가르는 7카드의 일격.",heroDescription:"삼국지식 전 캐릭터 147명 자유 선택(나미·츄·해군·칠무해·사황·초신성 포함), 대항해시대풍 95개 항구 실시간 항해·교역, 순수 7카드 25장 대칭 정통 덱사(Deck-Out) 배틀, 그리고 이스트 블루부터 마린포드 정상결전·3D2Y(Wave 5)까지 원피스 제1부 전 46아크와 100% 원작 컬러 만화 초상화·CG를 한 편에 담았습니다.",latestVersion:"v1.4.0",webPlayUrl:"./play/",dmgDirectUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",dmgFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",winExeUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",winExeFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",androidApkUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",androidApkFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",gatekeeperCmd:'xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"',legalNotice:"비영리·비상업 개인 팬메이드 프로젝트 · ONE PIECE © Eiichiro Oda / Shueisha · Toei Animation"},Se=[{id:"rtk-all-147",pillLabel:"NEW · 삼국지 무장제 147명",pillTone:"crimson",title:"전 캐릭터 147명 자유 출항 & 거병·독립",description:"루피뿐 아니라 나미·츄(아론 일당)·해군 3대장·가프·센고쿠·칠무해·사황·초신성·재야 무장까지 전 147명 누구로든 출항합니다. 7개 세력 탭·역할 필터·정렬·실시간 검색과 선술집 거병·독립 선언, 전 15개 세력 간부/선원 플레이를 모두 지원합니다."},{id:"wave5-summit-war",pillLabel:"NEW · Wave 5 제1부 완결",pillTone:"crimson",title:"아마존 릴리~마린포드 정상결전·3D2Y 46아크",description:"후샤 마을부터 알라바스타·하늘섬·워터세븐·에니에스 로비·스릴러 바크·샤본디 제도를 거쳐 아마존 릴리·임펠 다운·마린포드 정상결전·루스카이나 3D2Y까지 원피스 제1부 전 46아크 대서사를 완결했습니다."},{id:"deck-out-25",pillLabel:"정통 25장 대칭 덱사",pillTone:"gold",title:"순수 7카드 25장 덱 & 569종 5태그 콤보",description:"약·강·특·광역·방어 5기본 카드와 고기·술 2서포트로 25장 덱을 자유롭게 구성합니다. 1턴 무료 첫 패 셔플([R])과 미사용 패 유지, 캐릭터별 고유 5태그 필살기 커맨드·합체 오의로 치열한 대칭 덱사 심리전을 펼칩니다."},{id:"colored-manga-art",pillLabel:"원작 고증 · 100% 컬러 만화",pillTone:"gold",title:"컬러 만화 초상화 307종 & 스토리 CG 101종",description:"전 147명 플레이어블 무장과 스토리 보스·전위 100%에 원작 디지털 컬러 만화 기반 PC-98 도트 초상화(307종)를 적용하고, Wave 5 신규 24종을 포함한 총 101종의 컬러 만화 스토리 CG를 수록했습니다."},{id:"great-voyage-world",pillLabel:"대항해시대풍 · 95개 섬",pillTone:"default",title:"실시간 항해·교역 · 7일 한정 상점 & 요새 강습",description:"95개 항구와 캄 벨트를 항해하며 특산품 교역과 7일 주기 랜덤 한정 상점(고기·술·해루석 그물탄)을 이용합니다. 해적은 해군 지부(현상금·EXP), 해군·헌터는 해적 요새(명성·계급)를 강습해 세력을 키웁니다."},{id:"endgame-crossplay",pillLabel:"엔드 콘텐츠 · 3중 영구 저장",pillTone:"default",title:"4대 시련 · 무한 임펠 다운 & 웹·PC·모바일 지원",description:"버스터 콜 생존전·무회복 지옥·랜덤 로그포스·무한 임펠 다운으로 육성한 덱을 시험하세요. WebGL(/play/)에서는 LocalStorage + IndexedDB + .json 백업 3중 영구 저장을 지원하며 v1.3.1 기존 세이브도 완벽 호환됩니다."}],F=[{id:"trailer-1080p",title:"원피스 : 위대한 항해 v1.3.1 공식 트레일러 (16:9 풀HD)",subtitle:"25장 대칭 정통 덱사 · 첫 패 무료 셔플 · 100% 원작 컬러 만화 초상화 · 1~4부 36아크 실플레이",duration:"00:32",aspect:"16/9",tag:"대표 트레일러",localSrc:"",youtubeId:"TkZAStkXMp8",poster:"./media/poster_opening.jpg",publishedAt:"2026. 12. 01."},{id:"trailer-shorts",title:"원피스 : 위대한 항해 v1.3.1 세로 쇼츠 (9:16)",subtitle:"모바일 세로 화면에 맞춘 25장 정통 덱사 콤보 & 100% 원작 컬러 만화 한글 컷인 하이라이트 #Shorts",duration:"00:32",aspect:"9/16",tag:"쇼츠 버전",localSrc:"",youtubeId:"WQTvn9fKQOg",poster:"./media/shot_battle_clash.jpg",publishedAt:"2026. 12. 01."}],ce=[{id:"web-play",platformKey:"web",platformLabel:"Web Play",badge:"INSTANT BROWSER",title:"웹에서 바로 플레이 (설치 불필요)",version:"v1.4.0",sizeText:"브라우저 즉시 실행",summary:"별도 설치 없이 브라우저에서 즉시 플레이하는 WebGL 버전입니다. 전 147명 자유 선택과 Wave 5 정상결전 완결을 포함하며 IndexedDB + LocalStorage 이중 영구 저장 및 .json 백업을 지원합니다.",image:"./media/shot_title.jpg",actionLabel:"▶ 웹에서 바로 플레이",actionHref:"./play/",external:!1,requirement:"Chrome · Edge · Safari · Firefox"},{id:"windows-exe",platformKey:"windows",platformLabel:"Windows EXE",badge:"WINDOWS 64-BIT",title:"Windows 원클릭 설치파일 (.exe)",version:"v1.4.0",sizeText:"327 MB",summary:"압축을 풀 필요 없이 실행해 바로 설치·플레이할 수 있는 Windows x64 공식 설치파일입니다. 바탕화면 바로가기 자동 생성 및 기존 세이브 자동 유지.",image:"./media/shot_battle_clash.jpg",actionLabel:"설치파일 (.exe) 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",external:!1,requirement:"Windows 10 / 11 (x64)"},{id:"macos-dmg",platformKey:"macos",platformLabel:"macOS DMG",badge:"MACOS UNIVERSAL",title:"macOS 설치용 패키지 (.dmg)",version:"v1.4.0",sizeText:"356 MB",summary:"Unity 6 기반 단독 실행 앱번들(ONE PIECE GRAND VOYAGE.app)과 응용 프로그램 링크가 담긴 macOS용 디스크 이미지입니다.",image:"./media/shot_port_plaza.jpg",actionLabel:"DMG 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",external:!1,requirement:"macOS 12+ (Apple Silicon / Intel)"},{id:"android-apk",platformKey:"android",platformLabel:"Android APK",badge:"ANDROID ARM64",title:"Android 설치파일 (.apk)",version:"v1.4.0",sizeText:"325 MB",summary:"스마트폰·태블릿용 64비트 ARM64 IL2CPP 네이티브 빌드입니다. 가로 화면 고정, 노치 SafeArea, 해도 2손가락 핀치 줌, 섬 터치 보정 및 터치 스킵을 지원합니다.",image:"./media/shot_sea_voyage.jpg",actionLabel:"Android APK 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",external:!1,requirement:"Android 8.0+ (ARM64)"}],J=[{id:"battle-clash",title:"25장 대칭 정통 덱사 · 순수 7카드 1인칭 배틀",caption:"약·강·특·광역·방어 5기본 카드 + 고기·술 서포트 2종으로 25장 덱을 짜고, 1턴 무료 첫 패 셔플과 미사용 패 유지·리필로 아군·적군 대칭 덱사 심리전을 펼칩니다.",image:"./media/shot_battle_clash.jpg"},{id:"deck-builder",title:"단순·직관 순수 7카드 25장 덱 빌더 [D]",caption:"강공격 위주 폭딜 덱부터 약공격 콤보·광역 제압·고기·술 회복형까지 25장 비율을 취향대로 조합해 저장할 수 있습니다.",image:"./media/shot_deck_builder.jpg"},{id:"story-dialogue",title:"1~5부 원작 만화책 46아크 · 정상결전 1부 완결",caption:"후샤 마을 → 알라바스타 → 하늘섬·에니에스 로비 → 스릴러 바크·샤본디 제도 → 아마존 릴리·임펠 다운·마린포드 정상결전·3D2Y까지 원작 명대사와 컬러 만화 CG 101종을 수록했습니다.",image:"./media/shot_story_dialogue.jpg"},{id:"port-plaza",title:"항구 광장 & 7개 시설 한눈에 탐색",caption:"시장·보급·선원·조선소·선술집·의뢰·섬 탐색·영구지침을 직관적인 항구 전경 위에서 곧바로 드나듭니다.",image:"./media/shot_port_plaza.jpg"},{id:"port-tavern",title:"선술집 동료 영입 · 고기·술 카드 상점",caption:"동료를 만나거나 7일 주기·항구별 랜덤 한정 재고로 판매되는 「해적의 뼈 붙은 고기」「동료의 술」 카드를 구매해 덱에 편성합니다.",image:"./media/shot_port_tavern.jpg"},{id:"port-supplies",title:"7일 주기 보급 · 전투 휴대품 상점",caption:"식량·물·선원 보급과 함께 7일마다 재입고되는 특제 구급약·화약 폭탄·화염 다이얼·해루석 그물탄을 구비해 출항합니다.",image:"./media/shot_port_supplies.jpg"},{id:"sea-voyage",title:"대항해시대풍 위대한 항로 실시간 항해",caption:"바람과 캄 벨트, 95개 섬의 교역 차익과 진영별 적대 거점(해군 지부 / 사황 해적 요새) 강습을 오가며 세력을 키웁니다.",image:"./media/shot_sea_voyage.jpg"},{id:"challenge-mode",title:"엔드 콘텐츠 · 4대 시련 & 무한 임펠 다운",caption:"버스터 콜 생존전, 무회복 지옥, 랜덤 로그포스, 무한 임펠 다운까지 덱과 캐릭터 육성을 극한으로 시험할 수 있습니다.",image:"./media/shot_challenge.jpg"},{id:"title-screen",title:"원피스 : 위대한 항해 타이틀 & 뉴스쿠 공지",caption:"고잉 메리호 픽셀 키비주얼 위에서 스토리·자유 모드(전 147명)·챌린지·이어하기와 인게임 뉴스쿠 업데이트 알림을 바로 확인합니다.",image:"./media/shot_title.jpg"}],Z=[{version:"v1.4.0",date:"2026. 12. 02.",isLatest:!0,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 327 MB / DMG 356 MB / APK 325 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk"}],highlights:["삼국지 무장제 스타일 [전 캐릭터 147명 자유 선택] 도입: 나미·츄·아론 일당·해군(가프/센고쿠/3대장)·칠무해·사황·초신성·재야 무장까지 누구로든 출항 가능 (세력 7탭 · 역할 필터 · 정렬 · 실시간 검색 · 랜덤 선택)","전 15개 세력 개방 & 간부/선원 신분 출항 지원: 세력 동료 합류 요청 · 선술집 거병·독립 선언 · 전 캐릭터 25장 전용/아키타입 덱 & 569종 필살기 콤보 완비","메인 스토리 Wave 5 [정상결전 사가 · 제1부 완결] 10아크 추가: 아마존 릴리(2) → 임펠 다운(3) → 마린포드 정상결전(4) → 루스카이나 3D2Y 제1부 에필로그(1)","원작 디지털 컬러 만화 기반 Wave 5 스토리 CG 24종(총 101종) 및 신규 무장 초상화 23종(총 307종, 전 147명 100% 탑재)","세이브 슬롯 주인공 초상화·이름·소속 표시 및 v1.3.1 기존 세이브 완벽 호환 (Windows / macOS / Android / WebGL)"]},{version:"v1.3.1",date:"2026. 12. 01.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 301 MB / DMG 328 MB / APK 299 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk"}],highlights:["25장 대칭 정통 덱사(Deck-Out) 전투 규칙 도입: 아군·적군 모두 25장 덱으로 싸우며 사용한 카드만 폐기, 미사용 패는 유지된 채 보충 · 덱과 손패가 0장이 되면 덱사 승패 판정","1턴 한정 무료 첫 패 셔플([R], 덱 소모 0장) · 상단 2줄 실시간 내 덱/적 덱 현황 HUD · 잔여 5장 이하 경고 펄스 & 마지막 손패 경고 배너 · 결과 보고서 [덱 소진 승부] 연출 추가","스토리 보스 33종 & 전위 60종 100% 원작 디지털 컬러 만화 PC-98 초상화 완성 (CP9·T본·파시피스타·디스코 등 11종 전면 교체) + 초반 전위 체력 밸런스 & 1부 고증 보완","타이틀 화면 뉴스쿠(News Coo) 공지사항 · 버전별 업데이트 내역 게시판 & 새 버전 자동 알림 추가 (OS별 바로 받기 · 세이브 자동 유지)","웹 브라우저 즉시 플레이(WebGL · IndexedDB/LocalStorage 3중 영구 저장 + .json 파일 백업/복원), Windows 원클릭 설치파일(.exe), Android ARM64(.apk, 핀치 줌·노치 SafeArea) 정식 지원"]},{version:"v1.3.0",date:"2026. 11. 26.",isLatest:!1,platform:"macOS · Windows (이전 아카이브)",sizeText:"이전 업데이트",downloads:[],highlights:["순수 7카드(약·강·특·광역·방어 + 고기·술) 자유 비율 덱 & 전 캐릭터 고유 5태그 필살기 커맨드 체계 완성","대항해시대풍 7일 주기 랜덤 한정 상점: 선술집 고기·술 카드(0~3장) 및 보급창 해루석 그물탄 등 항구별 희귀 재고 순환","진영별 적대 거점 입항 제한 & 요새 강습 시스템: 해적은 해군 지부(쉘즈타운~뉴 마린포드) 강습으로 경험치·현상금(WANTED) 파밍, 해군·헌터는 해적 요새(아론파크~하치노스) 토벌로 명성·해군 전공·승진 획득 (제압 시 7일 주기 개방)","1~4부(이스트 블루~알라바스타~하늘섬·워터세븐·에니에스 로비~스릴러 바크·샤본디 제도) 전 36개 아크 원작 만화책 고증 교정 및 진행 블로커 전면 해결"]}],Le=[{question:'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',answer:'비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"</code>'},{question:'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',answer:"비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다."},{question:"웹 플레이(WebGL)에서 저장한 기록은 브라우저를 닫아도 유지되나요?",answer:"네! 저장 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되므로 탭이나 브라우저를 닫았다 열어도 그대로 이어하기가 가능합니다. 또한 인게임 저장/불러오기 창이나 웹 상단 바에서 <strong>⬇ 백업(.json) / ⬆ 복원(.json)</strong>을 누르면 파일로 보관하거나 다른 PC로 옮길 수도 있습니다."},{question:"Android에서 .apk 설치는 어떻게 하나요? 세이브 파일도 유지되나요?",answer:"다운로드한 <code>ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk</code>를 누른 뒤, 브라우저의 <strong>출처를 알 수 없는 앱 설치 허용</strong>을 켜고 설치하면 됩니다. 가로 화면·노치 SafeArea·2손가락 핀치 줌·터치 조작을 지원하며, 향후 새 버전 <code>.apk</code>를 덮어 설치해도 기존 세이브 파일이 그대로 유지됩니다."},{question:"덱은 어떻게 짜고, 25장 덱사와 필살기는 어떻게 작동하나요?",answer:"전투 덱은 오직 7종(약·강·특·광역·방어 + 선술집에서 사 모으는 고기·술)의 비율을 25장 범위 내에서 원하는 대로 조합합니다. 아군과 적군 모두 25장 덱으로 싸우며, 1턴에는 <code>R</code> 키로 첫 패를 무료 셔플할 수 있습니다. 사용한 카드만 폐기되고 미사용 카드는 손패에 남으며, 덱과 손패가 모두 0장이 되면 덱사로 승패가 결정됩니다. 각 캐릭터의 5태그 커맨드 순서에 맞춰 카드를 배치하고 <code>Space</code>로 격돌하면 필살기와 컷인이 발동합니다."},{question:"해적이나 해군으로 시작하면 적대 항구는 아예 못 들어가나요?",answer:"단순 입항은 거부되지만, 항구 봉쇄 화면에서 <strong>⚔ 요새 강습 개시!</strong>를 선택해 수비 사령관을 격파할 수 있습니다. 해적은 막대한 경험치와 현상금(WANTED)을, 해군·헌터는 명성과 해군 전공·승진 보상을 얻으며, 승리 후 이번 7일 주기 동안 해당 항구 시설을 자유롭게 이용할 수 있습니다."},{question:"상업적 목적이나 수익 창출이 있는 프로젝트인가요?",answer:"아닙니다. 본 프로젝트는 원피스 원작과 대항해시대풍 전략 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다."}];function v(e,t=18,o=""){return`<svg class="icon ${o}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const c={home:(e=18)=>v('<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-6h5v6" />',e),playSolid:(e=16)=>`<svg class="icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>`,film:(e=18)=>v('<rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M2 12h20" /><path d="M2 8h5" /><path d="M2 16h5" /><path d="M17 8h5" /><path d="M17 16h5" />',e),grid:(e=18)=>v('<rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />',e),download:(e=18)=>v('<path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />',e),sun:(e=17)=>v('<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M6.34 17.66l-1.41 1.41" /><path d="M19.07 4.93l-1.41 1.41" />',e),moon:(e=17)=>v('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />',e),monitor:(e=18)=>v('<rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />',e),smartphone:(e=18)=>v('<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M12 18h.01" />',e),globe:(e=18)=>v('<circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',e),cube:(e=18)=>v('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" /><path d="M12 22V12" /><path d="M20.5 7L12 12 3.5 7" />',e),external:(e=15)=>v('<path d="M15 3h6v6" /><path d="M10 14L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',e),close:(e=18)=>v('<path d="M18 6L6 18" /><path d="M6 6l12 12" />',e),arrowLeft:(e=18)=>v('<path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />',e),arrowRight:(e=18)=>v('<path d="M5 12h14" /><path d="M12 5l7 7-7 7" />',e),chevronDown:(e=16)=>v('<path d="M6 9l6 6 6-6" />',e),copy:(e=15)=>v('<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />',e),check:(e=15)=>v('<path d="M20 6L9 17l-5-5" />',e),menu:(e=20)=>v('<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />',e),messageSquare:(e=18)=>v('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',e),gamepad:(e=18)=>v('<rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4" /><path d="M8 10v4" /><circle cx="15.5" cy="11" r="0.9" fill="currentColor" /><circle cx="18" cy="13" r="0.9" fill="currentColor" />',e),refresh:(e=15)=>v('<path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" /><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />',e)},re="darkrabbitkr-oss/onepiece",xe=`https://api.github.com/repos/${re}/issues?state=all&per_page=30`,Ie=`https://github.com/${re}/issues/new`,ee=`https://github.com/${re}/issues`,Oe="https://youtu.be/TkZAStkXMp8",pe="dr-opgv-board-cache-v1",Te=6e4,j={notice:{label:"공지",badgeClass:"board-badge-notice"},bug:{label:"버그 제보",badgeClass:"board-badge-bug",prefix:"[버그]",titlePlaceholder:"예: 알라바스타 왕가의 묘 보스전 직전 대화 진행이 멈춤",bodyPlaceholder:"발생한 상황, 재현 순서, 사용 중인 기기/환경을 자세히 적어주세요."},typo:{label:"오타 · 고증",badgeClass:"board-badge-typo",prefix:"[오타/고증]",titlePlaceholder:"예: 원작 기술명·현상금·캐릭터 어투 오타 제보",bodyPlaceholder:"오타가 보이는 화면 위치와 올바른 표기를 알려주세요."},feature:{label:"업데이트 희망",badgeClass:"board-badge-feature",prefix:"[업데이트 희망]",titlePlaceholder:"예: 신규 캐릭터 콤보 추가 또는 항해 편의 기능 제안",bodyPlaceholder:"추가되길 원하는 기능, 캐릭터·덱 밸런스 의견을 적어주세요."},feedback:{label:"자유 의견",badgeClass:"board-badge-feedback",prefix:"[의견]",titlePlaceholder:"예: 플레이 소감 및 전체적인 의견",bodyPlaceholder:"게임을 즐기며 느낀 점이나 응원의 메시지를 남겨주세요."}},Me=["bug","typo","feature","feedback"];function B(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function ue(e){const t=e.trim();return t?B(t).replace(/\r?\n/g,"<br />"):'<span class="board-empty-inline">작성된 본문 내용이 없습니다.</span>'}function be(e){return e==="darkrabbitkr-oss"?"Darkrabbit (개발자)":e||"익명"}function he(e){if(!e)return"";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?`${t[1]}. ${t[2]}. ${t[3]}.`:e.slice(0,10)}function _e(e){const t=new Set((Array.isArray(e)?e:[]).map(o=>String((o==null?void 0:o.name)??"").trim().toLowerCase()).filter(Boolean));return t.has("notice")?"notice":t.has("bug")?"bug":t.has("typo")?"typo":t.has("feature")?"feature":"feedback"}function me(e){return[...e].sort((t,o)=>{const d=t.category==="notice"?0:1,n=o.category==="notice"?0:1;if(d!==n)return d-n;const r=t.state==="open"?0:1,s=o.state==="open"?0:1;return r!==s?r-s:o.number-t.number})}async function Pe(e=!1){if(!e)try{const r=sessionStorage.getItem(pe);if(r){const s=JSON.parse(r);if(s&&typeof s.fetchedAt=="number"&&Array.isArray(s.issues)&&Date.now()-s.fetchedAt<Te)return me(s.issues)}}catch{}const t=await fetch(xe,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub Issues API HTTP ${t.status}`);const o=await t.json(),d=(Array.isArray(o)?o:[]).filter(r=>!r.pull_request&&typeof r.number=="number").map(r=>{var s;return{id:Number(r.id??0),number:Number(r.number??0),title:String(r.title??""),body:String(r.body??""),state:r.state==="closed"?"closed":"open",category:_e(r.labels),author:String(((s=r.user)==null?void 0:s.login)??""),createdAt:String(r.created_at??""),comments:Number(r.comments??0)||0,commentsUrl:String(r.comments_url??""),htmlUrl:String(r.html_url??ee)}}),n=me(d);try{sessionStorage.setItem(pe,JSON.stringify({fetchedAt:Date.now(),issues:n}))}catch{}return n}async function Ne(e){if(!e)return[];const t=await fetch(e,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`Comments HTTP ${t.status}`);const o=await t.json();return(Array.isArray(o)?o:[]).map(d=>{var n;return{id:Number(d.id??0),author:String(((n=d.user)==null?void 0:n.login)??""),createdAt:String(d.created_at??""),body:String(d.body??"")}})}function De(e){const t=j[e.category],o=e.title.trim(),d=o.startsWith("[")||!t.prefix?o:`${t.prefix} ${o}`,n=e.body.trim(),r=[`- 카테고리: ${t.label}`,`- 실행 환경: ${e.platform}`,`- 게임 버전: ${e.latestVersion}`,"","### 상세 내용",n||"(내용을 입력해 주세요)"].join(`
`),s=new URLSearchParams({labels:e.category,title:d,body:r});return`${Ie}?${s.toString()}`}function Ce(e,t){let o=[],d=!0,n=null,r="all",s="bug";const w=new Set,I=new Map,E=new Set,$=new Map;e.innerHTML=`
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
                    ${j[u].label}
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
              placeholder="${B(j.bug.titlePlaceholder)}"
            />
          </div>

          <div class="board-field">
            <label class="board-label" for="board-body">상세 내용</label>
            <textarea
              id="board-body"
              class="board-input board-textarea"
              rows="5"
              maxlength="2000"
              placeholder="${B(j.bug.bodyPlaceholder)}"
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
          <a class="btn-chip btn-chip-secondary" href="${Oe}" target="_blank" rel="noopener noreferrer">
            <span>유튜브 댓글로 제보하기 (@Darkrabbit-kr)</span>
            ${c.external(13)}
          </a>
        </div>
      </aside>
    </div>
  `;const A=e.querySelector("#board-filters"),M=e.querySelector("#board-status-banner"),O=e.querySelector("#board-post-list"),k=e.querySelector("#board-refresh-btn"),T=e.querySelector("#board-composer-form"),_=e.querySelector("#board-platform"),b=e.querySelector("#board-title"),f=e.querySelector("#board-body"),P=e.querySelector("#board-form-error"),N=[...e.querySelectorAll("#board-composer-cats .board-cat-btn")];function W(u){return u==="all"?o.length:o.filter(i=>i.category===u).length}function S(){if(!A)return;const u=[{key:"all",label:"전체"},{key:"bug",label:"버그 제보"},{key:"typo",label:"오타 · 고증"},{key:"feature",label:"업데이트 희망"},{key:"feedback",label:"자유 의견"}];A.innerHTML=u.map(i=>`
          <button
            type="button"
            class="filter-btn ${r===i.key?"is-active":""}"
            data-board-filter="${i.key}"
          >
            ${i.label} <span class="tabular">${W(i.key)}</span>
          </button>
        `).join("")}function D(u){if(u.comments===0)return"";if(E.has(u.number))return'<div class="board-comments-state">댓글을 불러오는 중...</div>';const i=$.get(u.number);if(i)return`<div class="board-comments-state">댓글을 불러오지 못했습니다 (${B(i)}). GitHub에서 직접 확인해 주세요.</div>`;const h=I.get(u.number);return!h||h.length===0?"":`
      <div class="board-comments-list">
        <div class="board-comments-heading tabular">댓글 ${h.length}</div>
        ${h.map(y=>`
              <div class="board-comment-item">
                <div class="board-comment-meta">
                  <strong>${B(be(y.author))}</strong>
                  <span class="tabular">${B(he(y.createdAt))}</span>
                </div>
                <div class="board-comment-body">${ue(y.body)}</div>
              </div>
            `).join("")}
      </div>
    `}function R(){if(!O||!M)return;if(n?(M.hidden=!1,M.innerHTML=`
        <span>게시글 목록을 불러오는 중 일시적인 오류가 발생했습니다 (${B(n)}).</span>
        <a href="${ee}" target="_blank" rel="noopener noreferrer">GitHub에서 직접 보기</a>
      `):(M.hidden=!0,M.innerHTML=""),d){O.innerHTML=`
        <div class="board-empty-card">
          <span>게시판 글을 불러오는 중입니다...</span>
        </div>
      `;return}const u=r==="all"?o:o.filter(i=>i.category===r);if(u.length===0){O.innerHTML=`
        <div class="board-empty-card">
          <strong>${r==="all"?"등록된 글이 아직 없습니다.":"선택한 카테고리에 등록된 글이 아직 없습니다."}</strong>
          <p>오른쪽 작성 양식에서 첫 번째 제보나 의견을 남겨보세요!</p>
        </div>
      `;return}O.innerHTML=u.map(i=>{const h=j[i.category],y=w.has(i.number),G=i.category==="notice"?i.state==="closed"?"보관 공지":"필독 공지":i.state==="closed"?"반영 완료":"접수 중",z=i.state==="closed"?"board-state-closed":i.category==="notice"?"board-state-notice":"board-state-open";return`
          <article class="board-post ${i.category==="notice"?"is-notice":""}" data-issue-number="${i.number}">
            <button
              type="button"
              class="board-post-head"
              data-toggle-issue="${i.number}"
              aria-expanded="${y?"true":"false"}"
            >
              <div class="board-post-main">
                <div class="board-post-badges">
                  <span class="board-badge ${h.badgeClass}">${h.label}</span>
                  <span class="board-state ${z}">${G}</span>
                  <span class="board-issue-num tabular">#${i.number}</span>
                </div>
                <h3 class="board-post-title">${B(i.title)}</h3>
                <div class="board-post-meta">
                  <span>${B(be(i.author))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${B(he(i.createdAt))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">댓글 ${i.comments}</span>
                </div>
              </div>
              <span class="board-chevron ${y?"is-open":""}">${c.chevronDown(16)}</span>
            </button>
            <div class="board-post-body" ${y?"":"hidden"}>
              <div class="board-post-content">${ue(i.body)}</div>
              ${D(i)}
              <div class="board-post-actions">
                <a class="btn-chip btn-chip-secondary" href="${B(i.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>GitHub에서 댓글 달기</span>
                  ${c.external(13)}
                </a>
              </div>
            </div>
          </article>
        `}).join("")}async function U(u){if(!(u.comments===0||I.has(u.number)||E.has(u.number))){E.add(u.number),$.delete(u.number),R();try{const i=await Ne(u.commentsUrl);I.set(u.number,i)}catch(i){$.set(u.number,i instanceof Error?i.message:"요청 오류")}finally{E.delete(u.number),R()}}}async function K(u=!1){d=!0,n=null,k&&(k.disabled=!0),S(),R();try{o=await Pe(u)}catch(i){n=i instanceof Error?i.message:"네트워크 오류",o=[]}finally{d=!1,k&&(k.disabled=!1),S(),R()}}A==null||A.addEventListener("click",u=>{const i=u.target.closest("[data-board-filter]");i&&(r=i.dataset.boardFilter||"all",S(),R())}),O==null||O.addEventListener("click",u=>{const i=u.target.closest("[data-toggle-issue]");if(!i)return;const h=Number(i.dataset.toggleIssue);if(Number.isFinite(h))if(w.has(h))w.delete(h),R();else{w.add(h),R();const y=o.find(G=>G.number===h);y&&U(y)}}),k==null||k.addEventListener("click",()=>{I.clear(),K(!0)}),N.forEach(u=>{u.addEventListener("click",()=>{const i=u.dataset.cat;if(!i)return;s=i,N.forEach(y=>{const G=y===u;y.classList.toggle("is-active",G),y.setAttribute("aria-checked",G?"true":"false")});const h=j[i];b&&h.titlePlaceholder&&(b.placeholder=h.titlePlaceholder),f&&h.bodyPlaceholder&&(f.placeholder=h.bodyPlaceholder)})}),T==null||T.addEventListener("submit",u=>{u.preventDefault();const i=(b==null?void 0:b.value.trim())??"",h=(f==null?void 0:f.value.trim())??"",y=(_==null?void 0:_.value)??"Web (브라우저)";if(!i){P&&(P.hidden=!1,P.textContent="제목을 한 줄 이상 입력해 주세요."),b==null||b.focus();return}P&&(P.hidden=!0,P.textContent="");const G=De({category:s,platform:y,latestVersion:t,title:i,body:h});T.dataset.lastIssueUrl=G,window.open(G,"_blank","noopener,noreferrer")}),K(!1)}const te="https://script.google.com/macros/s/AKfycbziyN7YxZ6kXw0agxBthZmgL2B3jNIw3G7t-53g3BN75_zsDv1lasvPKf90OJ-13h7N_g/exec",ve="opgv_anon_uid_v1",Re="dr-owner-stats",Ge=/bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|go-http|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|telegrambot|bingpreview|lighthouse|gtmetrix|ahrefs|semrush|yandex|baidu|duckduckbot|applebot|bytespider/i,Be=Date.now();let we=!1,ge=!1;function We(){if(typeof window>"u"||typeof navigator>"u"||navigator.webdriver===!0)return!0;const e=navigator.userAgent||"";return!!(!e||Ge.test(e)||!navigator.languages||navigator.languages.length===0||typeof screen<"u"&&(screen.width<200||screen.height<200))}function He(){try{return window.localStorage.getItem(Re)==="1"}catch{return!1}}function qe(){try{let e=window.localStorage.getItem(ve)||"";return/^[a-zA-Z0-9_-]{10,64}$/.test(e)||(e="w_"+(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,"").slice(0,16):(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,16)),window.localStorage.setItem(ve,e)),e}catch{return"w_"+Math.random().toString(36).slice(2,14)}}function Ue(e,t){const o=`OPGV_HUMAN_V1:${e}:${t}`;let d=2166136261;for(let n=0;n<o.length;n++)d^=o.charCodeAt(n),d=Math.imul(d,16777619)>>>0;return d.toString(16).padStart(8,"0")}function Ve(){if(ge||typeof window>"u")return;ge=!0;const e=t=>{t.isTrusted&&(we=!0)};window.addEventListener("pointermove",e,{passive:!0,once:!0}),window.addEventListener("pointerdown",e,{passive:!0,once:!0}),window.addEventListener("touchstart",e,{passive:!0,once:!0}),window.addEventListener("keydown",e,{passive:!0,once:!0}),window.addEventListener("scroll",e,{passive:!0,once:!0})}function je(e,t,o="portal",d){if(We()||He()||d&&!d.isTrusted)return!1;const n=Date.now()-Be;if(o==="portal"&&n<500&&!we)return!1;const r=qe(),s=t.replace(/^v/i,""),w=Ue(r,e),I=JSON.stringify({ev:e,uid:r,ver:s,src:o,hp:w});try{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const E=new Blob([I],{type:"text/plain;charset=utf-8"});if(navigator.sendBeacon(te,E))return!0}}catch{}try{return fetch(te,{method:"POST",mode:"no-cors",keepalive:!0,headers:{"Content-Type":"text/plain;charset=utf-8"},body:I}),!0}catch{return!1}}function Ye(e){const t=(e||"").toLowerCase();return t.endsWith(".exe")?"dl_win_exe":t.endsWith(".dmg")?"dl_mac_dmg":t.endsWith(".apk")?"dl_android_apk":null}const Y="dr-owner-stats",ae="dr-opgv-owner-read-key-v1",fe="dr-opgv-dl-cache-v3",se="dr-opgv-human-cache-v1",Ee=3e4,Ke="https://api.github.com/repos/darkrabbitkr-oss/onepiece/releases?per_page=30";function C(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Fe(e){const t=e.toLowerCase();return t.endsWith(".exe")?"Win 설치파일 (.exe)":t.endsWith(".dmg")?"macOS (.dmg)":t.endsWith(".apk")?"Android (.apk)":t.endsWith(".zip")?"Win 포터블 (.zip)":e}function ze(e){switch(e){case"web_play":return"웹 플레이";case"dl_win_exe":return"다운 · Win(.exe)";case"dl_mac_dmg":return"다운 · macOS(.dmg)";case"dl_android_apk":return"다운 · Android(.apk)";case"app_launch_win":return"앱 실행 · Win";case"app_launch_mac":return"앱 실행 · macOS";case"app_launch_android":return"앱 실행 · Android";default:return e}}function Xe(){try{return window.localStorage.getItem(ae)||""}catch{return""}}function ne(e){try{const t=e.trim();t?window.localStorage.setItem(ae,t):window.localStorage.removeItem(ae),sessionStorage.removeItem(se)}catch{}}function Je(){try{const e=new URL(window.location.href),t=e.searchParams.get("stats"),o=e.searchParams.get("key");let d=!1;return o&&o.trim().length>=8&&(ne(o.trim()),e.searchParams.delete("key"),d=!0),t==="1"||t==="true"?(localStorage.setItem(Y,"1"),e.searchParams.delete("stats"),d=!0):(t==="0"||t==="false")&&(localStorage.removeItem(Y),e.searchParams.delete("stats"),d=!0),d&&window.history.replaceState({},"",e.pathname+e.search+e.hash),localStorage.getItem(Y)==="1"}catch{return!1}}function ye(e){try{e?localStorage.setItem(Y,"1"):localStorage.removeItem(Y)}catch{}}function ke(){try{return localStorage.getItem(Y)==="1"}catch{return!1}}async function Ze(e,t=!1){if(!e)return null;if(!t)try{const r=sessionStorage.getItem(se);if(r){const s=JSON.parse(r);if(s&&s.ok&&Date.now()-s.fetchedAt<Ee)return s}}catch{}const o=`${te}?a=stats&key=${encodeURIComponent(e)}&t=${Date.now()}`,d=await fetch(o,{method:"GET",cache:"no-store"});if(!d.ok)throw new Error(`Apps Script HTTP ${d.status}`);const n=await d.json();if(n.fetchedAt=Date.now(),n.ok)try{sessionStorage.setItem(se,JSON.stringify(n))}catch{}return n}async function Qe(e=!1){if(!e)try{const $=sessionStorage.getItem(fe);if($){const A=JSON.parse($);if(A&&typeof A.fetchedAt=="number"&&Date.now()-A.fetchedAt<Ee)return A}}catch{}const t=await fetch(Ke,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub API HTTP ${t.status}`);const o=await t.json(),d={winExe:0,macDmg:0,androidApk:0,other:0},n={winExe:0,macDmg:0,androidApk:0,other:0};let r=0,s=0,w=0;const I=(Array.isArray(o)?o:[]).map($=>{const A=String($.tag_name??""),M=$.published_at?$.published_at.slice(0,10):"",O=Array.isArray($.assets)?$.assets:[],k=O.map(N=>Number(N.download_count??0)||0),T=k.length>=2?Math.min(...k):0;let _=0,b=0,f=0;const P=O.map(N=>{const W=String(N.name??""),S=Number(N.download_count??0)||0,D=Math.max(0,S-T),R=S-D;_+=S,b+=D,f+=R,r+=S,s+=D,w+=R;const U=W.toLowerCase();return U.endsWith(".exe")?(d.winExe+=S,n.winExe+=D):U.endsWith(".dmg")?(d.macDmg+=S,n.macDmg+=D):U.endsWith(".apk")?(d.androidApk+=S,n.androidApk+=D):(d.other+=S,n.other+=D),{label:Fe(W),name:W,count:S,humanCount:D}});return{tag:A,publishedAt:M,total:_,humanTotal:b,botTotal:f,assets:P}}),E={total:r,humanTotal:s,botTotal:w,byPlatform:d,humanByPlatform:n,releases:I,fetchedAt:Date.now()};try{sessionStorage.setItem(fe,JSON.stringify(E))}catch{}return E}function et(e){try{return new Date(e).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}async function X(e,t,o,d=!1){var M,O,k,T,_;e.hidden=!1,e.innerHTML=`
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
  `,(M=e.querySelector("#owner-stats-hide"))==null||M.addEventListener("click",o);const n=Xe();let r=null,s=null,w="";const[I,E]=await Promise.allSettled([Qe(d),n?Ze(n,d):Promise.resolve(null)]);if(I.status==="fulfilled"&&(r=I.value),E.status==="fulfilled"?(s=E.value,s&&!s.ok&&(w=s.error==="unauthorized"?"비밀키가 일치하지 않습니다.":s.error||"조회 실패",s=null)):w=E.reason instanceof Error?E.reason.message:"요청 실패",!ke())return;t&&(s&&s.ok?(t.textContent=`실유저 ${s.uniqueHumans.total.toLocaleString("ko-KR")}명 (웹 ${s.uniqueHumans.webPlay} · 다운 ${s.uniqueHumans.downloads})`,t.hidden=!1):r&&(t.textContent=`추정 실유저 다운 ${r.humanTotal.toLocaleString("ko-KR")}회`,t.hidden=!1));const $=s&&s.ok?`
      <div class="owner-human-section">
        <div class="owner-subhead">
          <strong>★ 실제 사람 전용 집계 (봇·헤드리스·본인 브라우저 제외)</strong>
          <span class="owner-stats-meta">갱신 ${C(s.updatedAt)}${s.sheetUrl?` · <a href="${C(s.sheetUrl)}" target="_blank" rel="noopener noreferrer">비공개 Google 시트 열기 ↗</a>`:""}</span>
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
            <span class="spec-label">오늘 (${C(s.today.date.slice(5))})</span>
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
                  <td>${C(b.date)}</td>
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
                  ${s.recentEvents.slice(0,8).map(b=>`<span class="owner-asset-chip tabular">${C(b.ts.slice(5,16))} · <b>${C(ze(b.ev))}</b> (${C(b.uid)})</span>`).join("")}
                </div>
              </div>`:""}
      </div>
    `:`
      <div class="owner-key-gate">
        <div>
          <strong>🔒 본인 전용 실유저 시트 연결</strong>
          <p class="owner-stats-meta">${w?`오류: ${C(w)} — 발급된 비밀키를 다시 입력해 주세요.`:"비밀키를 한 번만 입력하면 이 브라우저에 저장되어 웹 플레이·다운로드·앱 실행 실유저 숫자를 바로 확인할 수 있습니다."}</p>
        </div>
        <form class="owner-key-form" id="owner-key-form">
          <input class="owner-key-input" id="owner-key-input" type="password" placeholder="OWNER_READ_KEY 입력" value="${C(n)}" autocomplete="off" />
          <button class="btn-chip" type="submit">연결</button>
        </form>
      </div>
    `,A=r?`
      <div class="owner-gh-section">
        <div class="owner-subhead">
          <strong>GitHub Releases 참고 집계 (봇 스윕 차감 추정 ${r.humanTotal.toLocaleString("ko-KR")}회 · 원본 ${r.total.toLocaleString("ko-KR")}회)</strong>
          <span class="owner-stats-meta">갱신 ${C(et(r.fetchedAt))}</span>
        </div>
        <div class="owner-release-breakdown">
          ${r.releases.map(b=>`
            <div class="owner-rel-row">
              <div class="owner-rel-head">
                <strong class="tabular">${C(b.tag)}</strong>
                <span class="owner-rel-total tabular">실유저 추정 ${b.humanTotal.toLocaleString("ko-KR")}회 (원본 ${b.total.toLocaleString("ko-KR")})</span>
              </div>
              <div class="owner-rel-chips">
                ${b.assets.map(f=>`<span class="owner-asset-chip tabular" title="${C(f.name)}">${C(f.label)} <b>${f.humanCount}</b> <small>(원본 ${f.count})</small></span>`).join("")}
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
    ${$}
    ${A}
  `,(O=e.querySelector("#owner-stats-refresh"))==null||O.addEventListener("click",()=>{X(e,t,o,!0)}),(k=e.querySelector("#owner-stats-hide"))==null||k.addEventListener("click",o),(T=e.querySelector("#owner-key-reset"))==null||T.addEventListener("click",()=>{ne(""),X(e,t,o,!0)}),(_=e.querySelector("#owner-key-form"))==null||_.addEventListener("submit",b=>{b.preventDefault();const f=e.querySelector("#owner-key-input"),P=(f==null?void 0:f.value.trim())||"";P&&(ne(P),X(e,t,o,!0))})}const $e="opgv-portal-theme";function tt(){try{const e=localStorage.getItem($e);if(e==="light"||e==="dark")return e}catch{}return"dark"}function Ae(e,t,o=!1){const d=new URLSearchParams({rel:"0",playsinline:"1"});return o&&d.set("autoplay","1"),`<iframe src="https://www.youtube.com/embed/${e}?${d.toString()}" title="${t}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}function at(e){return e.youtubeId?e.aspect==="9/16"?`https://www.youtube.com/shorts/${e.youtubeId}`:`https://youtu.be/${e.youtubeId}`:""}function st(e){return e.youtubeId?Ae(e.youtubeId,e.title,!1):`<video controls preload="metadata" poster="${e.poster}" src="${e.localSrc}"></video>`}function nt(e){return e==="web"?c.globe(15):e==="android"?c.smartphone(15):e==="windows"||e==="macos"?c.monitor(15):c.cube(15)}function rt(){const e=typeof navigator<"u"?navigator.userAgent:"";return/Android/i.test(e)?{label:"Android APK 받기",href:m.androidApkUrl,filename:m.androidApkFilename}:/Windows|Win64|WOW64/i.test(e)?{label:"Windows EXE 받기",href:m.winExeUrl,filename:m.winExeFilename}:{label:"macOS DMG 받기",href:m.dmgDirectUrl,filename:m.dmgFilename}}function Q(e,t,o={}){const d=o.secondary?"btn-chip btn-chip-secondary":"btn-chip";if(o.downloadFilename)return`<a class="${d}" href="${t}" download="${o.downloadFilename}">${c.download(13)}<span>${e}</span></a>`;const n=o.external?'target="_blank" rel="noopener noreferrer"':"";return`<a class="${d}" href="${t}" ${n}><span>${e}</span>${c.external(13)}</a>`}function ot(){var K,u,i,h,y,G,z,oe,ie,le,de;const e=document.getElementById("app");if(!e)return;let t=tt(),o=F[0].id,d="all",n=null,r=!1,s=!1;const w=rt();document.documentElement.setAttribute("data-theme",t),e.innerHTML=`
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="원피스 : 위대한 항해 아이콘" />
        <span>${m.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <a class="mobile-hub-btn" href="https://darkrabbitkr-oss.github.io/" aria-label="Darkrabbit 메인 허브로 이동">
          ${c.home(15)}
          <span>메인</span>
        </a>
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
        <a class="hub-back-link" href="https://darkrabbitkr-oss.github.io/">
          ${c.arrowLeft(14)}
          <span>Darkrabbit 메인 허브</span>
        </a>

        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="원피스 : 위대한 항해 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${m.shortTitle}</span>
            <span class="brand-tag">대항해 · 카드 콤보 RPG</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${c.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${c.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${c.gamepad(17)}<span>조작 가이드</span></a>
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
            <span class="pill tabular">${m.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <nav class="portal-hub-bar" aria-label="Darkrabbit 스튜디오 탐색">
          <div class="hub-bar-left">
            <a class="hub-home-link" href="https://darkrabbitkr-oss.github.io/">
              ${c.arrowLeft(14)}
              <span>Darkrabbit 메인 허브</span>
            </a>
            <span class="hub-bar-sep" aria-hidden="true">/</span>
            <span class="hub-bar-current">${m.gameTitle}</span>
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
              <h1 class="hero-title">${m.heroHeadline}</h1>
              <p class="hero-copy">${m.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${m.webPlayUrl}">
                  ${c.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <button class="btn-secondary" id="open-hero-trailer" type="button">
                  ${c.film(15)}
                  <span>소개 영상 · 00:32</span>
                </button>
                <a class="btn-secondary" href="#controls">
                  ${c.gamepad(16)}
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
                  <h2>${m.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${m.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>대항해시대풍 전략 RPG · 전 147명 플레이어블 · 25장 정통 덱사 · Wave 5 정상결전 완결</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${w.href}" download="${w.filename}">
                ${c.download(16)}
                <span>${w.label}</span>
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
              <h2 class="section-title">핵심 시스템 · v1.4.0 주요 특징</h2>
              <p class="section-desc">삼국지식 전 캐릭터 147명 자유 출항과 Wave 5 정상결전 제1부 완결부터 순수 7카드 25장 대칭 덱사, 95개 섬 실시간 항해·거점 강습까지 최신 빌드의 핵심 특징입니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${m.latestVersion} 패치 내역</span>${c.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${Se.map(a=>`
                <article class="ctrl-pillar-card">
                  <div class="ctrl-pillar-head">
                    <span class="${a.pillTone==="crimson"?"pill pill-crimson":a.pillTone==="gold"?"pill pill-gold":"pill"}">${a.pillLabel}</span>
                    <h3>${a.title}</h3>
                  </div>
                  <p>${a.description}</p>
                </article>
              `).join("")}
          </div>
        </section>

        <section id="controls" class="page-section">
          <div class="section-header">
            <div>
              <h2 class="section-title">전투 규칙 · 조작 가이드</h2>
              <p class="section-desc">단 7종류의 카드로 25장 대칭 덱을 자유롭게 구성하고, 1턴 무료 첫 패 셔플과 캐릭터별 5태그 콤보 커맨드로 승부합니다.</p>
            </div>
            <a class="btn-chip" href="${m.webPlayUrl}">
              <span>웹에서 바로 체험</span>${c.arrowRight(13)}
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
              <div class="gatekeeper-code">${m.gatekeeperCmd}</div>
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
          <span>${m.legalNotice}</span>
          <div class="footer-links-inline">
            <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
            <a href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
            <a href="#downloads">최신 빌드 ${m.latestVersion}</a>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="trailer-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-trailer-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="modal-trailer-title">원피스 : 위대한 항해 공식 소개 영상 · 00:32</span>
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
  `;function I(){const a=F.find(x=>x.id===o)||F[0],p=document.getElementById("theater-viewport"),l=document.getElementById("theater-title"),g=document.getElementById("theater-sub"),L=document.getElementById("theater-badge"),H=document.getElementById("theater-yt-link"),V=document.getElementById("video-playlist");!p||!l||!g||!L||!V||(p.classList.toggle("is-vertical",a.aspect==="9/16"&&!a.youtubeId),p.innerHTML=st(a),l.textContent=a.title,g.textContent=a.subtitle,L.textContent=`${a.aspect} · ${a.duration}`,H&&(a.youtubeId?(H.href=at(a),H.hidden=!1):H.hidden=!0),V.innerHTML=F.map(x=>`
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
        <strong>개발 영상 업데이트:</strong> 실플레이 트레일러와 주요 기능 쇼츠, 향후 신세계(2부) 확장 프리뷰가 순차적으로 추가됩니다.
      </div>
    `,V.querySelectorAll("[data-video-id]").forEach(x=>{x.addEventListener("click",()=>{const q=x.dataset.videoId;q&&q!==o&&(o=q,I())})}))}function E(){const a=document.getElementById("editions-grid");if(!a)return;const p=d==="all"?ce:ce.filter(l=>l.platformKey===d);a.innerHTML=p.map(l=>`
      <article class="edition-card">
        <div class="edition-media">
          <img src="${l.image}" alt="${l.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${nt(l.platformKey)}<span>${l.platformLabel} · ${l.version}</span></span>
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
    `).join("")}function $(){const a=document.getElementById("preview-grid");a&&(a.innerHTML=J.map((p,l)=>`
      <button class="shot-card" type="button" data-shot-idx="${l}">
        <div class="shot-thumb">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${p.title}</h3>
          <p>${p.caption}</p>
        </div>
      </button>
    `).join(""),a.querySelectorAll("[data-shot-idx]").forEach(p=>{p.addEventListener("click",()=>{const l=Number(p.dataset.shotIdx??"0");T(l)})}))}function A(){const a=document.getElementById("releases-list"),p=document.getElementById("faq-list");if(a&&Z.length>0){const l=Z[0],g=Z.slice(1);a.innerHTML=`
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${l.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${l.platform} · ${l.sizeText} · ${l.date}</span>
            </div>
            <div class="release-downloads">
              ${l.downloads.map(L=>Q(L.label,L.href,{downloadFilename:L.filename,secondary:!L.primary})).join("")}
            </div>
          </div>
          <ul class="release-notes">
            ${l.highlights.map(L=>`<li>${L}</li>`).join("")}
          </ul>
        </article>
        ${g.length>0?`
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${g.length}개 버전)</span>
              ${c.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${g.map(L=>`
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${L.version}</span>
                    <span class="release-sub tabular">${L.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${L.highlights.map(H=>`<li>${H}</li>`).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </details>
        `:""}
      `}p&&(p.innerHTML=Le.map((l,g)=>`
        <details class="faq-item" ${g===0?"open":""}>
          <summary>
            <span>${l.question}</span>
            ${c.chevronDown(16)}
          </summary>
          <div class="faq-body">${l.answer}</div>
        </details>
      `).join(""))}function M(a){t=a,document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem($e,a)}catch{}const p=document.getElementById("theme-icon-slot"),l=document.getElementById("theme-label-slot"),g=document.getElementById("mobile-theme-btn");p&&(p.innerHTML=a==="dark"?c.moon(16):c.sun(16)),l&&(l.textContent=a==="dark"?"다크 그랜드라인":"라이트 항해도"),g&&(g.innerHTML=a==="dark"?c.sun(17):c.moon(17))}function O(){const a=document.getElementById("trailer-modal"),p=document.getElementById("modal-video-wrap");if(!a||!p)return;const l=F[0];l.youtubeId?p.innerHTML=Ae(l.youtubeId,l.title,!0):p.innerHTML=`<video controls autoplay playsinline src="${l.localSrc}" poster="${l.poster}"></video>`,a.hidden=!1}function k(){const a=document.getElementById("trailer-modal"),p=document.getElementById("modal-video-wrap");!a||!p||(a.hidden=!0,p.innerHTML="")}function T(a){const p=document.getElementById("lightbox-modal"),l=document.getElementById("lightbox-img"),g=document.getElementById("lightbox-cap-title"),L=document.getElementById("lightbox-cap-desc"),H=document.getElementById("lightbox-title");if(!p||!l||!g||!L||!H)return;const V=J.length,x=(a%V+V)%V;n=x;const q=J[x];l.src=q.image,l.alt=q.title,H.textContent=`${x+1} / ${V} · ${q.title}`,g.textContent=q.title,L.textContent=q.caption,p.hidden=!1}function _(){const a=document.getElementById("lightbox-modal");a&&(a.hidden=!0),n=null}(K=document.getElementById("theme-toggle-btn"))==null||K.addEventListener("click",()=>{M(t==="dark"?"light":"dark")}),(u=document.getElementById("mobile-theme-btn"))==null||u.addEventListener("click",()=>{M(t==="dark"?"light":"dark")});const b=document.getElementById("portal-sidebar");(i=document.getElementById("mobile-menu-btn"))==null||i.addEventListener("click",()=>{r=!r,b==null||b.classList.toggle("is-open",r)}),document.querySelectorAll("#sidebar-nav .nav-link").forEach(a=>{a.addEventListener("click",()=>{r=!1,b==null||b.classList.remove("is-open")})}),(h=document.getElementById("open-hero-trailer"))==null||h.addEventListener("click",O),(y=document.getElementById("close-trailer-modal"))==null||y.addEventListener("click",k),(G=document.getElementById("trailer-modal"))==null||G.addEventListener("click",a=>{a.target===a.currentTarget&&k()}),(z=document.getElementById("close-lightbox-modal"))==null||z.addEventListener("click",_),(oe=document.getElementById("lightbox-modal"))==null||oe.addEventListener("click",a=>{a.target===a.currentTarget&&_()}),(ie=document.getElementById("lightbox-prev"))==null||ie.addEventListener("click",()=>{n!==null&&T(n-1)}),(le=document.getElementById("lightbox-next"))==null||le.addEventListener("click",()=>{n!==null&&T(n+1)}),document.addEventListener("keydown",a=>{if(a.altKey&&a.shiftKey&&(a.key==="D"||a.key==="d")){a.preventDefault(),R();return}a.key==="Escape"?(k(),_()):n!==null&&a.key==="ArrowLeft"?T(n-1):n!==null&&a.key==="ArrowRight"&&T(n+1)}),document.querySelectorAll("#edition-filters .filter-btn").forEach(a=>{a.addEventListener("click",()=>{d=a.dataset.filter??"all",document.querySelectorAll("#edition-filters .filter-btn").forEach(l=>{l.classList.toggle("is-active",l===a)}),E()})}),(de=document.getElementById("copy-gatekeeper-btn"))==null||de.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(m.gatekeeperCmd),s=!0;const a=document.getElementById("copy-icon-slot"),p=document.getElementById("copy-label-slot");a&&(a.innerHTML=c.check(15)),p&&(p.textContent="복사 완료"),setTimeout(()=>{s&&(s=!1,a&&(a.innerHTML=c.copy(15)),p&&(p.textContent="명령어 복사"))},2e3)}catch{}});const f=[...document.querySelectorAll("#sidebar-nav .nav-link")],P=new IntersectionObserver(a=>{for(const p of a)if(p.isIntersecting){const l=p.target.id;f.forEach(g=>g.classList.toggle("is-active",g.dataset.nav===l))}},{rootMargin:"-22% 0px -65% 0px",threshold:.05});["discover","systems","controls","videos","editions","preview","downloads","board"].forEach(a=>{const p=document.getElementById(a);p&&P.observe(p)});const N=document.getElementById("owner-stats-panel"),W=document.getElementById("owner-total-pill");function S(){ye(!1),N&&(N.hidden=!0,N.innerHTML=""),W&&(W.hidden=!0,W.textContent="")}function D(a=!1){N&&(ye(!0),X(N,W,S,a))}function R(){ke()?S():D(!0)}I(),E(),$(),A();const U=document.getElementById("feedback-board-root");U&&Ce(U,m.latestVersion),Je()&&D(!1),Ve(),document.addEventListener("click",a=>{if(!a.isTrusted)return;const p=a.target instanceof Element?a.target.closest("a[href]"):null;if(!p)return;const l=p.getAttribute("href")||"",g=Ye(l);g&&je(g,m.latestVersion,"portal",a)})}ot();
