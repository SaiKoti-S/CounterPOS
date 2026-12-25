-- Money is in cents. tax_rate_bp is basis points (800 = 8%).
CREATE TABLE users (
  id            INTEGER PRIMARY KEY,
  username      TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  password_hash TEXT    NOT NULL,
  full_name     TEXT    NOT NULL,
  email         TEXT,
  phone         TEXT,
  role          TEXT    NOT NULL CHECK (role IN ('ADMIN','MANAGER','CASHIER')),
  active        INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  created_at    TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE categories (
  id     INTEGER PRIMARY KEY,
  name   TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1))
) STRICT;

CREATE TABLE products (
  id          INTEGER PRIMARY KEY,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  name        TEXT    NOT NULL,
  barcode     TEXT    UNIQUE,
  description TEXT,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  cost_cents  INTEGER NOT NULL DEFAULT 0 CHECK (cost_cents >= 0),
  stock_qty   INTEGER NOT NULL DEFAULT 0,
  low_stock   INTEGER NOT NULL DEFAULT 10 CHECK (low_stock >= 0),
  active      INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1))
) STRICT;

CREATE TABLE customers (
  id      INTEGER PRIMARY KEY,
  name    TEXT NOT NULL,
  phone   TEXT UNIQUE,
  email   TEXT,
  address TEXT,
  notes   TEXT
) STRICT;

CREATE TABLE suppliers (
  id      INTEGER PRIMARY KEY,
  company TEXT NOT NULL,
  contact TEXT,
  phone   TEXT,
  email   TEXT,
  address TEXT
) STRICT;

CREATE TABLE shifts (
  id                  INTEGER PRIMARY KEY,
  user_id             INTEGER NOT NULL REFERENCES users(id),
  opened_at           TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  closed_at           TEXT,
  opening_float_cents INTEGER NOT NULL CHECK (opening_float_cents >= 0),
  counted_cents       INTEGER CHECK (counted_cents >= 0),
  notes               TEXT,
  CHECK ((closed_at IS NULL) = (counted_cents IS NULL))
) STRICT;

CREATE TABLE cash_movements (
  id           INTEGER PRIMARY KEY,
  shift_id     INTEGER NOT NULL REFERENCES shifts(id),
  user_id      INTEGER NOT NULL REFERENCES users(id),
  type         TEXT    NOT NULL CHECK (type IN ('IN','OUT')),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  reason       TEXT    NOT NULL,
  created_at   TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE sales (
  id             INTEGER PRIMARY KEY,
  receipt_no     TEXT    NOT NULL UNIQUE,
  user_id        INTEGER NOT NULL REFERENCES users(id),
  shift_id       INTEGER NOT NULL REFERENCES shifts(id),
  customer_id    INTEGER REFERENCES customers(id),
  subtotal_cents INTEGER NOT NULL CHECK (subtotal_cents >= 0),
  discount_cents INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
  tax_cents      INTEGER NOT NULL CHECK (tax_cents >= 0),
  total_cents    INTEGER NOT NULL CHECK (total_cents >= 0),
  status         TEXT    NOT NULL DEFAULT 'COMPLETED' CHECK (status IN ('HELD','COMPLETED','VOIDED')),
  created_at     TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CHECK (total_cents = subtotal_cents - discount_cents + tax_cents)
) STRICT;

CREATE TABLE sale_items (
  id               INTEGER PRIMARY KEY,
  sale_id          INTEGER NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  product_id       INTEGER NOT NULL REFERENCES products(id),
  product_name     TEXT    NOT NULL,
  quantity         INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
  tax_rate_bp      INTEGER NOT NULL CHECK (tax_rate_bp >= 0),
  discount_cents   INTEGER NOT NULL DEFAULT 0 CHECK (discount_cents >= 0)
) STRICT;

CREATE TABLE payments (
  id           INTEGER PRIMARY KEY,
  sale_id      INTEGER NOT NULL REFERENCES sales(id) ON DELETE CASCADE,
  method       TEXT    NOT NULL CHECK (method IN ('CASH','CARD')),
  amount_cents INTEGER NOT NULL CHECK (amount_cents > 0),
  created_at   TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE returns (
  id            INTEGER PRIMARY KEY,
  sale_id       INTEGER NOT NULL REFERENCES sales(id),
  user_id       INTEGER NOT NULL REFERENCES users(id),
  shift_id      INTEGER NOT NULL REFERENCES shifts(id),
  refund_method TEXT    NOT NULL CHECK (refund_method IN ('CASH','CARD')),
  refund_cents  INTEGER NOT NULL CHECK (refund_cents >= 0),
  reason        TEXT,
  created_at    TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE return_items (
  id           INTEGER PRIMARY KEY,
  return_id    INTEGER NOT NULL REFERENCES returns(id) ON DELETE CASCADE,
  sale_item_id INTEGER NOT NULL REFERENCES sale_items(id),
  quantity     INTEGER NOT NULL CHECK (quantity > 0),
  UNIQUE (return_id, sale_item_id)
) STRICT;

CREATE TABLE purchases (
  id          INTEGER PRIMARY KEY,
  supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
  user_id     INTEGER NOT NULL REFERENCES users(id),
  invoice_no  TEXT,
  total_cents INTEGER NOT NULL CHECK (total_cents >= 0),
  created_at  TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE purchase_items (
  id              INTEGER PRIMARY KEY,
  purchase_id     INTEGER NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
  product_id      INTEGER NOT NULL REFERENCES products(id),
  quantity        INTEGER NOT NULL CHECK (quantity > 0),
  unit_cost_cents INTEGER NOT NULL CHECK (unit_cost_cents >= 0)
) STRICT;

CREATE TABLE stock_movements (
  id         INTEGER PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id),
  user_id    INTEGER NOT NULL REFERENCES users(id),
  quantity   INTEGER NOT NULL CHECK (quantity <> 0),
  reason     TEXT    NOT NULL CHECK (reason IN ('SALE','PURCHASE','RETURN','DAMAGE','ADJUSTMENT')),
  ref_id     INTEGER,
  created_at TEXT    NOT NULL DEFAULT CURRENT_TIMESTAMP
) STRICT;

CREATE TABLE settings (
  id             INTEGER PRIMARY KEY CHECK (id = 1),
  store_name     TEXT    NOT NULL,
  address        TEXT,
  phone          TEXT,
  currency       TEXT    NOT NULL DEFAULT 'USD',
  tax_rate_bp    INTEGER NOT NULL DEFAULT 0 CHECK (tax_rate_bp >= 0),
  receipt_footer TEXT,
  paper_width_mm INTEGER NOT NULL DEFAULT 80 CHECK (paper_width_mm IN (58,80)),
  show_logo      INTEGER NOT NULL DEFAULT 1 CHECK (show_logo IN (0,1)),
  show_tax       INTEGER NOT NULL DEFAULT 1 CHECK (show_tax IN (0,1)),
  auto_print     INTEGER NOT NULL DEFAULT 1 CHECK (auto_print IN (0,1))
) STRICT;

INSERT INTO settings (id, store_name) VALUES (1, 'CounterPOS');

CREATE UNIQUE INDEX one_open_shift_per_user ON shifts(user_id) WHERE closed_at IS NULL;
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_sales_created ON sales(created_at);
CREATE INDEX idx_sales_shift ON sales(shift_id);
CREATE INDEX idx_sale_items_sale ON sale_items(sale_id);
CREATE INDEX idx_sale_items_product ON sale_items(product_id);
CREATE INDEX idx_payments_sale ON payments(sale_id);
CREATE INDEX idx_returns_sale ON returns(sale_id);
CREATE INDEX idx_purchase_items_purchase ON purchase_items(purchase_id);
CREATE INDEX idx_stock_product ON stock_movements(product_id);
