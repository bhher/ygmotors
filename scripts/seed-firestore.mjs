import { readFileSync } from 'node:fs'
import { initializeApp } from 'firebase/app'
import { doc, getFirestore, setDoc } from 'firebase/firestore'
import { allPosts } from '../src/data/posts.js'
import { site } from '../src/data/site.js'
import { normalizePost } from '../src/lib/posts.js'

function loadEnv() {
  const text = readFileSync(new URL('../.env.local', import.meta.url), 'utf8')
  return Object.fromEntries(
    text
      .split(/\r?\n/)
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const index = line.indexOf('=')
        return [line.slice(0, index), line.slice(index + 1)]
      }),
  )
}

const env = loadEnv()
const app = initializeApp({
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: env.VITE_FIREBASE_APP_ID,
})

const db = getFirestore(app)

await Promise.all(allPosts.map((post) => setDoc(doc(db, 'posts', post.id), normalizePost(post))))
await setDoc(doc(db, 'settings', 'site'), site, { merge: true })

console.log(`Seeded ${allPosts.length} posts and site settings.`)
process.exit(0)
