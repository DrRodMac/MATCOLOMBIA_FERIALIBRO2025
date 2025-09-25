// Obtiene el botón de opciones y el popup
var btnOpciones = document.getElementById('btn-opciones');
var popupOpciones = document.getElementById('popup-opciones');
var cerrarPopup = document.getElementById('cerrar-popup');

// Muestra el popup al hacer clic en el botón de opciones
btnOpciones.onclick = function() {
    popupOpciones.classList.add('visible');
}

// Oculta el popup al hacer clic en el botón de cerrar
cerrarPopup.onclick = function() {
    popupOpciones.classList.remove('visible');
}

// Cierra el popup si el usuario hace clic fuera del contenido del popup
window.onclick = function(event) {
    if (event.target == popupOpciones) {
        popupOpciones.classList.remove('visible');
    }
}

document.getElementById('btn-iniciar-juego').onclick = function() {
    window.location.href = 'views/carga.html';
};