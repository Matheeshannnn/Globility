import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import newsRouter from './routes/news.js'
import postsRouter from './routes/posts.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

app.get('/health', (_, res) => res.json({ status: 'ok' }))
app.use('/api/news', newsRouter)
app.use('/api/posts', postsRouter)

app.listen(PORT, () => {
  console.log(`Globility backend running on port ${PORT}`)
})
