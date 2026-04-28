const BASE = import.meta.env.VITE_API_URL || ''

export async function fetchNews(countryCode) {
  const res = await fetch(`${BASE}/api/news/${countryCode}`)
  if (!res.ok) throw new Error('Failed to fetch news')
  return res.json()
}

export async function fetchPosts(countryCode) {
  const res = await fetch(`${BASE}/api/posts/${countryCode}`)
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function createPost(data) {
  const res = await fetch(`${BASE}/api/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create post')
  return res.json()
}
