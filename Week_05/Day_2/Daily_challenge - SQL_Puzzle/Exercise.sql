CREATE TABLE FirstTab (id integer, name VARCHAR(10))
INSERT INTO FirstTab
VALUES (5, 'Pawan'),
    (6, 'Sharlee'),
    (7, 'Krish'),
    (NULL, 'Avtaar')
SELECT *
FROM FirstTab CREATE TABLE SecondTab (id integer)
INSERT INTO SecondTab
VALUES (5),
    (NULL)
SELECT *
FROM SecondTab
SELECT COUNT(*)
FROM FirstTab AS ft
WHERE ft.id NOT IN (
        SELECT id
        FROM SecondTab
        WHERE id IS NULL
    ) --The result is 0 because in SQL, a comparison with NULL returns UNKNOWN, not TRUE.
SELECT COUNT(*)
FROM FirstTab AS ft
WHERE ft.id NOT IN (
        SELECT id
        FROM SecondTab
        WHERE id = 5
    ) --The result is 2 because NOT IN (5) excludes 5 and NULL, leaving only 6 and 7.
SELECT COUNT(*)
FROM FirstTab AS ft
WHERE ft.id NOT IN (
        SELECT id
        FROM SecondTab
    ) --The result is 0 because the subquery contains NULL, making every NOT IN comparison return UNKNOWN.
SELECT COUNT(*)
FROM FirstTab AS ft
WHERE ft.id NOT IN (
        SELECT id
        FROM SecondTab
        WHERE id IS NOT NULL
    ) --The result is 2 because the subquery returns only 5, so NOT IN (5) selects 6 and 7; the NULL value is ignored.