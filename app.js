const SERVICES_DATA = {
  postal: [
    {
      icon: '✉️',
      badge: '기본 우편',
      title: '일반우편 · 등기우편',
      desc: '전국 어디서나 동일한 요금으로 안전하게 서신과 문서를 전달하는 보편적 우편 서비스입니다.',
      points: ['규격봉투 기준 전국 균일 요금', '등기우편: 접수부터 배달까지 전 과정 기록', '익일특급 등 신속 배달 옵션 제공']
    },
    {
      icon: '📦',
      badge: '물류·배송',
      title: '우체국택배',
      desc: '방문 접수 또는 우체국 창구 접수를 통해 다음 날(도서·산간 제외) 안전하게 배달합니다.',
      points: ['전국 우체국 및 집배원 방문 수거', '실시간 배송 조회 및 문자 알림', '농어촌·도서 지역까지 빠짐없는 배송']
    },
    {
      icon: '✈️',
      badge: '해외 배송',
      title: 'EMS (국제특송)',
      desc: '전 세계 주요 국가로 서류와 물품을 가장 빠르고 안전하게 보내는 국제 특급우편입니다.',
      points: ['전 세계 100여 개국 이상 네트워크', '통관 대행 및 온라인 사전접수 할인', 'EMS 프리미엄을 통한 특수 지역 배송']
    },
    {
      icon: '📜',
      badge: '법적 증명',
      title: '내용증명 우편',
      desc: '어떤 내용의 문서를 언제 누구에게 발송했는지 우체국이 공적으로 증명해 주는 서비스입니다.',
      points: ['계약 해지, 채권 통지 등 법적 증빙 활용', '발송인·수취인·우체국 각 1부씩 3년간 보관', '인터넷우체국을 통한 온라인 발송 가능']
    },
    {
      icon: '🤖',
      badge: '비대면',
      title: '무인우편창구 · 스마트접수',
      desc: '창구 대기 없이 무인 기기와 모바일 앱으로 빠르고 간편하게 우편물을 접수할 수 있습니다.',
      points: ['무게 측정 및 요금 결제 원스톱 처리', '모바일 사전접수 시 요금 할인 혜택', '주요 거점 우체국 24시간 무인함 운영']
    },
    {
      icon: '🛒',
      badge: '지역 상생',
      title: '우체국쇼핑',
      desc: '전국 각지의 우수한 농·수·축산물과 지역 특산물을 산지 직송으로 국민에게 연결합니다.',
      points: ['지자체·우체국 검증 우수 특산물', '생산자 직송으로 합리적 가격 제공', '지역 경제 활성화 및 판로 지원']
    }
  ],
  finance: [
    {
      icon: '🏦',
      badge: '국영 금융',
      title: '우체국 예금 (입출금·적금)',
      desc: '「우체국예금·보험에 관한 법률」에 따라 국가가 원금과 이자를 전액 지급 보장합니다.',
      points: ['예금자보호 한도 제한 없이 국가 전액 보장', '전국 3,300여 개 창구 및 ATM 이용', '서민·청년·시니어 맞춤형 우대 적금']
    },
    {
      icon: '💳',
      badge: '생활 결제',
      title: '우체국 체크카드',
      desc: '연회비 없이 우편, 쇼핑, 대중교통, 통신비 등 일상생활에서 다양한 캐시백 혜택을 제공합니다.',
      points: ['전월 실적에 따른 생활 밀착 할인', '우체국 창구·모바일 즉시 발급 지원', '해외 결제 및 후불교통카드 기능']
    },
    {
      icon: '📱',
      badge: '비대면 금융',
      title: '잇다(Itda) 스마트뱅킹',
      desc: '언제 어디서나 스마트폰으로 계좌 조회, 이체, 예·적금 가입을 간편하게 처리할 수 있습니다.',
      points: ['간편인증(지문·패턴·간편비밀번호) 지원', '모바일 전용 고금리 특판 상품 가입', '타행 이체 수수료 면제 혜택']
    },
    {
      icon: '🧾',
      badge: '공공 수납',
      title: '공과금 · 국세 · 지방세 수납',
      desc: '전기·수도·가스요금부터 국세, 지방세, 범칙금까지 우체국 창구에서 편리하게 납부합니다.',
      points: ['고지서 지참 시 창구 즉시 수납', '고령층 등 디지털 취약계층 금융 접근성 보장', '지로 및 각종 공적 납부 대행']
    }
  ],
  insurance: [
    {
      icon: '🛡️',
      badge: '국가 보증',
      title: '우체국보험 (국영 보험)',
      desc: '국가가 직접 운영하고 지급을 보증하는 공익성 높은 국민 보험 서비스입니다.',
      points: ['국가 전액 지급 보증으로 높은 안정성', '합리적인 보험료와 투명한 약관 운영', '전국 우체국 어디서나 간편한 보험금 청구']
    },
    {
      icon: '🏥',
      badge: '건강 보장',
      title: '암보험 · 실손의료비보험',
      desc: '질병과 상해로 인한 의료비 부담을 덜어주는 필수 건강 보장 상품을 제공합니다.',
      points: ['고액 치료비가 드는 주요 암 집중 보장', '국민건강보험 비급여·급여 의료비 지원', '만기 환급형 및 순수 보장형 선택 가능']
    },
    {
      icon: '👴',
      badge: '노후 대비',
      title: '연금보험 · 어린이보험',
      desc: '생애 주기에 맞춰 자녀의 성장기 위험부터 은퇴 후 안정적인 노후 생활까지 대비합니다.',
      points: ['세제 적격 및 비과세 요건 충족 연금 상품', '어린이 상해·질병·치아 종합 보장', '가족 단위 맞춤형 설계 상담 제공']
    },
    {
      icon: '🤍',
      badge: '사회 공헌',
      title: '공익형 상해보험',
      desc: '장애인, 기초생활수급자 등 취약계층을 위해 우체국이 보험료를 지원하는 공익 보험입니다.',
      points: ['사회 취약계층 대상 무료 또는 저가 가입', '일상생활 중 재해·상해 위험 보장', '공공기관으로서의 사회적 가치 실현']
    }
  ],
  public: [
    {
      icon: '📞',
      badge: '통신비 절감',
      title: '우체국 알뜰폰 (MVNO)',
      desc: '중소 알뜰폰 사업자의 합리적인 요금제를 전국 우체국 창구에서 믿고 가입할 수 있습니다.',
      points: ['기존 번호 그대로 유심(USIM) 교체 개통', '월 1만 원대 이하 실속형 요금제 다수', '어르신·학생을 위한 맞춤형 요금제 안내']
    },
    {
      icon: '🏡',
      badge: '복지 연계',
      title: '복지등기 · 안부살핌 서비스',
      desc: '집배원이 복지 위기가구에 등기우편을 배달하며 생활 실태를 확인해 지자체와 연계합니다.',
      points: ['전국 촘촘한 집배 네트워크 활용', '고독사 예방 및 위기가구 조기 발굴', '지자체 복지 담당자와의 신속한 협업']
    },
    {
      icon: '📄',
      badge: '행정 편의',
      title: '민원서류 · 정부24 연계',
      desc: '일부 우체국 내 무인민원발급기 및 생활편의 창구를 통해 행정 서류 발급을 지원합니다.',
      points: ['주민등록등본 등 주요 민원서류 발급 안내', '우편을 통한 여권·운전면허증 등 배송', '국민의 행정 이동 시간 및 비용 절감']
    }
  ]
};

const BRANCHES_DATA = [
  { region: '서울', name: '서울중앙우체국', address: '서울특별시 중구 소공로 70', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '02-6450-1114' },
  { region: '서울', name: '광화문우체국', address: '서울특별시 종로구 종로 6', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '02-2021-1000' },
  { region: '부산', name: '부산우체국', address: '부산광역시 중구 중앙대로 63', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '051-249-6114' },
  { region: '대전', name: '대전둔산우체국', address: '대전광역시 서구 대덕대로 205', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '042-470-1114' },
  { region: '광주', name: '광주우체국', address: '광주광역시 동구 충장로 102', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '062-220-1114' },
  { region: '제주', name: '제주우체국', address: '제주특별자치도 제주시 중앙로 254', hours: '평일 09:00 ~ 18:00 (금융 16:30)', tel: '064-720-0114' }
];

const FAQ_DATA = [
  {
    q: '우체국 창구 영업시간은 어떻게 되나요?',
    a: '우편 창구는 평일 오전 9시부터 오후 6시까지 운영하며, 예금·보험 등 금융 창구는 평일 오전 9시부터 오후 4시 30분까지 운영합니다. (점심시간 교대 운영 지점 일부 상이)'
  },
  {
    q: '토요일에도 우체국택배나 일반우편 배달을 하나요?',
    a: '일반우편 및 등기우편은 주 5일(월~금) 배달이 원칙이며, 우체국택배는 지역 및 물량에 따라 토요일 배달이 진행됩니다. 창구 접수는 토요일에 운영하지 않습니다.'
  },
  {
    q: '우체국 예금과 보험은 왜 안전하다고 하나요?',
    a: '우체국 예금과 보험은 「우체국예금·보험에 관한 법률」에 따라 대한민국 정부가 원금과 이자, 보험금 지급을 전액 보장하기 때문에 금액 한도 없이 안전합니다.'
  },
  {
    q: '내용증명은 어떻게 발송하나요?',
    a: '동일한 내용의 문서 3부를 작성해 우체국 창구에 제출하시면 발송인, 수취인, 우체국이 각 1부씩 보관합니다. 인터넷우체국(epost.go.kr)을 통해 온라인으로도 간편하게 발송할 수 있습니다.'
  }
];

// Render Service Cards
const serviceCardsContainer = document.getElementById('serviceCardsContainer');
const tabButtons = document.querySelectorAll('.tab-btn');

function renderServices(category) {
  const items = SERVICES_DATA[category] || [];
  serviceCardsContainer.innerHTML = items.map(item => `
    <article class="service-card">
      <div>
        <div class="service-card-top">
          <span class="service-icon">${item.icon}</span>
          <span class="service-badge">${item.badge}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </div>
      <ul class="service-points">
        ${item.points.map(pt => `<li>${pt}</li>`).join('')}
      </ul>
    </article>
  `).join('');
}

function activateTab(category) {
  tabButtons.forEach(btn => {
    const isMatch = btn.dataset.tab === category;
    btn.classList.toggle('active', isMatch);
    btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
  });
  renderServices(category);
}

tabButtons.forEach(btn => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

// Header nav jump to specific tab
document.querySelectorAll('[data-tab-jump]').forEach(link => {
  link.addEventListener('click', () => {
    activateTab(link.dataset.tabJump);
  });
});

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.querySelector('.main-nav');
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
});

// Fee Calculator
const feeCalculatorForm = document.getElementById('feeCalculatorForm');
const feeResult = document.getElementById('feeResult');

function calculateFee(type, weight) {
  const w = Number(weight);
  if (type === 'standard') {
    if (w <= 25) return 430;
    if (w <= 50) return 520;
    if (w <= 200) return 790;
    return 1500;
  }
  if (type === 'registered') {
    if (w <= 25) return 2530;
    if (w <= 50) return 2620;
    if (w <= 200) return 2890;
    return 3600;
  }
  if (type === 'parcel') {
    if (w <= 1000) return 4000;
    if (w <= 3000) return 4500;
    if (w <= 5000) return 5000;
    return 6000;
  }
  if (type === 'ems') {
    if (w <= 1000) return 22500;
    if (w <= 3000) return 32000;
    if (w <= 5000) return 43000;
    return 65000;
  }
  return 430;
}

feeCalculatorForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const type = document.getElementById('mailType').value;
  const weight = document.getElementById('mailWeight').value;
  const fee = calculateFee(type, weight);
  feeResult.querySelector('.result-value').textContent = `${fee.toLocaleString('ko-KR')}원`;
});

// Tracking Demo
const trackingForm = document.getElementById('trackingForm');
const trackingInput = document.getElementById('trackingNumber');
const trackingResult = document.getElementById('trackingResult');
const sampleTrackBtn = document.getElementById('sampleTrackBtn');

sampleTrackBtn.addEventListener('click', () => {
  trackingInput.value = '1234567890123';
});

trackingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const num = trackingInput.value.trim();
  if (!/^\d{13}$/.test(num)) {
    trackingResult.innerHTML = `<p class="tracking-placeholder" style="color:#E60012;">등기번호 숫자 13자리를 정확히 입력해 주세요. (또는 '샘플 입력' 클릭)</p>`;
    return;
  }

  trackingResult.innerHTML = `
    <ul class="tracking-timeline">
      <li class="tracking-step">
        <div><strong>접수 완료</strong> · 서울중앙우체국</div>
        <span class="tracking-time">어제 14:20</span>
      </li>
      <li class="tracking-step">
        <div><strong>발송 및 집중국 이동</strong> · 동서울우편물류센터</div>
        <span class="tracking-time">어제 21:05</span>
      </li>
      <li class="tracking-step">
        <div><strong>배달 준비 중</strong> · 강남우체국 집배원 배정</div>
        <span class="tracking-time">오늘 08:30</span>
      </li>
      <li class="tracking-step done">
        <div><strong>배달 완료</strong> · 수취인 본인 전달 (${num})</div>
        <span class="tracking-time">오늘 11:15</span>
      </li>
    </ul>
  `;
});

// Branch Finder
const branchList = document.getElementById('branchList');
const regionButtons = document.querySelectorAll('.region-btn');

function renderBranches(region) {
  const filtered = region === 'all'
    ? BRANCHES_DATA
    : BRANCHES_DATA.filter(b => b.region === region);

  branchList.innerHTML = filtered.map(b => `
    <div class="branch-card">
      <span class="branch-region">${b.region}</span>
      <h3>${b.name}</h3>
      <p class="branch-meta">📍 ${b.address}</p>
      <p class="branch-meta">🕒 ${b.hours}</p>
      <p class="branch-meta">📞 ${b.tel}</p>
    </div>
  `).join('');
}

regionButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    regionButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderBranches(btn.dataset.region);
  });
});

// FAQ Accordion
const faqList = document.getElementById('faqList');
faqList.innerHTML = FAQ_DATA.map((item, idx) => `
  <div class="faq-item ${idx === 0 ? 'open' : ''}">
    <button class="faq-question" type="button">
      <span>Q. ${item.q}</span>
      <span class="faq-toggle">+</span>
    </button>
    <div class="faq-answer">${item.a}</div>
  </div>
`).join('');

faqList.addEventListener('click', (e) => {
  const btn = e.target.closest('.faq-question');
  if (!btn) return;
  btn.parentElement.classList.toggle('open');
});

// Initial render
renderServices('postal');
renderBranches('all');
