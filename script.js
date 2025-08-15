document.addEventListener('DOMContentLoaded', function() {
    // Desplazamiento suave para los enlaces de navegación
    document.querySelectorAll('nav ul li a, .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Evita el comportamiento predeterminado del enlace (salto instantáneo)
            e.preventDefault();

            // Obtiene el ID de la sección (ej. "#inicio", "#productos")
            const targetId = this.getAttribute('href');
            // Busca el elemento de la sección
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                // Desplaza suavemente hacia la sección
                targetSection.scrollIntoView({
                    behavior: 'smooth' // Esta es la magia del scroll suave
                });
            }
        });
    });

    // Animación al hacer scroll para los elementos de productos y promociones
    // Usaremos Intersection Observer para detectar cuando los elementos entran en el viewport

    const itemsToAnimate = document.querySelectorAll('.product-item, .promo-item');

    const observerOptions = {
        root: null, // El viewport es el elemento raíz
        rootMargin: '0px',
        threshold: 0.2 // El callback se ejecutará cuando al menos el 20% del elemento sea visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si el elemento es visible, le aplicamos la animación
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                // Puedes añadir una clase si prefieres animar con CSS puro y tener más control
                // entry.target.classList.add('fade-in-up-animated');
                
                // Deja de observar este elemento una vez que se ha animado
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Oculta los elementos inicialmente y los observa
    itemsToAnimate.forEach(item => {
        item.style.opacity = 0; // Se oculta el elemento
        item.style.transform = 'translateY(30px)'; // Se desplaza ligeramente hacia abajo
        item.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out'; // Transición para la animación
        observer.observe(item); // Empieza a observar el elemento
    });
});