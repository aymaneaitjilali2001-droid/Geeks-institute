CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(20),
    price FLOAT
);
CREATE TABLE customers(
    id SERIAL PRIMARY KEY,
    first_name varchar(20),
    last_name varchar(20)
);
INSERT INTO items (name, price)
VALUES ('Small Desk', 100);
INSERT INTO items (name, price)
VALUES ('Large desk', 300);
INSERT INTO items (name, price)
VALUES ('Fan', 80);
INSERT INTO customers (first_name, last_name)
VALUES ('Greg', 'Jones');
INSERT INTO customers (first_name, last_name)
VALUES ('Sandra', 'Jones');
INSERT INTO customers (first_name, last_name)
VALUES ('Scott', 'Scott');
INSERT INTO customers (first_name, last_name)
VALUES ('Trevor', 'Green');
INSERT INTO customers (first_name, last_name)
VALUES ('Melanie', 'Johnson');
SELECT *
FROM items;
SELECT *
FROM items
WHERE price > 80;
SELECT *
FROM items
WHERE price < 300;
SELECT *
FROM customers
WHERE last_name = 'smith';
SELECT *
FROM customers
WHERE last_name = 'Jones';
SELECT *
FROM customers
WHERE first_name != 'Scott';