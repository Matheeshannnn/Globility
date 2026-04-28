import { Router } from 'express'
import pool from '../db/pool.js'

const router = Router()

router.get('/:countryCode', async (req, res) => {
  const { countryCode } = req.params
  try {
    const result = await pool.query(
      'SELECT * FROM posts WHERE country_code = $1 ORDER BY created_at DESC',
      [countryCode.toUpperCase()]
    )
    res.json({ posts: result.rows })
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
})

router.post('/', async (req, res) => {
  const { country_code, country_name, title, content, author } = req.body

  if (!country_code || !country_name || !title || !content) {
    return res.status(400).json({ error: 'country_code, country_name, title, and content are required' })
  }

  try {
    const result = await pool.query(
      `INSERT INTO posts (country_code, country_name, title, content, author)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [country_code.toUpperCase(), country_name, title, content, author || 'Anonymous']
    )
    res.status(201).json({ post: result.rows[0] })
  } catch (err) {
    res.status(500).json({ error: 'Failed to create post' })
  }
})

router.delete('/:id', async (req, res) => {
  const { id } = req.params
  try {
    await pool.query('DELETE FROM posts WHERE id = $1', [id])
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete post' })
  }
})

export default router
