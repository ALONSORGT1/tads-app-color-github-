// ColorLab RGB - Selector de Colores Moderno

// Variables globales
let redValue = 127;
let greenValue = 127;
let blueValue = 127;

// Elementos del DOM actualizados para el nuevo diseño
const colorDisplay = document.getElementById('colorDisplay');
const rgbValueInput = document.getElementById('rgbValue');
const hexValueInput = document.getElementById('hexValue');
const rgbValueDisplay = document.getElementById('rgbValueDisplay');
const hexValueDisplay = document.getElementById('hexValueDisplay');
const redSlider = document.getElementById('redSlider');
const greenSlider = document.getElementById('greenSlider');
const blueSlider = document.getElementById('blueSlider');
const redValueSpan = document.getElementById('redValue');
const greenValueSpan = document.getElementById('greenValue');
const blueValueSpan = document.getElementById('blueValue');
const redInput = document.getElementById('redInput');
const greenInput = document.getElementById('greenInput');
const blueInput = document.getElementById('blueInput');
const applyValuesBtn = document.getElementById('applyValues');
const clearValuesBtn = document.getElementById('clearValues');
const rgbStringInput = document.getElementById('rgbStringInput');
const parseRgbStringBtn = document.getElementById('parseRgbString');
const rgbStringError = document.getElementById('rgbStringError');
const randomColorBtn = document.getElementById('randomColor');
const resetColorBtn = document.getElementById('resetColor');
const copyHexBtn = document.getElementById('copyHex');
const copyRgbBtn = document.getElementById('copyRgb');

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar los valores
    updateAllControls();
    updateColorDisplay();
    updateColorValues();
    
    // Event listeners para controles deslizantes
    redSlider.addEventListener('input', handleSliderChange);
    greenSlider.addEventListener('input', handleSliderChange);
    blueSlider.addEventListener('input', handleSliderChange);
    
    // Event listeners para campos de entrada
    redInput.addEventListener('input', validateInput);
    greenInput.addEventListener('input', validateInput);
    blueInput.addEventListener('input', validateInput);
    
    // Event listener para Enter en campos de entrada
    redInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') applyInputValues();
    });
    greenInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') applyInputValues();
    });
    blueInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') applyInputValues();
    });
    
    // Event listeners para botones
    applyValuesBtn.addEventListener('click', applyInputValues);
    clearValuesBtn.addEventListener('click', clearInputValues);
    randomColorBtn.addEventListener('click', generateRandomColor);
    resetColorBtn.addEventListener('click', resetToDefault);
    parseRgbStringBtn.addEventListener('click', parseRgbString);
    copyHexBtn.addEventListener('click', copyHexToClipboard);
    copyRgbBtn.addEventListener('click', copyRgbToClipboard);
    
    // Event listener para Enter en campo de texto RGB
    rgbStringInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') parseRgbString();
    });
    
    // Event listener para hacer clic en el display de color
    colorDisplay.addEventListener('click', function() {
        copyHexToClipboard();
        showNotification('HEX copiado al portapapeles!', 'success');
    });
    
    // Inicializar tooltips de Bootstrap
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Manejar cambio en controles deslizantes
function handleSliderChange(e) {
    const slider = e.target;
    const value = parseInt(slider.value);
    
    switch(slider.id) {
        case 'redSlider':
            redValue = value;
            redValueSpan.textContent = value;
            redInput.value = value;
            break;
        case 'greenSlider':
            greenValue = value;
            greenValueSpan.textContent = value;
            greenInput.value = value;
            break;
        case 'blueSlider':
            blueValue = value;
            blueValueSpan.textContent = value;
            blueInput.value = value;
            break;
    }
    
    updateColorDisplay();
    updateColorValues();
}

// Validar campo de entrada
function validateInput(e) {
    const input = e.target;
    const value = parseInt(input.value);
    
    // Limpiar clases anteriores
    input.classList.remove('is-invalid', 'is-valid');
    
    if (isNaN(value)) {
        input.classList.add('is-invalid');
        return false;
    }
    
    if (value < 0 || value > 255) {
        input.classList.add('is-invalid');
        return false;
    }
    
    input.classList.add('is-valid');
    
    // Remover clase de validación después de un tiempo
    setTimeout(() => {
        input.classList.remove('is-valid');
    }, 1000);
    
    return true;
}

// Aplicar valores desde campos de entrada
function applyInputValues() {
    // Validar todos los campos
    const redValid = validateValue(redInput.value);
    const greenValid = validateValue(greenInput.value);
    const blueValid = validateValue(blueInput.value);
    
    if (!redValid || !greenValid || !blueValid) {
        showNotification('Por favor, ingresa valores válidos (0-255)', 'error');
        return;
    }
    
    // Obtener y ajustar valores
    redValue = clampValue(parseInt(redInput.value));
    greenValue = clampValue(parseInt(greenInput.value));
    blueValue = clampValue(parseInt(blueInput.value));
    
    // Actualizar todos los controles
    updateAllControls();
    updateColorDisplay();
    updateColorValues();
    
    showNotification('Valores aplicados correctamente', 'success');
}

// Validar valor individual
function validateValue(value) {
    const num = parseInt(value);
    return !isNaN(num) && num >= 0 && num <= 255;
}

// Limpiar campos de entrada
function clearInputValues() {
    redInput.value = '';
    greenInput.value = '';
    blueInput.value = '';
    showNotification('Campos limpiados', 'info');
}

// Analizar cadena RGB
function parseRgbString() {
    const input = rgbStringInput.value.trim();
    
    if (!input) {
        showNotification('Ingresa una cadena RGB válida', 'error');
        return;
    }
    
    let numbers = [];
    
    // Extraer números según diferentes formatos
    if (input.startsWith('rgb(') && input.endsWith(')')) {
        const content = input.substring(4, input.length - 1);
        numbers = content.split(',').map(num => parseInt(num.trim()));
    } else if (input.includes(',')) {
        numbers = input.split(',').map(num => parseInt(num.trim()));
    } else if (input.includes(' ')) {
        numbers = input.split(' ').map(num => parseInt(num.trim()));
    } else {
        showNotification('Formato no reconocido. Usa: rgb(255,100,50) o 255,100,50', 'error');
        return;
    }
    
    // Validar que tengamos 3 números
    if (numbers.length !== 3 || numbers.some(isNaN)) {
        showNotification('Debes proporcionar 3 números válidos', 'error');
        return;
    }
    
    // Ajustar valores
    redValue = clampValue(numbers[0]);
    greenValue = clampValue(numbers[1]);
    blueValue = clampValue(numbers[2]);
    
    // Actualizar controles
    updateAllControls();
    updateColorDisplay();
    updateColorValues();
    
    // Limpiar campo de entrada
    rgbStringInput.value = '';
    
    showNotification('Color aplicado desde texto', 'success');
}

// Ajustar valor al rango 0-255
function clampValue(value) {
    return Math.max(0, Math.min(255, value));
}

// Actualizar todos los controles
function updateAllControls() {
    // Actualizar sliders
    redSlider.value = redValue;
    greenSlider.value = greenValue;
    blueSlider.value = blueValue;
    
    // Actualizar badges
    redValueSpan.textContent = redValue;
    greenValueSpan.textContent = greenValue;
    blueValueSpan.textContent = blueValue;
    
    // Actualizar campos de entrada
    redInput.value = redValue;
    greenInput.value = greenValue;
    blueInput.value = blueValue;
}

// Actualizar visualización del color
function updateColorDisplay() {
    const color = `rgb(${redValue}, ${greenValue}, ${blueValue})`;
    
    // Aplicar color al display principal
    colorDisplay.style.background = `linear-gradient(135deg, ${color} 0%, ${color} 100%)`;
    
    // Actualizar texto en el display
    const hex = rgbToHex(redValue, greenValue, blueValue);
    hexValueDisplay.textContent = hex;
    rgbValueDisplay.textContent = color;
    
    // Efecto de animación
    colorDisplay.style.transform = 'scale(1.02)';
    setTimeout(() => {
        colorDisplay.style.transform = 'scale(1)';
    }, 200);
}

// Actualizar valores RGB y HEX
function updateColorValues() {
    const rgbValue = `rgb(${redValue}, ${greenValue}, ${blueValue})`;
    const hexValue = rgbToHex(redValue, greenValue, blueValue);
    
    rgbValueInput.value = rgbValue;
    hexValueInput.value = hexValue;
}

// Convertir RGB a HEX
function rgbToHex(r, g, b) {
    r = clampValue(r);
    g = clampValue(g);
    b = clampValue(b);
    
    const toHex = (value) => {
        const hex = value.toString(16);
        return hex.length === 1 ? '0' + hex : hex;
    };
    
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

// Generar color aleatorio
function generateRandomColor() {
    redValue = Math.floor(Math.random() * 256);
    greenValue = Math.floor(Math.random() * 256);
    blueValue = Math.floor(Math.random() * 256);
    
    updateAllControls();
    updateColorDisplay();
    updateColorValues();
    
    showNotification('Color aleatorio generado', 'success');
}

// Reiniciar a valores por defecto
function resetToDefault() {
    redValue = 127;
    greenValue = 127;
    blueValue = 127;
    
    updateAllControls();
    updateColorDisplay();
    updateColorValues();
    
    showNotification('Valores reiniciados', 'info');
}

// Copiar HEX al portapapeles
function copyHexToClipboard() {
    const hex = hexValueInput.value;
    copyToClipboard(hex);
    showNotification('HEX copiado al portapapeles', 'success');
}

// Copiar RGB al portapapeles
function copyRgbToClipboard() {
    const rgb = rgbValueInput.value;
    copyToClipboard(rgb);
    showNotification('RGB copiado al portapapeles', 'success');
}

// Función genérica para copiar al portapapeles
function copyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    // Eliminar notificaciones anteriores
    const oldNotifications = document.querySelectorAll('.notification-toast');
    oldNotifications.forEach(notification => notification.remove());
    
    // Crear nueva notificación
    const notification = document.createElement('div');
    notification.className = `notification-toast alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        border: none;
        border-radius: 12px;
    `;
    
    notification.innerHTML = `
        <div class="d-flex align-items-center">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
            <span>${message}</span>
            <button type="button" class="btn-close ms-auto" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-eliminar después de 3 segundos
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 3000);
}

// Atajos de teclado
document.addEventListener('keydown', function(e) {
    // R para color aleatorio
    if (e.key === 'r' && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        generateRandomColor();
    }
    
    // Espacio para reiniciar
    if (e.key === ' ' && document.activeElement === document.body) {
        e.preventDefault();
        resetToDefault();
    }
    
    // Ctrl+Enter para aplicar valores
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        applyInputValues();
    }
});