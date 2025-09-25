let tiempoRestante = 10;
let elegido = false;
const tiempoSpan = document.getElementById('tiempo');
const btnElegir = document.getElementById('btn-elegir');

// Cronómetro
const timer = setInterval(() => {
    tiempoRestante--;
    tiempoSpan.textContent = tiempoRestante;
    if (tiempoRestante <= 0) {
        clearInterval(timer);
        // Si no se eligió, asigna uno aleatorio
        const personajes = document.querySelectorAll('.personaje');
        let elegidoIdx = localStorage.getItem('personajeElegido');
        if (elegidoIdx === null) {
            elegidoIdx = Math.floor(Math.random() * personajes.length);
            localStorage.setItem('personajeElegido', elegidoIdx);
        }
        // Simula rival (otro personaje aleatorio diferente)
        let rival;
        do {
            rival = Math.floor(Math.random() * personajes.length);
        } while (rival == elegidoIdx);
        localStorage.setItem('personajeRival', rival);
        window.location.href = 'vs.html';
    }
}, 1000);

let seleccionado = 0;
const personajesImgs = document.querySelectorAll('.personaje');
personajesImgs.forEach((img, i) => {
    img.onclick = function() {
        // Oculta todos y muestra solo el seleccionado
        personajesImgs.forEach((el, idx) => {
            el.classList.remove('personaje-seleccionado');
            el.style.display = (idx === i) ? 'block' : 'none';
        });
        img.classList.add('personaje-seleccionado');
        seleccionado = i;
        window.actual = i;
    };
});

btnElegir.onclick = function() {
    elegido = true;
    localStorage.setItem('personajeElegido', seleccionado);
    btnElegir.disabled = true;
    btnElegir.textContent = "Esperando...";
};