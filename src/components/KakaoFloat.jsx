import { MessageCircle } from 'lucide-react'
import { useContent } from '../context/ContentContext'

function KakaoFloat() {
  const { site } = useContent()

  return (
    <a
      className="kakao-float"
      href={site.kakaoUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="카카오톡 상담"
    >
      <MessageCircle size={20} />
      카톡상담
    </a>
  )
}

export default KakaoFloat
