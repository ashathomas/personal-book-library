const BookTable = ({ books, isAdmin, onEdit, onDelete }) => {
    if (books.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-icon">📚</div>
                <h3>No books found</h3>
                <p>Your library is empty.</p>
            </div>
        );
    }

    return (
        <div className="table-container">
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Category</th>
                        <th>Published Year</th>

                        {isAdmin && <th>Owner</th>}

                        {!isAdmin && <th>Actions</th>}
                    </tr>
                </thead>

                <tbody>
                    {books.map((book) => (
                        <tr key={book._id}>
                            <td className="book-title">{book.title}</td>
                            <td>{book.author}</td>
                            <td>
                                <span className="category-badge">
                                    {book.category}
                                </span>
                            </td>
                            <td>{book.publishedYear}</td>

                            {isAdmin && (
                                <td>
                                    {book.owner?.name || 'Unknown'}
                                </td>
                            )}

                            {!isAdmin && (
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="edit-btn"
                                            onClick={() => onEdit(book)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => onDelete(book._id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default BookTable;