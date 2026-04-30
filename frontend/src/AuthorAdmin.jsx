import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AuthorAdmin() {
    const [authors, setAuthors] = useState([]);
    const [newAuthor, setNewAuthor] = useState('');

    const fetchAuthors = async () => {
        const response = await axios.get('http://localhost:3000/authors');
        setAuthors(response.data);
    };

    useEffect(() => {
        fetchAuthors();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newAuthor) return;
        await axios.post('http://localhost:3000/authors', { name: newAuthor });
        setNewAuthor('');
        fetchAuthors();
    };

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-dark text-white">
                <h5 className="mb-0">Kelola Author</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleCreate} className="mb-3 d-flex gap-2">
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Nama Author Baru..." 
                        value={newAuthor} 
                        onChange={(e) => setNewAuthor(e.target.value)} 
                    />
                    <button type="submit" className="btn btn-success">Tambah</button>
                </form>
                <ul className="list-group">
                    {authors.map(author => (
                        <li key={author.id} className="list-group-item">{author.name}</li>
                    ))}
                    {authors.length === 0 && <li className="list-group-item text-muted">Belum ada data author.</li>}
                </ul>
            </div>
        </div>
    );
}