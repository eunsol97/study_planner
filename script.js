// AI 스터디 플래너 스크립트

const STORAGE_KEY = 'ai_study_planner_exams';

// 초기 기본 데이터 생성 함수 (현재 날짜 기준 D-14, D-32 자동 계산)
function getDefaultExams() {
  const today = new Date();

  // D-14 날짜
  const d14Date = new Date(today);
  d14Date.setDate(today.getDate() + 14);

  // D-32 날짜
  const d32Date = new Date(today);
  d32Date.setDate(today.getDate() + 32);

  return [
    {
      id: 'default-exam-1',
      title: 'ccna',
      date: formatDateToISO(d14Date),
      quote: '오늘의 작은 노력이 합격을 만듭니다.'
    },
    {
      id: 'default-exam-2',
      title: 'aws',
      date: formatDateToISO(d32Date),
      quote: '꾸준함이 비범함을 만듭니다.'
    }
  ];
}

// YYYY-MM-DD 변환 유틸리티
function formatDateToISO(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 한국어 날짜 형식 포맷 (예: 2027년 1월 12일 (화))
function formatKoreanDate(dateStr) {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  const daysOfWeek = ['일', '월', '화', '수', '목', '금', '토'];
  const weekday = daysOfWeek[date.getDay()];
  return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

// D-day 계산
function calculateDDay(dateStr) {
  if (!dateStr) return { text: 'D-0', days: 0, status: 'today' };

  const [year, month, day] = dateStr.split('-').map(Number);
  const targetMidnight = new Date(year, month - 1, day).getTime();

  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

  const diffDays = Math.round((targetMidnight - todayMidnight) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return { text: 'D-Day', days: 0, status: 'today' };
  } else if (diffDays > 0) {
    return { text: `D-${diffDays}`, days: diffDays, status: 'future' };
  } else {
    return { text: `D+${Math.abs(diffDays)}`, days: diffDays, status: 'passed' };
  }
}

// 상태 관리
let exams = [];
let timerInterval = null;

// DOM 요소 참조
const addExamForm = document.getElementById('add-exam-form');
const examTitleInput = document.getElementById('exam-title');
const examDateInput = document.getElementById('exam-date');
const examsListEl = document.getElementById('exams-list');
const emptyStateEl = document.getElementById('empty-state');
const countBadgeEl = document.getElementById('exam-count-badge');

// 모달 요소 참조
const editModal = document.getElementById('edit-modal');
const editExamForm = document.getElementById('edit-exam-form');
const editExamIdInput = document.getElementById('edit-exam-id');
const editExamTitleInput = document.getElementById('edit-exam-title');
const editExamDateInput = document.getElementById('edit-exam-date');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalCancelBtn = document.getElementById('modal-cancel-btn');

// 토스트 메시지
const toastEl = document.getElementById('toast');
let toastTimeout = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2600);
}

// LocalStorage 로드 및 저장
function loadExams() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      exams = JSON.parse(saved);
    } catch (e) {
      console.error('Failed to parse exams from localStorage', e);
      exams = getDefaultExams();
    }
  } else {
    exams = getDefaultExams();
    saveExams();
  }
}

function saveExams() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(exams));
}

// 목록 렌더링
function renderExams() {
  countBadgeEl.textContent = `${exams.length}개`;

  if (exams.length === 0) {
    examsListEl.innerHTML = '';
    emptyStateEl.classList.remove('hidden');
    stopTimer();
    return;
  }

  emptyStateEl.classList.add('hidden');
  examsListEl.innerHTML = '';

  exams.forEach((exam, index) => {
    const isFirstCard = index === 0;
    const dDayInfo = calculateDDay(exam.date);
    const formattedDate = formatKoreanDate(exam.date);

    const card = document.createElement('article');
    card.className = 'card exam-card';
    card.dataset.id = exam.id;

    let badgeClass = 'd-day-badge';
    if (dDayInfo.status === 'today') badgeClass += ' d-day-today';
    else if (dDayInfo.status === 'passed') badgeClass += ' d-day-passed';

    let timerHtml = '';
    if (isFirstCard) {
      timerHtml = `
        <div class="countdown-box-wrapper" id="first-card-countdown" data-date="${exam.date}">
          <div class="countdown-label-row">
            <span class="countdown-label">
              <span class="pulse-dot"></span>
              실시간 시험 카운트다운
            </span>
          </div>
          <div class="countdown-grid">
            <div class="timer-slot">
              <span class="timer-value" id="hours-val">--</span>
              <span class="timer-unit">시간</span>
            </div>
            <div class="timer-slot">
              <span class="timer-value" id="minutes-val">--</span>
              <span class="timer-unit">분</span>
            </div>
            <div class="timer-slot">
              <span class="timer-value" id="seconds-val">--</span>
              <span class="timer-unit">초</span>
            </div>
          </div>
        </div>
      `;
    }

    const quoteHtml = `
      <div class="cheer-quote-box">
        <span class="quote-icon">“</span>
        <span class="cheer-text">${exam.quote || '오늘의 작은 노력이 합격을 만듭니다.'}</span>
      </div>
    `;

    card.innerHTML = `
      <div class="card-top-line"></div>
      <div class="exam-card-inner">
        <div class="exam-main-info">
          <div class="exam-meta-left">
            <h3 class="exam-title-text">${escapeHtml(exam.title)}</h3>
            <div class="exam-date-text">
              <svg class="exam-date-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>${formattedDate}</span>
            </div>
          </div>

          <div class="exam-meta-right">
            <div class="exam-actions">
              <button type="button" class="action-btn action-edit" onclick="handleEditClick('${exam.id}')">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
                수정
              </button>
              <button type="button" class="action-btn action-delete" onclick="handleDeleteClick('${exam.id}')">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
                삭제
              </button>
            </div>
            <div class="${badgeClass}">${dDayInfo.text}</div>
          </div>
        </div>

        ${timerHtml}
        ${quoteHtml}
      </div>
    `;

    examsListEl.appendChild(card);
  });

  startTimer();
}

// 실시간 카운트다운 타이머 처리
function updateCountdown() {
  const countdownEl = document.getElementById('first-card-countdown');
  if (!countdownEl) return;

  const dateStr = countdownEl.dataset.date;
  if (!dateStr) return;

  const [year, month, day] = dateStr.split('-').map(Number);
  // 시험 당일 00:00:00 기준 카운트다운
  const targetTime = new Date(year, month - 1, day, 0, 0, 0).getTime();
  const now = Date.now();
  const diff = targetTime - now;

  const hoursEl = document.getElementById('hours-val');
  const minutesEl = document.getElementById('minutes-val');
  const secondsEl = document.getElementById('seconds-val');

  if (!hoursEl || !minutesEl || !secondsEl) return;

  if (diff <= 0) {
    // 시험 당일이거나 이미 지난 경우
    const endOfDay = new Date(year, month - 1, day, 23, 59, 59).getTime();
    const todayDiff = endOfDay - now;
    if (todayDiff > 0) {
      // 당일 시험 진행 중
      const totalSec = Math.floor(todayDiff / 1000);
      const hours = Math.floor(totalSec / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    } else {
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
    }
  } else {
    const totalSec = Math.floor(diff / 1000);
    const hours = Math.floor(totalSec / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;

    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }
}

function startTimer() {
  stopTimer();
  updateCountdown();
  timerInterval = setInterval(updateCountdown, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

// HTML 이스케이프 유틸
function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&
