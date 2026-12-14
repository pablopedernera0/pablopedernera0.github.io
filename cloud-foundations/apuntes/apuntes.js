// Ejercicios de opción múltiple de los apuntes.
// Marcado: <div class="ejercicio" data-correcta="1"> <p class="consigna">…</p>
//   <div class="opciones"><button>…</button>…</div> <p class="explicacion">…</p> </div>
// data-correcta es el índice (desde 0) del botón correcto.
document.addEventListener('DOMContentLoaded', () => {
    const ejercicios = [...document.querySelectorAll('.ejercicio')];
    const marcador = document.querySelector('.puntaje');
    let bien = 0, hechos = 0;
    const actualizar = () => {
        if (marcador) marcador.textContent = `${bien} de ${hechos} respondidas bien (total: ${ejercicios.length})`;
    };
    ejercicios.forEach(ej => {
        const correcta = Number(ej.dataset.correcta);
        const botones = [...ej.querySelectorAll('.opciones button')];
        botones.forEach((b, i) => b.addEventListener('click', () => {
            if (ej.classList.contains('respondido')) return;
            ej.classList.add('respondido');
            botones[correcta].classList.add('bien');
            if (i !== correcta) b.classList.add('mal'); else bien++;
            hechos++;
            actualizar();
        }));
    });
    actualizar();
});
