import { useState, type FormEvent } from 'react';
import type { Book } from '../types';

interface BookFormProps {
  onBookAdded: (book: Book) => void;
}

export function BookForm({ onBookAdded }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim() || !author.trim()) {
      setError('Заполните название и автора (пробелы не считаются).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.message || `Ошибка сервера: ${response.status}`);
      }

      const created: Book = await response.json();
      onBookAdded(created);
      setTitle('');
      setAuthor('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Сервер недоступен');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <div>
        <input
          type="text"
          placeholder="Название книги"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div style={{ marginTop: '8px' }}>
        <input
          type="text"
          placeholder="Автор"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit" disabled={submitting} style={{ marginTop: '8px' }}>
        {submitting ? 'Сохранение...' : 'Добавить книгу'}
      </button>
    </form>
  );
}
