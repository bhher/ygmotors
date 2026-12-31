// 시공사례별 짧은 제목, 소요 기간, 비용 범위.
// 원문에 수치가 없는 사례는 YG모터스가 공개한 가격표와 블로그의 유사 작업 기준을 참고값으로 넣었습니다.

const REF_DOMESTIC = '1판 도색 25~40만 원'
const REF_PANEL = '1판 판금도색 35~55만 원'
const REF_BUMPER_DAYS = '1~2일'
const REF_PANEL_DAYS = '2~3일'

const NOTE_POST = '블로그 원문에 소개된 일반적인 비용 기준입니다.'
const NOTE_REF = '기간과 비용은 YG모터스 공개 가격표와 비슷한 작업 사례를 바탕으로 한 참고값입니다.'
const NOTE_MIXED = '비용은 블로그 원문 기준이고, 기간은 비슷한 작업 사례를 바탕으로 한 참고값입니다.'
const NOTE_MULTI = '여러 부위를 함께 수리한 사례입니다. 비용은 1판 기준 참고값이며 총비용은 작업 범위에 따라 달라집니다.'

export const caseDetails = {
  'gv70-bumper-spot-paint': {
    title: 'GV70 앞범퍼 부분도색',
    duration: '당일 (약 6시간)',
    costRange: '교환 비용의 절반 이하',
    estimateNote: '원문 기준 GV70 범퍼 교환은 60만 원 선부터 시작합니다. 기간은 비슷한 부분도색 사례의 참고값입니다.',
  },
  'audi-a6-rear-bumper': {
    title: '아우디 A6 뒷범퍼 도색',
    duration: REF_BUMPER_DAYS,
    costRange: '35~70만 원',
    estimateNote: `${NOTE_MIXED} 이 차량은 대물보험으로 처리했습니다.`,
  },
  'k8-rear-door': {
    title: 'K8 뒷문 긁힘 판금도색',
    duration: '2~3일',
    costRange: '25~40만 원',
    estimateNote: `${NOTE_POST} 보험수리 기준으로는 50~80만 원 이상이며, 이 차량은 대물보험으로 처리했습니다.`,
  },
  'k3-rear-bumper-paint': {
    title: 'K3 뒷범퍼 복원',
    duration: REF_BUMPER_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: `${NOTE_REF} 브래킷 등 부품 교체 비용은 별도입니다.`,
  },
  'k7-front-bumper': {
    title: 'K7 앞범퍼 · 헤드라이트 복원',
    duration: REF_PANEL_DAYS,
    costRange: '범퍼 25~40만 원',
    estimateNote: `${NOTE_MIXED} 화이트 펄 색상과 헤드라이트 복원 비용은 별도이며, 이 차량은 대물보험으로 처리했습니다.`,
  },
  'grandeur-hg-rust': {
    title: '그랜저 HG 녹 제거 · 외형복원',
    duration: REF_PANEL_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: NOTE_MULTI,
  },
  'gv60-rear-fender': {
    title: 'GV60 뒷휀다 찌그러짐 복원',
    duration: REF_PANEL_DAYS,
    costRange: REF_PANEL,
    estimateNote: NOTE_REF,
  },
  'camry-panel-paint': {
    title: '캠리 측면 판금도색 · 녹 제거',
    duration: REF_PANEL_DAYS,
    costRange: '1판 도색 35~80만 원',
    estimateNote: `${NOTE_MULTI} 판금 공임은 별도이며, 이 차량은 자차보험으로 처리했습니다.`,
  },
  'grandeur-curb-bumper': {
    title: '그랜저 앞범퍼 긁힘 복원',
    duration: REF_BUMPER_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: NOTE_REF,
  },
  'soul-front-door': {
    title: '쏘울 앞문 판금도색',
    duration: REF_PANEL_DAYS,
    costRange: REF_PANEL,
    estimateNote: NOTE_REF,
  },
  'tesla-model3-quarter': {
    title: '테슬라 모델3 뒷휀다 판금도색',
    duration: REF_PANEL_DAYS,
    costRange: '1판 도색 35~80만 원',
    estimateNote: `${NOTE_REF} 판금 공임(5~35만 원)은 별도이며, 이 차량은 자차보험으로 처리했습니다.`,
  },
  'g80-bumper-scratch': {
    title: 'G80 범퍼 스크래치 복원',
    duration: REF_BUMPER_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: NOTE_REF,
  },
  'bmw-5-parking': {
    title: 'BMW 5시리즈 앞범퍼 · 휠 복원',
    duration: '2박 3일',
    costRange: '범퍼 35~55만 원',
    estimateNote: `${NOTE_POST} 휠 1짝 도색은 15~25만 원 선이며, 이 차량은 대물보험으로 처리했습니다.`,
  },
  'gv70-door-repair': {
    title: 'GV70 문짝 찌그러짐 복원',
    duration: REF_PANEL_DAYS,
    costRange: REF_PANEL,
    estimateNote: NOTE_REF,
  },
  'g70-hit-and-run': {
    title: 'G70 앞범퍼 보험수리',
    duration: REF_BUMPER_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: `${NOTE_REF} 이 차량은 보험으로 처리했습니다.`,
  },
  'audi-a6-spot-paint': {
    title: '아우디 A6 뒷범퍼 부분도색',
    duration: '당일 (약 6시간)',
    costRange: '35~40만 원',
    estimateNote: '아우디 범퍼 부분도색 등 비슷한 작업 사례를 바탕으로 한 참고값입니다.',
  },
  'gv80-door-ding': {
    title: 'GV80 범퍼 기스 · 문콕 복원',
    duration: REF_PANEL_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: `${NOTE_MULTI} 덴트 복원은 5~25만 원 선입니다.`,
  },
  'kia-ev-scratch': {
    title: '기아 EV 범퍼 흠집 복원',
    duration: REF_BUMPER_DAYS,
    costRange: REF_DOMESTIC,
    estimateNote: NOTE_REF,
  },
}
