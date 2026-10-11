-- ============================================
-- SEED DATA
-- Campus Library API
-- ============================================
-- ============================================
-- BOOKS
-- ============================================
INSERT INTO books (
        title,
        author,
        category,
        total_copies,
        available_copies
    )
VALUES ('The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 2, 0),
    ('1984', 'George Orwell', 'Dystopian', 3, 2),
    (
        'Alice in Wonderland',
        'Lewis Carroll',
        'Fantasy',
        4,
        4
    ),
    (
        'The Great Gatsby',
        'F. Scott Fitzgerald',
        'Classic',
        2,
        1
    ),
    (
        'To Kill a Mockingbird',
        'Harper Lee',
        'Classic',
        3,
        3
    ),
    (
        'Pride and Prejudice',
        'Jane Austen',
        'Romance',
        4,
        4
    ),
    (
        'The Catcher in the Rye',
        'J.D. Salinger',
        'Classic',
        2,
        2
    ),
    ('Harry Potter', 'J.K. Rowling', 'Fantasy', 5, 5),
    (
        'The Alchemist',
        'Paulo Coelho',
        'Adventure',
        3,
        3
    ),
    (
        'Clean Code',
        'Robert C. Martin',
        'Technology',
        2,
        2
    );
SELECT *
from books -- ============================================
    -- MEMBERS
    -- ============================================
INSERT INTO members (full_name, email, joining_date)
VALUES ('John Smith', 'john@example.com', '2026-09-01'),
    ('Sara Jones', 'sara@example.com', '2026-09-05'),
    (
        'Ahmed Benali',
        'ahmed@example.com',
        '2026-09-10'
    ),
    ('Emma Wilson', 'emma@example.com', '2026-09-15'),
    (
        'Youssef Amrani',
        'youssef@example.com',
        '2026-09-20'
    );
select *
from members -- ============================================
    -- LOANS
    -- ============================================
INSERT INTO loans (
        member_id,
        book_id,
        borrowing_date,
        due_date,
        return_date
    )
VALUES -- Book 1: The Hobbit
    -- 2 copies total, 2 active loans => 0 available
    (1, 1, '2026-10-01', '2026-10-15', NULL),
    (2, 1, '2026-10-02', '2026-10-16', NULL),
    -- Book 2: 1984
    -- 3 copies total, 1 active loan => 2 available
    (3, 2, '2026-10-03', '2026-10-17', NULL),
    -- Book 4: The Great Gatsby
    -- 2 copies total, 1 active overdue loan => 1 available
    (4, 4, '2026-09-15', '2026-10-01', NULL),
    -- Returned loans
    (5, 5, '2026-09-01', '2026-09-15', '2026-09-10'),
    (1, 6, '2026-09-05', '2026-09-20', '2026-09-18'),
    (2, 7, '2026-09-10', '2026-09-25', '2026-09-22'),
    (3, 8, '2026-09-12', '2026-09-27', '2026-09-20');
select *
from loans