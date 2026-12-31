export const site = {
  name: 'YG모터스',
  nameEn: 'YG MOTORS',
  tagline: '자동차 외형복원 전문',
  owner: '김준수',
  phone: '010-9870-4440',
  phoneHref: 'tel:01098704440',
  kakaoUrl: 'https://open.kakao.com/o/sV9x9yZe',
  address: '경기도 용인시 수지구 풍덕천로172번길 9-10 1층 YG모터스',
  addressShort: '용인시 수지구 풍덕천동 69-53',
  blogUrl: 'https://blog.naver.com/apm9952',
  mapUrl: 'https://map.naver.com/p/entry/place/37180001',
  hoursNote: '궁금한 점은 전화 또는 카카오톡으로 문의해 주세요. 블로그 안내 기준 24시간 문의가 가능합니다.',
  description:
    '용인 수지 자동차 외형복원 전문점 YG모터스. 판금도색, 범퍼 복원, 덴트, 보험수리를 차량 상태에 맞춰 진행합니다.',
  trustCareer: '10년 이상 경력',
  trustCareerText: '자동차 외형복원 현장 경험',
  trustInsurance: '보험수리 원스톱',
  trustInsuranceText: '자차 · 대물, 접수부터 청구까지',
  trustWarranty: '도색 품질 보장',
  trustWarrantyText: '정식 허가 열처리 부스 시공',
  trustSameDay: '당일 출고 가능',
  trustSameDayText: '경미한 부분도색, 평일 오전 입고 시',
}

const legacyMapUrl =
  'https://map.naver.com/p/search/%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%9A%A9%EC%9D%B8%EC%8B%9C%20%EC%88%98%EC%A7%80%EA%B5%AC%20%ED%92%8D%EB%8D%95%EC%B2%9C%EB%A1%9C172%EB%B2%88%EA%B8%B8%209-10'

export function mergeSite(saved) {
  const merged = { ...site, ...saved }
  if (!merged.mapUrl || merged.mapUrl === legacyMapUrl) merged.mapUrl = site.mapUrl
  return merged
}
