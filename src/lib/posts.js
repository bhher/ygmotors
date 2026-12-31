import { caseDetails } from '../data/caseDetails.js'
import { sourcePosts } from '../data/posts.js'

const sourceById = new Map(sourcePosts.map((post) => [post.id, post]))

// Firestore에 이미 저장된 사례에도 새 항목을 채웁니다.
// 관리자가 한 번 저장한 항목은 빈 값이어도 그대로 유지합니다.
function withCaseDetails(post) {
  const source = sourceById.get(post.id)
  const details = caseDetails[post.id]
  if (!source || !details) return post

  const { title, ...fields } = details
  return {
    beforeImage: `/images/compare/${source.logNo}-before.jpg`,
    afterImage: `/images/compare/${source.logNo}-after.jpg`,
    ...fields,
    originalTitle: source.title,
    ...post,
    title: post.title === source.title ? title : post.title,
  }
}

export function normalizePost(rawPost) {
  const post = withCaseDetails(rawPost)
  const logNo = post.logNo || ''
  return {
    featured: false,
    popular: false,
    tags: [],
    content: [],
    beforeImage: '',
    afterImage: '',
    duration: '',
    costRange: '',
    estimateNote: '',
    ...post,
    thumbnail: post.thumbnail || (logNo ? `/images/posts/${logNo}.jpg` : '/images/hero-car.jpg'),
    gallery: post.gallery?.length ? post.gallery : [],
    naverUrl:
      post.naverUrl || (logNo ? `https://blog.naver.com/apm9952/${logNo}` : ''),
  }
}

export function sortPosts(posts) {
  return [...posts].sort((a, b) => String(b.date).localeCompare(String(a.date)))
}

export function findPostById(posts, id) {
  return posts.find((post) => post.id === id)
}

export function getAdjacentPosts(posts, id) {
  const list = sortPosts(posts)
  const index = list.findIndex((post) => post.id === id)
  return {
    prev: index > 0 ? list[index - 1] : null,
    next: index >= 0 && index < list.length - 1 ? list[index + 1] : null,
  }
}

export function getRelatedPosts(posts, post, limit = 3) {
  return posts
    .filter((item) => item.id !== post.id && item.category === post.category)
    .slice(0, limit)
}

export function slugify(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
}
