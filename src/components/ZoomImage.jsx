import { useRef } from 'react'
import { X } from 'lucide-react'

function ZoomImage({ src, alt }) {
  const dialogRef = useRef(null)

  return (
    <>
      <button
        type="button"
        className="zoom-trigger"
        aria-label={`${alt} 크게 보기`}
        onClick={() => dialogRef.current.showModal()}
      >
        <img src={src} alt={alt} />
      </button>
      <dialog
        ref={dialogRef}
        className="zoom-dialog"
        aria-label={alt}
        onClick={() => dialogRef.current.close()}
      >
        <img src={src} alt={alt} />
        <button type="button" className="zoom-close" aria-label="닫기">
          <X size={20} />
        </button>
      </dialog>
    </>
  )
}

export default ZoomImage
