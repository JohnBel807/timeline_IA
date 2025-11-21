document.addEventListener('DOMContentLoaded', () => {

    // 1. Seleccionar todos los elementos que queremos observar
    const timelineItems = document.querySelectorAll('.timeline li');
    const timelineSection = document.querySelector('.timeline');

    // 2. Crear el observador (Intersection Observer)
    // Esta es una API moderna y eficiente que es mejor que escuchar el evento 'scroll'
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Si el elemento es visible en la pantalla...
            if (entry.isIntersecting) {
                // ...añadimos la clase 'show' para activar la animación CSS
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // El elemento se considera visible cuando el 10% de él está en pantalla
    });

    // 3. Decirle al observador que observe cada elemento de la lista
    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // Animación especial para la línea central
    const lineObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            timelineSection.classList.add('show-line');
        }
    }, { threshold: 0.1 });

    lineObserver.observe(timelineSection);

});