import { useState, useEffect } from 'react';
import axios from 'axios';

export default function GenreAdmin() {
    const [genres, setGenres] = useState([]);
    const [newGenre, setNewGenre] = useState('');

    const fetchGenres = async () => {
        const response = await axios.get('http://localhost:3000/genres');
        setGenres(response.data);
    };

    useEffect(() => {
        fetchGenres();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newGenre) return;
        await axios.post('http://localhost:3000/genres', { name: newGenre });
        setNewGenre('');
        fetchGenres();
    };

    return (
        <div className="card mb-4 shadow-sm">
            <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Kelola Genre</h5>
            </div>
            <div className="card-body">
                <form onSubmit={handleCreate} className="mb-3 d-flex gap-2">
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Nama Genre Baru..." 
                        value={newGenre} 
                        onChange={(e) => setNewGenre(e.target.value)} 
                    />
                    <button type="submit" className="btn btn-success">Tambah</button>
                </form>
                <ul className="list-group">
                    {genres.map(genre => (
                        <li key={genre.id} className="list-group-item">{genre.name}</li>
                    ))}
                    {genres.length === 0 && <li className="list-group-item text-muted">Belum ada data genre.</li>}
                </ul>
            </div>
        </div>
    );
}