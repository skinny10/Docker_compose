const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a MySQL
const dbConfig = {
  host: process.env.DB_HOST || 'mysql-carlos',
  user: process.env.DB_USER || 'carlos',
  password: process.env.DB_PASSWORD || 'carlos123',
  database: process.env.DB_NAME || 'db_carlos_ramos'
};

let connection;

// Función para conectar a la base de datos con reintentos
async function connectWithRetry() {
  const maxRetries = 10;
  let retries = 0;

  while (retries < maxRetries) {
    try {
      connection = await mysql.createConnection(dbConfig);
      console.log('✅ Conexión exitosa a MySQL');
      
      // Crear tabla si no existe
      await connection.execute(`
        CREATE TABLE IF NOT EXISTS students (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(255) NOT NULL,
          age INT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
      `);
      console.log('✅ Tabla students verificada/creada');
      return;
    } catch (error) {
      retries++;
      console.log(`❌ Intento ${retries}/${maxRetries} - Error al conectar: ${error.message}`);
      if (retries < maxRetries) {
        console.log('⏳ Reintentando en 5 segundos...');
        await new Promise(resolve => setTimeout(resolve, 5000));
      } else {
        console.error('❌ No se pudo conectar a MySQL después de múltiples intentos');
        process.exit(1);
      }
    }
  }
}

// Rutas de la API

// 🎯 Endpoint personalizado con apellido "ramos" que retorna nombre completo
app.get('/ramos', (req, res) => {
  res.json({
    fullName: 'Carlos Rafael Ramos Molina',
    message: 'Endpoint personalizado con apellido Ramos',
    timestamp: new Date().toISOString()
  });
});

// 📋 Obtener todos los estudiantes (READ)
app.get('/students', async (req, res) => {
  try {
    const [rows] = await connection.execute('SELECT * FROM students ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener estudiantes:', error);
    res.status(500).json({ error: 'Error al obtener estudiantes' });
  }
});

// 📝 Obtener un estudiante por ID (READ)
app.get('/students/:id', async (req, res) => {
  try {
    const [rows] = await connection.execute('SELECT * FROM students WHERE id = ?', [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener estudiante:', error);
    res.status(500).json({ error: 'Error al obtener estudiante' });
  }
});

// ➕ Crear nuevo estudiante (CREATE)
app.post('/students', async (req, res) => {
  const { name, age } = req.body;
  
  if (!name || !age) {
    return res.status(400).json({ error: 'Nombre y edad son requeridos' });
  }

  try {
    const [result] = await connection.execute(
      'INSERT INTO students (name, age) VALUES (?, ?)',
      [name, age]
    );
    res.status(201).json({
      id: result.insertId,
      name,
      age,
      message: 'Estudiante creado exitosamente'
    });
  } catch (error) {
    console.error('Error al crear estudiante:', error);
    res.status(500).json({ error: 'Error al crear estudiante' });
  }
});

// ✏️ Actualizar estudiante (UPDATE)
app.put('/students/:id', async (req, res) => {
  const { name, age } = req.body;
  
  if (!name || !age) {
    return res.status(400).json({ error: 'Nombre y edad son requeridos' });
  }

  try {
    const [result] = await connection.execute(
      'UPDATE students SET name = ?, age = ? WHERE id = ?',
      [name, age, req.params.id]
    );
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    
    res.json({ message: 'Estudiante actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar estudiante:', error);
    res.status(500).json({ error: 'Error al actualizar estudiante' });
  }
});

// 🗑️ Eliminar estudiante (DELETE)
app.delete('/students/:id', async (req, res) => {
  try {
    const [result] = await connection.execute('DELETE FROM students WHERE id = ?', [req.params.id]);
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Estudiante no encontrado' });
    }
    
    res.json({ message: 'Estudiante eliminado exitosamente' });
  } catch (error) {
    console.error('Error al eliminar estudiante:', error);
    res.status(500).json({ error: 'Error al eliminar estudiante' });
  }
});

// 🏥 Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    database: connection ? 'Connected' : 'Disconnected',
    timestamp: new Date().toISOString()
  });
});

// Ruta raíz
app.get('/', (req, res) => {
  res.json({
    message: 'API de Carlos Rafael Ramos Molina',
    version: '1.0.0',
    endpoints: {
      personalized: 'GET /ramos',
      students: {
        getAll: 'GET /students',
        getOne: 'GET /students/:id',
        create: 'POST /students',
        update: 'PUT /students/:id',
        delete: 'DELETE /students/:id'
      },
      health: 'GET /health'
    }
  });
});

// Iniciar servidor
async function startServer() {
  await connectWithRetry();
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    console.log(`👤 API de Carlos Rafael Ramos Molina`);
  });
}

startServer();