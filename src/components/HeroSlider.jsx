import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Pause, Phone, Play } from 'lucide-react'

// 사진 출처: Unsplash (무료 라이선스)
const slides = [
  {
    image: '/images/hero/slide-1.jpg',
    position: '45% 50%',
    title: ['교환보다 복원,', '본래의 컨디션으로'],
    text: '판금도색 · 범퍼복원 · 덴트 · 보험수리',
  },
  {
    image: '/images/hero/slide-2.jpg',
    position: '35% 55%',
    title: ['사진 한 장으로', '견적 상담'],
    text: '카카오톡으로 손상 부위 보내주세요',
  },
  {
    image: '/images/hero/slide-3.jpg',
    position: '45% 55%',
    title: ['보험수리부터', '당일 출고까지'],
    text: '용인 수지 자동차 외형복원 YG MOTORS',
  },
]

const INTERVAL = 5000

function HeroSlider({ site }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef(null)

  useEffect(() => {
    if (paused) return undefined
    const timer = setTimeout(() => setActive((index) => (index + 1) % slides.length), INTERVAL)
    return () => clearTimeout(timer)
  }, [active, paused])

  const handleTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy)) return
    setActive((index) => (index + (dx < 0 ? 1 : -1) + slides.length) % slides.length)
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label={`${site.name} 소개`}
      onTouchStart={(event) => {
        touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
      }}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-media" aria-hidden="true">
        {slides.map((slide, index) => (
          <img
            key={slide.image}
            className={index === active ? 'is-active' : ''}
            src={slide.image}
            alt=""
            style={{ objectPosition: slide.position }}
            fetchPriority={index === 0 ? 'high' : 'low'}
          />
        ))}
      </div>
      <div className="container hero-copy">
        <div className="hero-slides" aria-live={paused ? 'polite' : 'off'}>
          {slides.map((slide, index) => {
            const Title = index === 0 ? 'h1' : 'h2'
            return (
              <div
                key={slide.image}
                className={index === active ? 'hero-slide is-active' : 'hero-slide'}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} / ${slides.length}`}
                aria-hidden={index !== active}
              >
                <Title className="hero-title">
                  {slide.title[0]} <br />
                  {slide.title[1]}
                </Title>
                <p className="hero-services">{slide.text}</p>
              </div>
            )
          })}
        </div>
        <div className="hero-actions">
          <a className="btn btn-call" href={site.phoneHref}>
            <Phone size={18} aria-hidden="true" />
            전화 상담
            <span>{site.phone}</span>
          </a>
          <a className="btn btn-kakao" href={site.kakaoUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={16} />
            카톡상담
          </a>
          <Link className="btn btn-ghost" to="/posts">
            시공사례 보기
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="hero-controls">
          {slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={index === active ? 'hero-dot is-active' : 'hero-dot'}
              aria-label={`${index + 1}번 슬라이드 보기`}
              aria-current={index === active}
              onClick={() => setActive(index)}
            />
          ))}
          <button
            type="button"
            className="hero-pause"
            aria-label={paused ? '슬라이드 자동 전환 재생' : '슬라이드 자동 전환 일시정지'}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? <Play size={14} /> : <Pause size={14} />}
          </button>
        </div>
      </div>
    </section>
  )
}

export default HeroSlider
