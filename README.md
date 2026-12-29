# study_planner
남은 기간 체크를 도와주는 도구 / D-day check tool

/* 전역 스타일 및 변수 정의 */
:root {
  --primary: #7c3aed;
  --primary-hover: #6d28d9;
  --primary-light: #ede9fe;
  --gradient-main: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #d946ef 100%);
  --gradient-accent: linear-gradient(90deg, #6366f1, #a855f7, #ec4899);
  --gradient-subtle: linear-gradient(180deg, #ffffff 0%, #fdfdfd 100%);
  
  --bg-main: #f8fafc;
  --card-bg: #ffffff;
  --card-border: #e2e8f0;
  --card-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);
  --card-shadow-hover: 0 20px 30px -10px rgba(99, 102, 241, 0.14), 0 10px 15px -5px rgba(0, 0, 0, 0.06);

  --text-main: #1e293b;
  --text-muted: #64748b;
  --text-light: #94a3b8;

  --danger: #ef4444;
  --danger-light: #fee2e2;

  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-full: 9999px;
  
  --font-family: 'Pretendard', 'Noto Sans KR', -apple-system, BlinkMacSystemFont, system-ui, Roboto, sans-serif;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family);
  background-color: var(--bg-main);
  color: var(--text-main);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 16px 80px;
  line-height: 1.5;
  position: relative;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}

/* 은은한 배경 데코레이션 */
.background-decor {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}

.blob {
  position: absolute;
  filter: blur(80px);
  opacity: 0.45;
  border-radius: 50%;
}

.blob-1 {
  top: -100px;
  left: 50%;
  transform: translateX(-60%);
  width: 480px;
  height: 380px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, rgba(99, 102, 241, 0.15) 70%, transparent 100%);
}

.blob-2 {
  top: 350px;
  right: -50px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(217, 70, 239, 0.2) 0%, rgba(139, 92, 246, 0.08) 70%, transparent 100%);
}

/* 메인 컨테이너 */
.app-container {
  width: 100%;
  max-width: 700px;
  margin: 0 auto;
}

/* 상단 헤더 */
.app-header {
  text-align: center;
  margin-bottom: 32px;
}

.header-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  background: var(--gradient-main);
  border-radius: var(--radius-md);
  color: #ffffff;
  box-shadow: 0 10px 20px -5px rgba(124, 58, 237, 0.4);
  margin-bottom: 16px;
  transition: transform 0.25s ease;
}

.header-icon-wrapper:hover {
  transform: scale(1.06) rotate(3deg);
}

.header-icon {
  width: 30px;
  height: 30px;
}

.header-title {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 8px;
}

.header-subtitle {
  font-size: 1.05rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* 공통 카드 스타일 */
.card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--card-shadow);
  padding: 24px;
  position: relative;
  transition: box-shadow 0.25s ease, transform 0.25s ease, border-color 0.25s ease;
}

/* 새 시험 추가 카드 */
.add-card {
  margin-bottom: 36px;
  border-top: 4px solid #8b5cf6;
}

.card-header-simple {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.card-header-simple h2 {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-main);
}

.section-icon {
  width: 22px;
  height: 22px;
  color: var(--primary);
}

/* 폼 스타일 */
.exam-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

@media (max-width: 580px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.input-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-muted);
}

.input-group input {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid var(--card-border);
  border-radius: var(--radius-sm);
  font-size: 0.95rem;
  font-family: inherit;
  color: var(--text-main);
  background-color: #fcfcfd;
  transition: all 0.2s ease;
}

.input-group input:focus {
  outline: none;
  border-color: var(--primary);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.15);
}

.input-group input.input-error {
  border-color: var(--danger);
  background-color: #fef2f2;
}

/* 버튼 컴포넌트 */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  padding: 12px 20px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-primary {
  background: var(--gradient-main);
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.35);
}

.btn-primary:hover {
  opacity: 0.94;
  box-shadow: 0 6px 18px rgba(124, 58, 237, 0.45);
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(0);
}

.btn-secondary {
  background: #f1f5f9;
  color: var(--text-muted);
}

.btn-secondary:hover {
  background: #e2e8f0;
  color: var(--text-main);
}

/* 등록된 시험 목록 헤더 */
.exams-section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
  padding: 0 4px;
}

.title-with-badge {
  display: flex;
  align-items: center;
  gap: 10px;
}

.title-with-badge h2 {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-main);
}

.count-badge {
  background-color: var(--primary-light);
  color: var(--primary);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 3px 12px;
  border-radius: var(--radius-full);
}

/* 시험 목록 카드 그리드 */
.exams-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* 개별 시험 카드 */
.exam-card {
  padding: 0;
  overflow: hidden;
  border: 1px solid var(--card-border);
}

.exam-card:hover {
  box-shadow: var(--card-shadow-hover);
  border-color: #cbd5e1;
}

/* 카드 상단 포인트 라인 */
.card-top-line {
  height: 5px;
  width: 100%;
  background: var(--gradient-accent);
}

.exam-card-inner {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

/* 시험 헤더 (이름, 날짜, 액션 버튼, D-day) */
.exam-main-info {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.exam-meta-left {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.exam-title-text {
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-main);
  word-break: break-word;
}

.exam-date-text {
  font-size: 0.95rem;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}

.exam-date-icon {
  width: 16px;
  height: 16px;
  color: var(--text-light);
}

/* 우측 D-day 및 관리 액션 */
.exam-meta-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
}

.exam-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.action-btn {
  background: transparent;
  border: none;
  font-size: 0.85rem;
  font-weight: 500;
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.15s ease;
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.action-edit {
  color: var(--text-muted);
}

.action-edit:hover {
  background-color: #f1f5f9;
  color: var(--primary);
}

.action-delete {
  color: var(--text-light);
}

.action-delete:hover {
  background-color: var(--danger-light);
  color: var(--danger);
}

.d-day-badge {
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.1;
  text-align: right;
}

.d-day-badge.d-day-today {
  color: #ec4899;
  -webkit-text-fill-color: #ec4899;
  animation: pulse-badge 1.8s infinite;
}

.d-day-badge.d-day-passed {
  color: var(--text-light);
  -webkit-text-fill-color: var(--text-light);
}

@keyframes pulse-badge {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.85; transform: scale(1.05); }
}

/* 실시간 3칸 타이머 박스 */
.countdown-box-wrapper {
  background: #f8fafc;
  border: 1px solid #edf2f7;
  border-radius: var(--radius-md);
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.countdown-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.countdown-label {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  display: flex;
  align-items: center;
  gap: 6px;
}

.pulse-dot {
  width: 8px;
  height: 8px;
  background-color: #10b981;
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0% { transform: scale(0.9); opacity: 0.7; }
  50% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(0.9); opacity: 0.7; }
}

.countdown-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.timer-slot {
  background: #ffffff;
  border: 1px solid var(--card-border);
  border-radius: var(--radius-sm);
  padding: 10px 6px;
  text-align: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.02);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.timer-value {
  font-size: 1.6rem;
  font-weight: 800;
  color: var(--text-main);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}

.timer-unit {
  font-size: 0.75rem;
  color: var(--text-muted);
  font-weight: 600;
  margin-top: 2px;
}

/* 응원 문구 영역 */
.cheer-quote-box {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #fbf7ff;
  border: 1px dashed #e9d5ff;
  border-radius: var(--radius-md);
  padding: 12px 16px;
  color: #6b21a8;
  font-size: 0.9rem;
  font-weight: 500;
}

.quote-icon {
  font-size: 1.1rem;
  flex-shrink: 0;
}

.cheer-text {
  line-height: 1.4;
}

/* 비어있는 상태 표시 */
.empty-state {
  text-align: center;
  padding: 50px 20px;
  background: #ffffff;
  border: 2px dashed var(--card-border);
  border-radius: var(--radius-lg);
  color: var(--text-light);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.empty-state p {
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-muted);
}

.empty-state span {
  font-size: 0.9rem;
}

/* 모달 레이어 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(15, 23, 42, 0.45);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 16px;
  z-index: 1000;
  opacity: 1;
  transition: opacity 0.2s ease;
}

.modal-content {
  width: 100%;
  max-width: 440px;
  animation: modalSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes modalSlideUp {
  from {
    transform: translateY(20px) scale(0.97);
    opacity: 0;
  }
  to {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-header h3 {
  font-size: 1.25rem;
  font-weight: 700;
}

.close-btn {
  background: none;
  border: none;
  color: var(--text-light);
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s;
}

.close-btn:hover {
  color: var(--text-main);
  background-color: #f1f5f9;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 8px;
}

/* 토스트 메시지 알림 */
.toast {
  position: fixed;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  background: #1e293b;
  color: #ffffff;
  padding: 12px 24px;
  border-radius: var(--radius-full);
  font-size: 0.92rem;
  font-weight: 500;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  z-index: 2000;
  display: flex;
  align-items: center;
  gap: 8px;
  animation: toastFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes toastFadeIn {
  from {
    transform: translate(-50%, 20px);
    opacity: 0;
  }
  to {
    transform: translate(-50%, 0);
    opacity: 1;
  }
}

.hidden {
  display: none !important;
}

/* 모바일 친화적 조정 */
@media (max-width: 480px) {
  body {
    padding: 24px 12px 60px;
  }

  .header-title {
    font-size: 1.65rem;
  }

  .exam-card-inner {
    padding: 18px;
  }

  .d-day-badge {
    font-size: 1.6rem;
  }

  .exam-title-text {
    font-size: 1.15rem;
  }

  .timer-value {
    font-size: 1.35rem;
  }

  .timer-slot {
    padding: 8px 4px;
  }
}
