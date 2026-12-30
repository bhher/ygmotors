import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const thumbDir = join(root, 'public', 'images', 'posts')
const galleryDir = join(root, 'public', 'images', 'gallery')

const posts = [
  '224533863092',
  '224531262169',
  '224529313582',
  '224528189870',
  '224527646837',
  '224526520604',
  '224525413165',
  '224524799468',
  '224522096415',
  '224521594588',
  '224520416533',
  '224512622317',
  '224518684939',
  '224512613937',
  '224511488412',
  '224511470523',
  '224510313407',
  '224510307409',
]

const headers = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  Referer: 'https://blog.naver.com/',
}

function extractPostImages(html) {
  const urls = [...html.matchAll(/https?:\/\/postfiles\.pstatic\.net\/[^"'\\\s>]+/gi)]
    .map((item) => item[0].replace(/&amp;/g, '&').split('?')[0])
    .filter((url) => /\.(jpe?g|png|webp)$/i.test(url))
  return [...new Set(urls)]
}

async function download(url, dest) {
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  await writeFile(dest, buf)
}

await mkdir(thumbDir, { recursive: true })
await mkdir(galleryDir, { recursive: true })
await mkdir(join(root, 'public', 'images'), { recursive: true })
await mkdir(join(root, 'src', 'data'), { recursive: true })

await download(
  'https://blogfiles.pstatic.net/MjAyMzAxMTlfMjUz/MDAxNjc0MTEwMDgzNzYw.mbTDfvYQkLRZtPFF_RvhslLwYgPNGPHFXkTFhc1klVIg.HuLlSqAofCz7IH49llgEqgfL9geeohWsrz9I1yUi9XQg.PNG.apm9952/YG%EB%AA%A8%ED%84%B0%EC%8A%A4-%EC%8A%A4%ED%82%A8.png',
  join(root, 'public', 'images', 'hero-skin.png'),
)
await download(
  'https://blogpfthumb-phinf.pstatic.net/MjAxOTAzMTNfNTAg/MDAxNTUyNDc3NzI5NjUy.SP8h36BYKEZZntjawNEfnAXM5Vgf_fmpYxrVeGJEHbAg.fLhJAaC9ofEhb3C0gJ7tJQk4xyf_n94wVjXbBsmZuMsg.JPEG.apm9952/KakaoTalk_20190312_135901050.jpg?type=w161',
  join(root, 'public', 'images', 'profile.jpg'),
)

const galleryMap = {}

for (const id of posts) {
  const view = await fetch(
    `https://blog.naver.com/PostView.naver?blogId=apm9952&logNo=${id}`,
    { headers },
  )
  const html = await view.text()
  const images = extractPostImages(html).slice(0, 6)
  const saved = []

  for (let i = 0; i < images.length; i += 1) {
    const filename = `${id}-${i + 1}.jpg`
    try {
      await download(`${images[i]}?type=w966`, join(galleryDir, filename))
      saved.push(`/images/gallery/${filename}`)
    } catch (error) {
      console.log(id, 'gallery fail', error.message)
    }
  }

  if (saved[0]) {
    await download(
      `${images[0]}?type=w966`,
      join(thumbDir, `${id}.jpg`),
    )
  }

  galleryMap[id] = saved
  console.log(id, 'images', saved.length)
}

await writeFile(
  join(root, 'src', 'data', 'gallery-map.json'),
  JSON.stringify(galleryMap, null, 2),
)
