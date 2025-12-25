const express = require('express')
const cors = require('cors')
const session = require('express-session')
const PGStore = require('connect-pg-simple')(session)
const routes = require('./routes')
require('dotenv').config()

const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://127.0.0.1:5173', credentials: true }))

app.use(session({
  store: new PGStore({ conString: process.env.DATABASE_URL }),
  secret: process.env.SESSION_SECRET || 'change-this-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: process.env.NODE_ENV === 'production', sameSite: 'lax' }
}))

app.use('/api', routes)

// static resumes serving (same structure as Django 'media/resumes')
app.use('/media/resumes', express.static('media/resumes'))

// error handler
app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ error: err.message || 'Server error' })
})

module.exports = app
