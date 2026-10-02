CREATE TABLE actors (
    actor_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL
);
INSERT INTO actors (first_name, last_name)
VALUES ('Tom', 'Hanks'),
    ('Brad', 'Pitt'),
    ('Leonardo', 'DiCaprio'),
    ('Will', 'Smith'),
    ('Morgan', 'Freeman');
SELECT COUNT(*)
FROM actors;
INSERT INTO actors (first_name, last_name)
VALUES ('', '');
SELECT *
FROM actors;
--I think the actor will be added with blank first and last names, unless the columns have a NOT NULL constraint.