import express from 'express'
import mysql from 'mysql2/promise'
import cors from 'cors'

const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(express.json())

// MySQL connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Change this to your MySQL password
  database: 'problem_reporter',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

// Initialize database and table
async function initDatabase() {
  try {
    // Create database if not exists
    await pool.query(`CREATE DATABASE IF NOT EXISTS problem_reporter`)
    
    // Use the database
    await pool.query(`USE problem_reporter`)
    
    // Create problems table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS problems (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        location VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    
    console.log('✅ Database and table initialized successfully')
  } catch (error) {
    console.error('❌ Database initialization error:', error.message)
    console.log('⚠️  Make sure MySQL is running and credentials are correct')
  }
}

// API Routes

// Get all problems
app.get('/api/problems', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM problems ORDER BY created_at DESC'
    )
    res.json(rows)
  } catch (error) {
    console.error('Error fetching problems:', error)
    res.status(500).json({ error: 'Failed to fetch problems' })
  }
})

// Create a new problem
app.post('/api/problems', async (req, res) => {
  const { title, content, location } = req.body
  
  if (!title || !content || !location) {
    return res.status(400).json({ error: 'All fields are required' })
  }
  
  try {
    const [result] = await pool.query(
      'INSERT INTO problems (title, content, location) VALUES (?, ?, ?)',
      [title, content, location]
    )
    
    res.status(201).json({ 
      message: 'Problem reported successfully',
      id: result.insertId 
    })
  } catch (error) {
    console.error('Error creating problem:', error)
    res.status(500).json({ error: 'Failed to create problem' })
  }
})

// Start server
app.listen(PORT, async () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📝 API endpoints:`)
  console.log(`   GET  http://localhost:${PORT}/api/problems - Get all problems`)
  console.log(`   POST http://localhost:${PORT}/api/problems - Submit new problem`)
  await initDatabase()
})
