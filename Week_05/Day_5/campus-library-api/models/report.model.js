import { pool } from '../db/pool.js';

// Afficher chaque livre avec son nombre total d'emprunts
export async function getBooksReport() {
  const result = await pool.query(`
    SELECT
      b.id,
      b.title,
      b.author,
      COUNT(l.id) AS total_loans
    FROM books AS b
    LEFT JOIN loans AS l
      ON b.id = l.book_id
    GROUP BY
      b.id,
      b.title,
      b.author
    ORDER BY b.id
  `);

  return result.rows;
}

// Afficher les emprunts actifs dont la date limite est dépassée
export async function getOverdueReport() {
  const result = await pool.query(`
    SELECT
      l.id,
      l.member_id,
      m.full_name AS member_name,
      l.book_id,
      b.title AS book_title,
      l.borrowing_date,
      l.due_date
    FROM loans AS l
    JOIN members AS m
      ON l.member_id = m.id
    JOIN books AS b
      ON l.book_id = b.id
    WHERE l.return_date IS NULL
      AND l.due_date < CURRENT_DATE
    ORDER BY l.due_date
  `);

  return result.rows;
}