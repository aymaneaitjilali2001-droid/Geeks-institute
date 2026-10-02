UPDATE film
SET language_id = 2
WHERE film_id IN (1, 2, 3);
-- A customer is linked to an existing store and address through foreign keys.
SELECT tc.constraint_name,
    kcu.column_name,
    ccu.table_name AS referenced_table,
    ccu.column_name AS referenced_column
FROM information_schema.table_constraints AS tc
    JOIN information_schema.key_column_usage AS kcu ON tc.constraint_name = kcu.constraint_name
    JOIN information_schema.constraint_column_usage AS ccu ON tc.constraint_name = ccu.constraint_name
WHERE tc.table_name = 'customer'
    AND tc.constraint_type = 'FOREIGN KEY';
DROP TABLE customer_review;
SELECT COUNT(*)
FROM rental
WHERE return_date IS NULL;
SELECT DISTINCT f.title,
    f.replacement_cost
FROM rental AS r
    JOIN inventory AS i ON r.inventory_id = i.inventory_id
    JOIN film AS f ON i.film_id = f.film_id
WHERE r.return_date IS NULL
ORDER BY f.replacement_cost DESC
LIMIT 30;
SELECT f.title
FROM film AS f
    JOIN film_actor AS fa ON f.film_id = fa.film_id
    JOIN actor AS a ON fa.actor_id = a.actor_id
WHERE f.description ILIKE '%sumo%'
    AND a.first_name = 'Penelope'
    AND a.last_name = 'Monroe';
SELECT f.title,
    f.length,
    f.rating
FROM film AS f
    JOIN film_category AS fc ON f.film_id = fc.film_id
    JOIN category AS c ON fc.category_id = c.category_id
WHERE f.length < 60
    AND f.rating = 'R'
    AND c.name = 'Documentary';
SELECT f.title
FROM customer AS c
    JOIN rental AS r ON c.customer_id = r.customer_id
    JOIN inventory AS i ON r.inventory_id = i.inventory_id
    JOIN film AS f ON i.film_id = f.film_id
WHERE c.first_name = 'Matthew'
    AND c.last_name = 'Mahan'
    AND r.amount > 4.00
    AND r.return_date BETWEEN '2005-07-28' AND '2005-08-01';
SELECT DISTINCT f.title,
    f.description,
    f.replacement_cost
FROM customer AS c
    JOIN rental AS r ON c.customer_id = r.customer_id
    JOIN inventory AS i ON r.inventory_id = i.inventory_id
    JOIN film AS f ON i.film_id = f.film_id
WHERE c.first_name = 'Matthew'
    AND c.last_name = 'Mahan'
    AND (
        f.title ILIKE '%boat%'
        OR f.description ILIKE '%boat%'
    );