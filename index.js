const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// Conexión a la base de datos SQLite
const db = new sqlite3.Database(path.join(__dirname, 'sica.db'), (err) => {
  if (err) {
    console.error('Error al conectar a la base de datos:', err.message);
  } else {
    console.log('Conectado a la base de datos SQLite.');
  }
});

// Rutas de ejemplo
app.get('/', (req, res) => {
  res.send('API SICA Plataforma funcionando');
});

// Obtener datos de alumno por matrícula
app.get('/api/alumno/:matricula', (req, res) => {
  const { matricula } = req.params;
  db.get('SELECT * FROM alumnos WHERE matricula = ?', [matricula], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(404).json({ error: 'Alumno no encontrado' });
    res.json(row);
  });
});

// Obtener boleta de calificaciones
app.get('/api/boleta/:matricula', (req, res) => {
  const { matricula } = req.params;
  db.all(`SELECT a.nombre_completo, a.matricula, a.carrera, a.grado_grupo, a.edad, a.promedio_general, a.promedio_cuatrimestral, 
                 s.nombre as asignatura, s.clave, s.creditos, ad.estado, ad.calificacion
          FROM alumnos a
          LEFT JOIN adeudos ad ON a.id = ad.alumno_id
          LEFT JOIN asignaturas s ON ad.asignatura_id = s.id
          WHERE a.matricula = ?`, [matricula], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!rows || rows.length === 0) return res.status(404).json({ error: 'Boleta no encontrada' });
    res.json(rows);
  });
});

// Obtener documentos del alumno
app.get('/api/documentos/:matricula', (req, res) => {
  const { matricula } = req.params;
  db.all(`SELECT d.* FROM documentos d
          JOIN alumnos a ON d.alumno_id = a.id
          WHERE a.matricula = ?`, [matricula], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Obtener becas del alumno
app.get('/api/becas/:matricula', (req, res) => {
  const { matricula } = req.params;
  db.all(`SELECT b.* FROM becas b
          JOIN alumnos a ON b.alumno_id = a.id
          WHERE a.matricula = ?`, [matricula], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Procesar reinscripción (simulado)
app.post('/api/reinscripcion/:matricula', (req, res) => {
  // Aquí podrías actualizar el estado de reinscripción en la base de datos
  res.json({ success: true, mensaje: 'Reinscripción procesada correctamente.' });
});

// Subir documento (simulado)
app.post('/api/documentos/:matricula', (req, res) => {
  // Aquí podrías guardar el documento en la base de datos
  res.json({ success: true, mensaje: 'Documento subido correctamente.' });
});

// Solicitar beca (simulado)
app.post('/api/becas/:matricula', (req, res) => {
  // Aquí podrías guardar la solicitud de beca en la base de datos
  res.json({ success: true, mensaje: 'Solicitud de beca enviada.' });
});

// Endpoint de login funcional con contraseña
app.post('/api/login', (req, res) => {
  const { matricula, password } = req.body;
  if (!matricula || !password) return res.status(400).json({ error: 'Matrícula y contraseña requeridas' });
  
  db.get('SELECT a.*, c.password FROM alumnos a JOIN contraseñas c ON a.matricula = c.matricula WHERE a.matricula = ? AND c.password = ?', 
    [matricula, password], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(401).json({ error: 'Matrícula o contraseña incorrectos' });
    
    // No enviar la contraseña en la respuesta
    const { password, ...alumnoData } = row;
    res.json(alumnoData);
  });
});

app.listen(PORT, () => {
  console.log(`Servidor backend SICA escuchando en http://localhost:${PORT}`);
}); 