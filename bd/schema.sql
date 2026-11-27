-- Schema para el emprendimiento de velas artesanales
-- Base de datos SQLite

-- Tabla de productos (velas artesanales y aromáticas)
CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  precio REAL NOT NULL,
  aroma TEXT,
  imagen TEXT,
  stock INTEGER DEFAULT 10,
  creado_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de consultas de contacto
CREATE TABLE IF NOT EXISTS contactos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  email TEXT,
  mensaje TEXT NOT NULL,
  creado_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Datos iniciales de ejemplo (velas para el catálogo)
-- Estas pueden ser reemplazadas por tus productos reales
INSERT INTO productos (nombre, descripcion, precio, aroma, imagen, stock) VALUES 
  ('Vela Lavanda Relajante', 'Vela artesanal de cera de soja con aroma natural de lavanda, ideal para relajación y descanso.', 250, 'Lavanda', 'lavanda.jpg', 10),
  ('Vela Vainilla Comfort', 'Vela perfumada con aroma a vainilla pura, crea una atmósfera cálida y acogedora.', 280, 'Vainilla', 'vainilla.jpg', 10),
  ('Vela Eucalipto Puro', 'Vela aromática con eucalipto, perfecta para renovar el aire y crear sensación de frescura.', 230, 'Eucalipto', 'eucalipto.jpg', 10),
  ('Vela Cítrico Energía', 'Combina limón y naranja dulce, ideal para momentos de energía y vitalidad.', 260, 'Cítrico', 'citrico.jpg', 10),
  ('Vela Sándalo Místico', 'Aroma profundo y terroso de sándalo, usado para meditación y ambientes tranquilos.', 320, 'Sándalo', 'sandalo.jpg', 10);

-- Vista para obtener productos con información completa (opcional para queries futuras)
CREATE VIEW vista_productos AS
SELECT id, nombre, descripcion, precio, aroma, imagen, stock, 
       CASE 
         WHEN precio < 250 THEN 'accesible'
         WHEN precio BETWEEN 250 AND 300 THEN 'premium'
         ELSE 'lujo'
       END AS categoria_precio
FROM productos;