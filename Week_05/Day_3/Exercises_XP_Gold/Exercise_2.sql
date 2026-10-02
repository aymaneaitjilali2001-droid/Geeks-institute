SELECT COUNT(*) AS total_stores
FROM store;
SELECT s.store_id,
    ci.city,
    co.country,
    FROM store AS s
    JOIN address AS a ON s.address_id = a.address_id
    JOIN city AS ci ON a.city_id = ci.city_id
    JOIN country AS co ON ci.country_id = co.country_id;
SELECT s.store_id,
    SUM(f.length) AS total_film_length
FROM store AS s
    JOIN staff AS st ON s.store_id = st.store_id
    JOIN rental AS r ON st.staff_id = r.staff_id
    JOIN inventory AS i ON r.inventory_id = i.inventory_id
    JOIN film AS f ON i.film_id = f.film_id
GROUP BY s.store_id;
SELECT s.store_id,
    SUM(f.length) AS total_film_length
FROM store AS s
    JOIN staff AS st ON s.store_id = st.store_id
    JOIN rental AS r ON st.staff_id = r.staff_id
    JOIN inventory AS i ON r.inventory_id = i.inventory_id
    JOIN film AS f ON i.film_id = f.film_id
WHERE r.return_date IS NOT NULL
GROUP BY s.store_id;
SELECT c.customer_id,
    c.first_name,
    c.last_name,
    c.email,
    ci.city,
    ci.city_id
FROM customer AS c
    JOIN address AS a ON c.address_id = a.address_id
    JOIN city AS ci ON a.city_id = ci.city_id
WHERE ci.city_id IN (
        SELECT a_store.city_id
        FROM store AS s
            JOIN address AS a_store ON s.address_id = a_store.address_id
    );
SELECT c.customer_id,
    c.first_name,
    c.last_name,
    c.email,
    co.country
FROM customer AS c
    JOIN address AS a ON c.address_id = a.address_id
    JOIN city AS ci ON a.city_id = ci.city_id
    JOIN country AS co ON ci.country_id = co.country_id
WHERE co.country_id IN (
        SELECT ci_store.country_id
        FROM store AS s
            JOIN address AS a_store ON s.address_id = a_store.address_id
            JOIN city AS ci_store ON a_store.city_id = ci_store.city_id
    );
SELECT f.title,
    f.length
FROM film AS f
    JOIN film_category AS fc ON f.film_id = fc.film_id
    JOIN category AS c ON fc.category_id = c.category_id
WHERE c.name <> 'Horror'
    AND f.title NOT ILIKE ANY (
        ARRAY ['%beast%', '%monster%', '%ghost%', '%dead%', '%zombie%', '%undead%']
    )
    AND f.description NOT ILIKE ANY (
        ARRAY ['%beast%', '%monster%', '%ghost%', '%dead%', '%zombie%', '%undead%']
    );
SELECT SUM(f.length) AS total_minutes,
    SUM(f.length) / 60.0 AS total_hours,
    SUM(f.length) / 1440.0 AS total_days
FROM film AS f
    JOIN film_category AS fc ON f.film_id = fc.film_id
    JOIN category AS c ON fc.category_id = c.category_id
WHERE c.name <> 'Horror'
    AND f.title NOT ILIKE '%beast%'
    AND f.title NOT ILIKE '%monster%'
    AND f.title NOT ILIKE '%ghost%'
    AND f.title NOT ILIKE '%dead%'
    AND f.title NOT ILIKE '%zombie%'
    AND f.title NOT ILIKE '%undead%'
    AND f.description NOT ILIKE '%beast%'
    AND f.description NOT ILIKE '%monster%'
    AND f.description NOT ILIKE '%ghost%'
    AND f.description NOT ILIKE '%dead%'
    AND f.description NOT ILIKE '%zombie%'
    AND f.description NOT ILIKE '%undead%';