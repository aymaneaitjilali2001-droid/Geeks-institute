select *
FROM items
ORDER BY price ASC;
select *
FROM items
WHERE price >= 80
ORDER BY price DESC;
select first_name,
    last_name
FROM customers
ORDER BY first_name ASC
LIMIT 3;
select first_name
FROM customers
ORDER BY first_name;