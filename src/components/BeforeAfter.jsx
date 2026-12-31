import ZoomImage from './ZoomImage'

function BeforeAfter({ post, large = false }) {
  const shots = [
    { key: 'before', label: 'BEFORE', name: '수리 전', src: post.beforeImage },
    { key: 'after', label: 'AFTER', name: '수리 후', src: post.afterImage },
  ]

  return (
    <div className={large ? 'compare is-large' : 'compare'}>
      {shots.map((shot) => (
        <figure key={shot.key} className={`compare-shot is-${shot.key}`}>
          {large ? (
            <ZoomImage src={shot.src} alt={`${post.title} ${shot.name}`} />
          ) : (
            <img src={shot.src} alt={`${post.title} ${shot.name}`} loading="lazy" />
          )}
          <figcaption>{large ? `${shot.label} · ${shot.name}` : shot.label}</figcaption>
        </figure>
      ))}
    </div>
  )
}

export default BeforeAfter
