const express = require('express')
const router = express.Router()

const authorController = require('../controllers/author.controller')

router.post('/create-author', authorController.createAuthor)
router.delete('/delete-author/:id', authorController.deleteAuthor)

module.exports = router;