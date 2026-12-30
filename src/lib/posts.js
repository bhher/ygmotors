export function normalizePost(post) {
  const logNo = post.logNo || ''
  return {
    featured: false,
    popular: false,
    tags: [],
    content: [],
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
