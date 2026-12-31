import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { useContent } from '../context/ContentContext'

const specialties = [
  '자동차 판금도색 및 외형복원',
  '범퍼 복원과 부분도색',
  '덴트 · 문콕 복원',
  '자차 · 대물 보험수리',
  '수입차 외형 복원',
  '휠 복원, 녹 제거, 광택 작업',
]

function About() {
  const { site } = useContent()

  return (
    <>
      <Seo
        title={`소개 | ${site.name}`}
        description={`${site.owner} 대표의 ${site.name} 소개. 용인 수지 자동차 판금도색, 외형복원, 보험수리 전문.`}
      />

      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">ABOUT</p>
          <h1>운영자 소개</h1>
          <p>네이버 블로그에서 시공 과정을 공개하며 운영해 온 용인 수지 외형복원 전문점입니다.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-photo">
            <img src="/images/profile.jpg" alt={`${site.name} 로고`} />
          </div>
          <div>
            <p className="eyebrow">YG MOTORS</p>
            <h2>{site.owner} 대표</h2>
            <p>
              {site.name} {site.owner}입니다. 자동차 판금도색, 외형복원, 보험수리 전문입니다.
              궁금한 점이 있으시면 언제든지 전화 또는 카카오톡으로 문의해 주세요.
            </p>
            <p>
              블로그에는 범퍼 긁힘, 문짝 판금, 휀다 복원, 보험 처리 후기를 꾸준히 올리고 있습니다.
              과잉 정비를 지양하고, 차량 상태에 맞는 수리 방법을 안내하는 것이 운영 원칙입니다.
            </p>
            <ul className="chip-list">
              {specialties.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">HISTORY</p>
            <h2>주요 활동</h2>
          </div>
          <div className="timeline">
            <article>
              <h3>시공 과정 공개</h3>
              <p>입고 상태, 작업 과정, 출고 결과를 블로그에 기록하며 수리 사례를 쌓아 왔습니다.</p>
            </article>
            <article>
              <h3>교환보다 복원</h3>
              <p>서비스센터에서 교환을 권한 문짝·범퍼도 실차 점검 후 복원 가능 여부를 먼저 안내합니다.</p>
            </article>
            <article>
              <h3>보험수리 상담</h3>
              <p>자차·대물 접수, 렌트와 교통비, 자기부담금처럼 차주가 궁금해하는 절차를 함께 설명합니다.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-mini">
          <div>
            <h2>연락처</h2>
            <p>{site.address}</p>
            <a href={site.phoneHref}>{site.phone}</a>
          </div>
          <div className="hero-actions">
            <a className="btn btn-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
              카톡상담
            </a>
            <a className="btn btn-naver" href={site.mapUrl} target="_blank" rel="noreferrer">
              네이버 지도
            </a>
            <a className="btn btn-dark" href={site.blogUrl} target="_blank" rel="noreferrer">
              네이버 블로그
            </a>
            <Link className="btn btn-outline" to="/contact">
              문의하기
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default About
