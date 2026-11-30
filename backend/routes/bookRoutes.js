const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const {
    getBooks,
    addBook,
    getBookById,
    updateBook,
    deleteBook
} = require('../controllers/bookController');

// All book routes require authentication
router.use(protect);

// Admin: only view all books
router.get('/', getBooks);

// Only regular users can add books
router.post('/', authorizeRoles('user'), addBook);

// Both roles can view books according to their permissions
router.get('/:id', getBookById);

// Only regular users can update/delete their own books
router.put('/:id', authorizeRoles('user'), updateBook);
router.delete('/:id', authorizeRoles('user'), deleteBook);

module.exports = router;