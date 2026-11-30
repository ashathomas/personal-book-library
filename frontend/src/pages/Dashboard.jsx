import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import BookTable from '../components/BookTable';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptyForm = {
    title: '',
    author: '',
    category: '',
    publishedYear: ''
};

const Dashboard = () => {
    const { user } = useAuth();

    const isAdmin = user?.role === 'admin';

    const [books, setBooks] = useState([]);
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Fetch books
    const fetchBooks = async () => {
        try {
            setLoading(true);

            const response = await api.get('/books');

            setBooks(response.data);
            setError('');
        } catch (error) {
            setError(
                error.response?.data?.message || 'Unable to fetch books'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBooks();
    }, []);

    // Input handling
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Open add form
    const handleAdd = () => {
        setEditingId(null);
        setForm(emptyForm);
        setShowForm(true);
        setError('');
        setSuccess('');
    };

    // Open edit form
    const handleEdit = (book) => {
        setEditingId(book._id);

        setForm({
            title: book.title,
            author: book.author,
            category: book.category,
            publishedYear: book.publishedYear
        });

        setShowForm(true);
        setError('');
        setSuccess('');
    };

    // Submit add/update
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');
        setSuccess('');

        try {
            if (editingId) {
                await api.put(`/books/${editingId}`, form);
                setSuccess('Book updated successfully');
            } else {
                await api.post('/books', form);
                setSuccess('Book added successfully');
            }

            setForm(emptyForm);
            setEditingId(null);
            setShowForm(false);

            await fetchBooks();

        } catch (error) {
            setError(
                error.response?.data?.message || 'Operation failed'
            );
        }
    };

    // Delete book
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this book?'
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/books/${id}`);

            setSuccess('Book deleted successfully');
            setError('');

            await fetchBooks();

        } catch (error) {
            setError(
                error.response?.data?.message || 'Failed to delete book'
            );
        }
    };

    const cancelForm = () => {
        setShowForm(false);
        setEditingId(null);
        setForm(emptyForm);
    };

    return (
        <>
            <Navbar />

            <main className="dashboard">
                <section className="dashboard-header">
                    <div>
                        <p className="welcome-text">Welcome back,</p>
                        <h1>{user?.name} 👋</h1>

                        <p className="dashboard-subtitle">
                            {isAdmin
                                ? 'Admin dashboard — viewing all library books'
                                : 'Manage your personal book collection'}
                        </p>
                    </div>

                    {!isAdmin && (
                        <button
                            className="primary-btn add-book-btn"
                            onClick={handleAdd}
                        >
                            + Add Book
                        </button>
                    )}
                </section>

                <section className="stats-card">
                    <div className="stats-icon">📚</div>

                    <div>
                        <p>Total Books</p>
                        <h2>{books.length}</h2>
                    </div>
                </section>

                {error && (
                    <div className="error-message dashboard-message">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="success-message dashboard-message">
                        {success}
                    </div>
                )}

                {/* Add/Edit form */}
                {showForm && !isAdmin && (
                    <section className="book-form-card">
                        <div className="form-heading">
                            <h2>
                                {editingId ? 'Edit Book' : 'Add New Book'}
                            </h2>

                            <button
                                className="close-btn"
                                onClick={cancelForm}
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Title</label>
                                    <input
                                        name="title"
                                        value={form.title}
                                        onChange={handleChange}
                                        placeholder="Book title"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Author</label>
                                    <input
                                        name="author"
                                        value={form.author}
                                        onChange={handleChange}
                                        placeholder="Author name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Category</label>
                                    <input
                                        name="category"
                                        value={form.category}
                                        onChange={handleChange}
                                        placeholder="Fiction, Science, etc."
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Published Year</label>
                                    <input
                                        type="number"
                                        name="publishedYear"
                                        value={form.publishedYear}
                                        onChange={handleChange}
                                        placeholder="2024"
                                        min="1"
                                        max={new Date().getFullYear()}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="secondary-btn"
                                    onClick={cancelForm}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-btn"
                                >
                                    {editingId ? 'Update Book' : 'Save Book'}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                <section className="books-section">
                    <div className="section-heading">
                        <div>
                            <h2>{isAdmin ? 'All Books' : 'My Books'}</h2>
                            <p>
                                {isAdmin
                                    ? 'All books added by registered users'
                                    : 'Your personal book collection'}
                            </p>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading">Loading books...</div>
                    ) : (
                        <BookTable
                            books={books}
                            isAdmin={isAdmin}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    )}
                </section>
            </main>
        </>
    );
};

export default Dashboard;