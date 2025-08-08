-- Tabla de alumnos
CREATE TABLE IF NOT EXISTS alumnos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre_completo TEXT NOT NULL,
  matricula TEXT NOT NULL UNIQUE,
  carrera TEXT NOT NULL,
  grado_grupo TEXT NOT NULL,
  edad INTEGER NOT NULL,
  promedio_general REAL,
  promedio_cuatrimestral REAL
);

-- Tabla de contraseñas
CREATE TABLE IF NOT EXISTS contraseñas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  matricula TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  FOREIGN KEY(matricula) REFERENCES alumnos(matricula)
);

-- Tabla de asignaturas
CREATE TABLE IF NOT EXISTS asignaturas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  clave TEXT NOT NULL UNIQUE,
  creditos INTEGER NOT NULL
);

-- Tabla de adeudos (materias adeudadas)
CREATE TABLE IF NOT EXISTS adeudos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno_id INTEGER,
  asignatura_id INTEGER,
  estado TEXT,
  calificacion INTEGER,
  FOREIGN KEY(alumno_id) REFERENCES alumnos(id),
  FOREIGN KEY(asignatura_id) REFERENCES asignaturas(id)
);

-- Tabla de documentos
CREATE TABLE IF NOT EXISTS documentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno_id INTEGER,
  tipo TEXT,
  estado TEXT,
  url TEXT,
  FOREIGN KEY(alumno_id) REFERENCES alumnos(id)
);

-- Tabla de becas
CREATE TABLE IF NOT EXISTS becas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  alumno_id INTEGER,
  tipo TEXT,
  estado TEXT,
  fecha_solicitud TEXT,
  FOREIGN KEY(alumno_id) REFERENCES alumnos(id)
);

-- Datos de ejemplo - 10 usuarios ficticios
INSERT INTO alumnos (nombre_completo, matricula, carrera, grado_grupo, edad, promedio_general, promedio_cuatrimestral) VALUES
('ALEXIS RAYMUNDO', '2021030123', 'Ingeniería en Sistemas Computacionales', '3A', 21, 88.5, 90.2),
('MARÍA GONZÁLEZ LÓPEZ', '2021030124', 'Ingeniería Industrial', '2B', 20, 92.3, 94.1),
('JUAN CARLOS PÉREZ', '2021030125', 'Ingeniería Mecánica', '4C', 22, 85.7, 87.3),
('ANA LUCÍA MARTÍNEZ', '2021030126', 'Ingeniería en Sistemas Computacionales', '1A', 19, 89.2, 91.5),
('CARLOS EDUARDO RODRÍGUEZ', '2021030127', 'Ingeniería Industrial', '5B', 23, 78.9, 80.2),
('SOFÍA ELENA HERNÁNDEZ', '2021030128', 'Ingeniería Mecánica', '3C', 21, 95.1, 96.8),
('DIEGO ARMANDO SÁNCHEZ', '2021030129', 'Ingeniería en Sistemas Computacionales', '2A', 20, 82.4, 84.7),
('VALENTINA MORALES', '2021030130', 'Ingeniería Industrial', '4B', 22, 91.8, 93.2),
('ROBERTO JOSÉ FLORES', '2021030131', 'Ingeniería Mecánica', '1C', 19, 87.6, 89.1),
('GABRIELA ISABEL VARGAS', '2021030132', 'Ingeniería en Sistemas Computacionales', '5A', 23, 94.3, 95.9);

-- Contraseñas para los usuarios (password: 123456)
INSERT INTO contraseñas (matricula, password) VALUES
('2021030123', '123456'),
('2021030124', '123456'),
('2021030125', '123456'),
('2021030126', '123456'),
('2021030127', '123456'),
('2021030128', '123456'),
('2021030129', '123456'),
('2021030130', '123456'),
('2021030131', '123456'),
('2021030132', '123456');

-- Asignaturas adicionales
INSERT INTO asignaturas (nombre, clave, creditos) VALUES
('Cálculo Diferencial', 'MAT301', 8),
('Física', 'FIS201', 6),
('Análisis de Algoritmos', 'ALA404', 10),
('Estadística y Probabilidad', 'EST302', 5),
('Programación Avanzada', 'PRO401', 8),
('Mecánica de Materiales', 'MEC301', 6),
('Termodinámica', 'TER201', 7),
('Control de Calidad', 'CAL301', 5),
('Dibujo Técnico', 'DIB201', 4),
('Inglés Técnico', 'ING101', 3);

-- Adeudos para diferentes usuarios
INSERT INTO adeudos (alumno_id, asignatura_id, estado, calificacion) VALUES
-- Alexis Raymundo (ID: 1)
(1, 1, 'Aprobada', 92),
(1, 2, 'Aprobada', 85),
(1, 3, 'No Aprobada', 58),
-- María González (ID: 2)
(2, 1, 'Aprobada', 95),
(2, 2, 'Aprobada', 94),
(2, 4, 'Aprobada', 96),
-- Juan Carlos Pérez (ID: 3)
(3, 6, 'Aprobada', 87),
(3, 7, 'Aprobada', 89),
(3, 8, 'No Aprobada', 45),
-- Ana Lucía Martínez (ID: 4)
(4, 1, 'Aprobada', 91),
(4, 2, 'Aprobada', 93),
(4, 5, 'Aprobada', 89),
-- Carlos Eduardo Rodríguez (ID: 5)
(5, 8, 'Aprobada', 78),
(5, 9, 'Aprobada', 82),
(5, 10, 'No Aprobada', 52),
-- Sofía Elena Hernández (ID: 6)
(6, 6, 'Aprobada', 98),
(6, 7, 'Aprobada', 97),
(6, 8, 'Aprobada', 96),
-- Diego Armando Sánchez (ID: 7)
(7, 1, 'Aprobada', 84),
(7, 2, 'No Aprobada', 48),
(7, 3, 'Aprobada', 86),
-- Valentina Morales (ID: 8)
(8, 8, 'Aprobada', 93),
(8, 9, 'Aprobada', 94),
(8, 10, 'Aprobada', 92),
-- Roberto José Flores (ID: 9)
(9, 6, 'Aprobada', 89),
(9, 7, 'Aprobada', 88),
(9, 8, 'Aprobada', 90),
-- Gabriela Isabel Vargas (ID: 10)
(10, 1, 'Aprobada', 96),
(10, 2, 'Aprobada', 97),
(10, 3, 'Aprobada', 95);

-- Documentos para diferentes usuarios
INSERT INTO documentos (alumno_id, tipo, estado, url) VALUES
-- Alexis Raymundo
(1, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030123.pdf'),
(1, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030123.pdf'),
(1, 'INE Alumno', 'Pendiente', NULL),
(1, 'CURP Alumno', 'Rechazado', NULL),
-- María González
(2, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030124.pdf'),
(2, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030124.pdf'),
(2, 'INE Alumno', 'Listo', '/docs/ine_2021030124.pdf'),
(2, 'CURP Alumno', 'Listo', '/docs/curp_2021030124.pdf'),
-- Juan Carlos Pérez
(3, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030125.pdf'),
(3, 'Comprobante de Pago', 'Pendiente', NULL),
(3, 'INE Alumno', 'Listo', '/docs/ine_2021030125.pdf'),
(3, 'CURP Alumno', 'Rechazado', NULL),
-- Ana Lucía Martínez
(4, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030126.pdf'),
(4, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030126.pdf'),
(4, 'INE Alumno', 'Pendiente', NULL),
(4, 'CURP Alumno', 'Listo', '/docs/curp_2021030126.pdf'),
-- Carlos Eduardo Rodríguez
(5, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030127.pdf'),
(5, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030127.pdf'),
(5, 'INE Alumno', 'Listo', '/docs/ine_2021030127.pdf'),
(5, 'CURP Alumno', 'Listo', '/docs/curp_2021030127.pdf'),
-- Sofía Elena Hernández
(6, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030128.pdf'),
(6, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030128.pdf'),
(6, 'INE Alumno', 'Listo', '/docs/ine_2021030128.pdf'),
(6, 'CURP Alumno', 'Listo', '/docs/curp_2021030128.pdf'),
-- Diego Armando Sánchez
(7, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030129.pdf'),
(7, 'Comprobante de Pago', 'Pendiente', NULL),
(7, 'INE Alumno', 'Rechazado', NULL),
(7, 'CURP Alumno', 'Pendiente', NULL),
-- Valentina Morales
(8, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030130.pdf'),
(8, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030130.pdf'),
(8, 'INE Alumno', 'Listo', '/docs/ine_2021030130.pdf'),
(8, 'CURP Alumno', 'Listo', '/docs/curp_2021030130.pdf'),
-- Roberto José Flores
(9, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030131.pdf'),
(9, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030131.pdf'),
(9, 'INE Alumno', 'Pendiente', NULL),
(9, 'CURP Alumno', 'Listo', '/docs/curp_2021030131.pdf'),
-- Gabriela Isabel Vargas
(10, 'Constancia de Estudios', 'Listo', '/docs/constancia_2021030132.pdf'),
(10, 'Comprobante de Pago', 'Listo', '/docs/pago_2021030132.pdf'),
(10, 'INE Alumno', 'Listo', '/docs/ine_2021030132.pdf'),
(10, 'CURP Alumno', 'Listo', '/docs/curp_2021030132.pdf');

-- Becas para diferentes usuarios
INSERT INTO becas (alumno_id, tipo, estado, fecha_solicitud) VALUES
-- Alexis Raymundo
(1, 'Excelencia Académica', 'Disponible', NULL),
(1, 'Socioeconómica', 'Solicitada', '2024-06-01'),
(1, 'Deportiva', 'Aprobada', '2024-05-15'),
-- María González
(2, 'Excelencia Académica', 'Aprobada', '2024-05-10'),
(2, 'Socioeconómica', 'Disponible', NULL),
(2, 'Deportiva', 'Disponible', NULL),
-- Juan Carlos Pérez
(3, 'Excelencia Académica', 'Disponible', NULL),
(3, 'Socioeconómica', 'Solicitada', '2024-06-05'),
(3, 'Deportiva', 'Rechazada', '2024-04-20'),
-- Ana Lucía Martínez
(4, 'Excelencia Académica', 'Disponible', NULL),
(4, 'Socioeconómica', 'Disponible', NULL),
(4, 'Deportiva', 'Solicitada', '2024-06-10'),
-- Carlos Eduardo Rodríguez
(5, 'Excelencia Académica', 'Disponible', NULL),
(5, 'Socioeconómica', 'Aprobada', '2024-05-25'),
(5, 'Deportiva', 'Disponible', NULL),
-- Sofía Elena Hernández
(6, 'Excelencia Académica', 'Aprobada', '2024-05-01'),
(6, 'Socioeconómica', 'Disponible', NULL),
(6, 'Deportiva', 'Aprobada', '2024-04-15'),
-- Diego Armando Sánchez
(7, 'Excelencia Académica', 'Disponible', NULL),
(7, 'Socioeconómica', 'Disponible', NULL),
(7, 'Deportiva', 'Disponible', NULL),
-- Valentina Morales
(8, 'Excelencia Académica', 'Aprobada', '2024-05-20'),
(8, 'Socioeconómica', 'Disponible', NULL),
(8, 'Deportiva', 'Disponible', NULL),
-- Roberto José Flores
(9, 'Excelencia Académica', 'Disponible', NULL),
(9, 'Socioeconómica', 'Solicitada', '2024-06-15'),
(9, 'Deportiva', 'Disponible', NULL),
-- Gabriela Isabel Vargas
(10, 'Excelencia Académica', 'Aprobada', '2024-05-05'),
(10, 'Socioeconómica', 'Disponible', NULL),
(10, 'Deportiva', 'Aprobada', '2024-04-10'); 