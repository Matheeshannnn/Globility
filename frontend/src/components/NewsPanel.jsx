import { useEffect, useState } from 'react'
import { fetchNews, fetchPosts, createPost } from '../utils/api'
import styles from './NewsPanel.module.css'

export default function NewsPanel({ country, onClose }) {
  const [news, setNews] = useState([])
  const [posts, setPosts] = useState([])
  const [tab, setTab] = useState('news')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', author: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!country) return
    setLoading(true)
    setError(null)
    setNews([])
    setPosts([])

    Promise.all([fetchNews(country.code), fetchPosts(country.code)])
      .then(([newsData, postsData]) => {
        setNews(newsData.articles || [])
        setPosts(postsData.posts || [])
      })
      .catch(() => setError('Could not load data. Check your API key.'))
      .finally(() => setLoading(false))
  }, [country])

  const handleSubmit = async () => {
    if (!form.title.trim() || !form.content.trim()) return
    setSubmitting(true)
    try {
      const { post } = await createPost({
        country_code: country.code,
        country_name: country.name,
        title: form.title,
        content: form.content,
        author: form.author || 'Anonymous',
      })
      setPosts((prev) => [post, ...prev])
      setForm({ title: '', content: '', author: '' })
      setShowForm(false)
      setTab('community')
    } catch {
      alert('Failed to submit post.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!country) return null

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <div>
          <div className={styles.label}>SELECTED REGION</div>
          <h2 className={styles.countryName}>{country.name}</h2>
        </div>
        <button className={styles.closeBtn} onClick={onClose}>✕</button>
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${tab === 'news' ? styles.active : ''}`}
          onClick={() => setTab('news')}
        >
          Live News
        </button>
        <button
          className={`${styles.tab} ${tab === 'community' ? styles.active : ''}`}
          onClick={() => setTab('community')}
        >
          Community ({posts.length})
        </button>
      </div>

      <div className={styles.content}>
        {loading && <div className={styles.state}>Loading...</div>}
        {error && <div className={styles.stateError}>{error}</div>}

        {!loading && !error && tab === 'news' && (
          <>
            {news.length === 0 ? (
              <div className={styles.state}>No news available for this region.</div>
            ) : (
              news.map((article, i) => (
                <a
                  key={i}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.newsCard}
                >
                  {article.urlToImage && (
                    <img src={article.urlToImage} alt="" className={styles.newsImage} />
                  )}
                  <div className={styles.newsBody}>
                    <div className={styles.newsSource}>{article.source}</div>
                    <div className={styles.newsTitle}>{article.title}</div>
                    {article.description && (
                      <div className={styles.newsDesc}>{article.description}</div>
                    )}
                    <div className={styles.newsDate}>
                      {article.publishedAt
                        ? new Date(article.publishedAt).toLocaleDateString()
                        : ''}
                    </div>
                  </div>
                </a>
              ))
            )}
          </>
        )}

        {!loading && !error && tab === 'community' && (
          <>
            <button className={styles.writeBtn} onClick={() => setShowForm((v) => !v)}>
              {showForm ? 'Cancel' : '+ Write a Report'}
            </button>

            {showForm && (
              <div className={styles.form}>
                <input
                  className={styles.input}
                  placeholder="Your name (optional)"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                />
                <input
                  className={styles.input}
                  placeholder="Title *"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <textarea
                  className={styles.textarea}
                  placeholder="What's happening on the ground? *"
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  rows={5}
                />
                <button
                  className={styles.submitBtn}
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? 'Publishing...' : 'Publish Report'}
                </button>
              </div>
            )}

            {posts.length === 0 ? (
              <div className={styles.state}>No community reports yet. Be the first.</div>
            ) : (
              posts.map((post) => (
                <div key={post.id} className={styles.postCard}>
                  <div className={styles.postMeta}>
                    <span className={styles.postAuthor}>{post.author}</span>
                    <span className={styles.postDate}>
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className={styles.postTitle}>{post.title}</div>
                  <div className={styles.postContent}>{post.content}</div>
                </div>
              ))
            )}
          </>
        )}
      </div>
    </div>
  )
}
