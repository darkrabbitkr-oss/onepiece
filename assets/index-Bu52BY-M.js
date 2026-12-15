(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))d(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const u of r.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&d(u)}).observe(document,{childList:!0,subtree:!0});function o(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function d(s){if(s.ep)return;s.ep=!0;const r=o(s);fetch(s.href,r)}})();const v={gameTitle:"원피스 : 위대한 항해",shortTitle:"원피스 : 위대한 항해",heroHeadline:"위대한 항로를 가르는 7카드의 일격.",heroDescription:"전 캐릭터 147명 자유 항해(밀짚모자 일당·해군·칠무해·사황·초신성·무소속 실력자 포함), 대항해시대풍 95개 항구 실시간 항해·교역, 순수 7카드 25장 대칭 정통 덱사(Deck-Out) 배틀과 569종 콤보 특수효과, 그리고 이스트 블루부터 마린포드 정상결전·3D2Y(Wave 5)까지 원피스 제1부 전 46아크와 100% 원작 컬러 만화 초상화·CG를 한 편에 담았습니다.",latestVersion:"v1.6.2",webPlayUrl:"./play/",dmgDirectUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg",dmgFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg",winExeUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",winExeFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",androidApkUrl:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk",androidApkFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk",gatekeeperCmd:'xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"',legalNotice:"© Eiichiro Oda / SHUEISHA, Fuji TV, Toei Animation"},we=[{id:"rtk-all-147",pillLabel:"전 캐릭터 147명 자유 항해",pillTone:"crimson",title:"전 캐릭터 147명 자유 출항 · 무소속 헌터 & 독립",description:"루피뿐 아니라 밀짚모자 일당 · 해군 3대장 · 가프 · 센고쿠 · 칠무해 · 사황 · 초신성 · 각 해역 무소속 실력자까지 전 147명 누구로든 출항합니다. 7개 세력 탭·역할 필터·정렬·실시간 검색, 무소속 현상금 사냥꾼 진로, 선술집 거병·독립 선언을 모두 지원합니다."},{id:"wave5-summit-war",pillLabel:"Wave 5 제1부 완결 · 46아크",pillTone:"crimson",title:"아마존 릴리~마린포드 정상결전·3D2Y 완결",description:"후샤 마을부터 알라바스타·하늘섬·워터세븐·에니에스 로비·스릴러 바크·샤본디 제도를 거쳐 아마존 릴리·임펠 다운·마린포드 정상결전·루스카이나 3D2Y까지 원피스 제1부 전 46아크 대서사와 7개 순수 1:1 결투를 완결했습니다."},{id:"deck-out-25",pillLabel:"v1.5.0 · 15종 콤보 특수효과",pillTone:"gold",title:"순수 7카드 25장 덱 & 569종 콤보 실전 개편",description:"약·강·특·광역·방어 5기본 카드와 고기·술 2서포트로 25장 덱을 구성합니다. 관통·가드 파괴·반격·빙결·출혈·화상·회복·패왕색 기절 등 15종 콤보 특수효과와 무장색·해루석 자연계 판정이 전투 깊이를 더합니다."},{id:"colored-manga-art",pillLabel:"원작 고증 · 100% 컬러 만화",pillTone:"gold",title:"컬러 만화 초상화 307종 & 스토리 CG 101종",description:"전 147명 플레이어블 무장과 스토리 보스·전위 100%에 원작 디지털 컬러 만화 기반 PC-98 도트 초상화(307종)를 적용하고, Wave 5 신규 24종을 포함한 총 101종의 컬러 만화 스토리 CG를 수록했습니다."},{id:"great-voyage-world",pillLabel:"v1.6.2 · 전 147명 자유 항해 & 양피지 고지도",pillTone:"gold",title:"나미의 양피지 고지도 · 직선 레드 라인 & 전 147명 WASD 조타",description:"나미의 2048×2048 양피지 고지도와 95개 손그림 수채화 섬, 22종 전용 선박 위에서 전 147명 모두가 4방향 WASD 연안 슬라이드 조타와 섬 재클릭 즉시 출항으로 자유롭게 항해합니다. 지도와 일치하는 직선 레드 라인 판정과 우호 본거지 입항 개선도 적용되었습니다."},{id:"endgame-crossplay",pillLabel:"엔드 콘텐츠 · 3중 영구 저장",pillTone:"default",title:"4대 시련 · 무한 임펠 다운 & 웹·PC·모바일 지원",description:"버스터 콜 생존전·무회복 지옥·랜덤 로그포스·무한 임펠 다운으로 육성한 덱을 시험하세요. WebGL(/play/)에서는 LocalStorage + IndexedDB + .json 백업 3중 영구 저장을 지원하며 v1.3.1 기존 세이브도 완벽 호환됩니다."}],U=[{id:"trailer-1080p",title:"원피스 : 위대한 항해 v1.4.0 공식 트레일러 (16:9 풀HD)",subtitle:"전 캐릭터 147명 자유 선택 · 25장 대칭 정통 덱사 · 100% 원작 컬러 만화 필살기 컷인 · Wave 5 마린포드 정상결전 완결",duration:"00:32",aspect:"16/9",tag:"대표 트레일러",localSrc:"",youtubeId:"0zSejeD7FTE",poster:"./media/poster_opening.jpg",publishedAt:"2026. 12. 02."},{id:"v140-shorts-rtk147",title:"원피스 v1.4.0 쇼츠 ① — 등장인물 147명 전원 플레이! 전 세력 자유 출항",subtitle:"밀짚모자 일당 · 해군 3대장 · 칠무해 · 사황 · 초신성 · 조연 캐릭터까지 147명 전원 자유 선택 & 전용 25장 덱 실플레이 #Shorts",duration:"00:29",aspect:"9/16",tag:"NEW · 전 147명 자유",localSrc:"",youtubeId:"SIMxSjOccnw",poster:"./media/poster_v140_rtk147.jpg",publishedAt:"2026. 12. 02."},{id:"v140-shorts-wave5",title:"원피스 v1.4.0 쇼츠 ② — Wave 5 마린포드 정상결전 & 3D2Y 제1부 완결",subtitle:"100% 원작 컬러 만화 여인섬 → 임펠 다운 → 마린포드 아카이누·센고쿠·가프 총력 보스전 · 3D2Y 46아크 완결 #Shorts",duration:"00:30",aspect:"9/16",tag:"NEW · Wave 5 완결",localSrc:"",youtubeId:"eFkalsH-Lco",poster:"./media/poster_v140_wave5.jpg",publishedAt:"2026. 12. 02."}],oe=[{id:"web-play",platformKey:"web",platformLabel:"Web Play",badge:"INSTANT BROWSER",title:"웹에서 바로 플레이 (설치 불필요)",version:"v1.6.2",sizeText:"브라우저 즉시 실행",summary:"별도 설치 없이 브라우저에서 즉시 플레이하는 WebGL 버전입니다. 경량 세이브(~200 KB/슬롯) + LocalStorage/IndexedDB 3중 영구 보호 및 .json 백업/복원을 지원합니다.",image:"./media/shot_title.jpg",actionLabel:"▶ 웹에서 바로 플레이",actionHref:"./play/",external:!1,requirement:"Chrome · Edge · Safari · Firefox"},{id:"windows-exe",platformKey:"windows",platformLabel:"Windows EXE",badge:"WINDOWS 64-BIT",title:"Windows 원클릭 설치파일 (.exe)",version:"v1.6.2",sizeText:"363 MB",summary:"압축을 풀 필요 없이 실행해 바로 설치·플레이할 수 있는 Windows x64 공식 설치파일입니다. 바탕화면 바로가기 자동 생성 및 기존 세이브 자동 유지.",image:"./media/shot_battle_clash.jpg",actionLabel:"설치파일 (.exe) 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",external:!1,requirement:"Windows 10 / 11 (x64)"},{id:"macos-dmg",platformKey:"macos",platformLabel:"macOS DMG",badge:"MACOS UNIVERSAL",title:"macOS 설치용 패키지 (.dmg)",version:"v1.6.2",sizeText:"392 MB",summary:"Unity 6 기반 단독 실행 앱번들(ONE PIECE GRAND VOYAGE.app)과 응용 프로그램 링크가 담긴 macOS용 디스크 이미지입니다.",image:"./media/shot_port_plaza.jpg",actionLabel:"DMG 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg",external:!1,requirement:"macOS 12+ (Apple Silicon / Intel)"},{id:"android-apk",platformKey:"android",platformLabel:"Android APK",badge:"ANDROID ARM64",title:"Android 설치파일 (.apk)",version:"v1.6.2",sizeText:"361 MB",summary:"스마트폰·태블릿용 64비트 ARM64 IL2CPP 네이티브 빌드입니다. 가로 화면 고정, 노치 SafeArea, 해도 2손가락 핀치 줌, 강화된 터치 버튼 및 뒤로가기 보호를 지원합니다.",image:"./media/shot_sea_voyage.jpg",actionLabel:"Android APK 받기",actionHref:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk",downloadFilename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk",external:!1,requirement:"Android 8.0+ (ARM64)"}],X=[{id:"battle-clash",title:"v1.5.0 마린포드 정상결전 — 비겹침 마리타임 전투 UI",caption:"우측 적 카드와 콤보 패널 겹침 0px 제거, 보스 말풍선 분리, 전 7종 카드 프레임 통일과 15종 콤보 특수효과로 전략 배틀의 가독성과 깊이를 대폭 높였습니다.",image:"./media/shot_battle_clash.jpg"},{id:"char-select",title:"전 캐릭터 147명 자유 항해 선택 화면",caption:"딥 네이비-브라스 마리타임 테마 위에서 7개 세력 탭·실시간 검색·240×240 컬러 만화 초상화·25장 전용 덱 요약을 한눈에 보고 원하는 캐릭터로 출항합니다.",image:"./media/shot_charselect.jpg"},{id:"deck-builder",title:"단순·직관 순수 7카드 25장 덱 빌더 [D]",caption:"강공격 위주 폭딜 덱부터 약공격 콤보·광역 제압·고기·술 회복형까지 25장 비율을 취향대로 조합해 저장할 수 있습니다.",image:"./media/shot_deck_builder.jpg"},{id:"story-dialogue",title:"1~5부 원작 만화책 46아크 · 정상결전 1부 완결",caption:"후샤 마을 → 알라바스타 → 하늘섬·에니에스 로비 → 스릴러 바크·샤본디 제도 → 아마존 릴리·임펠 다운·마린포드 정상결전·3D2Y까지 원작 명대사와 컬러 만화 CG 101종을 수록했습니다.",image:"./media/shot_story_dialogue.jpg"},{id:"port-plaza",title:"항구 광장 & 7개 시설 — 마리타임 UI 전면 리디자인",caption:"브라스·네이비 9-슬라이스 프레임과 컴팩트 푯말·붉은 밀랍 인장 알림으로 픽셀 항구 전경 위에서 시장·보급·선술집·의뢰·조선소를 한눈에 드나듭니다.",image:"./media/shot_port_plaza.jpg"},{id:"port-tavern",title:"선술집 동료 영입 · 고기·술 카드 상점",caption:"동료를 만나거나 7일 주기·항구별 랜덤 한정 재고로 판매되는 「해적의 뼈 붙은 고기」「동료의 술」 카드를 구매해 덱에 편성합니다.",image:"./media/shot_port_tavern.jpg"},{id:"port-supplies",title:"7일 주기 보급 · 전투 휴대품 상점",caption:"식량·물·선원 보급과 함께 7일마다 재입고되는 특제 구급약·화약 폭탄·화염 다이얼·해루석 그물탄을 구비해 출항합니다.",image:"./media/shot_port_supplies.jpg"},{id:"sea-voyage",title:"v1.6.1 나미의 양피지 고지도 & 95개 손그림 섬 항해",caption:"원작 나미의 항해사 양피지 고지도 화풍과 95개 손그림 수채화 섬, 미개척 섬 ???·? 가림 없는 깔끔한 탐험 UI, 진홍-세피아 잉크 항로와 고잉 메리호·모비 딕 등 22종 선박이 어우러진 최신 실시간 항해 화면입니다.",image:"./media/shot_sea_voyage.jpg"},{id:"challenge-mode",title:"엔드 콘텐츠 · 4대 시련 & 무한 임펠 다운",caption:"버스터 콜 생존전, 무회복 지옥, 랜덤 로그포스, 무한 임펠 다운까지 덱과 캐릭터 육성을 극한으로 시험할 수 있습니다.",image:"./media/shot_challenge.jpg"},{id:"title-screen",title:"원피스 : 위대한 항해 타이틀 & 뉴스쿠 공지",caption:"고잉 메리호 픽셀 키비주얼 위에서 스토리·자유 모드(전 147명)·챌린지·이어하기와 인게임 뉴스쿠 업데이트 알림을 바로 확인합니다.",image:"./media/shot_title.jpg"}],Z=[{version:"v1.6.2",date:"2026. 12. 15.",isLatest:!0,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 363 MB / DMG 392 MB / APK 361 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.2/ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk"}],highlights:["직선 레드 라인 판정 정비: 지도에 그려진 세로 산맥(X≈500)에 맞춰 레드 라인 충돌 폭을 3칸(60u)으로 정밀화하고 사선 연장을 제거해 마린포드·샤본디·에니에스 로비·임펠 다운 및 노스/사우스 블루 연안 수역을 전면 복구 (이전 세이브 자동 수역 보정)","전 147명 WASD·방향키 연안 슬라이드 조타 & 섬 재클릭 출항: 출항 직후 연안에 막히던 45명 캐릭터 조타 사각을 해소해 147/147 전원·95/95 섬 4방향 조타를 완성했으며, 선택한 섬을 다시 좌클릭하면 즉시 출항 (레드 라인 정면 충돌 시 관문 안내)","본거지·우호 진영 입항 정상화: 도플라밍고(드레스로자), 모리아·호그백·압살롬(스릴러 바크), 해군 본부·세계정부·칠무해의 본거지 입항이 2일차 이후 잘못 차단되던 문제를 수정하고 기록지침 안내 문구를 정비","나미의 양피지 고지도 & 95개 손그림 수채화 섬 그대로 유지 · 기존 v1.6.1 / v1.6.0 / v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환"]},{version:"v1.6.1",date:"2026. 12. 15.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 363 MB / DMG 391 MB / APK 361 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.1-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.1-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.1/ONE-PIECE-GRAND-VOYAGE-v1.6.1-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.1-Android.apk"}],highlights:["나미의 양피지 고지도 & 95개 손그림 수채화 섬 전면 리뉴얼: 2048×2048 마스터 월드맵·미니맵·6개 해역도·이스트 블루 해도를 앤티크 양피지 수채화 화풍으로 전면 교체 (95개 섬 100% 좌표 정합 · 입체 테라코타 레드 라인 · 리버스 마운틴 교차 수로 · 어인섬 해저 관문 · 캄 벨트 해왕류 삽화 · 황금 세피아 나침반 · 명조체 해역 워터마크)","미개척 섬 깔끔 탐험 UI: 미개척 섬을 가리던 검정 ??? 박스와 ? 스티커를 완전히 제거해 손그림 섬 지형을 있는 그대로 감상하며, 커서를 올리거나 클릭할 때만 스포일러 없는 항로 안내 툴팁과 조준 링을 표시","항해사 잉크 항로 & 선명한 양피지 리본 UI: 진홍-세피아 잉크 항로선, 선박 수면 그림자·물거품 항적, 2배 슈퍼샘플링 고대비 양피지 섬 명패, 95개 섬·해역명·말풍선 비겹침 스마트 배치, 전체 지도(1.0×) 클린 뷰 적용","기존 v1.6.0 / v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환 (Windows · macOS · Android · WebGL)"]},{version:"v1.6.0",date:"2026. 12. 15.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 359 MB / DMG 387 MB / APK 356 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.0-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.0-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.6.0/ONE-PIECE-GRAND-VOYAGE-v1.6.0-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.6.0-Android.apk"}],highlights:["원작 한글 고증 전면 교정: 원피스 위키 & 대원씨아이 정발 기준으로 전 14개 런타임 JSON(13,128개 텍스트) 일괄 교정 — 센고쿠 「부처님」/「해군 원수」 분리, 누출 태그 1,220건 제거, 마르코 기술명·악마의 열매·6개 해역명·46아크 스토리·924건 소문·1,633건 선원 대사를 자연스러운 원작 문체로 개편","마르코 및 전 147명 항해 이동 버그 완전 수정: 위대한 항로/신세계 지침 미보유 강제 출항 차단을 표류 경고로 전환하고 대각선 해안선 끼임·폭풍 항로 소실·해전 후 좌표 항로 증발 버그 제거 (전 147명×2개 시나리오 294개 시작점 & 95개 섬 17,860개 항로 쌍 자동 검증 100% 통과)","세계 지도·해도·함선 22종 HD 리뉴얼: 22종 함선 HD 조선소 일러스트(1280×720) & 해상 전용 22종 투명 선박 스프라이트(모비 딕·고잉 메리호·사우전드 써니호·레드 포스·폴라 탱·해군 군함 등) 신설, 다층 수심·산호초·입체 레드 라인·캄 벨트·황동 나침반·물거품 항적·반투명 폭풍우 적용","항해 조작성 강화: WASD/화살표 직접 조타, 섬 우클릭/더블클릭 즉시 출항, Frame-1 선박 중앙 스냅 및 세션 전환 말풍선 초기화 적용 · 기존 v1.5.0 / v1.4.0 / v1.3.1 세이브 완벽 호환"]},{version:"v1.5.0",date:"2026. 12. 14.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 328 MB / DMG 359 MB / APK 325 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.5.0-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.5.0-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.5.0/ONE-PIECE-GRAND-VOYAGE-v1.5.0-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.5.0-Android.apk"}],highlights:["세이브 안정성 대폭 강화: WebGL 슬롯 용량 1.2 MB→~200 KB 경량화 & 원자적 localStorage/IndexedDB 동기화, 데스크톱·Android 임시파일/.bak 원자적 교체 및 손상 JSON(해도 배열·셀 크기 포함) 엄격 차단","전투·UI 전면 통일: 우측 적 카드↔콤보 패널 겹침 0px 완전 제거, 보스 말풍선 분리, 전 7종 카드 프레임 비율 통일, 항구 비겹침 전용 하단 토스트, 840×630 스토리 CG 확대, 전 화면 딥 네이비-브라스 마리타임 테마 통일","교역·경제·진로 밸런스 대개편: 수량별 단계 매입·매각 단가 및 타 항구 원산지 명성 검증, 선술집 특훈 1일 경과·방문당 1회 제한, 간부 시작 자금·영지 보호세 정상화, 무소속 현상금 사냥꾼(free) 진로 & 자유 모드 해상 모험 개방","전투·스토리 핵심 고증 & 버그 수정: 569종 콤보 15종 특수효과 실전 구현, 자연계 무장색·해루석·상성 개별 판정(광역 포함), 7개 1:1 결투 순수 솔로화, 40개 스토리 전투 아군 편성 반영, Wave 5 성장 곡선 및 강제 패배 무페널티, 전용 컷인 262종 100% 무결성 확보","기존 v1.4.0 / v1.3.1 세이브 완벽 호환 (Windows / macOS / Android / WebGL)"]},{version:"v1.4.0",date:"2026. 12. 02.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 328 MB / DMG 321 MB / APK 325 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.4.0/ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.4.0-Android.apk"}],highlights:["전 캐릭터 147명 자유 선택 도입: 밀짚모자 일당 · 해군(가프/센고쿠/3대장) · 칠무해 · 사황 · 초신성 · 각 해역 조연 및 무소속 실력자까지 147명 전원 출항 가능 (세력 7탭 · 역할 필터 · 정렬 · 실시간 검색 · 랜덤 선택)","전 15개 세력 개방 & 간부/선원 신분 출항 지원: 세력 동료 합류 요청 · 선술집 거병·독립 선언 · 전 캐릭터 25장 전용/아키타입 덱 & 569종 필살기 콤보 완비","메인 스토리 Wave 5 [정상결전 사가 · 제1부 완결] 10아크 추가: 아마존 릴리(2) → 임펠 다운(3) → 마린포드 정상결전(4) → 루스카이나 3D2Y 제1부 에필로그(1)","항구 UI 마리타임 전면 리디자인: 19종 커스텀 9-슬라이스 브라스·네이비 프레임, 통합 자원 리본, 컴팩트 항구 광장 푯말, 붉은 밀랍 인장 알림 및 7개 시설 내부 일관 테마 적용","원작 디지털 컬러 만화 기반 Wave 5 스토리 CG 24종(총 101종) 및 신규 무장 초상화 23종(총 307종, 전 147명 100% 탑재)","세이브 슬롯 주인공 초상화·이름·소속 표시 및 v1.3.1 기존 세이브 완벽 호환 (Windows / macOS / Android / WebGL)"]},{version:"v1.3.1",date:"2026. 12. 01.",isLatest:!1,platform:"웹(WebGL) · Windows .exe · macOS .dmg · Android .apk",sizeText:"EXE 301 MB / DMG 328 MB / APK 299 MB",downloads:[{label:"Windows EXE",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Setup.exe",primary:!0},{label:"macOS DMG",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-macOS.dmg"},{label:"Android APK",href:"https://github.com/darkrabbitkr-oss/onepiece/releases/download/v1.3.1/ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk",filename:"ONE-PIECE-GRAND-VOYAGE-v1.3.1-Android.apk"}],highlights:["25장 대칭 정통 덱사(Deck-Out) 전투 규칙 도입: 아군·적군 모두 25장 덱으로 싸우며 사용한 카드만 폐기, 미사용 패는 유지된 채 보충 · 덱과 손패가 0장이 되면 덱사 승패 판정","1턴 한정 무료 첫 패 셔플([R], 덱 소모 0장) · 상단 2줄 실시간 내 덱/적 덱 현황 HUD · 잔여 5장 이하 경고 펄스 & 마지막 손패 경고 배너 · 결과 보고서 [덱 소진 승부] 연출 추가","스토리 보스 33종 & 전위 60종 100% 원작 디지털 컬러 만화 PC-98 초상화 완성 (CP9·T본·파시피스타·디스코 등 11종 전면 교체) + 초반 전위 체력 밸런스 & 1부 고증 보완","타이틀 화면 뉴스쿠(News Coo) 공지사항 · 버전별 업데이트 내역 게시판 & 새 버전 자동 알림 추가 (OS별 바로 받기 · 세이브 자동 유지)","웹 브라우저 즉시 플레이(WebGL · IndexedDB/LocalStorage 3중 영구 저장 + .json 파일 백업/복원), Windows 원클릭 설치파일(.exe), Android ARM64(.apk, 핀치 줌·노치 SafeArea) 정식 지원"]},{version:"v1.3.0",date:"2026. 11. 26.",isLatest:!1,platform:"macOS · Windows (이전 아카이브)",sizeText:"이전 업데이트",downloads:[],highlights:["순수 7카드(약·강·특·광역·방어 + 고기·술) 자유 비율 덱 & 전 캐릭터 고유 5태그 필살기 커맨드 체계 완성","대항해시대풍 7일 주기 랜덤 한정 상점: 선술집 고기·술 카드(0~3장) 및 보급창 해루석 그물탄 등 항구별 희귀 재고 순환","진영별 적대 거점 입항 제한 & 요새 강습 시스템: 해적은 해군 지부(쉘즈타운~뉴 마린포드) 강습으로 경험치·현상금(WANTED) 파밍, 해군·헌터는 해적 요새(아론파크~하치노스) 토벌로 명성·해군 전공·승진 획득 (제압 시 7일 주기 개방)","1~4부(이스트 블루~알라바스타~하늘섬·워터세븐·에니에스 로비~스릴러 바크·샤본디 제도) 전 36개 아크 원작 만화책 고증 교정 및 진행 블로커 전면 해결"]}],ke=[{question:'macOS에서 "손상되었기 때문에 열 수 없습니다" 또는 확인되지 않은 개발자 경고가 뜹니다.',answer:'비상업 개인 팬게임 빌드이므로 Apple 공증(Notarization) 대신 애드혹 서명이 적용되어 있습니다. 응용 프로그램 폴더로 옮긴 뒤 아래 터미널 명령을 한 번 실행해 주세요: <code>xattr -cr "/Applications/ONE PIECE GRAND VOYAGE.app"</code>'},{question:'Windows에서 SmartScreen("Windows의 PC 보호") 경고가 뜹니다.',answer:"비상업 개인 팬게임이라 유료 코드 서명이 적용되지 않아 최초 실행 시 SmartScreen 창이 뜰 수 있습니다. 창 왼쪽의 <strong>추가 정보</strong> → <strong>실행</strong>을 누르면 관리자 권한 없이 설치되며, 완료 즉시 게임을 바로 실행할 수 있습니다."},{question:"웹 플레이(WebGL)에서 저장한 기록은 브라우저를 닫아도 유지되나요?",answer:"네! 저장 즉시 <strong>LocalStorage + IndexedDB</strong>에 이중 영구 기록되므로 탭이나 브라우저를 닫았다 열어도 그대로 이어하기가 가능합니다. 또한 인게임 저장/불러오기 창이나 웹 상단 바에서 <strong>⬇ 백업(.json) / ⬆ 복원(.json)</strong>을 누르면 파일로 보관하거나 다른 PC로 옮길 수도 있습니다."},{question:"Android에서 .apk 설치는 어떻게 하나요? 세이브 파일도 유지되나요?",answer:"다운로드한 <code>ONE-PIECE-GRAND-VOYAGE-v1.6.2-Android.apk</code>를 누른 뒤, 브라우저의 <strong>출처를 알 수 없는 앱 설치 허용</strong>을 켜고 설치하면 됩니다. 가로 화면·노치 SafeArea·2손가락 핀치 줌·터치 조작을 지원하며, 향후 새 버전 <code>.apk</code>를 덮어 설치해도 기존 세이브 파일이 그대로 유지됩니다."},{question:"덱은 어떻게 짜고, 25장 덱사와 필살기는 어떻게 작동하나요?",answer:"전투 덱은 오직 7종(약·강·특·광역·방어 + 선술집에서 사 모으는 고기·술)의 비율을 25장 범위 내에서 원하는 대로 조합합니다. 아군과 적군 모두 25장 덱으로 싸우며, 1턴에는 <code>R</code> 키로 첫 패를 무료 셔플할 수 있습니다. 사용한 카드만 폐기되고 미사용 카드는 손패에 남으며, 덱과 손패가 모두 0장이 되면 덱사로 승패가 결정됩니다. 각 캐릭터의 5태그 커맨드 순서에 맞춰 카드를 배치하고 <code>Space</code>로 격돌하면 필살기와 컷인이 발동합니다."},{question:"해적이나 해군으로 시작하면 적대 항구는 아예 못 들어가나요?",answer:"단순 입항은 거부되지만, 항구 봉쇄 화면에서 <strong>⚔ 요새 강습 개시!</strong>를 선택해 수비 사령관을 격파할 수 있습니다. 해적은 막대한 경험치와 현상금(WANTED)을, 해군·헌터는 명성과 해군 전공·승진 보상을 얻으며, 승리 후 이번 7일 주기 동안 해당 항구 시설을 자유롭게 이용할 수 있습니다."},{question:"상업적 목적이나 수익 창출이 있는 프로젝트인가요?",answer:"아닙니다. 본 프로젝트는 원피스 원작과 대항해시대풍 전략 시뮬레이션을 좋아하는 개인이 제작한 100% 비영리·비상업 팬메이드 게임입니다."}];function f(e,t=18,o=""){return`<svg class="icon ${o}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`}const l={home:(e=18)=>f('<path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-6h5v6" />',e),playSolid:(e=16)=>`<svg class="icon" width="${e}" height="${e}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6,4 20,12 6,20" /></svg>`,film:(e=18)=>f('<rect x="2" y="4" width="20" height="16" rx="2.5" /><path d="M7 4v16" /><path d="M17 4v16" /><path d="M2 12h20" /><path d="M2 8h5" /><path d="M2 16h5" /><path d="M17 8h5" /><path d="M17 16h5" />',e),grid:(e=18)=>f('<rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" />',e),download:(e=18)=>f('<path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />',e),sun:(e=17)=>f('<circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="M4.93 4.93l1.41 1.41" /><path d="M17.66 17.66l1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="M6.34 17.66l-1.41 1.41" /><path d="M19.07 4.93l-1.41 1.41" />',e),moon:(e=17)=>f('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />',e),monitor:(e=18)=>f('<rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" />',e),smartphone:(e=18)=>f('<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M12 18h.01" />',e),globe:(e=18)=>f('<circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />',e),cube:(e=18)=>f('<path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" /><path d="M12 22V12" /><path d="M20.5 7L12 12 3.5 7" />',e),external:(e=15)=>f('<path d="M15 3h6v6" /><path d="M10 14L21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />',e),close:(e=18)=>f('<path d="M18 6L6 18" /><path d="M6 6l12 12" />',e),arrowLeft:(e=18)=>f('<path d="M19 12H5" /><path d="M12 19l-7-7 7-7" />',e),arrowRight:(e=18)=>f('<path d="M5 12h14" /><path d="M12 5l7 7-7 7" />',e),chevronDown:(e=16)=>f('<path d="M6 9l6 6 6-6" />',e),copy:(e=15)=>f('<rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />',e),check:(e=15)=>f('<path d="M20 6L9 17l-5-5" />',e),menu:(e=20)=>f('<path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" />',e),messageSquare:(e=18)=>f('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />',e),gamepad:(e=18)=>f('<rect x="2" y="6" width="20" height="12" rx="4" /><path d="M6 12h4" /><path d="M8 10v4" /><circle cx="15.5" cy="11" r="0.9" fill="currentColor" /><circle cx="18" cy="13" r="0.9" fill="currentColor" />',e),refresh:(e=15)=>f('<path d="M23 4v6h-6" /><path d="M1 20v-6h6" /><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10" /><path d="M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />',e)},te="darkrabbitkr-oss/onepiece",Ae=`https://api.github.com/repos/${te}/issues?state=all&per_page=30`,Se=`https://github.com/${te}/issues/new`,Q=`https://github.com/${te}/issues`,$e="https://youtu.be/0zSejeD7FTE",re="dr-opgv-board-cache-v1",Oe=6e4,j={notice:{label:"공지",badgeClass:"board-badge-notice"},bug:{label:"버그 제보",badgeClass:"board-badge-bug",prefix:"[버그]",titlePlaceholder:"예: 알라바스타 왕가의 묘 보스전 직전 대화 진행이 멈춤",bodyPlaceholder:"발생한 상황, 재현 순서, 사용 중인 기기/환경을 자세히 적어주세요."},typo:{label:"오타 · 고증",badgeClass:"board-badge-typo",prefix:"[오타/고증]",titlePlaceholder:"예: 원작 기술명·현상금·캐릭터 어투 오타 제보",bodyPlaceholder:"오타가 보이는 화면 위치와 올바른 표기를 알려주세요."},feature:{label:"업데이트 희망",badgeClass:"board-badge-feature",prefix:"[업데이트 희망]",titlePlaceholder:"예: 신규 캐릭터 콤보 추가 또는 항해 편의 기능 제안",bodyPlaceholder:"추가되길 원하는 기능, 캐릭터·덱 밸런스 의견을 적어주세요."},feedback:{label:"자유 의견",badgeClass:"board-badge-feedback",prefix:"[의견]",titlePlaceholder:"예: 플레이 소감 및 전체적인 의견",bodyPlaceholder:"게임을 즐기며 느낀 점이나 응원의 메시지를 남겨주세요."}},Ie=["bug","typo","feature","feedback"];function D(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function le(e){const t=e.trim();return t?D(t).replace(/\r?\n/g,"<br />"):'<span class="board-empty-inline">작성된 본문 내용이 없습니다.</span>'}function de(e){return e==="darkrabbitkr-oss"?"Darkrabbit (개발자)":e||"익명"}function ce(e){if(!e)return"";const t=/^(\d{4})-(\d{2})-(\d{2})/.exec(e);return t?`${t[1]}. ${t[2]}. ${t[3]}.`:e.slice(0,10)}function Le(e){const t=new Set((Array.isArray(e)?e:[]).map(o=>String((o==null?void 0:o.name)??"").trim().toLowerCase()).filter(Boolean));return t.has("notice")?"notice":t.has("bug")?"bug":t.has("typo")?"typo":t.has("feature")?"feature":"feedback"}function pe(e){return[...e].sort((t,o)=>{const d=t.category==="notice"?0:1,s=o.category==="notice"?0:1;if(d!==s)return d-s;const r=t.state==="open"?0:1,u=o.state==="open"?0:1;return r!==u?r-u:o.number-t.number})}async function xe(e=!1){if(!e)try{const r=sessionStorage.getItem(re);if(r){const u=JSON.parse(r);if(u&&typeof u.fetchedAt=="number"&&Array.isArray(u.issues)&&Date.now()-u.fetchedAt<Oe)return pe(u.issues)}}catch{}const t=await fetch(Ae,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub Issues API HTTP ${t.status}`);const o=await t.json(),d=(Array.isArray(o)?o:[]).filter(r=>!r.pull_request&&typeof r.number=="number").map(r=>{var u;return{id:Number(r.id??0),number:Number(r.number??0),title:String(r.title??""),body:String(r.body??""),state:r.state==="closed"?"closed":"open",category:Le(r.labels),author:String(((u=r.user)==null?void 0:u.login)??""),createdAt:String(r.created_at??""),comments:Number(r.comments??0)||0,commentsUrl:String(r.comments_url??""),htmlUrl:String(r.html_url??Q)}}),s=pe(d);try{sessionStorage.setItem(re,JSON.stringify({fetchedAt:Date.now(),issues:s}))}catch{}return s}async function Ge(e){if(!e)return[];const t=await fetch(e,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`Comments HTTP ${t.status}`);const o=await t.json();return(Array.isArray(o)?o:[]).map(d=>{var s;return{id:Number(d.id??0),author:String(((s=d.user)==null?void 0:s.login)??""),createdAt:String(d.created_at??""),body:String(d.body??"")}})}function Ne(e){const t=j[e.category],o=e.title.trim(),d=o.startsWith("[")||!t.prefix?o:`${t.prefix} ${o}`,s=e.body.trim(),r=[`- 카테고리: ${t.label}`,`- 실행 환경: ${e.platform}`,`- 게임 버전: ${e.latestVersion}`,"","### 상세 내용",s||"(내용을 입력해 주세요)"].join(`
`),u=new URLSearchParams({labels:e.category,title:d,body:r});return`${Se}?${u.toString()}`}function De(e,t){let o=[],d=!0,s=null,r="all",u="bug";const A=new Set,S=new Map,b=new Set,G=new Map;e.innerHTML=`
    <div class="section-header">
      <div>
        <h2 class="section-title">제보 · 의견 게시판</h2>
        <p class="section-desc">버그·오타 제보, 원작 고증 수정, 업데이트 희망 사항을 자유롭게 남겨주세요. 등록된 글과 반영 상태가 실시간으로 표시됩니다.</p>
      </div>
      <div class="board-header-actions">
        <button class="btn-chip btn-chip-secondary" id="board-refresh-btn" type="button">
          ${l.refresh(14)}
          <span>새로고침</span>
        </button>
        <a class="btn-chip btn-chip-secondary" href="${Q}" target="_blank" rel="noopener noreferrer">
          <span>GitHub 전체 보기</span>
          ${l.external(13)}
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
              ${Ie.map((p,n)=>`
                  <button
                    type="button"
                    class="board-cat-btn ${n===0?"is-active":""}"
                    data-cat="${p}"
                    role="radio"
                    aria-checked="${n===0?"true":"false"}"
                  >
                    ${j[p].label}
                  </button>
                `).join("")}
            </div>
          </div>

          <div class="board-field">
            <label class="board-label" for="board-platform">실행 환경 <span class="tabular">(${D(t)})</span></label>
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
              placeholder="${D(j.bug.titlePlaceholder)}"
            />
          </div>

          <div class="board-field">
            <label class="board-label" for="board-body">상세 내용</label>
            <textarea
              id="board-body"
              class="board-input board-textarea"
              rows="5"
              maxlength="2000"
              placeholder="${D(j.bug.bodyPlaceholder)}"
            ></textarea>
          </div>

          <p class="board-form-error" id="board-form-error" role="alert" hidden></p>

          <button class="btn-primary board-submit-btn" type="submit">
            ${l.messageSquare(16)}
            <span>GitHub에 글 등록하기</span>
            ${l.external(14)}
          </button>
        </form>

        <div class="board-alt-box">
          <strong>GitHub 계정이 없으신가요?</strong>
          <p>로그인 없이 공식 유튜브 영상 댓글로 제보하셔도 확인 후 게임에 반영합니다.</p>
          <a class="btn-chip btn-chip-secondary" href="${$e}" target="_blank" rel="noopener noreferrer">
            <span>유튜브 댓글로 제보하기 (@Darkrabbit-kr)</span>
            ${l.external(13)}
          </a>
        </div>
      </aside>
    </div>
  `;const h=e.querySelector("#board-filters"),g=e.querySelector("#board-status-banner"),P=e.querySelector("#board-post-list"),L=e.querySelector("#board-refresh-btn"),x=e.querySelector("#board-composer-form"),C=e.querySelector("#board-platform"),k=e.querySelector("#board-title"),R=e.querySelector("#board-body"),M=e.querySelector("#board-form-error"),_=[...e.querySelectorAll("#board-composer-cats .board-cat-btn")];function T(p){return p==="all"?o.length:o.filter(n=>n.category===p).length}function W(){if(!h)return;const p=[{key:"all",label:"전체"},{key:"bug",label:"버그 제보"},{key:"typo",label:"오타 · 고증"},{key:"feature",label:"업데이트 희망"},{key:"feedback",label:"자유 의견"}];h.innerHTML=p.map(n=>`
          <button
            type="button"
            class="filter-btn ${r===n.key?"is-active":""}"
            data-board-filter="${n.key}"
          >
            ${n.label} <span class="tabular">${T(n.key)}</span>
          </button>
        `).join("")}function I(p){if(p.comments===0)return"";if(b.has(p.number))return'<div class="board-comments-state">댓글을 불러오는 중...</div>';const n=G.get(p.number);if(n)return`<div class="board-comments-state">댓글을 불러오지 못했습니다 (${D(n)}). GitHub에서 직접 확인해 주세요.</div>`;const m=S.get(p.number);return!m||m.length===0?"":`
      <div class="board-comments-list">
        <div class="board-comments-heading tabular">댓글 ${m.length}</div>
        ${m.map(w=>`
              <div class="board-comment-item">
                <div class="board-comment-meta">
                  <strong>${D(de(w.author))}</strong>
                  <span class="tabular">${D(ce(w.createdAt))}</span>
                </div>
                <div class="board-comment-body">${le(w.body)}</div>
              </div>
            `).join("")}
      </div>
    `}function y(){if(!P||!g)return;if(s?(g.hidden=!1,g.innerHTML=`
        <span>게시글 목록을 불러오는 중 일시적인 오류가 발생했습니다 (${D(s)}).</span>
        <a href="${Q}" target="_blank" rel="noopener noreferrer">GitHub에서 직접 보기</a>
      `):(g.hidden=!0,g.innerHTML=""),d){P.innerHTML=`
        <div class="board-empty-card">
          <span>게시판 글을 불러오는 중입니다...</span>
        </div>
      `;return}const p=r==="all"?o:o.filter(n=>n.category===r);if(p.length===0){P.innerHTML=`
        <div class="board-empty-card">
          <strong>${r==="all"?"등록된 글이 아직 없습니다.":"선택한 카테고리에 등록된 글이 아직 없습니다."}</strong>
          <p>오른쪽 작성 양식에서 첫 번째 제보나 의견을 남겨보세요!</p>
        </div>
      `;return}P.innerHTML=p.map(n=>{const m=j[n.category],w=A.has(n.number),N=n.category==="notice"?n.state==="closed"?"보관 공지":"필독 공지":n.state==="closed"?"반영 완료":"접수 중",z=n.state==="closed"?"board-state-closed":n.category==="notice"?"board-state-notice":"board-state-open";return`
          <article class="board-post ${n.category==="notice"?"is-notice":""}" data-issue-number="${n.number}">
            <button
              type="button"
              class="board-post-head"
              data-toggle-issue="${n.number}"
              aria-expanded="${w?"true":"false"}"
            >
              <div class="board-post-main">
                <div class="board-post-badges">
                  <span class="board-badge ${m.badgeClass}">${m.label}</span>
                  <span class="board-state ${z}">${N}</span>
                  <span class="board-issue-num tabular">#${n.number}</span>
                </div>
                <h3 class="board-post-title">${D(n.title)}</h3>
                <div class="board-post-meta">
                  <span>${D(de(n.author))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">${D(ce(n.createdAt))}</span>
                  <span aria-hidden="true">·</span>
                  <span class="tabular">댓글 ${n.comments}</span>
                </div>
              </div>
              <span class="board-chevron ${w?"is-open":""}">${l.chevronDown(16)}</span>
            </button>
            <div class="board-post-body" ${w?"":"hidden"}>
              <div class="board-post-content">${le(n.body)}</div>
              ${I(n)}
              <div class="board-post-actions">
                <a class="btn-chip btn-chip-secondary" href="${D(n.htmlUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>GitHub에서 댓글 달기</span>
                  ${l.external(13)}
                </a>
              </div>
            </div>
          </article>
        `}).join("")}async function K(p){if(!(p.comments===0||S.has(p.number)||b.has(p.number))){b.add(p.number),G.delete(p.number),y();try{const n=await Ge(p.commentsUrl);S.set(p.number,n)}catch(n){G.set(p.number,n instanceof Error?n.message:"요청 오류")}finally{b.delete(p.number),y()}}}async function B(p=!1){d=!0,s=null,L&&(L.disabled=!0),W(),y();try{o=await xe(p)}catch(n){s=n instanceof Error?n.message:"네트워크 오류",o=[]}finally{d=!1,L&&(L.disabled=!1),W(),y()}}h==null||h.addEventListener("click",p=>{const n=p.target.closest("[data-board-filter]");n&&(r=n.dataset.boardFilter||"all",W(),y())}),P==null||P.addEventListener("click",p=>{const n=p.target.closest("[data-toggle-issue]");if(!n)return;const m=Number(n.dataset.toggleIssue);if(Number.isFinite(m))if(A.has(m))A.delete(m),y();else{A.add(m),y();const w=o.find(N=>N.number===m);w&&K(w)}}),L==null||L.addEventListener("click",()=>{S.clear(),B(!0)}),_.forEach(p=>{p.addEventListener("click",()=>{const n=p.dataset.cat;if(!n)return;u=n,_.forEach(w=>{const N=w===p;w.classList.toggle("is-active",N),w.setAttribute("aria-checked",N?"true":"false")});const m=j[n];k&&m.titlePlaceholder&&(k.placeholder=m.titlePlaceholder),R&&m.bodyPlaceholder&&(R.placeholder=m.bodyPlaceholder)})}),x==null||x.addEventListener("submit",p=>{p.preventDefault();const n=(k==null?void 0:k.value.trim())??"",m=(R==null?void 0:R.value.trim())??"",w=(C==null?void 0:C.value)??"Web (브라우저)";if(!n){M&&(M.hidden=!1,M.textContent="제목을 한 줄 이상 입력해 주세요."),k==null||k.focus();return}M&&(M.hidden=!0,M.textContent="");const N=Ne({category:u,platform:w,latestVersion:t,title:n,body:m});x.dataset.lastIssueUrl=N,window.open(N,"_blank","noopener,noreferrer")}),B(!1)}const be="https://script.google.com/macros/s/AKfycbziyN7YxZ6kXw0agxBthZmgL2B3jNIw3G7t-53g3BN75_zsDv1lasvPKf90OJ-13h7N_g/exec",ue="opgv_anon_uid_v1",Pe="dr-owner-stats",Me=/bot|crawl|spider|slurp|headless|phantom|puppeteer|playwright|selenium|curl|wget|python|go-http|facebookexternalhit|twitterbot|discordbot|slackbot|whatsapp|telegrambot|bingpreview|lighthouse|gtmetrix|ahrefs|semrush|yandex|baidu|duckduckbot|applebot|bytespider/i,Te=Date.now();let ge=!1,he=!1;function Ce(){if(typeof window>"u"||typeof navigator>"u"||navigator.webdriver===!0)return!0;const e=navigator.userAgent||"";return!!(!e||Me.test(e)||!navigator.languages||navigator.languages.length===0||typeof screen<"u"&&(screen.width<200||screen.height<200))}function Re(){try{return window.localStorage.getItem(Pe)==="1"}catch{return!1}}function _e(){try{let e=window.localStorage.getItem(ue)||"";return/^[a-zA-Z0-9_-]{10,64}$/.test(e)||(e="w_"+(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID().replace(/-/g,"").slice(0,16):(Math.random().toString(36).slice(2)+Date.now().toString(36)).slice(0,16)),window.localStorage.setItem(ue,e)),e}catch{return"w_"+Math.random().toString(36).slice(2,14)}}function We(e,t){const o=`OPGV_HUMAN_V1:${e}:${t}`;let d=2166136261;for(let s=0;s<o.length;s++)d^=o.charCodeAt(s),d=Math.imul(d,16777619)>>>0;return d.toString(16).padStart(8,"0")}function Be(){if(he||typeof window>"u")return;he=!0;const e=t=>{t.isTrusted&&(ge=!0)};window.addEventListener("pointermove",e,{passive:!0,once:!0}),window.addEventListener("pointerdown",e,{passive:!0,once:!0}),window.addEventListener("touchstart",e,{passive:!0,once:!0}),window.addEventListener("keydown",e,{passive:!0,once:!0}),window.addEventListener("scroll",e,{passive:!0,once:!0})}function Ve(e,t,o="portal",d){if(Ce()||Re()||d&&!d.isTrusted)return!1;const s=Date.now()-Te;if(o==="portal"&&s<500&&!ge)return!1;const r=_e(),u=t.replace(/^v/i,""),A=We(r,e),S=JSON.stringify({ev:e,uid:r,ver:u,src:o,hp:A});try{if(typeof navigator<"u"&&typeof navigator.sendBeacon=="function"){const b=new Blob([S],{type:"text/plain;charset=utf-8"});if(navigator.sendBeacon(be,b))return!0}}catch{}try{return fetch(be,{method:"POST",mode:"no-cors",keepalive:!0,headers:{"Content-Type":"text/plain;charset=utf-8"},body:S}),!0}catch{return!1}}function Ye(e){const t=(e||"").toLowerCase();return t.endsWith(".exe")?"dl_win_exe":t.endsWith(".dmg")?"dl_mac_dmg":t.endsWith(".apk")?"dl_android_apk":null}const q="dr-owner-stats",me="dr-opgv-dl-cache-v4",He=6e4,Ke="https://api.github.com/repos/darkrabbitkr-oss/onepiece/releases?per_page=100";function F(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function je(e){const t=e.toLowerCase();return t.endsWith(".exe")?"Win 설치형":t.endsWith(".dmg")?"macOS DMG":t.endsWith(".apk")?"Android APK":t.endsWith(".zip")?"Win ZIP":e}function qe(){try{const e=new URL(window.location.href),t=e.searchParams.get("stats");return t==="1"||t==="true"?(localStorage.setItem(q,"1"),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)):(t==="0"||t==="false")&&(localStorage.removeItem(q),e.searchParams.delete("stats"),window.history.replaceState({},"",e.pathname+e.search+e.hash)),localStorage.getItem(q)==="1"}catch{return!1}}function ve(e){try{e?localStorage.setItem(q,"1"):localStorage.removeItem(q)}catch{}}function fe(){try{return localStorage.getItem(q)==="1"}catch{return!1}}async function Ue(e=!1){if(!e)try{const h=sessionStorage.getItem(me);if(h){const g=JSON.parse(h);if(g&&typeof g.fetchedAt=="number"&&Date.now()-g.fetchedAt<He)return g}}catch{}const t=await fetch(Ke,{headers:{Accept:"application/vnd.github+json"}});if(!t.ok)throw new Error(`GitHub API HTTP ${t.status}`);const o=await t.json(),d={winSetup:0,macDmg:0,androidApk:0,winZip:0,other:0},s={winSetup:0,macDmg:0,androidApk:0,winZip:0,other:0};let r=0,u=0,A=0,S=!1;const b=(Array.isArray(o)?o:[]).map(h=>{const g=String(h.tag_name??""),P=h.published_at?h.published_at.slice(0,10):"",L=Array.isArray(h.assets)?h.assets:[],x=L.map(T=>Number(T.download_count??0)||0),C=x.length>=2?Math.min(...x):0;let k=0,R=0,M=0;const _=L.map(T=>{const W=String(T.name??""),I=Number(T.download_count??0)||0,y=Math.max(0,I-C),K=I-y;k+=I,R+=y,M+=K,r+=I,u+=y,A+=K;const B=W.toLowerCase();return B.endsWith(".exe")?(d.winSetup+=I,s.winSetup+=y):B.endsWith(".dmg")?(d.macDmg+=I,s.macDmg+=y):B.endsWith(".apk")?(d.androidApk+=I,s.androidApk+=y):B.endsWith(".zip")?(S=!0,d.winZip+=I,s.winZip+=y):(d.other+=I,s.other+=y),{label:je(W),name:W,count:I,humanCount:y}});return{tag:g,publishedAt:P,total:k,humanTotal:R,botTotal:M,botSweepPerAsset:C,assets:_}}),G={total:r,humanTotal:u,botTotal:A,hasWinZip:S,byPlatform:d,humanByPlatform:s,releases:b,fetchedAt:Date.now()};try{sessionStorage.setItem(me,JSON.stringify(G))}catch{}return G}function Fe(e){try{return new Date(e).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}catch{return""}}async function ee(e,t,o,d=!1){var s,r,u,A,S;e.hidden=!1,e.innerHTML=`
    <div class="owner-stats-head">
      <div>
        <span class="pill pill-gold">OWNER STATS · 비공개 뷰</span>
        <h3 class="owner-stats-title">실시간 누적 다운로드 현황</h3>
      </div>
      <div class="owner-stats-actions">
        <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
      </div>
    </div>
    <p class="owner-stats-status">GitHub 릴리스 다운로드 집계를 불러오는 중...</p>
  `,(s=e.querySelector("#owner-stats-hide"))==null||s.addEventListener("click",o);try{const b=await Ue(d);if(!fe())return;t&&(t.textContent=`실유저 다운로드 ${b.humanTotal.toLocaleString("ko-KR")}회 (원본 ${b.total.toLocaleString("ko-KR")})`,t.hidden=!1);const G=b.hasWinZip?`
        <div class="owner-kpi-cell">
          <span class="spec-label">Win ZIP</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.winZip.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.winZip.toLocaleString("ko-KR")}</span>
        </div>`:"";e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용 (Alt+Shift+D)</span>
          <h3 class="owner-stats-title">실시간 누적 다운로드 현황 (일괄 봇 스캔 차감)</h3>
          <p class="owner-stats-meta">GitHub Releases 실측 · 멀티 OS 일괄 크롤링(min 공통분 -${b.botTotal.toLocaleString("ko-KR")}회) 제외 실유저 추정 · 갱신 ${F(Fe(b.fetchedAt))}</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">${l.download(13)}<span>새로고침</span></button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>

      <div class="owner-kpi-grid${b.hasWinZip?"":" owner-kpi-grid-4"}">
        <div class="owner-kpi-cell owner-kpi-total">
          <span class="spec-label">실유저 추정 누적</span>
          <strong class="owner-kpi-val tabular">${b.humanTotal.toLocaleString("ko-KR")}회</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.total.toLocaleString("ko-KR")}회 · 봇 -${b.botTotal.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Win 설치형</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.winSetup.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.winSetup.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">macOS DMG</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.macDmg.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.macDmg.toLocaleString("ko-KR")}</span>
        </div>
        <div class="owner-kpi-cell">
          <span class="spec-label">Android APK</span>
          <strong class="owner-kpi-val tabular">${b.humanByPlatform.androidApk.toLocaleString("ko-KR")}</strong>
          <span class="owner-kpi-sub tabular">원본 ${b.byPlatform.androidApk.toLocaleString("ko-KR")}</span>
        </div>${G}
      </div>

      <div class="owner-release-breakdown">
        ${b.releases.map(h=>`
          <div class="owner-rel-row${h.humanTotal>0?" owner-rel-row-active":""}">
            <div class="owner-rel-head">
              <strong class="tabular">${F(h.tag)}</strong>
              <span class="owner-rel-total${h.humanTotal===0?" owner-rel-total-zero":""} tabular">실유저 ${h.humanTotal.toLocaleString("ko-KR")}회</span>
              <span class="owner-rel-raw tabular">(원본 ${h.total.toLocaleString("ko-KR")} · 봇 -${h.botTotal.toLocaleString("ko-KR")})</span>
            </div>
            <div class="owner-rel-chips">
              ${h.assets.map(g=>`<span class="owner-asset-chip${g.humanCount>0?" owner-asset-chip-human":""} tabular" title="${F(g.name)} (GitHub 원본 ${g.count}회, 일괄 봇스캔 -${h.botSweepPerAsset}회)">${F(g.label)} <b>${g.humanCount.toLocaleString("ko-KR")}</b><small>(원본 ${g.count.toLocaleString("ko-KR")})</small></span>`).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `,(r=e.querySelector("#owner-stats-refresh"))==null||r.addEventListener("click",()=>{ee(e,t,o,!0)}),(u=e.querySelector("#owner-stats-hide"))==null||u.addEventListener("click",o)}catch(b){const G=b instanceof Error?b.message:"요청 실패";e.innerHTML=`
      <div class="owner-stats-head">
        <div>
          <span class="pill pill-gold">OWNER STATS · 본인 브라우저 전용</span>
          <h3 class="owner-stats-title">다운로드 통계를 불러오지 못했습니다</h3>
          <p class="owner-stats-meta">${F(G)} (잠시 후 새로고침해 주세요)</p>
        </div>
        <div class="owner-stats-actions">
          <button class="btn-chip" id="owner-stats-refresh" type="button">새로고침</button>
          <button class="btn-chip btn-chip-secondary" id="owner-stats-hide" type="button">숨기기</button>
        </div>
      </div>
    `,(A=e.querySelector("#owner-stats-refresh"))==null||A.addEventListener("click",()=>{ee(e,t,o,!0)}),(S=e.querySelector("#owner-stats-hide"))==null||S.addEventListener("click",o)}}const Ee="opgv-portal-theme";function ze(){try{const e=localStorage.getItem(Ee);if(e==="light"||e==="dark")return e}catch{}return"dark"}function ye(e,t,o=!1){const d=new URLSearchParams({rel:"0",playsinline:"1"});return o&&d.set("autoplay","1"),`<iframe src="https://www.youtube.com/embed/${e}?${d.toString()}" title="${t}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`}function Xe(e){return e.youtubeId?e.aspect==="9/16"?`https://www.youtube.com/shorts/${e.youtubeId}`:`https://youtu.be/${e.youtubeId}`:""}function Ze(e){return e.youtubeId?ye(e.youtubeId,e.title,!1):`<video controls preload="metadata" poster="${e.poster}" src="${e.localSrc}"></video>`}function Je(e){return e==="web"?l.globe(15):e==="android"?l.smartphone(15):e==="windows"||e==="macos"?l.monitor(15):l.cube(15)}function Qe(){const e=typeof navigator<"u"?navigator.userAgent:"";return/Android/i.test(e)?{label:"Android APK 받기",href:v.androidApkUrl,filename:v.androidApkFilename}:/Windows|Win64|WOW64/i.test(e)?{label:"Windows EXE 받기",href:v.winExeUrl,filename:v.winExeFilename}:{label:"macOS DMG 받기",href:v.dmgDirectUrl,filename:v.dmgFilename}}function J(e,t,o={}){const d=o.secondary?"btn-chip btn-chip-secondary":"btn-chip";if(o.downloadFilename)return`<a class="${d}" href="${t}" download="${o.downloadFilename}">${l.download(13)}<span>${e}</span></a>`;const s=o.external?'target="_blank" rel="noopener noreferrer"':"";return`<a class="${d}" href="${t}" ${s}><span>${e}</span>${l.external(13)}</a>`}function et(){var B,p,n,m,w,N,z,ae,se,ne,ie;const e=document.getElementById("app");if(!e)return;let t=ze(),o=U[0].id,d="all",s=null,r=!1,u=!1;const A=Qe();document.documentElement.setAttribute("data-theme",t),e.innerHTML=`
    <header class="mobile-bar">
      <a class="mobile-brand" href="#discover">
        <img src="./media/icon.png" alt="원피스 : 위대한 항해 아이콘" />
        <span>${v.shortTitle}</span>
      </a>
      <div class="mobile-actions">
        <a class="mobile-hub-btn" href="https://darkrabbitkr-oss.github.io/" aria-label="Darkrabbit 메인 허브로 이동">
          ${l.home(15)}
          <span>메인</span>
        </a>
        <button class="icon-btn" id="mobile-theme-btn" type="button" aria-label="테마 전환">
          ${t==="dark"?l.sun(17):l.moon(17)}
        </button>
        <button class="icon-btn" id="mobile-menu-btn" type="button" aria-label="메뉴 열기">
          ${l.menu(19)}
        </button>
      </div>
    </header>

    <div class="portal-shell">
      <aside class="sidebar" id="portal-sidebar" aria-label="주요 탐색">
        <a class="hub-back-link" href="https://darkrabbitkr-oss.github.io/">
          ${l.arrowLeft(14)}
          <span>Darkrabbit 메인 허브</span>
        </a>

        <a class="brand-lockup" href="#discover">
          <img class="brand-icon" src="./media/icon.png" alt="원피스 : 위대한 항해 앱 아이콘" />
          <div class="brand-copy">
            <span class="brand-name">${v.shortTitle}</span>
            <span class="brand-tag">대항해 · 카드 콤보 RPG</span>
          </div>
        </a>

        <nav class="nav-group" id="sidebar-nav">
          <a class="nav-link is-active" href="#discover" data-nav="discover">${l.home(17)}<span>홈 · 소개</span></a>
          <a class="nav-link" href="#systems" data-nav="systems">${l.cube(17)}<span>핵심 시스템</span></a>
          <a class="nav-link" href="#controls" data-nav="controls">${l.gamepad(17)}<span>조작 가이드</span></a>
          <a class="nav-link" href="#videos" data-nav="videos">${l.film(17)}<span>영상관</span></a>
          <a class="nav-link" href="#editions" data-nav="editions">${l.monitor(17)}<span>플랫폼</span></a>
          <a class="nav-link" href="#preview" data-nav="preview">${l.grid(17)}<span>미리보기</span></a>
          <a class="nav-link" href="#downloads" data-nav="downloads">${l.download(17)}<span>다운로드</span></a>
          <a class="nav-link" href="#board" data-nav="board">${l.messageSquare(17)}<span>제보 · 게시판</span></a>
        </nav>

        <div class="sidebar-spacer"></div>

        <div class="sidebar-actions">
          <a class="repo-link" href="https://darkrabbitkr-oss.github.io/">
            <span class="theme-btn-left">${l.globe(15)}<span>Darkrabbit 게임 목록</span></span>
            ${l.arrowRight(14)}
          </a>
          <button class="theme-btn" id="theme-toggle-btn" type="button">
            <span class="theme-btn-left">
              <span id="theme-icon-slot">${t==="dark"?l.moon(16):l.sun(16)}</span>
              <span id="theme-label-slot">${t==="dark"?"다크 그랜드라인":"라이트 항해도"}</span>
            </span>
            <span class="pill tabular">${v.latestVersion}</span>
          </button>
        </div>
      </aside>

      <main class="main-content" id="main-content">
        <nav class="portal-hub-bar" aria-label="Darkrabbit 스튜디오 탐색">
          <div class="hub-bar-left">
            <a class="hub-home-link" href="https://darkrabbitkr-oss.github.io/">
              ${l.arrowLeft(14)}
              <span>Darkrabbit 메인 허브</span>
            </a>
            <span class="hub-bar-sep" aria-hidden="true">/</span>
            <span class="hub-bar-current">${v.gameTitle}</span>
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
              <h1 class="hero-title">${v.heroHeadline}</h1>
              <p class="hero-copy">${v.heroDescription}</p>
              <div class="hero-cta-row">
                <a class="btn-primary" href="${v.webPlayUrl}">
                  ${l.playSolid(14)}
                  <span>웹에서 바로 플레이</span>
                </a>
                <button class="btn-secondary" id="open-hero-trailer" type="button">
                  ${l.film(15)}
                  <span>소개 영상 · 00:32</span>
                </button>
                <a class="btn-secondary" href="#controls">
                  ${l.gamepad(16)}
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
                  <h2>${v.gameTitle}</h2>
                  <div class="app-meta-line">
                    <span class="pill pill-crimson tabular">${v.latestVersion}</span>
                    <span class="pill pill-gold tabular" id="owner-total-pill" hidden></span>
                    <span>대항해시대풍 전략 RPG · 전 147명 플레이어블 · 25장 정통 덱사 · Wave 5 정상결전 완결</span>
                  </div>
                </div>
              </div>
              <a class="btn-primary" href="${A.href}" download="${A.filename}">
                ${l.download(16)}
                <span>${A.label}</span>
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
              <h2 class="section-title">핵심 시스템 · v1.6.2 주요 특징</h2>
              <p class="section-desc">전 캐릭터 147명 직선 레드 라인·WASD 연안 조타·본거지 입항 개선, 나미의 양피지 고지도와 95개 손그림 수채화 섬, Wave 5 정상결전 제1부 완결, 순수 7카드 25장 대칭 덱사까지 최신 빌드의 핵심 특징입니다.</p>
            </div>
            <a class="btn-chip" href="#downloads">
              <span>${v.latestVersion} 패치 내역</span>${l.arrowRight(13)}
            </a>
          </div>

          <div class="ctrl-pillar-grid">
            ${we.map(a=>`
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
            <a class="btn-chip" href="${v.webPlayUrl}">
              <span>웹에서 바로 체험</span>${l.arrowRight(13)}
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
                    <span>YouTube에서 보기</span>${l.external(13)}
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
              <div class="gatekeeper-code">${v.gatekeeperCmd}</div>
            </div>
            <button class="btn-copy" id="copy-gatekeeper-btn" type="button">
              <span id="copy-icon-slot">${l.copy(15)}</span>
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
            <p class="footer-legal-copy">${v.legalNotice}</p>
          </div>
          <div class="footer-bottom-row">
            <span>Darkrabbit Fan Game Archive · Non-Commercial Fan Project</span>
            <div class="footer-links-inline">
              <a href="https://darkrabbitkr-oss.github.io/">Darkrabbit 메인 허브</a>
              <a href="https://darkrabbitkr-oss.github.io/eyeshield21/">아이실드 21</a>
              <a href="#downloads">최신 빌드 ${v.latestVersion}</a>
            </div>
          </div>
        </footer>
      </main>
    </div>

    <div class="modal-backdrop" id="trailer-modal" hidden role="dialog" aria-modal="true" aria-labelledby="modal-trailer-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="modal-trailer-title">원피스 : 위대한 항해 공식 소개 영상 · 00:32</span>
          <button class="modal-close" id="close-trailer-modal" type="button" aria-label="영상 닫기">${l.close(18)}</button>
        </div>
        <div class="modal-video-wrap" id="modal-video-wrap"></div>
      </div>
    </div>

    <div class="modal-backdrop" id="lightbox-modal" hidden role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
      <div class="modal-panel">
        <div class="modal-bar">
          <span class="modal-bar-title" id="lightbox-title">미리보기</span>
          <button class="modal-close" id="close-lightbox-modal" type="button" aria-label="미리보기 닫기">${l.close(18)}</button>
        </div>
        <div class="lightbox-stage">
          <img id="lightbox-img" src="./media/shot_battle_clash.jpg" alt="1인칭 카드 콤보 배틀" />
          <div class="lightbox-foot">
            <div>
              <div class="theater-caption-title" id="lightbox-cap-title"></div>
              <div class="theater-caption-sub" id="lightbox-cap-desc"></div>
            </div>
            <div class="lightbox-nav">
              <button class="lightbox-btn" id="lightbox-prev" type="button" aria-label="이전 이미지">${l.arrowLeft(17)}</button>
              <button class="lightbox-btn" id="lightbox-next" type="button" aria-label="다음 이미지">${l.arrowRight(17)}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;function S(){const a=U.find(O=>O.id===o)||U[0],c=document.getElementById("theater-viewport"),i=document.getElementById("theater-title"),E=document.getElementById("theater-sub"),$=document.getElementById("theater-badge"),V=document.getElementById("theater-yt-link"),H=document.getElementById("video-playlist");!c||!i||!E||!$||!H||(c.classList.toggle("is-vertical",a.aspect==="9/16"&&!a.youtubeId),c.innerHTML=Ze(a),i.textContent=a.title,E.textContent=a.subtitle,$.textContent=`${a.aspect} · ${a.duration}`,V&&(a.youtubeId?(V.href=Xe(a),V.hidden=!1):V.hidden=!0),H.innerHTML=U.map(O=>`
      <button class="video-item ${O.id===a.id?"is-selected":""}" data-video-id="${O.id}" type="button">
        <div class="video-thumb-wrap">
          <img src="${O.poster}" alt="${O.title}" />
          <span class="video-dur-badge tabular">${O.duration}</span>
        </div>
        <div class="video-item-meta">
          <h3>${O.title}</h3>
          <p>${O.subtitle}</p>
        </div>
      </button>
    `).join("")+`
      <div class="playlist-note">
        <strong>개발 영상 업데이트:</strong> 실플레이 트레일러와 주요 기능 쇼츠, 향후 신세계(2부) 확장 프리뷰가 순차적으로 추가됩니다.
      </div>
    `,H.querySelectorAll("[data-video-id]").forEach(O=>{O.addEventListener("click",()=>{const Y=O.dataset.videoId;Y&&Y!==o&&(o=Y,S())})}))}function b(){const a=document.getElementById("editions-grid");if(!a)return;const c=d==="all"?oe:oe.filter(i=>i.platformKey===d);a.innerHTML=c.map(i=>`
      <article class="edition-card">
        <div class="edition-media">
          <img src="${i.image}" alt="${i.title}" />
          <div class="edition-media-scrim"></div>
          <span class="edition-media-tag">${Je(i.platformKey)}<span>${i.platformLabel} · ${i.version}</span></span>
        </div>
        <div class="edition-body">
          <h3>${i.title}</h3>
          <p>${i.summary}</p>
          <div class="edition-foot">
            <span class="edition-req">${i.requirement} · ${i.sizeText}</span>
            <div class="edition-actions">
              ${J(i.actionLabel,i.actionHref,{downloadFilename:i.downloadFilename,external:i.external})}
              ${i.secondaryAction?J(i.secondaryAction.label,i.secondaryAction.href,{downloadFilename:i.secondaryAction.downloadFilename,external:i.secondaryAction.external,secondary:!0}):""}
            </div>
          </div>
        </div>
      </article>
    `).join("")}function G(){const a=document.getElementById("preview-grid");a&&(a.innerHTML=X.map((c,i)=>`
      <button class="shot-card" type="button" data-shot-idx="${i}">
        <div class="shot-thumb">
          <img src="${c.image}" alt="${c.title}" loading="lazy" />
        </div>
        <div class="shot-meta">
          <h3>${c.title}</h3>
          <p>${c.caption}</p>
        </div>
      </button>
    `).join(""),a.querySelectorAll("[data-shot-idx]").forEach(c=>{c.addEventListener("click",()=>{const i=Number(c.dataset.shotIdx??"0");x(i)})}))}function h(){const a=document.getElementById("releases-list"),c=document.getElementById("faq-list");if(a&&Z.length>0){const i=Z[0],E=Z.slice(1);a.innerHTML=`
        <article class="release-row release-latest">
          <div class="release-head">
            <div class="release-title-group">
              <span class="release-ver tabular">${i.version}</span>
              <span class="pill pill-crimson">최신 · 권장 다운로드</span>
              <span class="release-sub tabular">${i.platform} · ${i.sizeText} · ${i.date}</span>
            </div>
            <div class="release-downloads">
              ${i.downloads.map($=>J($.label,$.href,{downloadFilename:$.filename,secondary:!$.primary})).join("")}
            </div>
          </div>
          <ul class="release-notes">
            ${i.highlights.map($=>`<li>${$}</li>`).join("")}
          </ul>
        </article>
        ${E.length>0?`
          <details class="past-releases-details">
            <summary>
              <span>이전 업데이트 변경 이력 보기 (${E.length}개 버전)</span>
              ${l.chevronDown(15)}
            </summary>
            <div class="past-releases-list">
              ${E.map($=>`
                <article class="past-release-row">
                  <div class="release-title-group">
                    <span class="release-ver tabular">${$.version}</span>
                    <span class="release-sub tabular">${$.date}</span>
                  </div>
                  <ul class="release-notes">
                    ${$.highlights.map(V=>`<li>${V}</li>`).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </details>
        `:""}
      `}c&&(c.innerHTML=ke.map((i,E)=>`
        <details class="faq-item" ${E===0?"open":""}>
          <summary>
            <span>${i.question}</span>
            ${l.chevronDown(16)}
          </summary>
          <div class="faq-body">${i.answer}</div>
        </details>
      `).join(""))}function g(a){t=a,document.documentElement.setAttribute("data-theme",a);try{localStorage.setItem(Ee,a)}catch{}const c=document.getElementById("theme-icon-slot"),i=document.getElementById("theme-label-slot"),E=document.getElementById("mobile-theme-btn");c&&(c.innerHTML=a==="dark"?l.moon(16):l.sun(16)),i&&(i.textContent=a==="dark"?"다크 그랜드라인":"라이트 항해도"),E&&(E.innerHTML=a==="dark"?l.sun(17):l.moon(17))}function P(){const a=document.getElementById("trailer-modal"),c=document.getElementById("modal-video-wrap");if(!a||!c)return;const i=U[0];i.youtubeId?c.innerHTML=ye(i.youtubeId,i.title,!0):c.innerHTML=`<video controls autoplay playsinline src="${i.localSrc}" poster="${i.poster}"></video>`,a.hidden=!1}function L(){const a=document.getElementById("trailer-modal"),c=document.getElementById("modal-video-wrap");!a||!c||(a.hidden=!0,c.innerHTML="")}function x(a){const c=document.getElementById("lightbox-modal"),i=document.getElementById("lightbox-img"),E=document.getElementById("lightbox-cap-title"),$=document.getElementById("lightbox-cap-desc"),V=document.getElementById("lightbox-title");if(!c||!i||!E||!$||!V)return;const H=X.length,O=(a%H+H)%H;s=O;const Y=X[O];i.src=Y.image,i.alt=Y.title,V.textContent=`${O+1} / ${H} · ${Y.title}`,E.textContent=Y.title,$.textContent=Y.caption,c.hidden=!1}function C(){const a=document.getElementById("lightbox-modal");a&&(a.hidden=!0),s=null}(B=document.getElementById("theme-toggle-btn"))==null||B.addEventListener("click",()=>{g(t==="dark"?"light":"dark")}),(p=document.getElementById("mobile-theme-btn"))==null||p.addEventListener("click",()=>{g(t==="dark"?"light":"dark")});const k=document.getElementById("portal-sidebar");(n=document.getElementById("mobile-menu-btn"))==null||n.addEventListener("click",()=>{r=!r,k==null||k.classList.toggle("is-open",r)}),document.querySelectorAll("#sidebar-nav .nav-link").forEach(a=>{a.addEventListener("click",()=>{r=!1,k==null||k.classList.remove("is-open")})}),(m=document.getElementById("open-hero-trailer"))==null||m.addEventListener("click",P),(w=document.getElementById("close-trailer-modal"))==null||w.addEventListener("click",L),(N=document.getElementById("trailer-modal"))==null||N.addEventListener("click",a=>{a.target===a.currentTarget&&L()}),(z=document.getElementById("close-lightbox-modal"))==null||z.addEventListener("click",C),(ae=document.getElementById("lightbox-modal"))==null||ae.addEventListener("click",a=>{a.target===a.currentTarget&&C()}),(se=document.getElementById("lightbox-prev"))==null||se.addEventListener("click",()=>{s!==null&&x(s-1)}),(ne=document.getElementById("lightbox-next"))==null||ne.addEventListener("click",()=>{s!==null&&x(s+1)}),document.addEventListener("keydown",a=>{if(a.altKey&&a.shiftKey&&(a.key==="D"||a.key==="d")){a.preventDefault(),y();return}a.key==="Escape"?(L(),C()):s!==null&&a.key==="ArrowLeft"?x(s-1):s!==null&&a.key==="ArrowRight"&&x(s+1)}),document.querySelectorAll("#edition-filters .filter-btn").forEach(a=>{a.addEventListener("click",()=>{d=a.dataset.filter??"all",document.querySelectorAll("#edition-filters .filter-btn").forEach(i=>{i.classList.toggle("is-active",i===a)}),b()})}),(ie=document.getElementById("copy-gatekeeper-btn"))==null||ie.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(v.gatekeeperCmd),u=!0;const a=document.getElementById("copy-icon-slot"),c=document.getElementById("copy-label-slot");a&&(a.innerHTML=l.check(15)),c&&(c.textContent="복사 완료"),setTimeout(()=>{u&&(u=!1,a&&(a.innerHTML=l.copy(15)),c&&(c.textContent="명령어 복사"))},2e3)}catch{}});const R=[...document.querySelectorAll("#sidebar-nav .nav-link")],M=new IntersectionObserver(a=>{for(const c of a)if(c.isIntersecting){const i=c.target.id;R.forEach(E=>E.classList.toggle("is-active",E.dataset.nav===i))}},{rootMargin:"-22% 0px -65% 0px",threshold:.05});["discover","systems","controls","videos","editions","preview","downloads","board"].forEach(a=>{const c=document.getElementById(a);c&&M.observe(c)});const _=document.getElementById("owner-stats-panel"),T=document.getElementById("owner-total-pill");function W(){ve(!1),_&&(_.hidden=!0,_.innerHTML=""),T&&(T.hidden=!0,T.textContent="")}function I(a=!1){_&&(ve(!0),ee(_,T,W,a))}function y(){fe()?W():I(!0)}S(),b(),G(),h();const K=document.getElementById("feedback-board-root");K&&De(K,v.latestVersion),qe()&&I(!1),Be(),document.addEventListener("click",a=>{if(!a.isTrusted)return;const c=a.target instanceof Element?a.target.closest("a[href]"):null;if(!c)return;const i=c.getAttribute("href")||"",E=Ye(i);E&&Ve(E,v.latestVersion,"portal",a)})}et();
