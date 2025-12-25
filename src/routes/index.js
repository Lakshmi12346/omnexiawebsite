const express = require('express')
const router = express.Router()

router.use('/jobs', require('./jobs'))
router.use('/contact', require('./contact'))
router.use('/apply', require('./apply'))
router.use('/status', require('./status'))
router.use('/verify', require('./verify'))
router.use('/', require('./auth'))
router.use('/hr', require('./hr'))

module.exports = router
