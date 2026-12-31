export const MAX_PHOTOS = 4
// 사진 4장을 합쳐도 Firestore 문서 한도(1MiB)를 넘지 않도록 제한합니다.
const MAX_DATA_URL_LENGTH = 210000
const MAX_FILE_BYTES = 25 * 1024 * 1024

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      URL.revokeObjectURL(url)
      resolve(image)
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error(`${file.name}: 읽을 수 없는 사진입니다. JPG나 PNG 파일을 선택해 주세요.`))
    }
    image.src = url
  })
}

export async function compressPhoto(file, maxLength = MAX_DATA_URL_LENGTH) {
  if (!file.type.startsWith('image/')) {
    throw new Error(`${file.name}: 사진 파일만 첨부할 수 있습니다.`)
  }
  if (file.size > MAX_FILE_BYTES) {
    throw new Error(`${file.name}: 25MB 이하의 사진을 선택해 주세요.`)
  }

  const image = await loadImage(file)
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('2d')

  for (let edge = 1280; edge >= 480; edge = Math.round(edge * 0.8)) {
    const scale = Math.min(1, edge / Math.max(image.naturalWidth, image.naturalHeight))
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    context.fillStyle = '#fff'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(image, 0, 0, canvas.width, canvas.height)

    for (const quality of [0.8, 0.68, 0.56]) {
      const dataUrl = canvas.toDataURL('image/jpeg', quality)
      if (dataUrl.length <= maxLength) return dataUrl
    }
  }
  throw new Error(`${file.name}: 사진 용량을 줄이지 못했습니다. 다른 사진을 선택해 주세요.`)
}

// 누구나 문의를 만들 수 있으므로 관리자 화면에는 이미지 데이터만 표시합니다.
export function safePhotos(photos) {
  if (!Array.isArray(photos)) return []
  return photos.filter(
    (photo) => typeof photo === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(photo),
  )
}
