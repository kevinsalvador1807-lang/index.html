/* script.js */
document.addEventListener('DOMContentLoaded', () => {
    // === LÓGICA DE NAVEGACIÓN (SPA) ===
    const navButtons = document.querySelectorAll('.nav-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 1. Quitar clase active de todos los botones y ocultar secciones
            navButtons.forEach(btn => btn.classList.remove('active', 'bg-verde-pastel', 'text-verde-oscuro'));
            tabContents.forEach(content => {
                content.classList.remove('active');
                content.classList.add('hidden');
            });

            // 2. Activar el botón presionado
            button.classList.add('active', 'bg-verde-pastel', 'text-verde-oscuro');
            
            // 3. Mostrar la sección correspondiente
            const targetId = button.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            targetSection.classList.remove('hidden');
            targetSection.classList.add('active');
        });
    });

    // === LÓGICA DEL SEGMENTO 1 (Sugerencias IA) ===
    const botonesSeleccionar = document.querySelectorAll('.btn-seleccionar');

    botonesSeleccionar.forEach(boton => {
        boton.addEventListener('click', function() {
            const tarjeta = this.closest('.sugerencia-card');
            
            // Cambiar estado visual del botón
            this.textContent = '¡Hábito Seleccionado! ✓';
            this.classList.remove('bg-naranja-accion', 'hover:bg-naranja-hover');
            this.classList.add('bg-verde-oscuro', 'hover:bg-green-800');
            
            // Cambiar estado visual de la tarjeta
            tarjeta.classList.remove('border-naranja-accion', 'bg-blanco-hueso');
            tarjeta.classList.add('border-verde-oscuro', 'bg-verde-pastel');
        });
    });

    // Inicializar estado de navegación
    const btnInicial = document.querySelector('[data-target="segmento-1"]');
    if(btnInicial) btnInicial.classList.add('bg-verde-pastel', 'text-verde-oscuro');
});
