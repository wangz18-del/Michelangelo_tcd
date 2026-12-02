
-- =====================================================
-- THE GOLDEN FORK
-- RESTAURANT MANAGEMENT DATABASE
-- MySQL 8+
-- =====================================================


-- Create the database.

CREATE DATABASE golden_fork;

USE golden_fork;


-- =====================================================
-- 1. RESTAURANT TABLES
-- =====================================================

CREATE TABLE restaurant_tables (

    table_id INT AUTO_INCREMENT PRIMARY KEY,

    seats INT NOT NULL,

    status ENUM(
        'Available',
        'Occupied',
        'Reserved'
    ) DEFAULT 'Available'

);


-- =====================================================
-- 2. CUSTOMERS
-- =====================================================

CREATE TABLE customers (

    customer_id INT AUTO_INCREMENT PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    email VARCHAR(150),

    phone VARCHAR(30),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =====================================================
-- 3. MENU CATEGORIES
-- =====================================================

CREATE TABLE categories (

    category_id INT AUTO_INCREMENT PRIMARY KEY,

    category_name VARCHAR(100) NOT NULL UNIQUE

);


-- =====================================================
-- 4. MENU ITEMS
-- =====================================================

CREATE TABLE menu_items (

    item_id INT AUTO_INCREMENT PRIMARY KEY,

    category_id INT NOT NULL,

    item_name VARCHAR(150) NOT NULL,

    description TEXT,

    price DECIMAL(10,2) NOT NULL,

    available BOOLEAN DEFAULT TRUE,

    FOREIGN KEY (category_id)
        REFERENCES categories(category_id)

);


-- =====================================================
-- 5. EMPLOYEES
-- =====================================================

CREATE TABLE employees (

    employee_id INT AUTO_INCREMENT PRIMARY KEY,

    first_name VARCHAR(100) NOT NULL,

    last_name VARCHAR(100) NOT NULL,

    job_title VARCHAR(100),

    monthly_salary DECIMAL(10,2),

    email VARCHAR(150),

    employment_status ENUM(
        'Active',
        'Inactive'
    ) DEFAULT 'Active'

);


-- =====================================================
-- 6. ORDERS
-- =====================================================

CREATE TABLE orders (

    order_id INT AUTO_INCREMENT PRIMARY KEY,

    customer_id INT,

    table_id INT,

    employee_id INT,

    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    order_status ENUM(
        'Pending',
        'Preparing',
        'Completed',
        'Cancelled'
    ) DEFAULT 'Pending',

    total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,

    FOREIGN KEY (customer_id)
        REFERENCES customers(customer_id),

    FOREIGN KEY (table_id)
        REFERENCES restaurant_tables(table_id),

    FOREIGN KEY (employee_id)
        REFERENCES employees(employee_id)

);


-- =====================================================
-- 7. ORDER ITEMS
-- =====================================================

CREATE TABLE order_items (

    order_item_id INT AUTO_INCREMENT PRIMARY KEY,

    order_id INT NOT NULL,

    item_id INT NOT NULL,

    quantity INT NOT NULL,

    unit_price DECIMAL(10,2) NOT NULL,

    FOREIGN KEY (order_id)
        REFERENCES orders(order_id),

    FOREIGN KEY (item_id)
        REFERENCES menu_items(item_id)

);


-- =====================================================
-- 8. INVENTORY
-- =====================================================

CREATE TABLE inventory (

    ingredient_id INT AUTO_INCREMENT PRIMARY KEY,

    ingredient_name VARCHAR(150) NOT NULL,

    quantity DECIMAL(10,2) NOT NULL,

    unit VARCHAR(30),

    minimum_quantity DECIMAL(10,2) NOT NULL

);


-- =====================================================
-- 9. SAMPLE DATA
-- =====================================================

INSERT INTO categories (category_name)
VALUES
('Starter'),
('Main Course'),
('Dessert'),
('Drinks');


INSERT INTO menu_items
(category_id, item_name, description, price)
VALUES
(2, 'Wagyu Beef Fillet',
 'Premium beef with seasonal vegetables', 38.00),

(2, 'Truffle Mushroom Risotto',
 'Creamy risotto with black truffle', 24.00),

(1, 'Burrata Salad',
 'Fresh burrata, tomato and basil', 15.00),

(3, 'Chocolate Fondant',
 'Warm chocolate cake with vanilla ice cream', 12.00),

(2, 'Sea Bass',
 'Pan-seared sea bass with lemon butter', 29.00),

(4, 'Espresso',
 'Freshly brewed Italian espresso', 4.00);


INSERT INTO restaurant_tables (seats)
VALUES
(2), (4), (2), (4),
(6), (4), (2), (6);


INSERT INTO employees
(first_name, last_name, job_title, monthly_salary, email)
VALUES
('Oliver', 'Brown', 'Head Chef', 3200.00, 'oliver@example.com'),

('Emma', 'Davis', 'Restaurant Manager', 3500.00, 'emma@example.com'),

('Noah', 'Wilson', 'Waiter', 2200.00, 'noah@example.com'),

('Sophia', 'Taylor', 'Waitress', 2200.00, 'sophia@example.com');


INSERT INTO inventory
(ingredient_name, quantity, unit, minimum_quantity)
VALUES
('Beef Fillet', 12, 'kg', 5),

('Fresh Tomatoes', 3, 'kg', 5),

('Mushrooms', 8, 'kg', 3),

('Coffee Beans', 2, 'kg', 4),

('Chocolate', 10, 'kg', 3),

('Sea Bass', 7, 'kg', 3);


-- =====================================================
-- 10. EXAMPLE MYSQL QUERIES
-- =====================================================


-- A. Display the entire restaurant menu.

SELECT
    menu_items.item_name,
    categories.category_name,
    menu_items.price

FROM menu_items

JOIN categories
ON menu_items.category_id = categories.category_id;


-- B. Find all ingredients with low stock.

SELECT *

FROM inventory

WHERE quantity <= minimum_quantity;


-- C. Calculate revenue from completed orders.

SELECT

    SUM(total_amount) AS total_revenue

FROM orders

WHERE order_status = 'Completed';


-- D. Count the number of restaurant orders.

SELECT

    COUNT(*) AS total_orders

FROM orders;


-- E. Find the most expensive menu item.

SELECT *

FROM menu_items

ORDER BY price DESC

LIMIT 1;


-- F. Display all employees.

SELECT *

FROM employees;


-- G. Add a new customer.

INSERT INTO customers
(first_name, last_name, email)

VALUES
('James', 'Wilson', 'james@example.com');


-- H. Update a menu price.

UPDATE menu_items

SET price = 40.00

WHERE item_name = 'Wagyu Beef Fillet';


-- I. Update an order status.

UPDATE orders

SET order_status = 'Completed'

WHERE order_id = 1;


-- J. Delete a menu item.

-- This will only work if the item is not referenced
-- by an existing order_items record.

DELETE FROM menu_items

WHERE item_id = 6;
