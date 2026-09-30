CREATE TABLE customer (
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50),
    last_name VARCHAR(50) NOT NULL
);
CREATE TABLE customer_profile (
    id SERIAL PRIMARY KEY,
    isLoggedIn BOOLEAN DEFAULT FALSE,
    customer_id INTEGER UNIQUE REFERENCES customer(id)
);
INSERT INTO customer (first_name, last_name)
VALUES ('John', 'Doe'),
    ('Jerome', 'Lalu'),
    ('Lea', 'Rive');
INSERT INTO customer_profile (isLoggedIn, customer_id)
VALUES (
        TRUE,
        (
            SELECT id
            FROM customer
            WHERE first_name = 'John'
                AND last_name = 'Doe'
        )
    );
INSERT INTO customer_profile (isLoggedIn, customer_id)
VALUES (
        FALSE,
        (
            SELECT id
            FROM customer
            WHERE first_name = 'Jerome'
                AND last_name = 'Lalu'
        )
    );
SELECT c.first_name
FROM customer AS c
    INNER JOIN customer_profile AS cp ON c.id = cp.customer_id
WHERE cp.isLoggedIn = TRUE;
--part 2
CREATE TABLE Book (
    book_id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL
);
INSERT INTO Book (title, author)
VALUES ('Alice In Wonderland', 'Lewis Carroll'),
    ('Harry Potter', 'J.K Rowling'),
    ('To kill a mockingbird', 'Harper Lee');
CREATE TABLE Student (
    student_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    age INTEGER CHECK (age <= 15)
);
INSERT INTO Student (name, age)
VALUES ('John', 12),
    ('Lera', 11),
    ('Patrick', 10),
    ('Bob', 14);
CREATE TABLE Library (
    book_fk_id INTEGER REFERENCES Book(book_id) ON DELETE CASCADE ON UPDATE CASCADE,
    student_fk_id INTEGER REFERENCES Student(student_id) ON DELETE CASCADE ON UPDATE CASCADE,
    borrowed_date DATE,
    PRIMARY KEY (book_fk_id, student_fk_id)
);
INSERT INTO Library (book_fk_id, student_fk_id, borrowed_date)
VALUES (
        (
            SELECT book_id
            FROM Book
            WHERE title = 'Alice In Wonderland'
        ),
        (
            SELECT student_id
            FROM Student
            WHERE name = 'John'
        ),
        '2022-02-15'
    ),
    (
        (
            SELECT book_id
            FROM Book
            WHERE title = 'To kill a mockingbird'
        ),
        (
            SELECT student_id
            FROM Student
            WHERE name = 'Bob'
        ),
        '2021-03-03'
    ),
    (
        (
            SELECT book_id
            FROM Book
            WHERE title = 'Alice In Wonderland'
        ),
        (
            SELECT student_id
            FROM Student
            WHERE name = 'Lera'
        ),
        '2021-05-23'
    ),
    (
        (
            SELECT book_id
            FROM Book
            WHERE title = 'Harry Potter'
        ),
        (
            SELECT student_id
            FROM Student
            WHERE name = 'Bob'
        ),
        '2021-08-12'
    );
SELECT *
from student as s
    FULL JOIN library as l ON s.student_id = l.student_fk_id
    full JOIN book as b ON l.book_fk_id = b.book_id
SELECT s.name,
    b.title
FROM Library AS l
    JOIN Student AS s ON l.student_fk_id = s.student_id
    JOIN Book AS b ON l.book_fk_id = b.book_id;
SELECT AVG(s.age) AS average_age
FROM Library AS l
    JOIN Student AS s ON l.student_fk_id = s.student_id
    JOIN Book AS b ON l.book_fk_id = b.book_id
WHERE b.title = 'Alice In Wonderland';
DELETE FROM Student
WHERE name = 'John';
--Automatically delete the related rows in the junction table.