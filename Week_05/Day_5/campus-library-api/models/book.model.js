import { pool } from '../db/pool.js';

// Récupérer tous les livres
// avec filtre optionnel par title et category
export async function findAllBooks(title, category) {
  const result = await pool.query(
    `
      SELECT
        id,
        title,
        author,
        category,
        total_copies,
        available_copies
      FROM books
      WHERE ($1::text IS NULL OR title ILIKE '%' || $1 || '%')
        AND ($2::text IS NULL OR category ILIKE '%' || $2 || '%')
      ORDER BY id
    `,
    [title || null, category || null]
  );

  return result.rows;
}

// Récupérer un livre par son ID
export async function findBookById(bookId) {
  const result = await pool.query(
    `
      SELECT
        id,
        title,
        author,
        category,
        total_copies,
        available_copies
      FROM books
      WHERE id = $1
    `,
    [bookId]
  );

  return result.rows[0];
}

// Ajouter un livre
export async function createBookModel(
  title,
  author,
  category,
  total_copies,
  available_copies
) {
  const result = await pool.query(
    `
      INSERT INTO books (
        title,
        author,
        category,
        total_copies,
        available_copies
      )
      VALUES ($1, $2, $3, $4, $5)
      RETURNING
        id,
        title,
        author,
        category,
        total_copies,
        available_copies
    `,
    [
      title,
      author,
      category,
      total_copies,
      available_copies,
    ]
  );

  return result.rows[0];
}

// Modifier un livre
export async function updateBookModel(
  bookId,
  title,
  author,
  category
) {
  const result = await pool.query(
    `
      UPDATE books
      SET
        title = $1,
        author = $2,
        category = $3
      WHERE id = $4
      RETURNING
        id,
        title,
        author,
        category,
        total_copies,
        available_copies
    `,
    [title, author, category, bookId]
  );

  return result.rows[0];
}

// Vérifier si le livre possède un historique d'emprunt
export async function hasLoanHistory(bookId) {
  const result = await pool.query(
    `
      SELECT EXISTS (
        SELECT 1
        FROM loans
        WHERE book_id = $1
      ) AS has_history
    `,
    [bookId]
  );

  return result.rows[0].has_history;
}

// Supprimer un livre
export async function deleteBookModel(bookId) {
  const result = await pool.query(
    `
      DELETE FROM books
      WHERE id = $1
    `,
    [bookId]
  );

  return result.rowCount;
}