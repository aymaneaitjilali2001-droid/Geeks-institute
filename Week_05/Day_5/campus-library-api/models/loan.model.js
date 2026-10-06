import { pool } from '../db/pool.js';

// Récupérer tous les emprunts
export async function findAllLoans() {
  const result = await pool.query(`
    SELECT
      l.id,
      l.member_id,
      l.book_id,
      m.full_name AS member_name,
      b.title AS book_title,
      l.borrowing_date,
      l.due_date,
      l.return_date
    FROM loans AS l
    JOIN members AS m
      ON l.member_id = m.id
    JOIN books AS b
      ON l.book_id = b.id
    ORDER BY l.id
  `);

  return result.rows;
}

// Récupérer un emprunt par son ID
export async function findLoanById(loanId) {
  const result = await pool.query(
    `
      SELECT
        l.id,
        l.member_id,
        l.book_id,
        m.full_name AS member_name,
        b.title AS book_title,
        l.borrowing_date,
        l.due_date,
        l.return_date
      FROM loans AS l
      JOIN members AS m
        ON l.member_id = m.id
      JOIN books AS b
        ON l.book_id = b.id
      WHERE l.id = $1
    `,
    [loanId]
  );

  return result.rows[0];
}

// Créer un emprunt
export async function createLoanModel(memberId, bookId, dueDate) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Verrouiller le livre pendant la transaction
    const bookResult = await client.query(
      `
        SELECT id, available_copies
        FROM books
        WHERE id = $1
        FOR UPDATE
      `,
      [bookId]
    );

    const book = bookResult.rows[0];

    // Livre inexistant
    if (!book) {
      await client.query('ROLLBACK');
      return null;
    }

    // Aucun exemplaire disponible
    if (book.available_copies <= 0) {
      await client.query('ROLLBACK');
      return false;
    }

    // Créer l'emprunt
    const loanResult = await client.query(
      `
        INSERT INTO loans (
          member_id,
          book_id,
          borrowing_date,
          due_date
        )
        VALUES ($1, $2, CURRENT_DATE, $3)
        RETURNING
          id,
          member_id,
          book_id,
          borrowing_date,
          due_date,
          return_date
      `,
      [memberId, bookId, dueDate]
    );

    // Diminuer le nombre de livres disponibles
    await client.query(
      `
        UPDATE books
        SET available_copies = available_copies - 1
        WHERE id = $1
      `,
      [bookId]
    );

    await client.query('COMMIT');

    return loanResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// Retourner un livre
export async function returnLoanModel(loanId) {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Verrouiller l'emprunt
    const loanResult = await client.query(
      `
        SELECT
          id,
          member_id,
          book_id,
          borrowing_date,
          due_date,
          return_date
        FROM loans
        WHERE id = $1
        FOR UPDATE
      `,
      [loanId]
    );

    const loan = loanResult.rows[0];

    // Emprunt inexistant
    if (!loan) {
      await client.query('ROLLBACK');
      return null;
    }

    // Déjà retourné
    if (loan.return_date !== null) {
      await client.query('ROLLBACK');
      return false;
    }

    // Enregistrer le retour
    const returnedResult = await client.query(
      `
        UPDATE loans
        SET return_date = CURRENT_DATE
        WHERE id = $1
        RETURNING
          id,
          member_id,
          book_id,
          borrowing_date,
          due_date,
          return_date
      `,
      [loanId]
    );

    // Augmenter le nombre de livres disponibles
    await client.query(
      `
        UPDATE books
        SET available_copies = available_copies + 1
        WHERE id = $1
      `,
      [loan.book_id]
    );

    await client.query('COMMIT');

    return returnedResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}