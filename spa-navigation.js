// ===== NAVEGACIÓN SPA =====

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

// Función para mostrar mensajes
function mostrarMensaje(msg, tipo = 'info') {
    const div = document.createElement('div');
    div.style.cssText = 'margin:20px 0;padding:16px;border-radius:10px;text-align:center;font-weight:600;';
    if (tipo === 'error') div.style.background = '#ffebee', div.style.color = '#c62828';
    else if (tipo === 'exito') div.style.background = '#e8f5e8', div.style.color = '#2e7d32';
    else div.style.background = '#e3f2fd', div.style.color = '#1976D2';
    div.textContent = msg;
    
    const container = document.querySelector('.vista[style*="display: block"] .container') || 
                     document.querySelector('#pagina-dashboard .contenido-principal');
    if (container) {
        container.insertBefore(div, container.firstChild);
        setTimeout(() => div.remove(), 5000);
    }
}

// Función para retorno seguro
function retornoSeguro() {
    localStorage.removeItem('alumno');
    historialNavegacion = [];
    vistaActual = 'dashboard';
    mostrarVista('dashboard');
    mostrarMensaje('Sesión cerrada exitosamente.', 'exito');
} 