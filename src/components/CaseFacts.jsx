import { Clock, Wallet } from 'lucide-react'

function CaseFacts({ post, large = false }) {
  return (
    <dl className={large ? 'case-facts is-large' : 'case-facts'}>
      <div>
        <dt>
          <Clock size={15} aria-hidden="true" />
          소요 기간
        </dt>
        <dd>{post.duration || '상담 후 안내'}</dd>
      </div>
      <div>
        <dt>
          <Wallet size={15} aria-hidden="true" />
          비용 범위
        </dt>
        <dd>{post.costRange || '상담 후 안내'}</dd>
      </div>
    </dl>
  )
}

export default CaseFacts
