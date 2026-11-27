const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, '../front')));

// Base de datos SQLite
const db = new sqlite3.Database(path.join(__dirname, '../bd/velas.db'), (err) => {
  if (err) {
    console.error('Error conectando a la base de datos:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite');
  }
});

// Crear tablas si no existen
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      descripcion TEXT,
      precio REAL NOT NULL,
      aroma TEXT,
      imagen TEXT,
      stock INTEGER DEFAULT 10
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS contactos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT,
      mensaje TEXT NOT NULL,
      creado_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

// API: Obtener todos los productos
app.get('/api/productos', (req, res) => {
  db.all('SELECT id, nombre, descripcion, precio, aroma, imagen FROM productos', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// API: Obtener un producto por ID
app.get('/api/productos/:id', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM productos WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ message: 'Producto no encontrado' });
    } else {
      res.json(row);
    }
  });
});

// API: Crear un nuevo producto (admin)
app.post('/api/productos', (req, res) => {
  const { nombre, descripcion, precio, aroma, imagen } = req.body;
  const stmt = db.prepare('INSERT INTO productos (nombre, descripcion, precio, aroma, imagen, stock) VALUES (?, ?, ?, ?, ?, ?)');
  stmt.run(nombre, descripcion, precio, aroma, imagen, 10, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ id: this.lastId, message: 'Producto creado' });
    }
  });
  stmt.finalize();
});

// API: Guardar consulta de contacto
app.post('/api/contacto', (req, res) => {
  const { nombre, email, mensaje } = req.body;
  const stmt = db.prepare('INSERT INTO contactos (nombre, email, mensaje) VALUES (?, ?, ?)');
  stmt.run(nombre, email, mensaje, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ id: this.lastId, message: 'Mensaje guardado' });
    }
  });
  stmt.finalize();
});

// Ruta principal: servir index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../front/index.html'));
});

app.listen(PORT, () => {
  console.log(`🕯️ Servidor corriendo en http://localhost:${PORT}`);
  console.log(`🌐 Tu página de velas está lista`);
});