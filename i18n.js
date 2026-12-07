/* ══════════════════════════════════════════════════════════════════════
   i18n.js — site-wide English ⇄ Korean toggle
   ──────────────────────────────────────────────────────────────────────
   • Language choice lives in localStorage ('site-lang') and applies on
     every page load, so the toggle persists as you navigate.
   • Korean strings live only in this file (the KO map below). English is
     read straight from the existing DOM, so the original site is the
     source of truth and is never edited destructively — toggling back to
     English restores exactly what was authored.
   • Zero layout/style changes: only text content, placeholders, and a
     single <html class="lang-ko"> hook are touched.

   How elements opt in (add these attributes in the HTML):
     data-i18n="key"        → swaps textContent
     data-i18n-html="key"   → swaps innerHTML (use when text has <br>, &amp;, …)
     data-i18n-ph="key"     → swaps the placeholder attribute
   JS-generated text calls  i18n.pick(englishString, koreanString).
   ══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var STORAGE_KEY = 'site-lang';

  /* ── Korean dictionary ─────────────────────────────────────────────
     Keyed by the same string used in data-i18n on the element. If a key
     is missing here, the element simply stays in English. */
  var KO = {
    /* Shared nav + footer */
    'nav.about': '소개',
    'nav.resume': '이력서',
    'nav.experience': '경력',
    'nav.projects': '프로젝트',
    'projects.pageTitle': '프로젝트 | 최준호',
    'projects.eyebrow': '선별 작업 &mdash; 프로덕트 &amp; UX',
    'projects.title': '프로젝트',
    'projects.lead': '프로덕트 디자인과 UI/UX 케이스 스터디 &mdash; 리서치와 종합부터 실제로 출시된 화면까지.',
    /* ── projects.html ── */
    'pj.label.Role': '역할',
    'pj.label.Timeline': '기간',
    'pj.label.Team': '팀',
    'pj.label.Tools': '툴',
    'pj.kicker.problem': '문제 정의',
    'pj.kicker.outcome': '결과 &amp; 회고',
    'pj.close': '케이스 스터디 닫기 &uarr;',
    'pj.tag.ux-research': 'UX 리서치',
    'pj.tag.affinity-mapping': '어피니티 매핑',
    'pj.tag.personas': '페르소나',
    'pj.tag.mobile-ui': '모바일 UI',
    'pj.tag.user-research': '사용자 리서치',
    'pj.tag.survey-design': '설문 설계',
    'pj.tag.data-schemas': '데이터 스키마',
    'pj.tag.spatial-design': '공간 디자인',
    'pj.tag.product-design': '프로덕트 디자인',
    'pj.tag.web-app': '웹 앱',
    'pj.tag.recommendation': '추천 시스템',
    'pj.tag.dashboard': '대시보드',
    'pj.tag.data-viz': '데이터 시각화',
    'pj.tag.macos-app': 'macOS 앱',
    'pj.tag.productivity': '생산성',
    'projects.braven.pj-eyebrow': '<span>06</span> 모바일 앱 &middot; 리서치에서 제품까지',
    'projects.braven.pj-summary': 'Braven은 학생들이 더 많은 커리어 정보를 원한다고 가정했습니다. 리서치 결과 학생들이 원한 건 분명한 다음 단계와 1:1의 직접적인 연결이었고 &mdash; 그래서 개인화된 커리어 로드맵을 중심으로 모바일 앱을 설계했습니다. 와이어프레임부터 출시 수준의 화면 6종까지.',
    'projects.braven.Role': 'UI/UX 컨설턴트',
    'projects.braven.Timeline': '2025년 1월 &ndash; 5월',
    'projects.braven.Team': '컨설턴트 8명 &middot; Berkeley Consulting Collaborative',
    'projects.braven.Tools': 'Figma, FigJam, 설문 분석',
    'projects.braven.v2.s0.kicker': '한눈에 보기',
    'projects.braven.v2.s0.cs-title': '&ldquo;더 많은 정보&rdquo;에서 &ldquo;분명한 다음 단계&rdquo;로',
    'projects.braven.v2.f.client': '클라이언트',
    'projects.braven.v2.f.client-v': '공립대 학생들의 커리어 준비를 돕는 비영리 단체, Braven',
    'projects.braven.v2.f.challenge': '과제',
    'projects.braven.v2.f.challenge-v': 'Braven은 학생들에게 더 많은 커리어 정보가 필요하다고 믿었습니다. 우리는 그 가정을 검증했습니다.',
    'projects.braven.v2.f.role': '내 역할',
    'projects.braven.v2.f.shipped': '결과물',
    'projects.braven.v2.f.shipped-v': '학년별 페르소나 4개와 Figma 기반 출시 수준 모바일 화면 6종',
    'projects.braven.v2.f.result': '성과',
    'projects.braven.v2.s1.kicker': '핵심 인사이트',
    'projects.braven.v2.s1.cs-lede': 'Braven은 학생들에게 더 많은 커리어 정보가 필요하다고 가정했습니다. 그렇지 않았습니다. 학생들은 시간이 부족해서 온라인 행사를 택했고 &mdash; 실제로 원한 것은 멘토와 고용주와의 <strong>1:1 직접 연결</strong>이었으며, 그 니즈는 학년마다 크게 달랐습니다.',
    'projects.braven.v2.s2.kicker': '리서치 &middot; 2025년 1월 &ndash; 3월',
    'projects.braven.v2.s2.cs-title': '하나의 설문, 전혀 다른 네 유형의 학생',
    'projects.braven.v2.s2.cs-body': '4년제 공립대 학부생을 대상으로 설문하고, 응답을 차트로 정리한 뒤 FigJam에서 어피니티 매핑을 했습니다. 하나의 전체 페르소나로는 디자인 방향을 잡기에 너무 거칠어서, 데이터를 학년별로 나눴습니다. 이후 모든 결정을 이끈 세 가지 발견: <ul> <li><strong>장벽은 시간이다.</strong> 학생들이 온라인 행사를 택한 압도적인 이유는 편의성이었습니다.</li> <li><strong>과정이 아니라 결과를 원한다.</strong> 학생들은 결과를 원했지만 거기까지 가는 단계가 없었습니다.</li> <li><strong>니즈는 학년마다 바뀐다.</strong> 1&middot;2학년은 방향과 부담 없는 연결이, 3&middot;4학년은 이력서 도움과 고용주와의 직접 연결이 필요했습니다.</li> </ul>',
    'projects.braven.v2.s3.kicker': '결정 01',
    'projects.braven.v2.s3.cs-title': '콘텐츠 피드가 아닌 로드맵으로 시작하기',
    'projects.braven.v2.s3.cs-body': '학생들이 &ldquo;결과는 원하지만 단계가 없다&rdquo;는 점 때문에, 앱은 행사와 영상 피드 대신 개인화된 <strong>Career Roadmap</strong>과 다음 할 일을 짧게 보여주는 <strong>My Tasks</strong>로 시작합니다. 짧은 <strong>Career Questionnaire</strong>가 로드맵을 정해주기 때문에, 하나의 앱으로 네 학년 모두를 지원합니다.',
    'projects.braven.v2.tradeoff': '트레이드오프:',
    'projects.braven.v2.s4.kicker': '결정 02',
    'projects.braven.v2.s4.cs-title': '모든 화면이 사람으로 이어지게',
    'projects.braven.v2.s4.cs-body': '모든 학년이 더 많은 정보보다 1:1 연결을 더 높게 평가했습니다. <strong>Events 캘린더</strong>와 <strong>Braven Connect</strong> 연사 라이브러리는 학생이 실제로 연락할 수 있는 멘토, 연사, 고용주에게 닿도록 설계했습니다 &mdash; 웨비나는 줄이고, 사람은 늘리고.',
    'projects.braven.v2.s5.kicker': '반복 개선 &middot; 2025년 4월 &ndash; 5월',
    'projects.braven.v2.s5.cs-title': '구조 먼저, 브랜드는 그다음',
    'projects.braven.v2.s5.cs-body': '시각 디자인에 들어가기 전, 회색&middot;보라색 와이어프레임으로 Braven 팀과 정보 구조와 내비게이션을 검증했습니다. 그다음에야 승인된 흐름 위에 Braven의 네이비, 코랄, 버터 옐로 브랜드를 입혔습니다.',
    'projects.braven.v2.changed': '바뀐 점:',
    'projects.braven.v2.s6.cs-lede': '학년별 페르소나 4개와 출시 수준의 화면 6종을 Braven에 전달했습니다.',
    'projects.braven.v2.s6.reflect': '<strong>다시 한다면:</strong> 핸드오프 전에 학년별로 몇 명의 학생에게 클릭 가능한 프로토타입을 직접 테스트하겠습니다. 구조는 Braven 팀과 검증했지만, 학생들과는 한 번도 검증하지 않았습니다.',
    'projects.mozilla.pj-eyebrow': '<span>05</span> 브라우저 확장 프로그램 &middot; 리서치에서 UI까지',
    'projects.mozilla.pj-summary': '성능과 배터리 수명을 맞바꾸는 것에 대해 사용자가 어떻게 느끼는지 조사한 뒤, 탭별 메모리와 CPU 사용량을 한눈에 보여주는 Firefox 확장 프로그램을 디자인하고 개발했습니다.',
    'projects.mozilla.Role': 'IT 컨설턴트 (리서치 &amp; UI)',
    'projects.mozilla.Timeline': '2025년 8월 &ndash; 2026년 2월',
    'projects.mozilla.Team': '컨설턴트 12명 &middot; Invention Corps of Berkeley',
    'projects.mozilla.Tools': 'Figma, FigJam, React, Vite',
    'projects.mozilla.s0.cs-lede': 'Firefox는 유휴 탭의 성능을 조절하는 Adaptive Performance 모드를 검토하고 있었습니다. 남은 질문: 사용자가 친환경 기능에 관심이 있는지, 무엇이 그들을 설득할지, 그리고 배터리를 위해 속도를 얼마나 포기할 수 있는지.',
    'projects.mozilla.s1.kicker': '1단계 &middot; 2025년 8월',
    'projects.mozilla.s1.cs-title': '프로젝트 프레이밍 &mdash; Adaptive Performance',
    'projects.mozilla.s1.cs-body': '하나의 가설에서 출발했습니다: 대부분의 브라우저가 유휴 탭에 배터리를 낭비하고 있고, Firefox는 사용 패턴에 따라 똑똑하게 성능을 조절하는 <strong>Adaptive Performance</strong> 모드로 차별화할 수 있다는 것. 사용자에게 답을 얻어야 할 질문을 정의했습니다: 친환경 기능에 관심이 있는지, 어떤 데이터가 설득력이 있는지, 배터리를 얻는 대신 성능 저하를 어디까지 받아들일 수 있는지.',
    'projects.mozilla.s2.kicker': '2단계 &middot; 2025년 9월 (1주차)',
    'projects.mozilla.s2.cs-title': '설문 문항 브레인스토밍',
    'projects.mozilla.s2.cs-body': '12명의 팀이 각자의 관점에서 인터뷰/설문 문항 후보를 FigJam 보드에 채웠습니다. 문항은 직설적인 것(&ldquo;왜 Firefox보다 지금 브라우저를 선호하나요?&rdquo;)부터 구체적인 것(&ldquo;성능이 눈에 띄게 느려지는 대신 배터리를 10% 아낄 수 있다면 그렇게 하겠나요?&rdquo;)까지 다양했습니다.',
    'projects.mozilla.s3.kicker': '3단계 &middot; 2025년 9월',
    'projects.mozilla.s3.cs-title': '테마별 분류',
    'projects.mozilla.s3.cs-body': '브레인스토밍 결과를 다섯 개의 작업 묶음으로 나눴고, 이것이 최종 설문의 뼈대가 되었습니다: <ul> <li><strong>배경 / 인구통계</strong> &mdash; 나이, 주로 쓰는 브라우저, 하드웨어, 파워 유저 수준</li> <li><strong>친환경 문항</strong> &mdash; 환경적 동기, 지속 가능성을 위해 속도를 양보할 의향</li> <li><strong>성능 문항</strong> &mdash; 탭 절전, 저전력 모드, 메모리 인식에 관한 현재 습관</li> <li><strong>편의성 문항</strong> &mdash; 원클릭 vs. 맞춤 설정, 기능 결과를 보여주는 방식에 대한 선호</li> <li><strong>확장 프로그램</strong> &mdash; 브라우저 확장 프로그램이 일상에 얼마나 녹아 있는지</li> </ul>',
    'projects.mozilla.s4.kicker': '4단계 &middot; 2025년 10월',
    'projects.mozilla.s4.cs-title': '설문 구조화',
    'projects.mozilla.s4.cs-body': '브레인스토밍 결과를 여덟 가지 기준 &mdash; 목적, 대상, 문항 유형, 명확성, 흐름/논리, 확장성, 응답 소요 시간, 윤리 &mdash; 에 비추어 점검했습니다. 그 결과 일반에서 구체로 흐르고, 정성&middot;정량 문항이 섞이며, 응답자에게 부담 없는 길이의 일관된 설문이 완성됐습니다.',
    'projects.mozilla.s5.kicker': '5단계 &middot; 2025년 10월 &ndash; 11월',
    'projects.mozilla.s5.cs-title': '최종 설문 구성 &amp; 배포',
    'projects.mozilla.s5.cs-body': '브레인스토밍을 깔끔한 다섹션 설문으로 정리했습니다: <strong>배경 스크리닝</strong>, <strong>친환경 선호</strong>, <strong>파워 유저 문항</strong>, <strong>확장 프로그램</strong>, <strong>브라우저 사용 &amp; 경험</strong>, <strong>마무리 문항</strong>. 팀의 네트워크를 통해 배포했고, 큰 흐름과 예외 사례를 모두 읽을 수 있을 만큼 응답을 모았습니다.',
    'projects.mozilla.s6.kicker': '6단계 &middot; 2025년 12월 &ndash; 2026년 2월',
    'projects.mozilla.s6.cs-title': '개발 &mdash; 탭 성능 확장 프로그램',
    'projects.mozilla.s6.cs-body': '설문 인사이트를 엔지니어링으로 옮겼습니다. <strong>React + Vite</strong>로 <strong>50개 이상의 동시 탭</strong>을 실시간으로 추적하고 메모리와 CPU 사용량으로 필터링&middot;정렬할 수 있는 Firefox 확장 프로그램을 만들었습니다 &mdash; 설문에서 기존 절전 모드 UI에 빠져 있던 &ldquo;가시성&rdquo;을 채운 것입니다. UI는 프론트엔드와 백엔드 트랙으로 나뉜 12명의 팀과 함께 <strong>Figma</strong>에서 디자인했습니다.',
    'projects.urban-conga.pj-eyebrow': '<span>03</span> 인터랙티브 설치물 &middot; 공간 UX',
    'projects.urban-conga.pj-summary': '사람들이 시민 광장, 공원, 상업 공간을 실제로 어떻게 쓰는지 측정하는 데이터 기반 공공 설치물 시스템을 디자인했습니다 &mdash; 행동 설문부터 Rhino 레이아웃까지.',
    'projects.urban-conga.Role': 'UX 디자인 컨설턴트',
    'projects.urban-conga.Timeline': '2026년 1월 &ndash; 6월',
    'projects.urban-conga.Team': '컨설턴트 9명 &middot; Invention Corps of Berkeley',
    'projects.urban-conga.Tools': 'Rhino 3D, FigJam, 설문 분석',
    'projects.urban-conga.s0.cs-lede': 'Urban Conga의 설치물에는 사람들이 어떻게 참여하는지 보여줄 방법이 없었습니다. 목표: 사람들이 공공장소에서 불편함을 느끼지 않게 하면서, 저비용 센싱으로 실제 사용 패턴을 포착하는 것.',
    'projects.urban-conga.s1.kicker': '1단계 &middot; 2026년 1월 &ndash; 2월',
    'projects.urban-conga.s1.cs-title': '공공 공간 행동 설문',
    'projects.urban-conga.s1.cs-body': '팀의 네트워크를 통해 사람들이 시민 광장, 공원, 상업 공간을 실제로 어떻게 쓰는지 묻는 설문을 만들고 배포했습니다 &mdash; 동행 인원, 시간대, 머무는 시간, 꺼리는 요소, 그리고 공공장소에서 편하게 할 수 있는 행동까지. 목표: 설치물 디자인을 시작하기 전에, 가정이 아닌 실제 행동을 포착하는 것.',
    'projects.urban-conga.s2.kicker': '2단계 &middot; 2026년 2월',
    'projects.urban-conga.s2.cs-title': '인사이트 도출',
    'projects.urban-conga.s2.cs-body': '9명의 컨설턴트가 각자 설문 응답에서 2&ndash;3개의 패턴을 뽑았습니다. 바로 드러난 테마들: <ul> <li>거의 모두가 <strong>3&ndash;5명 단위의 그룹</strong>으로 공공 공간을 찾음</li> <li><strong>혼잡함, 청결, 소음</strong>이 가장 큰 기피 요소</li> <li>사람들은 모르는 것에 불편해하지만 &mdash; 설치물이 무엇을 하는지 이해하면 훨씬 편안해함</li> <li>행동은 두 가지 모드로 나뉨: <strong>잠깐 지나가는 방문자(15&ndash;30분)</strong>와 <strong>오래 머무는 방문자(1시간 이상)</strong></li> </ul>',
    'projects.urban-conga.s3.kicker': '3단계 &middot; 2026년 2월 &ndash; 3월',
    'projects.urban-conga.s3.cs-title': '공간 유형 세분화',
    'projects.urban-conga.s3.cs-body': '하나의 설치물 콘셉트로 모든 맥락을 담을 수 없다는 것을 깨닫고, 응답을 <strong>세 가지 공간 원형</strong>으로 묶었습니다 &mdash; 각각 고유한 사용 패턴, 분위기, 핵심 가치를 가집니다: <ul> <li><strong>시민 공간</strong> &mdash; 2시간, 2&ndash;5명, 낮/밤에 활발, 교육&middot;집중&middot;관광을 중시</li> <li><strong>공원 공간</strong> &mdash; 30분&ndash;1시간, 휴식 중심, 운동&middot;스트레스 해소&middot;조용함&middot;친구를 중시</li> <li><strong>상업 공간</strong> &mdash; 1&ndash;2시간, 낮/밤에 활발, 사교와 구매 중심</li> </ul>',
    'projects.urban-conga.s4.kicker': '4단계 &middot; 2026년 3월',
    'projects.urban-conga.s4.cs-title': '콘셉트 아이디에이션',
    'projects.urban-conga.s4.cs-body': '공간 원형마다 별도의 설치물 방향을 잡았습니다. 브레인스토밍으로 각 공간의 분위기에 맞는 물리적&middot;디지털 인터랙션 콘셉트 목록을 만들었습니다: <ul> <li><strong>낙서 벽, 자물쇠, 새기기/긁기</strong> &mdash; 시민 공간에 흔적과 영속성을 남기기</li> <li><strong>적외선 센싱 &amp; AI 군집 감지</strong> &mdash; 맥락에 따라 얼마나 오래, 몇 명이 머무는지 측정</li> <li><strong>터치 / 압력 / 버튼 투표</strong> &mdash; 예: 쇼핑몰의 Starbucks &ldquo;Strawberry Ac&aacute;i vs. Caramel Macchiato 먼저 100표&rdquo;</li> <li><strong>시간에 따른 소재의 마모</strong> &mdash; 사용될수록 설치물이 눈에 띄게 변화</li> <li><strong>스티커 벽 / 커뮤니티 메모</strong>, <strong>키네틱 공원 설치물</strong>, <strong>레이싱/클라이밍 미니 게임</strong></li> </ul>',
    'projects.urban-conga.s5.kicker': '5단계 &middot; 2026년 4월',
    'projects.urban-conga.s5.cs-title': '센싱 &amp; 데이터 스키마 제약',
    'projects.urban-conga.s5.cs-body': '정성적인 행동 목표(&ldquo;체류 시간 측정&rdquo;, &ldquo;군집 크기 세기&rdquo;, &ldquo;자발적 참여 감지&rdquo;)를 저비용&middot;저부담 센싱 방식 &mdash; 정전식 터치, 적외선 근접 센서, 간단한 압력 스위치 &mdash; 에 맞춘 구조화된 정량 데이터 스키마로 옮겼습니다.',
    'projects.urban-conga.s6.kicker': '6단계 &middot; 2026년 5월 &ndash; 6월',
    'projects.urban-conga.s6.cs-title': 'Rhino를 활용한 공간 &amp; 3D 레이아웃',
    'projects.urban-conga.s6.cs-body': '<strong>Rhino 3D</strong>로 설치물 후보 배치를 모델링하고, 각 레이아웃이 5단계에서 정의한 데이터 흐름을 담으면서도 실제 공공 공간의 예산과 면적 안에 들어오는지 검증했습니다. 행동 &rarr; 센싱 &rarr; 물리적 형태로 이어지는 고리를 완성했습니다.',
    'projects.momuk.pj-eyebrow': '<span>02</span> 개인 프로덕트 &middot; 웹 앱',
    'projects.momuk.pj-summary': '오늘 뭐 먹지 &mdash; 어디서가 아니라 무엇을 먹을지 답해주는 메뉴 추천 서비스입니다. 날씨, 지역, 시간대를 읽고, 10년치 네이버 검색에서 측정한 효과로 142개 메뉴에 점수를 매겨, 추천 뒤의 계산을 보여줍니다.',
    'projects.momuk.Role': '1인 프로젝트 &mdash; 디자인 &amp; 개발',
    'projects.momuk.Timeline': '2026년 8월 &ndash; 현재',
    'projects.momuk.Team': '개인 프로젝트',
    'projects.momuk.Tools': 'Figma, JavaScript, PySpark, Databricks',
    'projects.todo-widget.pj-eyebrow': '<span>04</span> macOS 앱 &middot; 개인 도구',
    'projects.todo-widget.pj-summary': 'Mac 메뉴 막대에 사는 할 일 목록입니다. 일간·주간·월간 목록, 요일별 플래너, 마감일 D-day 카운트다운을 담았고, 누구나 무료로 설치할 수 있게 공개했습니다.',
    'projects.todo-widget.Role': '1인 프로젝트 &mdash; 디자인 &amp; 개발',
    'projects.todo-widget.Timeline': '2026년 3월 &ndash; 11월',
    'projects.todo-widget.Team': '개인 프로젝트',
    'projects.todo-widget.Tools': 'Swift, SwiftUI, GitHub Actions',
    'projects.momuk.cs.live': '라이브 사이트 &nearr;',
    'projects.momuk.cs.s0.kicker': '한눈에 보기',
    'projects.momuk.cs.s0.cs-title': '지금 이 순간을 위한 메뉴 하나 &mdash; 그리고 그 뒤의 숫자',
    'projects.momuk.cs.s0.f.product': '프로덕트',
    'projects.momuk.cs.s0.f.product-v': '오늘 뭐 먹지 &mdash; 어디서가 아니라 <em>무엇을</em> 먹을지 답해주는 메뉴 추천 서비스',
    'projects.momuk.cs.s0.f.question': '질문',
    'projects.momuk.cs.s0.f.question-v': '비 오는 날엔 전, 복날엔 삼계탕 &mdash; 누구나 하는 음식 속설을 측정해서 쓸 수 있을까?',
    'projects.momuk.cs.s0.f.role': '내 역할',
    'projects.momuk.cs.s0.f.role-v': '1인 프로젝트: Figma 디자인, 프론트엔드, 데이터 파이프라인, 분석',
    'projects.momuk.cs.s0.f.built': '만든 것',
    'projects.momuk.cs.s0.f.built-v': 'GitHub Pages의 정적 웹앱, 그리고 매주 갱신되는 Databricks PySpark 파이프라인 &mdash; 비용 0원',
    'projects.momuk.cs.s0.f.result': '결과',
    'projects.momuk.cs.s0.f.result-v': '10년치 네이버 검색과 날씨에서 측정한 효과로 142개 메뉴를 순위화하고, 모든 추천이 자기 계산식을 보여줄 수 있음',
    'projects.momuk.cs.s1.cs-lede': '지도 앱은 <em>어디서</em> 먹을지 알려줍니다. 하지만 매일 찾아오는 &lsquo;오늘 뭐 먹지&rsquo; &mdash; <em>무엇을</em> 먹을지는 아무도 답하지 않습니다. 모먹은 지금의 날씨, 시간, 함께 먹는 사람, 예산에 맞춰 자신 있게 메뉴 하나를 골라줍니다.',
    'projects.momuk.cs.s2.kicker': '1단계 &middot; 2026년 8월',
    'projects.momuk.cs.s2.cs-title': '흐름을 디자인하고, 일부러 규칙 기반 엔진으로',
    'projects.momuk.cs.s2.cs-body': 'Figma에서 설계: 질문 세 개(몇 명, 얼마나 배고픈지, 예산)와 답 하나. 하나의 그릇이 화면을 따라 움직이며 답할수록 차오르고 &mdash; 진행 표시줄처럼 보이지 않는 진행 표시줄 &mdash; 추천이 나오면 김이 납니다.<br><br>사용자가 없으니 학습할 데이터도 없었고, 데이터 없이 학습한 모델은 설명도 못 하는 더 나쁜 규칙 엔진일 뿐입니다. 그래서 v1은 <strong>투명한 가중합</strong>으로 만들었습니다. 항상 1위를 고르지 않고 샘플링해 같은 날씨에도 같은 답만 나오지 않게 했고, 문화적 통념에 기댄 규칙(비, 미세먼지, 월급날, 계절)은 모두 <strong>속설</strong>로 표시해 나중에 검증하기로 했습니다.',
    'projects.momuk.cs.s3.kicker': '2단계 &middot; 2026년 10월',
    'projects.momuk.cs.s3.cs-title': '사용자를 기다리지 말고, 지금 속설을 검증하기',
    'projects.momuk.cs.s3.cs-body': '원래는 사용자 선택이 200건쯤 쌓인 뒤 속설을 검증할 계획이었고, 그건 몇 달 뒤의 일이었습니다. 공개 데이터라면 인구 수준의 답을 바로 얻을 수 있었고, 프로젝트는 본격적인 데이터 프로젝트가 됐습니다. 조건은 <strong>비용 0원</strong>, <strong>한국</strong> 사용자를 대표하는 데이터, 그리고 연습할 세 가지 역량 &mdash; 예측, 인과추론, 실험 설계.<br><br>배달 주문 데이터는 미국에서 접근할 수 없고 이제 유료라 제외했고, 대신 <strong>네이버 검색 트렌드</strong>를 신호로 택했습니다. 무료이고, 전국 단위이며, 2016년부터 일별로 있고, <em>당기는 마음</em>을 측정한다는 점에서 &lsquo;뭐가 당기지&rsquo;를 묻는 앱에 맞았습니다. 구글 트렌드로 시도별 차이를, Open-Meteo로 17개 시도의 10년치 날씨를 더했습니다.',
    'projects.momuk.cs.s4.kicker': '3단계 &middot; 2026년 10월 &ndash; 11월',
    'projects.momuk.cs.s4.cs-title': '일의 대부분은 데이터가 말하는 그대로를 뜻하게 만드는 것',
    'projects.momuk.cs.s4.cs-body': '<strong>요청마다 자기 최댓값에 맞춰 스케일이 바뀐다.</strong> 네이버는 요청마다 0&ndash;100으로 돌려주기 때문에 다른 요청의 메뉴끼리 비교할 수 없습니다. 모든 요청에 중간 인기의 <strong>기준 메뉴(김치찌개)</strong>를 넣어 전 메뉴를 하나의 척도에 올렸습니다.<br><br><strong>아무도 &lsquo;후라이드치킨&rsquo;을 검색하지 않는다.</strong> 관심도가 0에 가까운 메뉴는 인기 문제가 아니라 검색어 문제였습니다. 메뉴처럼 쓰이고 <em>또</em> 주별로 메뉴와 함께 움직이는 검색어만 남기는 검증을 만들었습니다. &lsquo;치킨&rsquo;이 약 36배 더 검색되어, 치킨 세 종류를 하나로 합쳤습니다.<br><br><strong>내 실수 잡아내기.</strong> 곰탕의 지역 편향(전남 &times;3.68)은 검색어가 &lsquo;나주곰탕&rsquo;이 되어 생긴 순환 논리라 철회했습니다. 지역 편향이 관광객 때문인지도 검증했지만 계절성 방문 패턴이 없어 그대로 두었습니다.',
    'projects.momuk.cs.s5.kicker': '발견 &middot; 날씨와 지역',
    'projects.momuk.cs.s5.cs-title': '속설은 대체로 맞았고, 데이터는 한국 지도를 알고 있었다',
    'projects.momuk.cs.s5.cs-body': '같은 달, 같은 요일의 맑은 날과 비교했을 때 비에 가장 민감한 다섯 메뉴는 정확히 &lsquo;비오는날&rsquo;로 직접 태깅했던 메뉴였습니다: <strong>김치전 &times;1.79</strong>, 해물파전 &times;1.74, 수제비 &times;1.34. 태그가 놓친 비 오는 날 국물 요리(짬뽕, 마라탕)도 찾아냈습니다.<br><br>지역 정보를 하나도 알려주지 않았는데, 시도별 검색이 지역 명물을 찾아냈습니다: <strong>강원 막국수 &times;5.18</strong>, 부산 밀면 &times;4.01, 전북 콩나물국밥 &times;2.78. 주말엔 해장 음식(콩나물국밥 &times;1.59)과 나들이 음식(매운탕 &times;1.67)이 올라갔습니다.',
    'projects.momuk.cs.s6.kicker': '발견 &middot; 음식 기념일',
    'projects.momuk.cs.s6.cs-title': '복날은 닭의 날, 크리스마스는 데이트의 날',
    'projects.momuk.cs.s6.cs-body': '각 기념일을 앞뒤 1&ndash;3주의 같은 요일과 10년에 걸쳐 비교했습니다. <strong>복날 &rarr; 삼계탕 &times;9.73</strong>, 설날 &rarr; 떡국 &times;7.76, 그리고 동지 &rarr; 팥죽은 무려 <strong>&times;66</strong>.<br><br>속설보다 놀라운 발견이 더 흥미로웠습니다. 복날엔 닭 요리 전체가 오르고(백숙 &times;4.95, 닭한마리 &times;3.02), 크리스마스엔 치킨과 피자보다 스테이크와 파스타가 위였습니다. 실패한 속설도 하나 &mdash; 추석 &rarr; 김치전은 &times;0.75였는데, 명절 전은 일상의 김치전이 아니라 동그랑땡과 모둠전이기 때문입니다.<br><br>발견은 실제 크기 그대로 보고하고, 추천에서는 하루가 목록을 독차지하지 않도록 &times;3으로 제한했습니다.',
    'projects.momuk.cs.s7.kicker': '4단계 &middot; 2026년 11월',
    'projects.momuk.cs.s7.cs-title': '같은 앱, 추측을 측정값으로 바꾸다',
    'projects.momuk.cs.s7.cs-body': 'v2는 디자인과 세 질문은 그대로 두고, 추측으로 정한 규칙을 모두 측정값으로 바꿨습니다: 인기, 비, 기온, 지역, 식사 시간, 주말, 음식 기념일. 로그 공간에서 점수를 매겨 요인마다 별도의 배수로 남기 때문에, <strong>왜 이 음식이야?</strong>는 꾸민 문구가 아니라 실제 계산(비 오는 날 &times;1.4, 지역 &middot; 서울 &times;1.3 &hellip;)을 보여줍니다.<br><br>직접 써보며 규칙이 바뀌었습니다. 늦은 밤과 아침은 <strong>필터</strong>가 되었고(새벽 1시의 밀면은 먹을 수 없으니까), 혼자 먹는 야식엔 배달 음식이 포함되며, 거절한 메뉴는 다시 나오지 않고, &lsquo;안 땡겨&rsquo;가 다섯 번 나오면 범위를 좁히는 질문을 합니다. 매주 Databricks 작업이 JSON 파일 하나를 GitHub에 올려, 사이트는 정적이고 무료로 유지됩니다.',
    'projects.momuk.cs.s8.cs-lede': '<a href="https://andrewcjh27.github.io/Momuk/" target="_blank" rel="noopener">andrewcjh27.github.io/Momuk</a>에서 한국어와 영어로 운영 중이며, 쿠키 없이 익명으로 어떤 추천이 선택되는지 집계합니다. 모든 결정과 &mdash; 버린 대안까지 &mdash; 공개 결정 기록에 남겼습니다.',
    'projects.momuk.cs.s8.reflect': '<strong>다음 단계:</strong> 추천과 선택 여부를 기록해, 인구 기반 추천과 개인화 추천을 선택률로 A/B 테스트하고 &mdash; 일기예보로 내일 당길 메뉴를 예측하기.',
    'projects.todo-widget.cs.s0.kicker': '한눈에 보기',
    'projects.todo-widget.cs.s0.cs-title': '클릭 한 번 거리에 있는 할 일 목록',
    'projects.todo-widget.cs.s0.f.product': '프로덕트',
    'projects.todo-widget.cs.s0.f.product-v': 'macOS 메뉴 막대 앱: 일간·주간·월간 목록, 요일별 플래너, D-day 카운트다운',
    'projects.todo-widget.cs.s0.f.goal': '목표',
    'projects.todo-widget.cs.s0.f.goal-v': '유료 Apple 개발자 계정 없이 누구나 무료로 설치할 수 있게 하고, 실제로 쓰인다는 걸 보여줄 수 있게 하기',
    'projects.todo-widget.cs.s0.f.role': '내 역할',
    'projects.todo-widget.cs.s0.f.role-v': '1인 프로젝트: 디자인, SwiftUI 개발, 패키징과 배포',
    'projects.todo-widget.cs.s0.f.built': '만든 것',
    'projects.todo-widget.cs.s0.f.built-v': 'GitHub Releases의 v1.0.0과 v1.0.1, 한 줄 설치 명령어, 자동 빌드, 앱 아이콘',
    'projects.todo-widget.cs.s0.f.stack': '기술',
    'projects.todo-widget.cs.s0.f.stack-v': 'Swift 6, SwiftUI, Swift Package Manager, GitHub Actions',
    'projects.todo-widget.cs.s1.cs-lede': '할 일 목록은 눈에 보여야 쓸모가 있습니다. Todo Widget은 목록을 Mac 메뉴 막대에 둡니다 &mdash; 언제나 클릭 한 번 거리, 따로 열 창도 없이 &mdash; 그리고 할 일을 기간별로 나눕니다: 오늘, 이번 주, 이번 달.',
    'projects.todo-widget.cs.s2.kicker': '개발 &middot; 2026년 3월',
    'projects.todo-widget.cs.s2.cs-title': '작은 창 하나에 세 가지 기간',
    'projects.todo-widget.cs.s2.cs-body': 'Swift 패키지로 SwiftUI 메뉴 막대 앱을 단계별로 만들었습니다: 메뉴 막대 진입점, Mac에 저장되는 데이터 모델, 그리고 목록 &mdash; 추가, 완료, 이름 바꾸기, 삭제.<br><br>주간·월간 할 일에는 마감일을 넣을 수 있고, 마감일은 색으로 구분된 <strong>D-day 카운트다운</strong>이 됩니다: 남았으면 파랑, 당일은 주황, 지나면 빨강. 일간 목록은 일부러 단순하게 두었습니다.',
    'projects.todo-widget.cs.s3.kicker': '플래너 &middot; 2026년 4월',
    'projects.todo-widget.cs.s3.cs-title': '요일마다 따로 세우는 계획',
    'projects.todo-widget.cs.s3.cs-body': '모서리의 스위치를 켜면 위젯이 요일별 탭을 가진 주간 플래너로 바뀝니다 &mdash; 월요일엔 수업, 토요일엔 볼일 &mdash; 다른 앱이나 창 없이.',
    'projects.todo-widget.cs.s4.kicker': '출시 &middot; 2026년 11월',
    'projects.todo-widget.cs.s4.cs-title': 'Apple의 연 $99 프로그램 없이 무료로 배포하기',
    'projects.todo-widget.cs.s4.cs-body': '경고 없이 설치되려면 공증이 필요하고, 공증에는 유료 Apple 개발자 프로그램이 필요합니다. Homebrew도 이제 이 검사를 통과하지 못한 앱을 막습니다. 그래서 무료로 가능한 방법을 썼습니다: <strong>무료(애드혹) 서명</strong>, 다운로드 수가 공개되는 <strong>GitHub Releases</strong>, 그리고 앱을 응용 프로그램 폴더에 넣고 바로 여는 <strong>한 줄 터미널 설치 명령어</strong>.<br><br>버전 태그를 붙이면 GitHub Actions가 자동으로 빌드하고 릴리스를 올립니다. Dock에는 나타나지 않고, <strong>로그인 시 실행</strong>은 체크박스로 선택하게 했으며, MIT 라이선스로 공개했습니다.',
    'projects.todo-widget.cs.s5.kicker': '그 과정에서 생긴 문제',
    'projects.todo-widget.cs.s5.cs-title': '버그는 출시 단계에 있었다',
    'projects.todo-widget.cs.s5.cs-body': '<strong>컴파일러 충돌.</strong> 첫 릴리스 빌드에서 로그인 시 실행 토글의 한 줄이 Swift 6.3 컴파일러 자체를 멈추게 했습니다. 메서드 참조 대신 클로저를 넘겨 해결했습니다.<br><br><strong>할 일이 사라질 뻔했다.</strong> 패키징된 앱은 새 식별자로 저장하기 때문에 설치 후 기존 목록이 비어 보였을 것입니다. 첫 실행 때 한 번만 기존 목록을 옮기도록 했습니다.<br><br><strong>메뉴 막대에 아이콘이 두 개.</strong> 예전 개발용 빌드가 로그인할 때마다 다시 실행되고 있었습니다. <code>ps</code>와 <code>launchctl</code>로 찾아 멈추고, 실행 파일은 지우지 않고 따로 옮겨 두었습니다.<br><br><strong>제 몫을 못 한 페이지.</strong> 별도의 다운로드 페이지를 만들었다가, 스크린샷과 설치·사용·삭제 방법을 담은 README로 대신했습니다.',
    'projects.todo-widget.cs.s6.cs-lede': '2026년 11월부터 무료로 공개: v1.0.0, 그리고 자체 앱 아이콘을 넣은 v1.0.1. macOS 13 이상이면 누구나 명령어 하나로 설치할 수 있고, 릴리스마다 다운로드 수가 표시됩니다.',
    'projects.todo-widget.cs.s6.reflect': '<strong>다음 단계:</strong> 사용자가 선택할 수 있는 익명 &lsquo;앱 실행&rsquo; 신호를 더해, 성과를 다운로드 수가 아니라 주간 사용자 수로 측정하기.',
    'projects.replate.pj-eyebrow': '<span>01</span> 데이터 대시보드 &middot; 프로덕트 디자인',
    'projects.replate.pj-summary': '푸드 레스큐 비영리단체가 기업 기부자에게 제공하는 대시보드를 다시 설계했습니다. 인터뷰 결과 기부자들은 사명보다 돈과 명확한 숫자 때문에 대시보드를 열었고 &mdash; 그래서 새 대시보드는 절약한 금액을 먼저 보여주고, 어떤 변화가 진짜인지 검정해, 애초에 잉여 음식을 덜 만들도록 돕습니다.',
    'projects.replate.Role': '컨설턴트 &mdash; 리서치 &amp; 종합',
    'projects.replate.Timeline': '2026년 가을',
    'projects.replate.Team': '컨설팅 팀 &middot; Invention Corps of Berkeley',
    'projects.replate.Tools': 'Figma, FigJam, 사용자 인터뷰, 데이터 분석',
    'projects.replate.cs.s0.kicker': '한눈에 보기',
    'projects.replate.cs.s0.cs-title': '기부 데이터를, 잉여 음식을 덜 만들 이유로',
    'projects.replate.cs.s0.f.client': '클라이언트',
    'projects.replate.cs.s0.f.client-v': 'Replate &mdash; 기업 기부자와 지역 비영리단체를 연결하는 기술 기반 푸드 레스큐 비영리단체. 신선식품과 조리식품 회수가 전문',
    'projects.replate.cs.s0.f.question': '질문',
    'projects.replate.cs.s0.f.question-v': 'Replate의 대시보드를 다시 설계해 기부 데이터를 쓸모 있는 인사이트로 바꾸고, 기부자가 잉여가 어디서 생기고 어떻게 줄일지 보게 할 수 있을까?',
    'projects.replate.cs.s0.f.role': '내 역할',
    'projects.replate.cs.s0.f.role-v': '기존 디자인의 문제점, 사용자 인터뷰 &amp; 데이터 분석, 노력-임팩트 매트릭스, 핵심 결정',
    'projects.replate.cs.s0.f.built': '만든 것',
    'projects.replate.cs.s0.f.built-v': 'Figma로 다시 설계한 기부자 대시보드: 임팩트 요약, 유의성 검정이 들어간 추세, 금액·세금 계산기, 변화 요약, 지도',
    'projects.replate.cs.s1.cs-lede': '잉여 음식을 기부하는 것도 도움이 됩니다. 하지만 애초에 잉여를 덜 만드는 것이 더 큰 도움이고 &mdash; 이것이 <em>원천 감량(source reduction)</em>, Replate의 진짜 목표입니다. 처음 과제는 Replate의 AI 음식 인식 알고리즘으로 기부자를 그쪽으로 이끄는 것이었습니다. 프로젝트 중간에 범위가 바뀌었습니다: 병목은 기부자가 이미 가진 대시보드였기에, 기부자 자신의 기부 데이터를 인사이트로 바꾸도록 대시보드를 다시 설계했습니다.',
    'projects.replate.cs.s2.kicker': '1단계 &middot; 리서치',
    'projects.replate.cs.s2.cs-title': '기부자가 대시보드를 여는 이유 &mdash; 그리고 열지 않는 이유',
    'projects.replate.cs.s2.cs-body': '팀원과 함께 기부자를 인터뷰하고, 그들의 말을 Replate의 기부 데이터와 비교했습니다. 잉여 음식을 줄이는 데 어떤 정보가 도움이 될지, 기부 과정에서 무엇이 가장 답답했는지, 기부한 음식이 버려졌다는 걸 알게 되면 어떻게 반응할지 물었습니다.<br><br>다섯 가지 발견: 기부자들은 <strong>운영, 규정 준수, 세금 절감</strong> 때문에 Replate를 선택했고; 무엇이 유용한지는 <strong>업종과 보는 사람</strong>에 따라 달랐으며; 기부는 죄책감을 덜어주지만 <strong>버려진 기부는 Replate에 대한 신뢰</strong>를 떨어뜨리고; 대시보드는 <strong>쓰기 어려워 거의 열리지 않았고</strong>; 폐기 기록은 빨라야 했습니다 &mdash; 사진 한 장이면 이상적.',
    'projects.replate.cs.s3.kicker': '1단계 &middot; 종합',
    'projects.replate.cs.s3.cs-title': '계약은 돈이 따내고, 기부자는 임팩트가 붙잡는다',
    'projects.replate.cs.s3.cs-body': '<strong>ROI &gt; 사명.</strong> 기부자는 비용 절감을 먼저 생각합니다. <strong>임팩트 = 유지.</strong> 절감액이 계약을 따내지만, 실제 결과가 기부자를 오래 남게 합니다. <strong>보고서 &amp; 숫자.</strong> 특히 지점이 많을수록, 바로 행동할 수 있는 숫자를 원합니다. <strong>규정 준수 &ne; 예산.</strong> 규정은 긴급함을 만들 뿐, 돈을 낼 의지를 만들지는 않습니다.<br><br>기존 대시보드는 양쪽 모두 놓치고 있었습니다. <strong>사용성:</strong> 기능이 불분명하고 탐색이 어려워 사용률이 낮았습니다. <strong>통계:</strong> 숫자와 보고서가 행동으로 이어지지 않았고, 기부자들은 지표의 의미를 헷갈려 했습니다.',
    'projects.replate.cs.s4.kicker': '2단계 &middot; 아이디어',
    'projects.replate.cs.s4.cs-title': '모든 아이디어를 노력과 임팩트로 평가하다',
    'projects.replate.cs.s4.cs-body': '팀은 여섯 갈래로 기능을 냈습니다: <strong>인사이트</strong>(기부량, 도움받은 사람 수, 절감한 CO&#8322;와 물), <strong>사용성</strong>(알림, 튜토리얼, 정보 버튼), <strong>행동 유도</strong>(감량 제안, 비교, 챗봇), <strong>그래프</strong>(추세, 지도, 계절 패턴), <strong>UI</strong>, 그리고 첫 기부 축하 애니메이션 같은 기타 아이디어.<br><br>저는 모든 아이디어를 임팩트와 노력의 두 축으로 된 매트릭스에 배치해, 무엇을 먼저 만들고 무엇을 뺄지 정했습니다.',
    'projects.replate.cs.s5.kicker': '2단계 &middot; 핵심 결정',
    'projects.replate.cs.s5.cs-title': '여섯 가지 결정, 모두 발견에서 출발',
    'projects.replate.cs.s5.cs-body': '<strong>색상 팔레트</strong> &mdash; 강조색 하나, 분명한 위계, 뜻이 바로 읽히는 라벨. <strong>기부자 배너</strong> &mdash; 개인화된 인사와 행동할 수 있는 사실 하나. <strong>요약 &amp; 추세</strong> &mdash; 핵심 지표를 먼저, 그다음 변화. <strong>금액 환산</strong> &mdash; ROI와 비용 절감을 투명하게; 돈이 기부자가 남는 이유이기 때문. <strong>히스토리 제거</strong> &mdash; 아무도 활용하지 못하는 픽업 기록은 잡음이었음. <strong>지도</strong> &mdash; 커뮤니티 도달 범위; 기부한 음식이 어디로 갔는지 보이도록.',
    'projects.replate.cs.s6.kicker': '3단계 &middot; 와이어프레임 &amp; 브랜딩',
    'projects.replate.cs.s6.cs-title': '넓게 스케치하고, 세 가지를 남기다',
    'projects.replate.cs.s6.cs-body': '종이와 로우파이 와이어프레임으로 여러 레이아웃을 탐색했습니다. 최종 디자인까지 살아남은 건 세 가지: <strong>환영 헤딩</strong>, 상단의 <strong>기부 통계</strong>, 그리고 <strong>챗봇</strong> &mdash; Replate의 기존 마스코트 Markus Bot을 이어 썼습니다.<br><br>새 팔레트는 Replate의 초록을 강조색(Renewable Energy <code>#2BB180</code>)으로 두고 세이지와 다크 스프루스를 바탕으로, 앰버는 &lsquo;잉여 증가&rsquo;에만 썼으며 &mdash; 서체는 Manrope로 통일했습니다.',
    'projects.replate.cs.s7.kicker': '최종 디자인 &middot; 추세',
    'projects.replate.cs.s7.cs-title': '어떤 변화가 진짜인지 보여주기',
    'projects.replate.cs.s7.cs-body': '기존 추세 화면은 막대그래프 하나였습니다. 새 화면은 헤드라인 통계로 시작해 지표 선택, 차트 유형 전환, 기간 비교, 기준 추세선을 더하고 &mdash; <strong>유의미한</strong> 변화를 표시합니다. 매달을 직전 달과 검정하기 때문에, 기부자는 픽업 간의 평범한 변동과 실제 변화를 구분할 수 있고 잡음에 반응하지 않게 됩니다.<br><br>기부 내역, 반복 품목, 요일별 잉여는 이제 따로 떨어진 표가 아니라 이곳의 그래프로 들어왔습니다.',
    'projects.replate.cs.s8.kicker': '최종 디자인 &middot; 금액, 변화 &amp; 지도',
    'projects.replate.cs.s8.cs-title': '파운드를, 계획에 쓸 수 있는 달러로',
    'projects.replate.cs.s8.cs-body': '<strong>금액 환산 계산기</strong> &mdash; 기부한 파운드를 추정 소매가로 바꾸고 품목별(금액 기준 또는 무게 기준)로 나눠 보여주며, 단계별 세금 절감 추정치는 세무 조언이 아님을 분명히 표시했습니다.<br><br><strong>변화 요약</strong> &mdash; 지난 기간 대비 가장 큰 변화 세 가지와 품목별 월간 비교 막대. 잉여 감소는 초록, 증가는 앰버.<br><br><strong>지도</strong> &mdash; 기존의 지점별 목록을 픽업 장소, 수혜 기관, 경로로 대신해, 기부한 음식이 실제로 어디로 갔는지 보여줍니다.',
    'projects.replate.cs.s9.cs-lede': '2026년 가을 최종 발표에서 Replate에 발표하고, 완성된 Figma 대시보드로 전달했습니다: 임팩트 요약, 유의성 검정이 들어간 추세, 금액·세금 계산기, 변화 요약, 지도.',
    'projects.replate.cs.s9.reflect': '<strong>가져갈 것:</strong> 인터뷰가 과제를 바꿨습니다. 기부자들이 사명과 임팩트를 원할 거라 예상했지만, 그들은 돈과 설명할 수 있는 숫자 때문에 대시보드를 열었습니다. 그것을 먼저 설계하고 &mdash; 유의미하지 않은 변화는 솔직하게 그렇다고 말하는 것이 임팩트 이야기가 자리 잡을 공간을 만듭니다.',
    'nav.more': '더보기',
    'nav.categories': '카테고리',
    'nav.design': '디자인',
    'nav.photography': '사진',
    'nav.cafes': '카페',
    'nav.codes': '코드',
    'nav.soccer': '축구',
    'nav.feature.title': '사진 &rarr;',
    'nav.feature.desc': '도시와 물, 그리고 고요한 순간들을 담아가는 비주얼 다이어리.',
    'nav.footer.resume': '이력서',
    'nav.footer.contact': '연락처',
    'footer.email': '이메일',
    'footer.pdf': 'PDF',

    /* ── index.html ── */
    'index.title': '최준호',
    'index.hero.first': '',
    'index.hero.last': '최준호',
    'index.hero.sub': 'Junho Choi<br>(Andrew)',
    'index.about.title': '소개',
    'index.about.p1': '저는 UC 버클리에서 데이터 사이언스와 통합생물학, 그리고 디자인을 공부하는 학생 최준호입니다. 저는 이 분야들이 겹치는 지점 &mdash; 데이터로 창의적인 결정을 이끌고, 디자인으로 기술을 인간적으로 만드는 지점에 끌립니다. 그런 호기심은 제 프로젝트에도 드러납니다. 서울에서 가장 짧은 카페 투어 경로를 짜는 최적화 프로그램을 만들거나, 조기축구 팀의 포메이션을 실시간으로 코치해 주는 AI를 학습시키는 일처럼요.',
    'index.about.p2': '학업 외에는 방문한 장소들을 사진으로 담고, 눈에 띄는 카페를 하나하나 평가하고, 제 방을 어떻게 꾸밀지 다시 고민하며 시간을 보냅니다. 이 사이트는 그 모든 것 &mdash; 제가 공부하는 것들, 제가 만드는 도구들, 제가 아끼는 것들을 모아둔 곳입니다. 무언가 눈에 들어온다면, 언제든 편하게 연락 주세요.',
    'index.values.heading': '저의 가치는 ...',
    'index.value1.name': '창의성',
    'index.value1.desc': '여러 분야의 아이디어를 잇고, 예상치 못한 곳에서 디자인을 발견하는 것을 즐깁니다.',
    'index.value2.name': '성장',
    'index.value2.desc': '코드, 데이터, 디자인을 넘나들며 늘 배우고, 만들고, 다듬어 갑니다.',
    'index.value3.name': '이타심',
    'index.value3.desc': '제가 만드는 것이 기술적으로 흥미로운 데 그치지 않고, 다른 사람에게 진짜 쓸모 있기를 바랍니다.',
    'index.explore.title': '저의 세계를 둘러보세요.',
    'index.explore.sub': '디자인, 사진, 코드, 카페 투어, 그리고 더 많은 것들 &mdash; 한곳에 모았습니다.',
    'index.pill.codes': '코드',
    'index.pill.designs': '디자인',
    'index.pill.photos': '사진',
    'index.pill.cafes': '카페',
    'index.pill.soccer': '축구',
    'index.help.heading': '이런 것들을 도와드릴 수 있어요 ...',
    'index.contact.title': '문의하기',
    'index.contact.sub': '프로젝트든, 궁금한 점이든, 그냥 인사든 &mdash; 편하게 연락 주세요.',

    /* ── resume.html (English side labels; Korean resume is separate) ── */
    'resume.title': '이력서 | 최준호',

    /* Page <title>s */
    'exp.pageTitle': '경력 | 최준호',
    'cat.uiux.pageTitle': 'UI / UX | 디자인 | 최준호',
    'cat.3d.pageTitle': '3D / 모션 | 디자인 | 최준호',
    'cat.art.pageTitle': 'Art | 디자인 | 최준호',

    /* ── experience.html ── */
    'exp.hint': '스크롤하거나 클릭해서 둘러보세요',
    'exp.footer.resume': '이력서',
    'exp.abbasi.company': 'UCSF<br>(Abbasi Lab)',
    'exp.abbasi.role': '학부<br>연구원',
    'exp.abbasi.summary': 'UCSF에서 LLM 기반 EHR 요약 파이프라인을 개발하고 있습니다. 200만 건 이상의 합성 임상 기록에 대한 검색을 감사하고, 환각을 줄이기 위한 주장 단위 근거 평가 체계를 설계합니다.',
    'exp.smartmind.company': 'SmartMind<br>AI',
    'exp.smartmind.role': '데이터<br>사이언티스트',
    'exp.smartmind.summary': '실제 운영 중인 기업 ERP에서 자연어-SQL 파이프라인을 주도했습니다. 단일 합격/불합격 테스트를 다회 측정 설계로 바꾸고, 조용히 실패하는 쿼리를 그 뒤의 Neo4j 온톨로지까지 추적했습니다.',
    'exp.0.company': 'Urban<br>Conga',
    'exp.0.role': 'UX 디자인<br>컨설턴트',
    'exp.0.summary': '사용 패턴을 포착하고 해석하는 인터랙티브 공공 설치물 시스템을 기획하여, 행동 가시성의 제약을 개선했습니다.',
    'exp.1.company': 'Mozilla<br>Firefox',
    'exp.1.role': 'IT<br>컨설턴트',
    'exp.1.summary': 'React + Vite로 50개 이상의 탭을 실시간 추적하는 성능 확장 프로그램을 제작했습니다. 사용자 조사를 진행하고, 그 결과를 Figma UI로 옮겨 12명 팀과 함께 출시했습니다.',
    'exp.2.company': 'Asan<br>Medical',
    'exp.2.role': 'AI<br>연구원',
    'exp.2.summary': '의료 영상용 3D U-Net·ResNet3D 모델과 간세포암 다중모달 생존 모델을 미세조정하고, SHAP와 Grad-CAM으로 검증했습니다. VLM3D 챌린지에서 7위를 기록했습니다.',
    'exp.3.company': 'Braven',
    'exp.3.role': 'UI/UX<br>컨설턴트',
    'exp.3.summary': '8명 팀과 함께 Braven의 설문, 벤치마킹, 어피니티 데이터를 종합해 &mdash; 참여도와 사용성을 끌어올린 모바일 앱 개선을 이끌었습니다.',
    'exp.4.company': 'Biosolution',
    'exp.4.role': '연구<br>인턴',
    'exp.4.summary': 'PCR, FACS, HPLC 등 마이크로RNA 어세이를 설계해 골관절염 타깃을 규명했습니다. 세포 배양과 생체 내 실험을 수행하며 CAR-T 세포 프로그램을 지원했습니다.',
    'exp.5.company': 'US 8th<br>Army',
    'exp.5.role': '카투사',
    'exp.5.summary': '40명 규모의 이중언어 소대를 이끌었습니다. ACFT 교육을 번역·전달해 96% 합격률을 달성했고, 미 육군 표창장을 수상했습니다.',

    /* Experience detail panels */
    'exp.pabbasi.tag': '2026년 9월 / 현재',
    'exp.pabbasi.title': 'UCSF (Abbasi Lab)',
    'exp.pabbasi.role': '학부 연구원',
    'exp.pabbasi.org': '캘리포니아대학교 샌프란시스코',
    'exp.psmartmind.tag': '2026년 5월 / 2026년 8월',
    'exp.psmartmind.title': 'SmartMind AI',
    'exp.psmartmind.role': '데이터 사이언티스트 · AI 엔지니어링팀',
    'exp.psmartmind.org': 'SmartMind AI &middot; 서울',
    'exp.p0.tag': '2026년 1월 / 2026년 6월',
    'exp.p0.title': 'Urban Conga',
    'exp.p0.role': 'UX 디자인 컨설턴트',
    'exp.p0.org': 'Invention Corps of Berkeley &middot; 버클리, CA',
    'exp.p1.tag': '2025년 8월 / 2026년 2월',
    'exp.p1.title': 'Mozilla Firefox',
    'exp.p1.role': 'IT 컨설턴트',
    'exp.p1.org': 'Invention Corps of Berkeley &middot; 버클리, CA',
    'exp.p2.tag': '2025년 5월 / 2025년 8월',
    'exp.p2.title': '서울아산병원',
    'exp.p2.role': 'AI 연구원',
    'exp.p2.org': 'AMC · 서울',
    'exp.p3.tag': '2025년 1월 / 2025년 5월',
    'exp.p3.title': 'Braven',
    'exp.p3.role': 'UI/UX 컨설턴트',
    'exp.p3.org': 'Invention Corps of Berkeley &middot; 버클리, CA',
    'exp.p4.tag': '2024년 5월 / 2024년 8월',
    'exp.p4.title': 'Biosolution',
    'exp.p4.role': '연구 인턴',
    'exp.p4.org': 'Biosolution Co., Ltd.',
    'exp.p5.tag': '2022년 9월 / 2024년 3월',
    'exp.p5.title': '미 8군',
    'exp.p5.role': '부사관 · 소대장',
    'exp.p5.org': '미 8군, 2사단 HHBN',
    'exp.workflow.heading': '프로젝트 진행 과정',
    'exp.pbabbasi.1': 'UCSF에서 <strong>LLM 기반 EHR 요약 파이프라인</strong>을 개발하며, <strong>200만 건 이상의 임상 기록</strong>으로 구성된 대규모 합성 EHR 데이터베이스에 대한 검색을 감사하고 있습니다.',
    'exp.pbabbasi.2': '임상의에게 제공되는 출력의 환각을 측정하고 줄이기 위해 <strong>주장 단위 근거(grounding) 평가 체계</strong>를 설계하고 있습니다.',
    'exp.pbsmartmind.1': '실제 운영 중인 기업 ERP 시스템에서 <strong>자연어-SQL 파이프라인</strong>을 기획·주도하며, 커버리지에 필요한 <strong>20개 중 6개 핵심 테이블</strong>을 매핑했습니다.',
    'exp.pbsmartmind.2': '단일 실행 합격/불합격 테스트를 고정된 골든셋 쿼리 시나리오에 대한 <strong>다회 측정 설계</strong>로 대체해, 실행 간 분산과 함께 측정된 통과율을 보고했습니다.',
    'exp.pbsmartmind.3': '조용히 실패하는 쿼리를 모델에 스키마와 비즈니스 지식을 제공하는 <strong>Neo4j 온톨로지</strong>(ApeRAG/Qurify)까지 추적하고, 엔티티 병합 정확도와 유사도 임계값을 감사해 누락·중복 노드를 찾아냈습니다.',
    'exp.pbsmartmind.4': '모델 출력을 <strong>원천 재무제표</strong>와 대조해 기준 정답 키의 오류를 바로잡았습니다.',
    'exp.pb0.1': '9명의 컨설턴트와 협업해, 기존 설치물의 사용 패턴을 포착하고 해석할 수 있는 데이터 기반 인터랙티브 공공 설치 시스템을 기획했습니다. 참여도 분석과 행동 가시성 향상에 초점을 맞췄습니다.',
    'exp.pb0.2': '저비용·저부하 센싱 방식을 위한 데이터 기반 디자인 제약을 정의하여, 정성적인 행동 가시성 목표를 구조화되고 정량화 가능한 데이터 스키마로 성공적으로 옮겼습니다.',
    'exp.pb0.3': '<strong>Rhino</strong>로 공간 데이터 개념과 3D 구성을 개발해, 물리적 설치 배치를 추론된 데이터 흐름과 정렬하고 커뮤니티 참여의 <strong>체계적 측정</strong> 역량을 최적화했습니다.',
    'exp.pb1.1': '<strong>React와 Vite</strong>로 Firefox 성능 모니터링 확장 프로그램을 개발해, <strong>50개 이상의 동시 탭</strong>을 메모리·CPU 사용량 기준으로 실시간 추적·필터·정렬하여 사용자가 고부하 프로세스를 관리하도록 도왔습니다.',
    'exp.pb1.2': '설문을 통한 사용자 조사를 이끌어 Adaptive Performance에 대한 인식을 파악하고, 그 결과를 <strong>Figma</strong>의 기능 요구사항과 UI 디자인으로 옮기며 프런트엔드·백엔드 트랙에 걸쳐 12명 팀과 협업했습니다.',
    'exp.pb2.1': '<strong>VLM3D 다중 이상 분류 챌린지</strong>를 위해 Python과 Jupyter로 대규모 탐색적 분석을 수행해 특징 선택과 전략의 근거가 된 데이터 패턴을 찾아냈고, 다기관 팀 중 <strong>7위</strong>를 기록했습니다.',
    'exp.pb2.2': '의료 영상을 위한 <strong>PyTorch</strong> 딥러닝 모델(<strong>3D U-Net, ResNet3D</strong>)과 간세포암 <strong>다중모달 딥 생존 모델</strong>을 개발·미세조정하고, <strong>SHAP과 Grad-CAM</strong>으로 특징 중요도를 검증했습니다.',
    'exp.pb3.1': '<strong>8명의 컨설턴트</strong>와 협업해 설문 데이터, 경쟁사 벤치마킹, 어피니티 매핑 등 Braven의 다채널 UX 리서치를 종합하고, 사용자 페인 포인트를 정량화해 데이터 기반 디자인 전략을 세웠습니다.',
    'exp.pb3.2': '엄밀한 <strong>정성·정량 분석</strong>으로 사용자 니즈를 검증하며 모바일 앱 디자인을 체계적으로 반복 개선해, 참여도와 인터페이스 사용성을 측정 가능한 수준으로 끌어올렸습니다.',
    'exp.pb4.1': '<strong>PCR, FACS 분석, HPLC</strong> 등 분자생물학 어세이를 설계·수행해 <strong>골관절염</strong>의 <strong>마이크로RNA(mirBase)</strong> 조절 인자를 세포 수준에서 규명했습니다.',
    'exp.pb4.2': '전임상 워크플로 전반에 걸쳐 <strong>세포 배양</strong>과 <strong>생체 내 랫 실험</strong>을 수행하며, 재현 가능한 실험 데이터로 치료 가설 검증을 지원했습니다.',
    'exp.pb4.3': "면역 어세이와 공정 문서화를 도와 회사의 <strong>CAR-T 세포 치료</strong> 프로그램을 지원하며, 초기 단계 중개연구에 기여했습니다.",
    'exp.pb5.1': '<strong>40명 이상의 병사</strong>로 구성된 소대를 이중언어(한·영) 소대장으로 이끌며 ACFT 교육과 기초 군사 교육을 번역·전달해, 소대 전체 <strong>96% 합격률</strong>을 달성했습니다.',
    'exp.pb5.2': '뛰어난 리더십과 이중언어 소통 능력으로 <strong>미 육군 표창장</strong>(2024년 3월)을 수상했습니다.',

    /* ── design.html (carousel labels handled in JS via pick) ── */
    'design.title': '디자인 | 최준호',

    /* ── design category pages ── */
    'cat.about.title.uiux': '진짜 사람을 위한<br>디자인.',
    'cat.about.title.3d': '형태와 움직임을<br>위한 공간.',
    'cat.about.title.art': '만드는 즐거움을<br>위해.',
    'cat.uiux.eyebrow': '디자인 &mdash; 카테고리 02',
    'cat.uiux.lead': '제품 디자인, 인터페이스 실험, 그리고 사용자 경험 작업 &mdash; 리서치와 사용자 니즈를 명확하고 쓸모 있는 화면으로 옮깁니다.',
    'cat.uiux.p1': '저는 UI/UX를 리서치와 완성도가 만나는 지점으로 봅니다 &mdash; 한쪽에는 설문, 어피니티 매핑, 벤치마킹이, 다른 쪽에는 레이아웃, 타이포, 컴포넌트 디자인이 있습니다.',
    'cat.uiux.p2': '제가 가장 좋아하는 작업은 디자인 결정 하나하나가 실제 사용자 행동으로 설명될 수 있을 때 나옵니다. 목표는 홀로 예뻐 보이는 것이 아니라, 쓰는 사람에게 옳은 일을 더 쉽게 만드는 것입니다.',
    'cat.uiux.feature.eyebrow': '대표 프로젝트',
    'cat.uiux.feature.title': 'Braven Connect',
    'cat.uiux.feature.desc1': 'Berkeley Consulting Collaborative를 통한 Braven과의 컨설팅 프로젝트입니다. 8명 팀과 함께 설문 데이터, 경쟁사 벤치마킹, 어피니티 매핑 등 다채널 UX 리서치를 종합해 모바일 앱을 위한 집중된 디자인 전략을 세웠습니다.',
    'cat.uiux.feature.desc2': '정성·정량 분석 양쪽으로 사용자 니즈를 검증한 뒤, 모바일 인터페이스를 반복 개선해 참여도와 사용성을 측정 가능한 수준으로 끌어올렸습니다.',
    'cat.3d.eyebrow': '디자인 &mdash; 카테고리 01',
    'cat.3d.lead': '렌더, 모델링, 공간 실험 &mdash; 디지털 공간에서 형태와 빛, 움직임이 어떻게 어우러지는지 탐구합니다.',
    'cat.3d.p1': '이 카테고리는 제가 평면 레이아웃을 넘어 3차원에서 살아 숨 쉬는 작업으로 나아가기 시작한 곳입니다 &mdash; 작은 오브젝트를 모델링하고, 타이포를 움직이고, 재질과 조명이 말보다 먼저 아이디어를 전달하는 법을 배웁니다.',
    'cat.3d.p2': '저는 3D와 모션을 같은 대화로 다룹니다: 타이밍, 무게감, 그리고 카메라가 대상 주위를 움직이는 방식. 여기 있는 대부분은 아직 작업 중이며, 완성작은 곧 올라올 예정입니다.',
    'cat.3d.empty.title': '작품을 준비하고 있습니다.',
    'cat.3d.empty.sub': '현재 3D & 모션 섹션을 채워가는 중입니다. 곧 다시 확인해 주시거나, 그동안 UI/UX와 아트 작업을 둘러보세요.',
    'cat.art.eyebrow': '디자인 &mdash; 카테고리 03',
    'cat.art.lead': '포스터, 스케치, 로고, 그리고 여러 비주얼 실험 &mdash; 일러스트와 타이포, 그리고 약간의 장난기가 만나는 작업들.',
    'cat.art.p1': '아트는 브리프로 스스로를 정당화할 필요가 없는 제 작업의 한 부분입니다. 어떤 것들은 개인 로고이고, 어떤 것들은 친구를 위한 포스터이며, 어떤 것들은 머릿속을 떠나지 않던 낙서 하나에서 시작됐습니다.',
    'cat.art.p2': '저는 연필과 종이, 벡터 도구, 그리고 그때그때 책상에 있는 무엇이든 넘나들며 그리고, 스케치하고, 디자인합니다. 타일을 클릭하면 원본 크기로 볼 수 있습니다.',
    'cat.art.gallery.heading': '선별한 작품',
    'cat.art.gallery.count': '005 &mdash; 작품',
    'cat.cta.title.more': '더 둘러보기.',
    'cat.cta.title.keep': '계속 둘러보기.',
    'cat.cta.sub.threads': '디자인 세계의 또 다른 갈래들.',
    'cat.cta.sub.categories': '더 많은 카테고리, 더 많은 작업 &mdash; 갈래를 골라보세요.',
    'cat.pill.backToDesign': '&larr; 디자인으로 돌아가기',
    'cat.pill.3d': '3D / 모션',
    'cat.pill.uiux': 'UI / UX',
    'cat.pill.art': '아트',
    'cat.pill.about': '소개',

    /* ── photo.html ── */
    'photo.title': '사진 | 최준호',
    'photo.eyebrow': '사진 &nbsp;&middot;&nbsp; 최준호',
    'photo.desc': '학업 외에는 방문한 장소들을 사진으로 담고, 눈에 띄는 카페를 하나하나 평가하고, 제 방을 어떻게 꾸밀지 고민하며 시간을 보냅니다. 이 사이트는 그 모든 것을 모아둔 곳입니다 &mdash; 제가 공부하는 것들, 만드는 도구들, 그리고 아끼는 것들. 무언가 눈에 들어온다면 편하게 <a href="mailto:andrewc27@berkeley.edu">연락 주세요</a>.',
    'photo.label.people': '사람',
    'photo.label.city': '도시',
    'photo.label.scenes': '풍경',
    'photo.label.water': '물결',
    'photo.label.nature': '자연',
    'photo.label.sky': '하늘',
    'photo.label.moments': '순간',

    /* ── cafes.html ── */
    'cafes.title': '카페 투어 | 최준호',
    'cafes.intro.h1': '저의 리스트.',
    'cafes.intro.p1': '저는 카페를 모아둔 네이버 즐겨찾기 폴더를 계속 관리합니다 &mdash; 다녀온 곳도, 가보고 싶은 곳도 많습니다. 이 페이지는 그 폴더를 읽어 실제로 둘러볼 수 있게 만든 것입니다: 검색하고, 필터링하고, 지역별로 묶고, 모든 곳을 지도에서 봅니다.',
    'cafes.intro.p2': '경로 플래너는 작은 TSP 솔버를 사용해 여러분이 고른 카페 3~7곳을 직선거리 기준 최단 경로로 정렬합니다. 오후에 여유가 있어 두세 곳을 한 번에 걷고 싶을 때 유용합니다.',
    'cafes.stat1.label': '전체 카페',
    'cafes.stat2.label': '지역 그룹',
    'cafes.stat3.value': '백만+',
    'cafes.stat3.label': '가능한 투어 조합',
    'cafes.plotted.h2': '<span class="naver-word">네이버</span>에 표시.',
    'cafes.plotted.p': '공유 즐겨찾기 폴더를 맞춤 마커로 지도에 표시했습니다. 마커나 목록 카드를 클릭하면 지도 초점이 함께 이동합니다.',
    'cafes.plotted.link': '공유 리스트 열기 &rarr;',
    'cafes.sidebar.search': '리스트 검색',
    'cafes.sidebar.route': '투어 짜기',
    'cafes.searchLabel': '이름으로 검색',
    'cafes.searchPh': '예: 테라로사, 커스텀커피, onion...',
    'cafes.empty': '검색과 일치하는 카페가 없습니다. 더 짧은 이름으로 검색하거나 전체 지역으로 돌아가 보세요.',
    'cafes.route.summary': '투어를 짜려면 리스트에서 카페 3~7곳을 골라주세요.',
    'cafes.route.optimize': '경로 최적화',
    'cafes.route.clear': '지우기',

    /* ── codes.html ── */
    'codes.title': '코드 | 최준호',
    'codes.hero.title': '코드 컬렉션',
    'codes.hero.sub': '아이디어를 논리로 옮기다. 제 프로젝트 포트폴리오에 오신 것을 환영합니다.',
    'codes.searchPh': '프로젝트 검색',
    'codes.submit': '검색',

    /* ── soccer.html ── */
    'soccer.title': '축구 | 최준호',
    'soccer.cine.title': '미래를 향한 슛',
    'soccer.cine.sub': '경기를 기록하고, 포메이션을 실험하고, 다음 경기를 함께 고민할 AI 코치를 만듭니다. 절반은 일기, 절반은 전술판.',
    'soccer.cine.hint': '스크롤해서 입장',
    'soccer.about.label': '01 &mdash; 이 섹션에 대하여',
    'soccer.about.title': '생각을 소리 내어<br>이어가는 필드.',
    'soccer.about.p1': '축구는 제 안의 덜 다듬어지고 더 집요한 면입니다 &mdash; 팀과 함께 뛰는 아마추어 경기, 냅킨에 끄적이는 포메이션, 놓친 골을 연습 때까지 머릿속으로 되감는 순간들.',
    'soccer.about.p2': '이 페이지는 그 흔적들을 모읍니다: 경기마다 편집하는 스코어 기록과, 팀 절반이 못 나올 때 선발 라인업을 함께 궁리하려고 만든 작은 AI 코치.',
    'soccer.scores.label': '02 &mdash; 경기 스코어',
    'soccer.scores.h2': '최근 경기.',
    'soccer.scores.p': '아무 칸이나 클릭해서 편집하세요. W, L, D를 입력하면 결과가 자동으로 갱신됩니다.',
    'soccer.scores.add': '+ 경기 추가',
    'soccer.coach.label': '03 &mdash; AI 코치',
    'soccer.coach.h2': '축구 AI 코치.',
    'soccer.coach.p': '다가오는 아마추어 경기의 라인업, 포메이션, 게임 플랜을 코치에게 물어보세요.',
    'soccer.coach.status': '연결 중...',
    'soccer.coach.ph': '예: 선수가 6명이고 수비수 한 명이 못 나옵니다. 오늘 최선의 포메이션은 무엇일까요?',
    'soccer.coach.hintHtml': 'Groq 기반 &middot; 답변까지 몇 초 걸릴 수 있어요.',
    'soccer.coach.end': '대화 종료',
    'soccer.coach.send': '코치에게 묻기',
    'soccer.cta.title': '더 둘러보기.',
    'soccer.cta.sub': '사이트의 다른 부분들도 둘러보세요.',
    'soccer.ai.credit': 'Gemini Veo (AI)로 생성한 영상',

    /* ── room.html ── */
    'room.title': '내 방 | 최준호',
    'room.hint': '드래그해서 회전 &nbsp;·&nbsp; 스크롤/핀치로 확대 &nbsp;·&nbsp; · 을 탭해서 둘러보기',
    'room.lb.eyebrow': '내 방',
    'room.back': '← 방으로 돌아가기'
  };

  /* Dynamic strings used by page JS, addressed through i18n.pick(). Kept
     here only for reference; the JS passes both languages inline. */

  var lang = 'en';
  try { lang = localStorage.getItem(STORAGE_KEY) === 'ko' ? 'ko' : 'en'; } catch (e) {}

  /* Apply the <html> hook immediately (before DOMContentLoaded) so the
     Korean-resume CSS swap and lang attribute take effect without a flash
     of the wrong resume layout. */
  document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';
  document.documentElement.classList.toggle('lang-ko', lang === 'ko');

  function decodeEntities(str) {
    // KO strings may contain HTML entities (&mdash; etc). For textContent
    // targets we want them rendered, so decode via a scratch element.
    var el = document.createElement('div');
    el.innerHTML = str;
    return el.textContent;
  }

  function captureAndApply() {
    // Text nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      if (el._i18nEn === undefined) el._i18nEn = el.textContent;
      var key = el.getAttribute('data-i18n');
      if (lang === 'ko' && KO[key] != null) el.textContent = decodeEntities(KO[key]);
      else el.textContent = el._i18nEn;
    });
    // HTML fragments
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      if (el._i18nEnHtml === undefined) el._i18nEnHtml = el.innerHTML;
      var key = el.getAttribute('data-i18n-html');
      if (lang === 'ko' && KO[key] != null) el.innerHTML = KO[key];
      else el.innerHTML = el._i18nEnHtml;
    });
    // Placeholders
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      if (el._i18nEnPh === undefined) el._i18nEnPh = el.getAttribute('placeholder') || '';
      var key = el.getAttribute('data-i18n-ph');
      if (lang === 'ko' && KO[key] != null) el.setAttribute('placeholder', decodeEntities(KO[key]));
      else el.setAttribute('placeholder', el._i18nEnPh);
    });
    // <title>
    if (document.title) {
      var titleKey = document.documentElement.getAttribute('data-i18n-title');
      if (titleKey) {
        if (document.documentElement._i18nEnTitle === undefined) document.documentElement._i18nEnTitle = document.title;
        document.title = (lang === 'ko' && KO[titleKey] != null) ? decodeEntities(KO[titleKey]) : document.documentElement._i18nEnTitle;
      }
    }
  }

  function updateToggle(btn) {
    // Button shows the language you'll switch TO.
    btn.textContent = lang === 'ko' ? 'EN' : '한국어';
    btn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 전환');
  }

  function injectToggleStyles() {
    if (document.getElementById('i18n-toggle-style')) return;
    var s = document.createElement('style');
    s.id = 'i18n-toggle-style';
    s.textContent =
      '.lang-toggle{border:1px solid currentColor;background:none;font:inherit;' +
      'cursor:pointer;opacity:0.85;letter-spacing:0.02em;line-height:1;}' +
      '.lang-toggle:hover{opacity:1;}' +
      /* On phones the nav is a vertical column — keep the toggle compact */
      '@media (max-width:640px){.lang-toggle{align-self:flex-start;}}';
    document.head.appendChild(s);
  }

  function injectToggle() {
    var navs = document.querySelectorAll('.nav');
    navs.forEach(function (nav) {
      if (nav.querySelector('.lang-toggle')) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-link lang-toggle';
      updateToggle(btn);
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        setLang(lang === 'ko' ? 'en' : 'ko');
      });
      nav.appendChild(btn);
    });
  }

  function setLang(next) {
    lang = next === 'ko' ? 'ko' : 'en';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';
    document.documentElement.classList.toggle('lang-ko', lang === 'ko');
    captureAndApply();
    document.querySelectorAll('.lang-toggle').forEach(updateToggle);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  // Public API for page scripts that render text in JS.
  window.i18n = {
    get lang() { return lang; },
    set: setLang,
    t: function (key) {
      if (lang === 'ko' && KO[key] != null) return decodeEntities(KO[key]);
      return null;
    },
    pick: function (en, ko) { return lang === 'ko' ? ko : en; }
  };

  function init() {
    injectToggleStyles();
    injectToggle();
    captureAndApply();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
