CREATE TABLE order_lines (
  line_id INTEGER PRIMARY KEY,
  product_name TEXT NOT NULL,
  quantity INTEGER NOT NULL
    CHECK (typeof(quantity) = 'integer' AND quantity BETWEEN 1 AND 9999),
  unit_price_yen INTEGER NOT NULL
    CHECK (typeof(unit_price_yen) = 'integer' AND unit_price_yen BETWEEN 0 AND 100000000),
  subtotal_yen INTEGER
    GENERATED ALWAYS AS (quantity * unit_price_yen) VIRTUAL
);

INSERT INTO order_lines
  (line_id, product_name, quantity, unit_price_yen)
VALUES (1, 'USB-Cケーブル', 2, 480),
       (2, 'マウス', 1, 1280);

SELECT product_name, quantity, unit_price_yen, subtotal_yen
FROM order_lines ORDER BY line_id;

UPDATE order_lines SET quantity = 3 WHERE line_id = 1;
SELECT product_name, quantity, unit_price_yen, subtotal_yen
FROM order_lines WHERE line_id = 1;

PRAGMA table_info(order_lines);
PRAGMA table_xinfo(order_lines);
SELECT sqlite_version();
