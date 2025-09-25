// Lista de imágenes de personajes (debe coincidir con el orden en personajes.html)
const imagenes = [
    "../img/oso_ante.png",
    "../img/delfin_rosa.png",
    "../img/rana_dor.png",
    "../img/capibara.png",
    "../img/ave_condor.png",
    "../img/hipopotamo.png"
];

// Recupera el personaje propio y el del rival
let propio = localStorage.getItem('personajeElegido');
let rival = localStorage.getItem('personajeRival');

propio = propio !== null ? parseInt(propio) : 0;
rival = rival !== null ? parseInt(rival) : 1;

// Validación de índices
if (isNaN(propio) || propio < 0 || propio >= imagenes.length) propio = 0;
if (isNaN(rival) || rival < 0 || rival >= imagenes.length) rival = 1;

document.getElementById('vs-propio').innerHTML = `<img src="${imagenes[propio]}" alt="Tu personaje" style="width:100%;height:100%;">`;
document.getElementById('vs-rival').innerHTML = `<img src="${imagenes[rival]}" alt="Personaje rival" style="width:100%;height:100%;">`;

// Redirige al quiz después de 3 segundos
setTimeout(() => {
    window.location.href = 'quiz.html';
}, 10000);