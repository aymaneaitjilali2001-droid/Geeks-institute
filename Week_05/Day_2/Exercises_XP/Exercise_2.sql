select *
from customer;
SELECT CONCAT(first_name, ' ', last_name) AS full_name
FROM customer;
select create_date as create_date
from customer
GROUP BY create_date;
select *
from customer
ORDER BY first_name DESC;
SELECT film_id,
    title,
    description,
    release_year,
    rental_rate
FROM film
ORDER BY rental_rate ASC;
SELECT address,
    phone
FROM address
    JOIN city ON address.city_id = city.city_id
WHERE city.city = 'Texas';
SELECT *
FROM film
WHERE film_id IN (15, 150)
SELECT film_id,
    title,
    description,
    length,
    rental_rate
FROM film
WHERE title = 'African Egg';
SELECT film_id,
    title,
    description,
    length,
    rental_rate
FROM film
WHERE title LIKE 'Af%';
SELECT *
from film
ORDER BY rental_rate ASC
LIMIT 10;
SELECT *
FROM film
ORDER BY rental_rate ASC
LIMIT 10 OFFSET 10;
SELECT c.first_name,
    c.last_name,
    p.amount,
    p.payment_date
FROM customer c
    JOIN payment p ON c.customer_id = p.customer_id
ORDER BY c.customer_id;
SELECT film.film_id,
    film.title
FROM film
    LEFT JOIN inventory ON film.film_id = inventory.film_id
WHERE inventory.film_id IS NULL;
SELECT city.city,
    country.country
FROM city
    JOIN country ON city.country_id = country.country_id;
SELECT c.customer_id,
    c.first_name,
    c.last_name,
    p.amount,
    p.payment_date
FROM customer c
    JOIN payment p ON c.customer_id = p.customer_id
ORDER BY p.staff_id ASC;