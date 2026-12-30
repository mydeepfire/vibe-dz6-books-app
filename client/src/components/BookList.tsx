import type { Book } from '../types';

interface BookListProps {
  books: Book[];
  loading: boolean;
}

export function BookList({ books, loading }: BookListProps) {
  if (loading) return <p>Загрузка списка книг...</p>;
  if (books.length === 0) return <p>Список книг пока пуст.</p>;

  return (
    <ul>
      {books.map((book) => (
        <li key={book.id}>
          <strong>{book.title}</strong> — {book.author}
        </li>
      ))}
    </ul>
  );
}
