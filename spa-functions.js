// ===== FUNCIONES SPA =====

// Historial de navegación
let historialNavegacion = [];
let vistaActual = 'dashboard';

// Función para mostrar una vista específica
function mostrarVista(vista) {
    // Ocultar todas las vistas
    document.querySelectorAll('.vista').forEach(v => v.style.display = 'none');
    document.getElementById('pagina-dashboard').style.display = 'none';
    
    // Agregar al historial
    if (vistaActual !== vista) {
        historialNavegacion.push(vistaActual);
        vistaActual = vista;
    }
    
    // Mostrar la vista solicitada
    if (vista === 'dashboard') {
        document.getElementById('pagina-dashboard').style.display = 'block';
        cargarDashboard();
    } else {
        const vistaElement = document.getElementById(`vista-${vista}`);
        if (vistaElement) {
            vistaElement.style.display = 'block';
            cargarDatosVista(vista);
        }
    }
}

// Función para regresar a la vista anterior
function regresarVista() {
    if (historialNavegacion.length > 0) {
        const vistaAnterior = historialNavegacion.pop();
        mostrarVista(vistaAnterior);
    } else {
        mostrarVista('dashboard');
    }
}

// Función para cargar datos de una vista específica
function cargarDatosVista(vista) {
    const alumno = JSON.parse(localStorage.getItem('alumno'));
    if (!alumno || !alumno.matricula) {
        mostrarMensaje('Debes iniciar sesión para acceder a esta función.', 'error');
        setTimeout(() => mostrarVista('dashboard'), 2000);
        return;
    }
    
    switch(vista) {
        case 'boleta':
            cargarBoleta(alumno.matricula);
            break;
        case 'kardex':
            cargarKardex(alumno.matricula);
            break;
        case 'documentos':
            cargarDocumentos(alumno.matricula);
            break;
        case 'reinscripcion':
            // No necesita carga adicional
            break;
        case 'beca':
            cargarBecas(alumno.matricula);
            break;
        case 'recuperacion':
            cargarRecuperacion(alumno.matricula);
            break;
    }
}

// Función para cargar boleta
async function cargarBoleta(matricula) {
    try {
        const response = await fetch(`http://localhost:3001/api/boleta/${matricula}`);
        const data = await response.json();
        
        if (!Array.isArray(data) || data.length === 0) {
            mostrarMensaje('No se encontró boleta de calificaciones.', 'error');
            return;
        }
        
        // Llenar datos del alumno
        document.getElementById('nombre-boleta').textContent = data[0].nombre_completo;
        document.getElementById('matricula-boleta').textContent = data[0].matricula;
        document.getElementById('carrera-boleta').textContent = data[0].carrera;
        
        // Llenar tabla de materias
        const tbody = document.querySelector('#tablaMaterias-boleta tbody');
        tbody.innerHTML = '';
        data.forEach(m => {
            if (!m.clave) return;
            tbody.innerHTML += `
                <tr>
                    <td>${m.clave}</td>
                    <td>${m.asignatura}</td>
                    <td>${m.creditos}</td>
                    <td class="${m.estado === 'Aprobada' ? 'grade-pass' : 'grade-fail'}">${m.calificacion ?? '-'}</td>
                    <td>${m.estado || '-'}</td>
                </tr>
            `;
        });
    } catch (error) {
        mostrarMensaje('Error al cargar la boleta.', 'error');
    }
}

// Función para cargar kardex
async function cargarKardex(matricula) {
    try {
        const response = await fetch(`http://localhost:3001/api/boleta/${matricula}`);
        const data = await response.json();
        
        if (!Array.isArray(data) || data.length === 0) {
            mostrarMensaje('No se encontró información del kardex.', 'error');
            return;
        }
        
        // Llenar datos del alumno
        document.getElementById('nombre-kardex').textContent = data[0].nombre_completo;
        document.getElementById('matricula-kardex').textContent = data[0].matricula;
        document.getElementById('carrera-kardex').textContent = data[0].carrera;
        document.getElementById('promedio-kardex').textContent = data[0].promedio_general || 'N/A';
        
        // Llenar tabla del kardex
        const tbody = document.querySelector('#tablaKardex tbody');
        tbody.innerHTML = '';
        data.forEach(m => {
            if (!m.clave) return;
            tbody.innerHTML += `
                <tr>
                    <td>2025-1</td>
                    <td>${m.asignatura}</td>
                    <td>${m.creditos}</td>
                    <td class="${m.estado === 'Aprobada' ? 'grade-pass' : 'grade-fail'}">${m.calificacion ?? '-'}</td>
                    <td>${m.estado || '-'}</td>
                </tr>
            `;
        });
    } catch (error) {
        mostrarMensaje('Error al cargar el kardex.', 'error');
    }
}

// Función para cargar documentos
async function cargarDocumentos(matricula) {
    try {
        const response = await fetch(`http://localhost:3001/api/documentos/${matricula}`);
        const data = await response.json();
        
        const tbody = document.querySelector('#tablaDocumentos-spa tbody');
        tbody.innerHTML = '';
        
        if (!Array.isArray(data) || data.length === 0) {
            mostrarMensaje('No hay documentos registrados.', 'error');
            return;
        }
        
        data.forEach(doc => {
            tbody.innerHTML += `
                <tr>
                    <td>${doc.tipo}</td>
                    <td><span class="status status-${doc.estado.toLowerCase()}">${doc.estado}</span></td>
                    <td>${doc.estado === 'Listo' && doc.url ? 
                        `<a class='action-btn' href='${doc.url}' target='_blank'><i class='fas fa-download'></i> Descargar</a>` : 
                        `<button class='action-btn' onclick='subirDocumento("${doc.tipo}")'><i class='fas fa-upload'></i> Subir</button>`}
                    </td>
                </tr>
            `;
        });
    } catch (error) {
        mostrarMensaje('Error al cargar los documentos.', 'error');
    }
}

// Función para cargar becas
async function cargarBecas(matricula) {
    try {
        const response = await fetch(`http://localhost:3001/api/becas/${matricula}`);
        const data = await response.json();
        
        const becasContent = document.getElementById('becas-content');
        becasContent.innerHTML = '';
        
        if (!Array.isArray(data) || data.length === 0) {
            mostrarMensaje('No hay becas registradas.', 'error');
            return;
        }
        
        data.forEach(beca => {
            let statusClass = 'status-disponible';
            if (beca.estado === 'Solicitada') statusClass = 'status-solicitada';
            if (beca.estado === 'Aprobada') statusClass = 'status-aprobada';
            
            becasContent.innerHTML += `
                <div class="beca-card">
                    <div class="beca-header">
                        <span class="beca-title">${beca.tipo}</span>
                        <span class="beca-status ${statusClass}">${beca.estado}</span>
                    </div>
                    <div class="beca-requisitos">Requisitos: (ver detalles en convocatoria)</div>
                    ${beca.estado === 'Disponible' ? 
                        `<button class='beca-btn' onclick='solicitarBeca("${beca.tipo}")'><i class='fas fa-paper-plane'></i> Solicitar</button>` : 
                        beca.estado === 'Solicitada' ? 
                        `<button class='beca-btn' style='background:#bdbdbd;cursor:not-allowed;' disabled><i class='fas fa-clock'></i> En revisión</button>` : 
                        `<button class='beca-btn' style='background:#2196F3;'><i class='fas fa-check'></i> Ver Detalles</button>`}
                </div>
            `;
        });
    } catch (error) {
        mostrarMensaje('Error al cargar las becas.', 'error');
    }
}

// Función para cargar recuperación de materias
async function cargarRecuperacion(matricula) {
    try {
        const response = await fetch(`http://localhost:3001/api/boleta/${matricula}`);
        const data = await response.json();
        
        const subjectsGrid = document.getElementById('subjectsGrid-spa');
        subjectsGrid.innerHTML = '';
        
        // Filtrar solo materias no aprobadas
        const materiasAdeudadas = data.filter(m => m.estado !== 'Aprobada' && m.clave);
        
        if (materiasAdeudadas.length === 0) {
            mostrarMensaje('No tienes materias adeudadas para recuperación.', 'info');
            return;
        }
        
        materiasAdeudadas.forEach(materia => {
            subjectsGrid.innerHTML += `
                <div class="subject-card" data-subject="${materia.clave}" data-cost="79">
                    <div class="subject-header">
                        <div class="subject-info">
                            <h3>${materia.asignatura}</h3>
                            <span class="subject-code">${materia.clave}</span>
                        </div>
                        <div class="cost-badge">$79</div>
                    </div>
                    <div class="subject-details">
                        <div class="detail-item">
                            <i class="fas fa-calendar"></i>
                            <span>Cuatrimestre: 3°</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-clock"></i>
                            <span>Duración: 1 dia</span>
                        </div>
                        <div class="detail-item">
                            <i class="fas fa-star"></i>
                            <span>Créditos: ${materia.creditos}</span>
                        </div>
                    </div>
                    <div class="checkbox-custom">
                        <i class="fas fa-check"></i>
                    </div>
                </div>
            `;
        });
        
        // Agregar eventos a las tarjetas
        document.querySelectorAll('#subjectsGrid-spa .subject-card').forEach(card => {
            card.addEventListener('click', function() {
                toggleSubjectSelection(this);
            });
        });
    } catch (error) {
        mostrarMensaje('Error al cargar las materias de recuperación.', 'error');
    }
}

// Función para mostrar mensajes
function mostrarMensaje(msg, tipo = 'info') {
    const div = document.createElement('div');
    div.style.cssText = 'margin:20px 0;padding:16px;border-radius:10px;text-align:center;font-weight:600;';
    if (tipo === 'error') div.style.background = '#ffebee', div.style.color = '#c62828';
    else if (tipo === 'exito') div.style.background = '#e8f5e8', div.style.color = '#2e7d32';
    else div.style.background = '#e3f2fd', div.style.color = '#1976D2';
    div.textContent = msg;
    
    // Insertar al inicio del contenedor actual
    const container = document.querySelector('.vista[style*="display: block"] .container') || 
                     document.querySelector('#pagina-dashboard .contenido-principal');
    if (container) {
        container.insertBefore(div, container.firstChild);
        setTimeout(() => div.remove(), 5000);
    }
}

// Función para descargar boleta
function descargarBoleta() {
    window.print();
}

// Función para subir documento
function subirDocumento(tipo) {
    mostrarMensaje('Funcionalidad de subida de documento en desarrollo.', 'info');
}

// Función para subir nuevo documento
function subirNuevoDocumento() {
    const input = document.getElementById('inputDocumento-spa');
    if (!input.files.length) {
        mostrarMensaje('Selecciona un archivo para subir.', 'error');
        return;
    }
    mostrarMensaje('Subida de documentos en desarrollo.', 'info');
}

// Función para seleccionar método de pago
function seleccionarMetodoPago(element) {
    document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
    element.classList.add('selected');
    document.getElementById('btnPagar-spa').style.display = 'flex';
}

// Función para procesar pago
async function procesarPago() {
    const alumno = JSON.parse(localStorage.getItem('alumno'));
    if (!alumno || !alumno.matricula) {
        mostrarMensaje('Sesión inválida. Inicia sesión nuevamente.', 'error');
        setTimeout(() => mostrarVista('dashboard'), 1800);
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3001/api/reinscripcion/${alumno.matricula}`, { 
            method: 'POST' 
        });
        const data = await response.json();
        
        if (data.success) {
            const metodoSeleccionado = document.querySelector('.payment-method.selected')?.dataset.method;
            
            if (metodoSeleccionado === 'bbva') {
                document.getElementById('confirmationSection-spa').style.display = 'block';
                document.getElementById('referenceSection-spa').style.display = 'none';
                setTimeout(() => {
                    document.getElementById('confirmationSection-spa').style.display = 'none';
                }, 5000);
            } else if (metodoSeleccionado === 'deposito') {
                const referencia = 'BBVA-' + Math.floor(100000000 + Math.random() * 900000000);
                document.getElementById('referenciaPago-spa').textContent = referencia;
                document.getElementById('referenceSection-spa').style.display = 'block';
                document.getElementById('confirmationSection-spa').style.display = 'none';
            }
        } else {
            mostrarMensaje(data.mensaje || 'No se pudo procesar la reinscripción.', 'error');
        }
    } catch (error) {
        mostrarMensaje('Error al conectar con el servidor. Intenta más tarde.', 'error');
    }
}

// Función para solicitar beca
async function solicitarBeca(tipo) {
    const alumno = JSON.parse(localStorage.getItem('alumno'));
    if (!alumno || !alumno.matricula) {
        mostrarMensaje('Sesión inválida. Inicia sesión nuevamente.', 'error');
        setTimeout(() => mostrarVista('dashboard'), 1800);
        return;
    }
    
    try {
        const response = await fetch(`http://localhost:3001/api/becas/${alumno.matricula}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ tipo })
        });
        const data = await response.json();
        
        if (data.success) {
            mostrarMensaje('Solicitud de beca enviada.', 'exito');
        } else {
            mostrarMensaje(data.mensaje || 'No se pudo solicitar la beca.', 'error');
        }
    } catch (error) {
        mostrarMensaje('Error al conectar con el servidor. Intenta más tarde.', 'error');
    }
}

// Variables para recuperación de materias
let selectedSubjects = [];
let totalCost = 0;

// Función para alternar selección de materia
function toggleSubjectSelection(card) {
    const subjectId = card.dataset.subject;
    const cost = parseInt(card.dataset.cost);
    
    if (card.classList.contains('selected')) {
        card.classList.remove('selected');
        selectedSubjects = selectedSubjects.filter(s => s.id !== subjectId);
        totalCost -= cost;
    } else {
        if (selectedSubjects.length >= 3) {
            mostrarMensaje('Solo puedes seleccionar hasta 3 materias para recuperación.', 'error');
            return;
        }
        
        card.classList.add('selected');
        selectedSubjects.push({
            id: subjectId,
            name: card.querySelector('h3').textContent,
            cost: cost
        });
        totalCost += cost;
    }
    
    updateSelectionSummary();
}

// Función para actualizar resumen de selección
function updateSelectionSummary() {
    const summaryDiv = document.getElementById('selectionSummary-spa');
    const selectedSubjectsDiv = document.getElementById('selectedSubjects-spa');
    const totalCostDiv = document.getElementById('totalCost-spa');
    const paymentSection = document.getElementById('paymentSection-spa');
    const processPaymentBtn = document.getElementById('processPaymentBtn-spa');
    
    if (selectedSubjects.length > 0) {
        summaryDiv.style.display = 'block';
        paymentSection.style.display = 'block';
        processPaymentBtn.style.display = 'flex';
        
        totalCostDiv.textContent = `$${totalCost.toLocaleString()}`;
        
        selectedSubjectsDiv.innerHTML = selectedSubjects.map(subject => `
            <div class="selected-subject-tag">
                <span>${subject.name}</span>
                <span style="font-weight: 600;">$${subject.cost.toLocaleString()}</span>
            </div>
        `).join('');
    } else {
        summaryDiv.style.display = 'none';
        paymentSection.style.display = 'none';
        processPaymentBtn.style.display = 'none';
    }
}

// Función para limpiar selección
function clearSelection() {
    selectedSubjects = [];
    totalCost = 0;
    
    document.querySelectorAll('#subjectsGrid-spa .subject-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    updateSelectionSummary();
}

// Función para procesar pago de recuperación
function processPayment() {
    if (selectedSubjects.length === 0) {
        mostrarMensaje('Debes seleccionar al menos una materia.', 'error');
        return;
    }
    
    mostrarMensaje('Pago procesado exitosamente. Recibirás confirmación por correo.', 'exito');
    clearSelection();
}

// Función para mostrar formulario de nueva contraseña
function mostrarFormularioNuevaPassword() {
    document.getElementById('recovery-success').style.display = 'none';
    document.getElementById('form-nueva-password').style.display = 'block';
}

// Función para manejar recuperación de contraseña
function manejarRecuperacionPassword(event) {
    event.preventDefault();
    const email = document.getElementById('emailRecuperar').value;
    
    if (!email) {
        mostrarMensaje('Ingresa tu correo institucional.', 'error');
        return;
    }
    
    document.getElementById('formRecuperarPassword').style.display = 'none';
    document.getElementById('recovery-success').style.display = 'block';
}

// Función para manejar cambio de contraseña
function manejarCambioPassword(event) {
    event.preventDefault();
    const nuevaPassword = document.getElementById('nuevaPassword').value;
    const confirmarPassword = document.getElementById('confirmarPassword').value;
    
    if (nuevaPassword !== confirmarPassword) {
        mostrarMensaje('Las contraseñas no coinciden.', 'error');
        return;
    }
    
    if (nuevaPassword.length < 6) {
        mostrarMensaje('La contraseña debe tener al menos 6 caracteres.', 'error');
        return;
    }
    
    mostrarMensaje('Contraseña cambiada exitosamente.', 'exito');
    setTimeout(() => mostrarVista('dashboard'), 2000);
}

// Función para retorno seguro
function retornoSeguro() {
    localStorage.removeItem('alumno');
    historialNavegacion = [];
    vistaActual = 'dashboard';
    mostrarVista('dashboard');
    mostrarMensaje('Sesión cerrada exitosamente.', 'exito');
}

// Función para cargar dashboard
function cargarDashboard() {
    const alumno = JSON.parse(localStorage.getItem('alumno'));
    if (alumno) {
        document.getElementById('titulo-bienvenida').textContent = `¡Hola ${alumno.nombre_completo}, bienvenido al SICA!`;
        document.getElementById('avatar-usuario').textContent = alumno.nombre_completo.split(' ').map(n => n[0]).join('');
    }
}

// Inicializar eventos cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Eventos para recuperación de contraseña
    const formRecuperar = document.getElementById('formRecuperarPassword');
    if (formRecuperar) {
        formRecuperar.addEventListener('submit', manejarRecuperacionPassword);
    }
    
    const formNuevaPassword = document.getElementById('formNuevaPassword');
    if (formNuevaPassword) {
        formNuevaPassword.addEventListener('submit', manejarCambioPassword);
    }
    
    // Modificar los enlaces de navegación existentes
    document.querySelectorAll('.enlace-navegacion').forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            const seccion = this.dataset.seccion;
            mostrarVista(seccion);
        });
    });
    
    // Modificar los clics de documentos
    document.querySelectorAll('.tarjeta-documento').forEach(tarjeta => {
        tarjeta.addEventListener('click', function() {
            const tipo = this.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
            if (tipo) {
                mostrarVista(tipo);
            }
        });
    });
}); 