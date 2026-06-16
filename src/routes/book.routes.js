const express = require('express')
const router = express.Router()
const bookController = require('../controllers/book.controller')

router.post('/add-book', bookController.addBook)
router.get('/get-all-books', bookController.getAllBooks)
router.get('/get-book-by-id/:id', bookController.getBookById)
router.put('/update-book/:id', bookController.updateBook)
router.delete('/delete-book/:id', bookController.deleteBook)

module.exports = router;