SELECT f.title
FROM film AS f
    JOIN inventory AS i ON f.film_id = i.film_id
    JOIN rental AS r ON i.inventory_id = r.inventory_id
WHERE r.return_date IS NULL;
SELECT c.customer_id,
    c.first_name,
    c.last_name
FROM customer AS c
    JOIN rental AS r ON c.customer_id = r.customer_id
WHERE r.return_date IS NULL
GROUP BY c.customer_id,
    c.first_name,
    c.last_name;
SELECT title
FROM film as f
    JOIN film_category as fc ON f.film_id = fc.film_id
    JOIN category as c ON fc.category_id = c.category_id
    JOIN film_actor as fa ON f.film_id = fa.film_id
    JOIN actor as a ON fa.actor_id = a.actor_id
WHERE c.name = 'Action'
    AND a.first_name = 'Joe'
    AND a.last_name = 'Swank';