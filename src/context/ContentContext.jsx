import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../lib/firebase'
import { site as defaultSite } from '../data/site'
import { allPosts as localPosts } from '../data/posts'
import { normalizePost, sortPosts } from '../lib/posts'

const ContentContext = createContext(null)

export function ContentProvider({ children }) {
  const [posts, setPosts] = useState(sortPosts(localPosts.map(normalizePost)))
  const [site, setSite] = useState(defaultSite)
  const [inquiries, setInquiries] = useState([])
  const [source, setSource] = useState('local')

  useEffect(() => {
    if (!isFirebaseConfigured() || !db) return undefined

    const postsQuery = query(collection(db, 'posts'), orderBy('date', 'desc'))
    const unsubPosts = onSnapshot(
      postsQuery,
      (snapshot) => {
        if (snapshot.empty) {
          setPosts(sortPosts(localPosts.map(normalizePost)))
          setSource('local')
          return
        }
        setPosts(snapshot.docs.map((item) => normalizePost({ id: item.id, ...item.data() })))
        setSource('firebase')
      },
      () => {
        setPosts(sortPosts(localPosts.map(normalizePost)))
        setSource('local')
      },
    )

    const unsubSettings = onSnapshot(doc(db, 'settings', 'site'), (snapshot) => {
      if (snapshot.exists()) {
        setSite({ ...defaultSite, ...snapshot.data() })
      }
    })

    return () => {
      unsubPosts()
      unsubSettings()
    }
  }, [])

  const value = useMemo(
    () => ({
      posts,
      site,
      inquiries,
      source,
      configured: isFirebaseConfigured(),
      async loadInquiries() {
        if (!db) return []
        const snapshot = await getDocs(query(collection(db, 'inquiries'), orderBy('createdAt', 'desc')))
        const rows = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))
        setInquiries(rows)
        return rows
      },
      async savePost(post) {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await setDoc(doc(db, 'posts', post.id), post, { merge: true })
      },
      async removePost(id) {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await deleteDoc(doc(db, 'posts', id))
      },
      async saveSite(nextSite) {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await setDoc(doc(db, 'settings', 'site'), nextSite, { merge: true })
      },
      async seedPosts() {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await Promise.all(
          localPosts.map((post) => setDoc(doc(db, 'posts', post.id), normalizePost(post))),
        )
        await setDoc(doc(db, 'settings', 'site'), defaultSite, { merge: true })
      },
      async updateInquiry(id, data) {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await updateDoc(doc(db, 'inquiries', id), data)
      },
      async saveInquiry(inquiry) {
        if (!db) throw new Error('Firebase가 연결되지 않았습니다.')
        await addDoc(collection(db, 'inquiries'), {
          ...inquiry,
          status: 'new',
          createdAt: serverTimestamp(),
        })
      },
    }),
    [posts, site, inquiries, source],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  return useContext(ContentContext)
}
