(() => {
const I = 'https://lab241.com/public/images/';
const L = (ko, en) => ({ ko, en: en || ko });
const menu = [
  { id:'company', t:L('회사','Company'), href:'about.html', items:[
    {t:L('회사 소개','Overview'),href:'about.html#intro'},{t:L('인사말','Greeting'),href:'about.html#greeting'},{t:L('연혁','History'),href:'about.html#history'},{t:L('인증·자격','Certifications'),href:'about.html#cert'},{t:L('고객사','Clients'),href:'about.html#clients'}]},
  { id:'solutions', t:L('솔루션','Solutions'), href:'solution.html', groups:[
    {t:L('교육 · 강의 녹화','Education'),items:['lecture','eseodang']},
    {t:L('의료 시뮬레이션','Medical simulation'),items:['debriefing','clinical','simgo']}]},
  { id:'products', t:L('제품','Products'), href:'products.html', fams:true },
  { id:'cases', t:L('구축사례·소식','Projects & News'), href:'cases.html', items:[
    {t:L('구축사례','Projects'),href:'cases.html#projects'},{t:L('회사 소식','News'),href:'cases.html#news'},{t:L('블로그','Blog'),href:'https://blog.naver.com/lab241_com'}]},
  { id:'support', t:L('고객지원','Support'), href:'support.html', items:[
    {t:L('도입·제품 문의','Inquiry'),href:'support.html#inquiry'},{t:L('A/S 안내','Service'),href:'support.html#as'},{t:L('원격지원','Remote support'),href:'support.html#remote'},{t:L('오시는 길','Location'),href:'support.html#location'}]}
];
const markets = [
  { id:'edu', t:L('교육 · 강의 녹화','Education & lecture capture'), d:L('대학·학원 강의실을 온라인 콘텐츠 제작 공간으로.','Turn lecture rooms into online content studios.'), sols:['lecture','eseodang'] },
  { id:'med', t:L('의료 시뮬레이션','Medical simulation'), d:L('간호·의과대학 실습을 녹화하고 평가합니다.','Record and assess nursing and clinical training.'), sols:['debriefing','clinical','simgo'] }
];
const solutions = {
  lecture:{ t:L('하이브리드강의실','Hybrid Classroom'), market:'edu', img:I+'index/solutionSlide/main__solution--1.webp',
    d:L('강의 녹화 콘텐츠 제작부터 CMS·이러닝·OCW·MOOC 연동까지, 온라인 동영상 콘텐츠 제작을 위한 강의실 솔루션.','From lecture capture to CMS, e-learning, OCW and MOOC — a classroom built for online video.'),
    feats:[[L('하드웨어 인코딩 녹화','Hardware-encoded capture'),L('Windows 없이 전면 버튼으로 녹화. 바이러스·해킹 걱정이 없습니다.','Record from the front panel — no Windows, no malware risk.')],[L('다채널 Full HD','Multi-channel Full HD'),L('강사·칠판·PPT 화면을 동시 또는 개별로 녹화합니다.','Lecturer, board and slides — together or separately.')],[L('강사 자동 추적','Auto-tracking camera'),L('강사 추적 카메라로 촬영 인력 없이 수업을 담습니다.','Capture lectures without a camera operator.')],[L('플랫폼 연동','Platform integration'),L('CMS, LMS, OCW, MOOC 등 다양한 플랫폼과 연동됩니다.','Connects to CMS, LMS, OCW and MOOC platforms.')]],
    prods:['LABYII','LABYIV','LABYREC','LABYLTC2','LABYCMS'] },
  eseodang:{ t:L('이서당강의실','e-Seodang Classroom'), market:'edu', img:I+'index/solutionSlide/main__solution--6.webp',
    d:L('ALL-IN-ONE 강의 녹화 장비 이서당 ET-2000으로 구성하는 온라인 강의 솔루션.','An online-lecture room built on the all-in-one ET-2000 recorder.'),
    feats:[[L('올인원 장비','All in one'),L('녹화·인코딩·저장을 장비 하나로 처리합니다.','Capture, encoding and storage in one unit.')],[L('수업 자동 녹화','Automatic class recording'),L('버튼 하나로 학원·학교 수업을 기록합니다.','One button records the class.')],[L('간편한 설치','Simple install'),L('별도 서버 없이 강의실 단위로 도입합니다.','Deploy per room, no server required.')]],
    prods:['ESEODANG','ET2000','LABYLTC2'] },
  debriefing:{ t:L('디브리핑','Debriefing'), market:'med', img:I+'index/solutionSlide/main__solution--2.webp',
    d:L('임상수행능력 향상을 위한 최적의 시뮬레이션 시스템.','A simulation system for building clinical competence.'),
    feats:[[L('체계적인 디브리핑','Structured debriefing'),L('실제와 유사한 상황에 맞춘 시나리오로 임상수행능력을 함양합니다.','Scenario-based practice close to real situations.')],[L('전문 녹화 시스템','Pro recording'),L('최대 4채널 Full HD 동시 녹화와 실시간 모니터링. H.264/AAC로 버퍼링 없이 제공합니다.','Up to 4 Full HD channels, live monitoring, H.264/AAC.')],[L('차별화된 평가 기능','Assessment tools'),L('평가 항목 추가·수정, 주석 입력, 평가 그래프, 학기·과정별 녹화, 조별 편성.','Custom rubrics, annotations, charts, cohorts and groups.')],[L('시뮬레이션 학습 3단계','Three-stage learning'),L('Prebriefing — Scenario Running — Debriefing.','Prebriefing — Scenario Running — Debriefing.')],[L('핵심 기본 간호술 내장','Core nursing skills built in'),L('핵심 기본 간호술 평가 항목과 시나리오 태깅을 제공합니다.','Core-skill checklists and scenario tagging.')],[L('다양한 간호학 대응','Every nursing discipline'),L('성인·아동·여성·지역사회·정신 간호학 시뮬레이션에 대응합니다.','Adult, pediatric, women’s, community and mental-health nursing.')],[L('사용자 편의성','Ease of use'),L('자기 평가, 4채널 전용 플레이어, 조정실↔실습실 오디오, 콘텐츠 복사.','Self-review, 4-ch player, control-room talkback, copy.')],[L('카메라 제어','Camera control'),L('최대 3대 카메라의 Pan·Tilt·Zoom·Preset을 제어합니다.','Pan, tilt, zoom and presets on up to 3 cameras.')]],
    steps:[L('사전요약','Prebriefing'),L('시나리오 실행','Scenario running'),L('디브리핑','Debriefing')],
    diagram:I+'solution/debriefing/5.webp',
    rooms:[[L('조정실','Control room'),I+'solution/debriefing/2.webp'],[L('실습실','Simulation room'),I+'solution/debriefing/3.webp'],[L('디브리핑실','Debriefing room'),I+'solution/debriefing/4.webp']],
    prods:['LABYSIM3','LABYSIM','LABYIV','LABYCKB02'] },
  clinical:{ t:L('임상술기','Clinical Skills'), market:'med', img:I+'index/solutionSlide/main__solution--3.webp',
    d:L('실제 사례 중심 실습으로 임상 현장 적응력을 높이는 핵심 기본 술기 시스템.','Case-based skills practice that prepares students for the ward.'),
    feats:[[L('기본 술기 평가','Skills assessment'),L('핵심 기본 술기 평가 항목을 내장합니다.','Core-skill checklists built in.')],[L('녹화 기반 피드백','Video feedback'),L('실습 영상을 다시 보며 평가하고 피드백합니다.','Review recordings to assess and give feedback.')],[L('실습실 단위 구축','Room-by-room'),L('실습실별 녹화 장비와 카메라로 구성합니다.','Recorder and cameras per practice room.')]],
    prods:['LABYCOS','LABYII','LABYLTC2'] },
  simgo:{ t:L('LABY-SIMGO','LABY-SIMGO'), market:'med', img:I+'index/solutionSlide/main__solution--7.webp',
    d:L('핵심 기본 간호 술기 시나리오를 지원하는 올인원 이동식 디브리핑 시스템.','An all-in-one mobile debriefing cart for core nursing scenarios.'),
    feats:[[L('이동식 올인원','Mobile all-in-one'),L('녹화·재생·평가를 카트 하나에 담았습니다.','Record, play back and assess from one cart.')],[L('간호 술기 시나리오','Nursing scenarios'),L('핵심 기본 간호 술기 시나리오를 지원합니다.','Core nursing skill scenarios included.')],[L('공사 없는 도입','No construction'),L('실습실 공사 없이 어디서나 디브리핑합니다.','Debrief anywhere, no room build-out.')]],
    prods:['LABYSIM3','LABYCOS'] }
};
const fams = [
  { id:'hw', t:L('하드웨어','Hardware'), cats:['rec','cam','ctrl'] },
  { id:'sw', t:L('소프트웨어','Software'), cats:['recsw','simsw','cast'] },
  { id:'pf', t:L('플랫폼','Platform'), cats:['cms','ai'] },
  { id:'pro', t:L('조달','Procurement'), cats:['set'] }
];
const cats = {
  rec:{t:L('녹화 장비','Recorders'),img:I+'index/product/main-product-1.webp',d:L('인코딩 칩셋 기반 Full HD 영상 녹화 시스템. 다채널 동시·개별 녹화로 스트리밍 가능한 파일을 만듭니다.','Chipset-encoded Full HD recorders for multi-channel capture.')},
  recsw:{t:L('녹화용 S/W','Recording software'),img:I+'index/product/main-product-2.webp',d:L('영상 저장과 콘텐츠 제작에 탁월한 강의 녹화 프로그램. LABY-CMS와 연동됩니다.','Lecture recording software that pairs with LABY-CMS.')},
  simsw:{t:L('실습용 S/W','Simulation software'),img:I+'index/product/main-product-3.webp',d:L('간호·의료 실습, 의과대 임상술기 녹화·평가 소프트웨어.','Recording and assessment for nursing and clinical training.')},
  cast:{t:L('방송용 S/W','Broadcast software'),img:I+'index/product/main-product-4.webp',d:L('기업·관공서 대규모 스트리밍 방송. 전용 플레이어로 Multicast/Unicast 송출.','Large-scale in-house streaming over multicast/unicast.')},
  cms:{t:L('영상관리시스템','Video management'),img:I+'index/product/main-product-5.webp',d:L('콘텐츠를 관리하고 사용자에게 서비스하는 웹 시스템. 다양한 플랫폼과 유연하게 연동됩니다.','A web system to manage and serve video content.')},
  ai:{t:L('AI 기반 시스템','AI systems'),img:I+'index/product/main-product-6.webp',d:L('실시간 자막 번역 등 인공지능으로 교육의 효율을 높입니다.','Real-time AI captioning and translation.')},
  cam:{t:L('촬영용 카메라','Cameras'),img:I+'index/product/main-product-7.webp',d:L('고정형, PTZ, 강사 추적 카메라로 효과적인 콘텐츠를 제작합니다.','Fixed, PTZ and lecturer-tracking cameras.')},
  ctrl:{t:L('카메라 컨트롤러','Camera controllers'),img:I+'index/product/main-product-7.webp',d:L('다수의 PTZ 카메라를 한 곳에서 제어합니다.','Control multiple PTZ cameras from one desk.')},
  set:{t:L('조달 세트','Procurement sets'),img:I+'index/product/main-product-8.webp',d:L('나라장터 종합쇼핑몰에서 안전하게 계약하고 구매할 수 있는 구성.','Bundles listed on the Korean public procurement mall.')}
};
const P = (id,name,cat,ko,en,tag) => ({id,name,cat,d:L(ko,en),tag});
const products = [
  P('LABYII','LABY-II','rec','2채널 하드웨어 인코딩 장비','2-channel hardware encoder'),
  P('LABYIV','LABY-IV','rec','4채널 하드웨어 인코딩 장비','4-channel hardware encoder'),
  P('ESEODANG','이서당 2.0 ET-2000','rec','올인원 강의 녹화 장비 2세대','All-in-one lecture recorder, gen 2','NEW'),
  P('ET2000','이서당 ET-2000','rec','올인원 강의 녹화 장비','All-in-one lecture recorder'),
  P('LABYREC','LABY-REC','recsw','강의 녹화 소프트웨어','Lecture recording software','GS 1'),
  P('LABYSIM','LABY-SIM','simsw','간호 시뮬레이션 디브리핑 소프트웨어','Nursing simulation debriefing'),
  P('LABYSIM3','LABY-SIM 3.0','simsw','디브리핑 소프트웨어 3.0','Debriefing software 3.0','NEW'),
  P('LABYCOS','LABY-COS','simsw','임상술기 녹화·평가 소프트웨어','Clinical skills recording & assessment'),
  P('LABYCAST','LABY-CAST','cast','대규모 스트리밍 방송 솔루션','Large-scale streaming broadcast'),
  P('LABYCMS','LABY-CMS','cms','영상 콘텐츠 관리 시스템','Video content management','GS 1'),
  P('LABYVOD','LABY-VOD','cms','동영상 스트리밍 솔루션','Video streaming for organisations'),
  P('LABYTRANSFER','LABY-TRANSFER','ai','AI 실시간 자막 번역','Real-time AI caption translation','AI'),
  P('LABYLTC2','LABY-LTC2','cam','강사 자동 추적 카메라','Lecturer auto-tracking camera'),
  P('LABYG320','LABY-G320','cam','강의 촬영용 카메라','Lecture camera'),
  P('LABYCKB02','LABY-CKB02','ctrl','카메라 컨트롤러','Camera controller'),
  P('LABYCKB06','LABY-CKB06','ctrl','카메라 컨트롤러','Camera controller'),
  P('LABYLTII','LABY-LT II','set','나라장터 등록 조달 세트','Public procurement bundle')
];
products.forEach(p => { p.img = I+'product/detail/'+p.id+'/slide_1.webp?v1.0.1'; p.fallback = cats[p.cat].img; });
const detail = { LABYII:{
  head:L('2채널 하드웨어 인코딩 장비','2-channel hardware encoder'),
  imgs:[1,2,3].map(n=>I+'product/detail/LABYII/slide_'+n+'.webp?v1.0.1'),
  hi:[['Hardware Chipset',L('안정적인 하드웨어 칩셋 인코딩 기반의 녹화장비','Stable hardware-chipset encoding')],['Full HD',L('최대 2채널 Full HD 영상 녹화, 개별·전체 녹화, Mix 영상 인코딩','Up to 2× Full HD, separate or combined, mix encoding')],['Easy Control',L('전면부 버튼 녹화, LCD 영상 미리보기','Front-panel recording with LCD preview')],['HDMI · 3G-SDI',L('HDMI 바이패스 및 3G-SDI 신호 컨버트','HDMI bypass, 3G-SDI conversion')],['MP4 Format',L('스마트기기 표준 MP4 (H.264/AAC)','Standard MP4 (H.264/AAC)')],['Platform Connect',L('CMS, LMS, OCW, MOOC, eLearning 연동(옵션)','CMS, LMS, OCW, MOOC integration (option)')]],
  ex:[[L('하드웨어 인코딩 칩셋 기반의 녹화 장비','Hardware-encoded recording'),L('안정적인 하드웨어 칩셋 인코딩으로 Windows 없이 전면부 버튼을 통해 녹화가 가능하며, 바이러스나 해킹에 대한 걱정이 없습니다.','Record from the front panel without Windows — no viruses, no hacking.'),I+'product/detail/LABYII/explain_1.webp?v1.0.1'],[L('Full HD 2채널 개별 혹은 동시 녹화','Two Full HD channels, separate or together'),L('고화질 또는 일반 화질로 2채널을 동시에 녹화할 수 있으며, 채널 별로 영상과 음성이 별도로 지원되어 개별 녹화도 가능합니다.','Record both channels at once, or each with its own video and audio.'),I+'product/detail/LABYII/explain_2.webp?v1.0.1'],[L('추가 장비가 필요 없는 높은 호환성','Compatible without extra hardware'),L('HDMI 바이패스 기능으로 고가의 분배기 없이 기존 장비와 호환되며, 3G-SDI 신호는 HDMI로 자동 변환되어 출력됩니다.','HDMI bypass removes the splitter; 3G-SDI converts to HDMI automatically.'),I+'product/detail/LABYII/explain_3.webp?v1.0.1']],
  spec:[['모델 이름','LABY-II'],['녹화 영상','CH1, CH2, MIX'],['상태 LED','POWER, HDD, LINK, STATUS, CH1, CH2'],['채널 제어 스위치','CH1, CH2, ALL'],['녹화 제어 스위치','Record, Pause, Stop'],['전면 패널','Audio Level Meter, 1.8” Video Input Monitoring LCD, USB 2 port, IR port'],['영상 입력','CH1/2: HDMI / 3G-SDI (Video / Audio)'],['영상 출력','HDMI(2): Input Bypass 및 3G-SDI Convert · HDMI(1): 믹싱 영상'],['오디오 입력','HDMI 2CH + 3G-SDI 2CH + Analog (3.5 Mini Stereo) 2CH'],['로컬 스토리지','1TB 이상'],['스트리밍 출력','LAN: RTSP'],['입력 해상도','HDMI: 1920×1200 / 1920×1080 / 1280×1024 / 1280×720 · 3G-SDI: 1080p / 720p'],['믹싱 해상도','1080p / 720p / SXGA / XGA'],['비트레이트 / FPS','100K ~ 20Mbps / Max 60FPS'],['코덱 / 파일','H.264 Video, AAC Audio / MP4'],['제어 포트','RS232 2port + 전원제어 RJ45 1port'],['전원','100V ~ 240V AC, 50/60Hz'],['동작 온도 / 습도','0℃ ~ 50℃ / 25% ~ 80%'],['규격','430(W) × 258(L) × 45(H) mm']]
}};
const cases = [
  {n:L('서울대학교','Seoul National University'),d:L('다양한 형태의 강의실과 디브리핑룸 등 여러 학과의 특성에 맞추어 구축하였습니다.','Classrooms and debriefing rooms tailored to each department.'),s:['lecture','debriefing'],u:'https://blog.naver.com/lab241_com/222693030175'},
  {n:L('연세대학교','Yonsei University'),d:L('신촌·국제·원주캠퍼스, 치과대학 등 99개 강의실에 강의녹화시스템을 설치했습니다.','Lecture capture in 99 rooms across Sinchon, International and Wonju campuses.'),s:['lecture'],u:'https://blog.naver.com/lab241_com/222692484303',big:'99'},
  {n:L('대전대학교','Daejeon University'),d:L('일체형 강의녹화장비 이서당(ET-2000)으로 강의녹화 강의실을 구축했습니다.','Lecture rooms built on the all-in-one ET-2000.'),s:['eseodang'],u:'https://blog.naver.com/lab241_com/222693131531'},
  {n:L('한성대학교','Hansung University'),d:L('강의녹화 강의실과 영상제작 스튜디오에 장비를 구축하였습니다.','Lecture rooms and a video production studio.'),s:['lecture'],u:'https://blog.naver.com/lab241_com/222693170059'},
  {n:L('상명대학교','Sangmyung University'),d:L('강의녹화 소프트웨어, 강사추적카메라, CMS를 구축하였습니다.','Recording software, tracking cameras and CMS.'),s:['lecture'],u:'https://blog.naver.com/lab241_com/222693141707'},
  {n:L('부산가톨릭대학교','Catholic University of Pusan'),d:L('하드웨어와 온라인 강의 연동 등 다년간 강의녹화시스템을 구축하였습니다.','Years of hardware and online-lecture integration.'),s:['lecture'],u:'https://blog.naver.com/lab241_com/222693305067'}
];
const history = [
  ['2025',[['07','온라인 인강 서비스 클라우드러닝 이용 학생 1.6만 명, 콘텐츠 7.9만 건'],['05','임상술기 솔루션(LABY-COS v3.0) 고도화 및 배포'],['02','10만여 명 대규모 사용자를 위한 미디어 캐싱 CDN 구축'],['01','디브리핑 솔루션(Debriefing v3.0) 고도화 및 배포'],['01','AI 자막 번역 시스템(LABY-TRANSFER) 구축 및 배포']]],
  ['2024',[['10','실시간 녹화·모니터링 소프트웨어(LabyManager) 개발'],['06','AI 자막 번역 소프트웨어(LABY-TRANSFER) 개발'],['06','올인원 이동식 디브리핑 시스템(LABY-SIMGO) 개발']]],
  ['2023',[['08','특허 등록 — 동영상의 복수 선택 영역 확대 시스템 및 방법'],['08','이서당 2.0 시스템 개발'],['07','CloudLearning 학생 앱, CloudLearning.T 선생님 앱 배포'],['04','수업행동평가 시스템 개발'],['03','온라인 인강 서비스 CloudLearning 개발'],['01','동영상 스트리밍 솔루션(LABY-VOD) 개발']]],
  ['2022',[['01','LABY-REC V3.0 GS인증 1등급 획득']]],
  ['2021',[['12','특허 출원 — 동영상의 복수 선택 영역 확대 시스템 및 방법']]],
  ['2020',[['10','대한민국 최고브랜드대상 (수업자동녹화 솔루션 부문)'],['04','LABY-CMS 조달청 종합쇼핑몰 등록']]],
  ['2019',[['09','임상술기 시스템(LABY-COS) 개발'],['07','학원 수업 자동녹화 시스템 사이트 오픈 (e-Seodang.com)'],['04','학원 수업 자동녹화 시스템(이서당) 개발'],['02','LABY-CMS GS인증 1등급 획득 · LABY 제품 조달청 종합쇼핑몰 등록'],['01','정보통신공사업 면허 등록 · 사옥 이전(가산동 삼성리더스타워)']]],
  ['2018',[['10','기술역량 우수기업 인증 (TCB T-4)'],['07','수업자동녹화시스템 직접생산 확인'],['06','공장 설립 · 상표등록(ONCAST, LABY)']]],
  ['2017',[['12','강의녹화 인코딩시스템 및 방송솔루션 개발'],['03','H/W 영상 저장장비(LABY-II, LABY-IV) 개발'],['01','의료 시뮬레이터 디브리핑 및 임상술기 솔루션 개발']]],
  ['2016',[['04','기업부설연구소 설립']]],
  ['2015',[['11','강사 자동추적 카메라 국내 총판 계약 · 소프트웨어 개발 직접생산 확인'],['07','주식회사 랩241 설립']]]
];
const C = n => I+'about/possession/'+n+'.webp?v1.0.1';
const certs = [
  [L('자격 및 증명','Registrations'),['사업자등록증','중소기업확인서','기업부설연구소인정서','소프트웨어사업자신고확인서','경쟁입찰참가자격등록증','벤처기업확인서','정보통신공사업등록증','통신판매업신고증','공장등록증명서']],
  [L('인증 및 수상','Certifications & IP'),[['이서당 상표등록증','이서당상표등록증'],['온캐스트 상표등록증','온캐스트상표등록증'],['LABY-CMS 2.0 저작권 등록증','Laby-CMS_저작권등록증'],['LABY-CMS 2.0 GS인증','소프트웨어품질인증서_CMS'],['LABY-REC 저작권 등록증','labyrec저작권등록증'],['LABY-REC GS인증','GS인증서_REC']]],
  [L('직접생산확인서','Direct production'),['멀티미디어학습시스템및용품','빅데이터분석','소프트웨어유지및지원','운영위탁정보시스템유지','인터넷지원개발','정보인프라구축서비스','패키지소프트웨어및정보시스템개발']],
  [L('방송통신기자재 적합등록','KC conformity'),['LABYIV','AMC2V3','CKB02','CKB06','LABYLTC','LABYLTC2','LABYLTC5','LABYZC4','ET2000'].map(m=>[m.replace(/^LABY/,'LABY-'),'방송통신기자재등의적합등록필증_'+m])]
].map(([t,arr])=>[t,arr.map(x=>Array.isArray(x)?{n:x[0],img:C(x[1])}:{n:x,img:C(x)})]);
const news = [
  {d:'2025.07',c:L('서비스','Service'),t:L('클라우드러닝 이용 학생 1.6만 명, 콘텐츠 7.9만 건 돌파','CloudLearning passes 16k students and 79k videos')},
  {d:'2025.05',c:L('제품','Product'),t:L('임상술기 솔루션 LABY-COS v3.0 배포','LABY-COS v3.0 released')},
  {d:'2025.02',c:L('기술','Engineering'),t:L('10만 명 규모 미디어 캐싱 CDN 구축','Media-caching CDN for 100k users')},
  {d:'2025.01',c:L('제품','Product'),t:L('디브리핑 솔루션 v3.0 배포','Debriefing v3.0 released')},
  {d:'2025.01',c:L('제품','Product'),t:L('AI 자막 번역 시스템 LABY-TRANSFER 구축','LABY-TRANSFER AI captioning deployed')},
  {d:'2024.06',c:L('제품','Product'),t:L('이동식 디브리핑 시스템 LABY-SIMGO 출시','LABY-SIMGO mobile debriefing launched')},
  {d:'2023.08',c:L('특허','Patent'),t:L('동영상 복수 선택 영역 확대 시스템 특허 등록','Patent granted for multi-region video zoom')}
];
const stats = [['250+',L('고객사','Clients')],['150+',L('대학 도입','Universities')],['2015',L('설립','Founded')],['GS 1등급',L('소프트웨어 품질인증 2종','GS-certified software')]];
const company = { name:L('주식회사 랩241','Lab241 Co., Ltd.'), ceo:L('김정우','Jungwoo Kim'), addr:L('서울특별시 금천구 벚꽃로 286, 1402호 (가산동, 삼성리더스타워)','#1402, 286 Beotkkot-ro, Geumcheon-gu, Seoul'), tel:'02-6265-3385', cs:'02-6265-3380', fax:'02-891-9174', mail:'sales@lab241.com' };
window.LAB = { I, menu, markets, solutions, fams, cats, products, detail, cases, history, certs, news, stats, company };
})();
