import { photoGuide, photoTips } from '../data/guide'

function PhotoGuide({ compact = false }) {
  return (
    <div className={compact ? 'photo-guide is-compact' : 'photo-guide'}>
      <ul className="photo-guide-grid">
        {photoGuide.map((item) => (
          <li key={item.title}>
            <img src={item.image} alt={`${item.title} 촬영 예시`} loading="lazy" />
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="photo-tips">
        {photoTips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </div>
  )
}

export default PhotoGuide
