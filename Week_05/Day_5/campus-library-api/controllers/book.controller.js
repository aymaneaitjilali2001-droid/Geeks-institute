import {
  findAllBooks,
  findBookById,
  createBookModel,
  updateBookModel,
  deleteBookModel,
  hasLoanHistory,
} from '../models/book.model.js';

export async function getAllBooks(req, res, next) {
  try {
    const { title, category } = req.query;

    const books = await findAllBooks(title, category);

    res.json(books);
  } catch (error) {
    next(error);
  }
}

export async function getBookById(req, res, next) {
  try {
    const bookId = req.params.id;

    const book = await findBookById(bookId);

    if (!book) {
      return res.status(404).json({
        error: 'Book not found',
      });
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
}

export async function createBook(req, res, next) {
  try {
    const {
      title,
      author,
      category,
      total_copies,
      available_copies,
    } = req.body;

    const book = await createBookModel(
      title,
      author,
      category,
      total_copies,
      available_copies
    );

    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
}

export async function updateBook(req, res, next) {
  try {
    const bookId = req.params.id;

    const {
      title,
      author,
      category,
    } = req.body;

    const book = await updateBookModel(
      bookId,
      title,
      author,
      category
    );

    if (!book) {
      return res.status(404).json({
        error: 'Book not found',
      });
    }

    res.json(book);
  } catch (error) {
    next(error);
  }
}

export async function deleteBook(req, res, next) {
  try {
    const bookId = req.params.id;

    const book = await findBookById(bookId);

    if (!book) {
      return res.status(404).json({
        error: 'Book not found',
      });
    }

    const loanHistory = await hasLoanHistory(bookId);

    if (loanHistory) {
      return res.status(409).json({
        error: 'Cannot delete a book with loan history',
      });
    }

    await deleteBookModel(bookId);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}