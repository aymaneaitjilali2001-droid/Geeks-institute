import {
  createLoanModel,
  findLoanById,
  returnLoanModel,
} from '../models/loan.model.js';

import { findBookById } from '../models/book.model.js';

import { findMemberById } from '../models/member.model.js';

export async function createLoan(req, res, next) {
  try {
    const {
      member_id,
      book_id,
      due_date,
    } = req.body;

    // Vérifier que le membre existe
    const member = await findMemberById(member_id);

    if (!member) {
      return res.status(404).json({
        error: 'Member not found',
      });
    }

    // Vérifier que le livre existe
    const book = await findBookById(book_id);

    if (!book) {
      return res.status(404).json({
        error: 'Book not found',
      });
    }

    // Vérifier la disponibilité
    if (book.available_copies <= 0) {
      return res.status(409).json({
        error: 'Book is not available',
      });
    }

    const loan = await createLoanModel(
      member_id,
      book_id,
      due_date
    );

    res.status(201).json(loan);
  } catch (error) {
    next(error);
  }
}

export async function returnLoan(req, res, next) {
  try {
    const loanId = req.params.id;

    const loan = await findLoanById(loanId);

    if (!loan) {
      return res.status(404).json({
        error: 'Loan not found',
      });
    }

    // Vérifier si le livre a déjà été retourné
    if (loan.return_date !== null) {
      return res.status(409).json({
        error: 'Loan has already been returned',
      });
    }

    const returnedLoan = await returnLoanModel(loanId);

    res.json(returnedLoan);
  } catch (error) {
    next(error);
  }
}