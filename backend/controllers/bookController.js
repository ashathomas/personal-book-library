const Book = require('../models/Book');

// GET ALL BOOKS
// Admin: all books
// User: own books
exports.getBooks = async (req, res) => {
    try {
        let books;

        if (req.user.role === 'admin') {
            books = await Book.find()
                .populate('owner', 'name email')
                .sort({ createdAt: -1 });
        } else {
            books = await Book.find({
                owner: req.user.id
            }).sort({ createdAt: -1 });
        }

        res.status(200).json(books);

    } catch (error) {
        res.status(500).json({
            message: 'Failed to fetch books',
            error: error.message
        });
    }
};


// ADD BOOK
exports.addBook = async (req, res) => {
    try {
        const { title, author, category, publishedYear } = req.body;

        if (!title || !author || !category || publishedYear === undefined) {
            return res.status(400).json({
                message: 'All book fields are required'
            });
        }

        const year = Number(publishedYear);

        if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
            return res.status(400).json({
                message: 'Invalid published year'
            });
        }

        const book = await Book.create({
            title,
            author,
            category,
            publishedYear: year,
            owner: req.user.id
        });

        res.status(201).json({
            message: 'Book added successfully',
            book
        });

    } catch (error) {
        res.status(500).json({
            message: 'Failed to add book',
            error: error.message
        });
    }
};


// GET BOOK BY ID
exports.getBookById = async (req, res) => {
    try {
        let book;

        if (req.user.role === 'admin') {
            book = await Book.findById(req.params.id)
                .populate('owner', 'name email');
        } else {
            book = await Book.findOne({
                _id: req.params.id,
                owner: req.user.id
            });
        }

        if (!book) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: 'Invalid book ID'
        });
    }
};


// UPDATE BOOK
exports.updateBook = async (req, res) => {
    try {
        const { title, author, category, publishedYear } = req.body;

        const book = await Book.findOne({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!book) {
            return res.status(404).json({
                message: 'Book not found or you do not own this book'
            });
        }

        if (title !== undefined) book.title = title;
        if (author !== undefined) book.author = author;
        if (category !== undefined) book.category = category;

        if (publishedYear !== undefined) {
            const year = Number(publishedYear);

            if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
                return res.status(400).json({
                    message: 'Invalid published year'
                });
            }

            book.publishedYear = year;
        }

        await book.save();

        res.status(200).json({
            message: 'Book updated successfully',
            book
        });

    } catch (error) {
        res.status(400).json({
            message: 'Failed to update book',
            error: error.message
        });
    }
};


// DELETE BOOK
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findOneAndDelete({
            _id: req.params.id,
            owner: req.user.id
        });

        if (!book) {
            return res.status(404).json({
                message: 'Book not found or you do not own this book'
            });
        }

        res.status(200).json({
            message: 'Book deleted successfully'
        });

    } catch (error) {
        res.status(400).json({
            message: 'Failed to delete book',
            error: error.message
        });
    }
};