import confetti from 'canvas-confetti';

const surveyData = [
  {
    section: '1. 기업 정보', questions: [
      { title: '회사명', type: 'text', required: true, key: 'company_name' },
      { title: '홈페이지', type: 'text', required: false, key: 'homepage' },
      { title: '전화번호', type: 'tel', required: true, key: 'phone' },
      { title: '주소', type: 'text', required: true, key: 'address' },
      { title: '사업자등록번호', type: 'text', required: true, key: 'biz_number' },
      { title: '대표이사', type: 'text', required: true, key: 'ceo_name' },
      { title: '담당자 성함', type: 'text', required: true, key: 'm_name' },
      { title: '담당자 이메일', type: 'email', required: true, key: 'm_email' }
    ]
  },
  {
    section: '2. 트래픽 정보', questions: [
      { title: '보유 매체 리스트', type: 'textarea', required: true, key: 'media_list' },
      { title: '쿠키 싱크 서버 지원 여부', type: 'select', options: ['예', '아니오'], required: true, key: 'cookie_sync' },
      { title: 'GEO 비율 (ex. KOR 50%)', type: 'text', required: true, key: 'geo_ratio' },
      { title: '광고 포맷 비율', type: 'text', required: true, key: 'format_ratio' },
      { title: '일 평균 광고 요청수', type: 'text', required: true, key: 'avg_requests' }
    ]
  },
  {
    section: '3. 기술 사양', questions: [
      { title: '연동 방식 (ex. RTB, API)', type: 'text', required: true, key: 'integration_method' },
      { title: 'Open RTB 버전', type: 'text', required: true, key: 'rtb_version' },
      { title: '사용 서버 및 위치', type: 'text', required: true, key: 'server_info' },
      { title: '노출 인정 기준', type: 'textarea', required: true, key: 'imp_criteria' }
    ]
  },
  {
    section: '4. 거래 정보', questions: [
      { title: '개인정보보호 기준', type: 'text', required: true, key: 'privacy_policy' },
      { title: '경매 방식 (1st/2nd Price)', type: 'text', required: true, key: 'auction_type' },
      { title: 'PMP 지원 여부', type: 'select', options: ['예', '아니오'], required: true, key: 'pmp_support' },
      { title: '로고 활용 동의', type: 'select', options: ['예', '아니오'], required: true, key: 'logo_consent' }
    ]
  },
  {
    section: '5. 정산 정보', questions: [
      { title: '정산 담당자 성함', type: 'text', required: true, key: 'billing_name' },
      { title: '정산 담당자 이메일', type: 'email', required: true, key: 'billing_email' },
      { title: '여신일 기준 (ex. 30일)', type: 'text', required: true, key: 'payment_terms' },
      { title: '정산 통화', type: 'text', required: true, key: 'billing_currency' }
    ]
  },
  {
    section: '6. 파트너 제휴', questions: [
      { title: '현재 거래 중인 파트너사', type: 'textarea', required: false, key: 'reference_partner_name' }
    ]
  }
];

let currentStep = 0;
let responses = {};

const appContainer = document.getElementById('app');

function renderSurvey() {
  const step = surveyData[currentStep];
  const isLastStep = currentStep === surveyData.length - 1;

  let html = `
    <header class="dashboard-header">
      <div class="brand">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
        EXELBID DASHBOARD
      </div>
      <div class="step-indicator">
        ${surveyData.map((_, i) => `<div class="step-dot ${i === currentStep ? 'active' : ''} ${i < currentStep ? 'completed' : ''}"></div>`).join('')}
      </div>
    </header>

    <main class="main-content">
      <div class="survey-wrapper">
        <div class="step-card">
          <div class="step-header">
            <span class="step-number">STEP 0${currentStep + 1}</span>
            <h1 class="step-title">${step.section}</h1>
          </div>
          
          <form id="step-form">
            <div class="questions-grid">
              ${step.questions.map((q, idx) => renderQuestion(q, idx)).join('')}
            </div>
            
            <div class="nav-buttons">
              <button type="button" id="prev-btn" class="btn btn-secondary" ${currentStep === 0 ? 'disabled' : ''}>
                이전 단계
              </button>
              <button type="submit" class="btn btn-primary">
                ${isLastStep ? '최종 제출하기' : '다음 단계로'}
                ${isLastStep ? '' : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>'}
              </button>
            </div>
          </form>
          
          <div style="text-align: center; margin-top: 2rem;">
            <button id="view-results" class="text-link" style="font-size: 0.9rem;">과거 제출 내역 보기</button>
          </div>
        </div>
      </div>
    </main>
  `;

  appContainer.innerHTML = html;
  attachEvents();
}

function renderQuestion(q, idx) {
  const value = responses[q.key] || '';

  return `
    <div class="question-item">
      <div class="question-header-area">
        <label class="question-label">${q.title}${q.required ? ' <span style="color:var(--primary);">*</span>' : ''}</label>
        ${q.sub ? `<span class="question-sub">${q.sub}</span>` : ''}
      </div>
      <div class="answer-input-area">
        ${q.type === 'select' ? `
          <select class="input-field" name="${q.key}" ${q.required ? 'required' : ''}>
            <option value="">선택해주세요</option>
            ${q.options.map(opt => `<option value="${opt}" ${value === opt ? 'selected' : ''}>${opt}</option>`).join('')}
          </select>
        ` : q.type === 'textarea' ? `
          <textarea class="input-field" name="${q.key}" placeholder="답변을 입력해주세요" ${q.required ? 'required' : ''}>${value}</textarea>
        ` : `
          <input type="${q.type}" class="input-field" name="${q.key}" value="${value}" placeholder="답변을 입력해주세요" ${q.required ? 'required' : ''}>
        `}
      </div>
    </div>
  `;
}

function attachEvents() {
  const form = document.getElementById('step-form');
  const prevBtn = document.getElementById('prev-btn');
  const viewResultsBtn = document.getElementById('view-results');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    formData.forEach((value, key) => responses[key] = value);

    if (currentStep < surveyData.length - 1) {
      currentStep++;
      renderSurvey();
    } else {
      finalizeSubmission();
    }
  });

  prevBtn?.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      renderSurvey();
    }
  });

  viewResultsBtn?.addEventListener('click', () => {
    renderResults();
  });
}

function finalizeSubmission() {
  const data = {
    ...responses,
    timestamp: new Date().toLocaleString()
  };
  const existing = JSON.parse(localStorage.getItem('survey_results') || '[]');
  existing.push(data);
  localStorage.setItem('survey_results', JSON.stringify(existing));

  confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#2563eb', '#60a5fa', '#93c5fd'] });

  appContainer.innerHTML = `
    <main class="main-content">
      <div class="survey-wrapper">
        <div class="step-card success-view">
          <div class="success-icon">✓</div>
          <h1 style="font-size: 2.5rem; font-weight: 800; margin-bottom: 1rem; color: var(--foreground);">제출 완료!</h1>
          <p style="color: var(--muted-foreground); font-size: 1.1rem; margin-bottom: 3.5rem;">성공적으로 파트너 데이터가 저장되었습니다.</p>
          <div style="display: flex; gap: 1rem; justify-content: center;">
            <button onclick="location.reload()" class="btn btn-primary" style="flex: 0 1 auto; padding: 1rem 2.5rem;">새로운 설문 작성</button>
            <button id="view-results-final" class="btn btn-secondary" style="flex: 0 1 auto; padding: 1rem 2.5rem;">결과 확인하기</button>
          </div>
        </div>
      </div>
    </main>
  `;
  document.getElementById('view-results-final').addEventListener('click', renderResults);
}

function renderResults() {
  const results = JSON.parse(localStorage.getItem('survey_results') || '[]');

  appContainer.innerHTML = `
    <header class="dashboard-header">
      <div class="brand">EXELBID DASHBOARD</div>
      <button onclick="location.reload()" class="btn btn-secondary" style="padding: 0.5rem 1rem;">돌아가기</button>
    </header>
    <main class="main-content" style="align-items: flex-start; padding-top: 2rem;">
      <div class="survey-wrapper" style="max-width: 1000px;">
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 1.5rem;">과거 제출 내역</h1>
        
        <div class="results-table-container">
          <table class="results-table">
            <thead>
              <tr>
                <th style="width: 25%">제출 일시</th>
                <th style="width: 30%">회사명</th>
                <th style="width: 30%">담당자</th>
                <th style="width: 15%; text-align: center;">상세 정보</th>
              </tr>
            </thead>
            <tbody>
              ${results.length ? results.map((res, i) => `
                <tr style="transition: background 0.2s; cursor: default;">
                  <td style="color: var(--muted-foreground);">${res.timestamp}</td>
                  <td style="font-weight: 700;">${res.company_name || '-'}</td>
                  <td>${res.m_name || '-'}</td>
                  <td style="text-align: center;"><button onclick='alert(JSON.stringify(JSON.parse(localStorage.getItem("survey_results"))[${i}], null, 2))' class="text-link">모두 보기</button></td>
                </tr>
              `).join('') : '<tr><td colspan="4" style="text-align:center; padding: 4rem; color: var(--muted-foreground);">등록된 기록이 없습니다.</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  `;
}

window.addEventListener('load', renderSurvey);
