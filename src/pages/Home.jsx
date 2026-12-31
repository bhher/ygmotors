import { createElement } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, Camera, Car, Paintbrush, ScanSearch, Wrench, Award, BadgeCheck, ChevronDown, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react'
import HeroSlider from '../components/HeroSlider'
import Seo from '../components/Seo'
import PostCard from '../components/PostCard'
import PhotoGuide from '../components/PhotoGuide'
import { faqs, repairSteps } from '../data/guide'
import { useContent } from '../context/ContentContext'

const services = [
  {
    title: '판금도색',
    text: '찌그러짐과 도장 손상을 함께 보고, 교환보다 복원이 가능한지 먼저 판단합니다.',
  },
  {
    title: '범퍼 복원',
    text: '긁힘, 페인트 벗겨짐, 부분도색과 탈착 도색을 손상 범위에 맞춰 진행합니다.',
  },
  {
    title: '덴트 · 문콕',
    text: '도장 손상 여부와 눌린 위치를 확인해 도색 없이 복원할 수 있는지 살펴봅니다.',
  },
  {
    title: '보험수리',
    text: '자차·대물 보험 접수 후 수리 절차와 렌트, 교통비 안내까지 함께 도와드립니다.',
  },
]

const stepIcons = {
  '01': Camera,
  '02': CalendarCheck,
  '03': ScanSearch,
  '04': Wrench,
  '05': Paintbrush,
  '06': Car,
}

const trustItems = [
  { key: 'trustCareer', Icon: Award },
  { key: 'trustInsurance', Icon: ShieldCheck },
  { key: 'trustWarranty', Icon: BadgeCheck },
  { key: 'trustSameDay', Icon: Clock },
]

function Home() {
  const { posts, site } = useContent()
  const latest = posts.slice(0, 6)
  const popular = posts.filter((post) => post.popular).slice(0, 3)

  return (
    <>
      <Seo
        title={`${site.name} | 용인 수지 자동차 외형복원`}
        description={site.description}
      />

      <HeroSlider site={site} />

      <section className="trust-bar" aria-label="YG모터스 핵심 안내">
        <ul className="container trust-grid">
          {trustItems
            .filter((item) => site[item.key])
            .map(({ key, Icon }) => (
              <li key={key}>
                <Icon size={26} aria-hidden="true" />
                <div>
                  <strong>{site[key]}</strong>
                  <span>{site[`${key}Text`]}</span>
                </div>
              </li>
            ))}
        </ul>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">SERVICES</p>
            <h2>어떤 수리가 필요할까요?</h2>
            <p>같은 긁힘처럼 보여도 손상 깊이에 따라 작업이 달라집니다. 사진으로 먼저 상담해 주세요.</p>
          </div>
          <div className="service-grid">
            {services.map((item) => (
              <article key={item.title} className="service-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head row">
            <div>
              <p className="eyebrow">WORKS</p>
              <h2>최신 시공사례</h2>
              <p>수리 전후를 비교해 보세요. 기간과 비용은 참고용이며 실제 견적은 상담 후 안내합니다.</p>
            </div>
            <Link to="/posts" className="text-link">
              전체 보기 <ArrowRight size={16} />
            </Link>
          </div>
          <div className="post-grid">
            {latest.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">PROCESS</p>
            <h2>상담부터 출고까지 6단계</h2>
          </div>
          <ol className="process-grid">
            {repairSteps.map((item) => (
              <li key={item.step}>
                <span>{item.step}</span>
                <h3>
                  {stepIcons[item.step] &&
                    createElement(stepIcons[item.step], { size: 22, strokeWidth: 1.75, 'aria-hidden': true })}
                  {item.title}
                </h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>

          <div className="guide-block" id="photo-guide">
            <div className="section-head row">
              <div>
                <p className="eyebrow">PHOTO GUIDE</p>
                <h2>상담 사진 찍는 법</h2>
                <p>이렇게 세 장을 찍어 보내주시면 더 정확하게 상담해 드릴 수 있습니다.</p>
              </div>
              <Link to="/contact#inquiry" className="btn btn-dark">
                사진 첨부해 문의하기 <ArrowRight size={16} />
              </Link>
            </div>
            <PhotoGuide />
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">POPULAR</p>
            <h2>많이 찾는 콘텐츠</h2>
          </div>
          <div className="post-grid">
            {popular.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container faq-layout">
          <div className="section-head">
            <p className="eyebrow">FAQ</p>
            <h2>자주 묻는 질문</h2>
            <p>찾는 답이 없다면 편하게 물어보세요.</p>
            <a className="btn btn-outline" href={site.phoneHref}>
              <Phone size={16} aria-hidden="true" />
              전화로 물어보기
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <details key={item.question} open={index === 0}>
                <summary>
                  <span aria-hidden="true">Q</span>
                  {item.question}
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="location-band" aria-label="오시는 길">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">LOCATION</p>
            <h2>오시는 길</h2>
            <p>{site.address}</p>
          </div>
          <a className="btn btn-naver" href={site.mapUrl} target="_blank" rel="noreferrer">
            <MapPin size={18} aria-hidden="true" />
            네이버 지도에서 보기
          </a>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>내 차도 복원할 수 있을까요?</h2>
            <p>손상 사진과 차종을 알려주시면 필요한 작업과 예상 견적을 상담해 드립니다.</p>
          </div>
          <div className="hero-actions">
            <a className="btn btn-light" href={site.phoneHref}>
              {site.phone} 전화하기
            </a>
            <a className="btn btn-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
              카톡상담
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
