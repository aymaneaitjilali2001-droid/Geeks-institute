SELECT *
FROM language;
UPDATE film
SET language_id = 2
WHERE film_id IN (1, 2, 3);
SELECT *
FROM customer;
--The customer table has foreign keys referencing the store and address tables. When inserting a customer, the store_id and address_id values must already exist in those tables.
DROP TABLE customer_review;
--It is an easy step if no other tables depend on customer_review. We can use DROP TABLE customer_review;.
SELECT COUNT(*)
FROM rental
WHERE return_date IS NULL;
SELECT f.title
FROM film AS f
    JOIN film_actor AS fa ON f.film_id = fa.film_id
    JOIN actor AS a ON fa.actor_id = a.actor_id
WHERE f.description ILIKE '%sumo%'
    AND a.first_name = 'Penelope'
    AND a.last_name = 'Monroe';
SELECT title,
    length,
    rating
FROM film
WHERE length < 60
    AND rating = 'R';
SELECT f.title,
    f.length,
    f.rating
FROM film AS f
    JOIN film_category AS fc ON f.film_id = fc.film_id
    JOIN category AS c ON fc.category_id = c.category_id
WHERE f.length < 60
    AND f.rating = 'R'
    AND c.name = 'Documentary';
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