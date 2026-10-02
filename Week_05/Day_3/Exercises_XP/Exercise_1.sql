SELECT *
FROM language;
SELECT *
FROM film;
SELECT f.title,
    f.description,
    l.name
FROM film AS f
    INNER JOIN language AS l ON f.language_id = l.language_id;
SELECT f.title,
    f.description,
    l.name
FROM language AS l
    LEFT JOIN film AS f ON f.language_id = l.language_id;
CREATE TABLE new_film(
    id SERIAL PRIMARY KEY,
    name VARCHAR (50)
);
INSERT INTO new_film (name)
VALUES ('Harry Potter'),
    ('Harry Potter 2'),
    ('Harry Potter 3');
CREATE TABLE customer_review (
    review_id SERIAL PRIMARY KEY,
    film_id INTEGER NOT NULL REFERENCES new_film(id) ON DELETE CASCADE language_id INTEGER NOT NULL REFERENCES language(language_id),
    title VARCHAR(50),
    score INTEGER CHECK (
        score BETWEEN 1 AND 10
    ),
    review_text TEXT,
    last_update TIMESTAMP
);
INSERT INTO customer_review (
        film_id,
        language_id,
        title,
        score,
        review_text,
        last_update
    )
VALUES (
        1,
        1,
        'Great movie',
        9,
        'I really enjoyed this movie.',
        CURRENT_TIMESTAMP
    ),
    (
        2,
        1,
        'Very good',
        8,
        'The story was interesting and entertaining.',
        CURRENT_TIMESTAMP
    );
-- Deleting a film also deletes its reviews because film_id uses ON DELETE CASCADE.
DELETE FROM film
WHERE film_id = 1;