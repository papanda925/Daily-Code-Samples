PRAGMA foreign_keys = OFF;
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers(id)
);
INSERT INTO customers VALUES (1, '山田商店');
INSERT INTO orders VALUES (101, 1), (102, 2);
PRAGMA foreign_keys = ON;
PRAGMA foreign_keys;
PRAGMA foreign_key_check;

PRAGMA foreign_key_list(orders);
SELECT id, customer_id FROM orders WHERE id = 102;

INSERT INTO customers VALUES (2, '佐藤商店');
PRAGMA foreign_key_check;
