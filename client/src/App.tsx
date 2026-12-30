import { useEffect, useState } from 'react';
import type { Book } from './types';
import { BookForm } from './components/BookForm';
import { BookList } from './components/BookList';

export function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const fetchBooks = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const response = await fetch('/api/books');
      if (!response.ok) {
        throw new Error(`Ошибка загрузки: ${response.status}`);
      }
      const data: Book[] = await response.json();
      setBooks(data);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Не удалось подключиться к серверу');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleBookAdded = (newBook: Book) => {
    setBooks((prev) => [...prev, newBook]);
    setSearch('');
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Каталог книг ({filteredBooks.length})</h1>
      <BookForm onBookAdded={handleBookAdded} />

      <input
        type="text"
        placeholder="Поиск по названию или автору..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', padding: '6px', marginBottom: '16px' }}
      />

      {loadError ? (
        <div style={{ color: 'red' }}>
          <p>{loadError}</p>
          <button onClick={fetchBooks}>Повторить загрузку</button>
        </div>
      ) : (
        <BookList books={filteredBooks} loading={loading} />
      )}
    </div>
  );
}

export default App;
