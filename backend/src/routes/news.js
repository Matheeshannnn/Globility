import { Router } from 'express'
import fetch from 'node-fetch'

const router = Router()

router.get('/:countryCode', async (req, res) => {
  const { countryCode } = req.params
  const code = countryCode.toLowerCase()

  try {
    const url = `https://newsapi.org/v2/top-headlines?country=${code}&pageSize=10&apiKey=${process.env.NEWS_API_KEY}`
    const response = await fetch(url)
    const data = await response.json()

    if (data.status !== 'ok') {
      return res.status(502).json({ error: 'News API error', details: data.message })
    }

    const articles = data.articles.map((a) => ({
      title: a.title,
      description: a.description,
      url: a.url,
      source: a.source?.name,
      publishedAt: a.publishedAt,
      urlToImage: a.urlToImage,
    }))

    res.json({ articles })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch news' })
  }
})

export default router
