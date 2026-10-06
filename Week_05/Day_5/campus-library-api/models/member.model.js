import { pool } from '../db/pool.js';

// Récupérer tous les membres
export async function findAllMembers() {
  const result = await pool.query(`
    SELECT
      id,
      full_name,
      email,
      joining_date
    FROM members
    ORDER BY id
  `);

  return result.rows;
}

// Récupérer un membre par son ID
export async function findMemberById(memberId) {
  const result = await pool.query(
    `
      SELECT
        id,
        full_name,
        email,
        joining_date
      FROM members
      WHERE id = $1
    `,
    [memberId]
  );

  return result.rows[0];
}

// Créer un membre
export async function createMemberModel(
  fullName,
  email,
  joiningDate
) {
  const result = await pool.query(
    `
      INSERT INTO members (
        full_name,
        email,
        joining_date
      )
      VALUES (
        $1,
        $2,
        COALESCE($3, CURRENT_DATE)
      )
      RETURNING
        id,
        full_name,
        email,
        joining_date
    `,
    [fullName, email, joiningDate || null]
  );

  return result.rows[0];
}

// Récupérer les emprunts d'un membre
export async function findMemberLoans(memberId) {
  const result = await pool.query(
    `
      SELECT
        l.id,
        l.book_id,
        b.title AS book_title,
        l.borrowing_date,
        l.due_date,
        l.return_date
      FROM loans AS l
      JOIN books AS b
        ON l.book_id = b.id
      WHERE l.member_id = $1
      ORDER BY l.id
    `,
    [memberId]
  );

  return result.rows;
}