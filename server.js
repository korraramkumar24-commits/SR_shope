require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')

const app = express()
const port = process.env.PORT || 5000

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())
app.get('/api/health', (req, res) => res.json({ success: true, service: 'SR Styles API' }))
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body
  if (username === 'admin' && password === 'srstyles123') return res.json({ success: true, message: 'Login successful', admin: { username } })
  return res.status(401).json({ success: false, message: 'Invalid username or password' })
})

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }))
app.use((error, req, res, next) => {
  console.error(error)
  if (error.name === 'ValidationError') return res.status(400).json({ success: false, message: error.message })
  if (error.code === 11000) return res.status(409).json({ success: false, message: 'Duplicate record' })
  res.status(500).json({ success: false, message: 'Internal server error' })
})

async function start() {
  await connectDB()
  app.listen(port, () => console.log(`SR Styles API running at http://localhost:${port}`))
}

if (require.main === module) start().catch(error => { console.error('Server failed to start:', error.message); process.exit(1) })
module.exports = app
