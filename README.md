# 🎓 SICA - Sistema Integral de Control Académico (SPA)

## 📋 Descripción General

SICA es una plataforma web moderna desarrollada como **Single Page Application (SPA)** que permite a los estudiantes acceder a sus servicios académicos de manera fluida y responsiva. El sistema incluye funcionalidades completas de gestión académica con un backend funcional.

## 🚀 Características Principales

### ✅ **Funcionalidades Implementadas**

- **🔐 Login Funcional**: Autenticación real con base de datos SQLite
- **📊 Dashboard Interactivo**: Estadísticas académicas en tiempo real
- **📄 Boleta de Calificaciones**: Visualización y descarga de calificaciones
- **🎓 Kárdex Académico**: Historial completo de materias y calificaciones
- **📁 Consulta de Documentos**: Gestión de documentos académicos
- **💰 Reinscripción**: Proceso de pago con múltiples métodos
- **🎁 Trámite de Beca**: Solicitud y seguimiento de becas
- **🔄 Recuperación de Materias**: Selección y pago de materias adeudadas
- **🔑 Recuperación de Contraseña**: Sistema de recuperación simulado
- **🛡️ Retorno Seguro**: Cierre de sesión seguro
- **📱 Diseño Responsivo**: Compatible con todos los dispositivos

### 🎨 **Características de UX/UI**

- **SPA (Single Page Application)**: Navegación fluida sin recargas
- **Diseño Moderno**: Interfaz elegante con gradientes y efectos visuales
- **Animaciones Suaves**: Transiciones fluidas entre secciones
- **Feedback Visual**: Mensajes de confirmación y errores claros
- **Navegación Intuitiva**: Botón de regreso y historial de navegación
- **Paleta de Colores Consistente**: Verde institucional (#4CAF50)

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con Flexbox y Grid
- **JavaScript ES6+**: Funcionalidad dinámica
- **Font Awesome**: Iconografía profesional

### **Backend**
- **Node.js**: Runtime de JavaScript
- **Express.js**: Framework web
- **SQLite3**: Base de datos ligera
- **CORS**: Middleware para comunicación frontend-backend

## 📦 Instalación y Configuración

### **Prerrequisitos**
- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

### **Paso 1: Clonar/Descargar el Proyecto**
```bash
# Navegar al directorio del proyecto
cd SICA_PLATAFORMA
```

### **Paso 2: Configurar el Backend**
```bash
# Navegar al directorio backend
cd backend

# Instalar dependencias
npm install

# Crear la base de datos
sqlite3 sica.db < sica.db.sql

# Iniciar el servidor backend
npm start
```

### **Paso 3: Acceder a la Aplicación**
1. Abrir el archivo `sica_completo_v2.html` en tu navegador
2. El backend debe estar ejecutándose en `http://localhost:3001`

## 👥 Usuarios de Prueba

| Matrícula | Nombre | Carrera | Contraseña |
|-----------|--------|---------|------------|
| 2021030123 | ALEXIS RAYMUNDO | Ingeniería en Sistemas Computacionales | 123456 |
| 2021030124 | MARÍA GONZÁLEZ LÓPEZ | Ingeniería Industrial | 123456 |
| 2021030125 | JUAN CARLOS PÉREZ | Ingeniería Mecánica | 123456 |
| 2021030126 | ANA LUCÍA MARTÍNEZ | Ingeniería en Sistemas Computacionales | 123456 |
| 2021030127 | CARLOS EDUARDO RODRÍGUEZ | Ingeniería Industrial | 123456 |
| 2021030128 | SOFÍA ELENA HERNÁNDEZ | Ingeniería Mecánica | 123456 |
| 2021030129 | DIEGO ARMANDO SÁNCHEZ | Ingeniería en Sistemas Computacionales | 123456 |
| 2021030130 | VALENTINA MORALES | Ingeniería Industrial | 123456 |
| 2021030131 | ROBERTO JOSÉ FLORES | Ingeniería Mecánica | 123456 |
| 2021030132 | GABRIELA ISABEL VARGAS | Ingeniería en Sistemas Computacionales | 123456 |

## 🎯 Guía de Uso

### **1. Inicio de Sesión**
- Ingresa tu matrícula (10 dígitos)
- Ingresa tu contraseña (mínimo 6 caracteres)
- Haz clic en "Iniciar Sesión"

### **2. Navegación SPA**
- **Inicio**: Dashboard principal con estadísticas
- **Boleta de Calificaciones**: Ver y descargar calificaciones
- **Kardex Académico**: Historial completo de materias
- **Consulta de Documentos**: Gestionar documentos académicos
- **Reinscripción**: Proceso de pago ($1,700)
- **Trámite de Beca**: Solicitar becas disponibles
- **Recuperación**: Seleccionar materias para recuperar
- **Cambio de Contraseña**: Recuperar contraseña olvidada
- **Retorno Seguro**: Cerrar sesión de forma segura

### **3. Funcionalidades Específicas**

#### **📄 Boleta de Calificaciones**
- Muestra información del estudiante
- Tabla de materias con calificaciones
- Opción de descarga (imprimir)

#### **📁 Consulta de Documentos**
- Lista de documentos disponibles
- Estados: Listo, Pendiente, Rechazado
- Acciones: Descargar o Subir

#### **💰 Reinscripción**
- Pago fijo de $1,700
- Métodos: BBVA en línea o Depósito físico
- Confirmación automática

#### **🎁 Trámite de Beca**
- Lista de becas disponibles
- Estados: Disponible, Solicitada, Aprobada
- Solicitud con un clic

#### **🔄 Recuperación de Materias**
- Selección de hasta 3 materias
- Costo por materia: $79
- Múltiples métodos de pago

#### **🔑 Recuperación de Contraseña**
- Ingreso de correo institucional
- Enlace de restablecimiento (demo)
- Formulario de nueva contraseña

## 🔧 Estructura del Proyecto

```
SICA_PLATAFORMA/
├── sica_completo_v2.html          # Aplicación SPA principal
├── backend/                        # Servidor backend
│   ├── index.js                   # Servidor Express
│   ├── package.json               # Dependencias Node.js
│   ├── sica.db.sql               # Script de base de datos
│   └── README.md                 # Documentación backend
├── spa-navigation.js              # Funciones de navegación SPA
├── README_SICA_SPA_FINAL.md      # Este archivo
└── [archivos HTML individuales]   # Vistas originales
```

## 🌐 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/login` | Autenticación de usuario |
| GET | `/api/alumno/:matricula` | Datos del estudiante |
| GET | `/api/boleta/:matricula` | Calificaciones del estudiante |
| GET | `/api/documentos/:matricula` | Documentos del estudiante |
| GET | `/api/becas/:matricula` | Becas disponibles |
| POST | `/api/reinscripcion/:matricula` | Procesar reinscripción |
| POST | `/api/becas/:matricula` | Solicitar beca |

## 🎨 Características de Diseño

### **Paleta de Colores**
- **Primario**: Verde institucional (#4CAF50)
- **Secundario**: Azul (#2196F3)
- **Acento**: Naranja (#FF9800)
- **Fondo**: Gradiente púrpura-azul

### **Tipografía**
- **Principal**: Segoe UI
- **Fallback**: Tahoma, Geneva, Verdana, sans-serif

### **Responsive Design**
- **Desktop**: Layout completo con sidebar
- **Tablet**: Adaptación de grid y navegación
- **Mobile**: Navegación optimizada para touch

## 🔒 Seguridad

- **Autenticación**: Validación de matrícula y contraseña
- **Sesiones**: Almacenamiento seguro en localStorage
- **CORS**: Configurado para desarrollo local
- **Validación**: Frontend y backend

## 🚀 Optimizaciones

### **Performance**
- **SPA**: Sin recargas de página
- **Lazy Loading**: Carga de datos bajo demanda
- **Caching**: Datos en localStorage
- **Minificación**: CSS y JS optimizados

### **UX/UX**
- **Feedback Inmediato**: Mensajes de confirmación
- **Estados de Carga**: Spinners y animaciones
- **Navegación Intuitiva**: Botón de regreso
- **Accesibilidad**: Contraste y navegación por teclado




### **Datos No Cargados**
- Verificar conexión a internet
- Revisar consola del navegador (F12)
- Confirmar que el backend esté activo

