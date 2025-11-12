// Archivo script.js

// Función para la validación básica del formulario
(function () {
    'use strict'

    // Seleccionar el formulario
    const form = document.getElementById('contactForm');
    
    // Obtener el campo de email para validación específica
    const emailInput = document.getElementById('email');
    
    // Función de validación de formato de email
    const isValidEmail = (email) => {
        // Regex simple para validar email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Escuchador de evento para la presentación del formulario
    form.addEventListener('submit', function (event) {
        let formIsValid = true;

        // 1. Prevenir el envío si la validación falla
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            formIsValid = false;
        }

        // 2. Validación de formato de email (personalizada)
        if (!isValidEmail(emailInput.value)) {
            emailInput.classList.add('is-invalid');
            formIsValid = false;
        } else {
            emailInput.classList.remove('is-invalid');
            emailInput.classList.add('is-valid');
        }

        // 3. Si todas las validaciones pasan, simular el envío y mostrar el modal
        if (formIsValid) {
            event.preventDefault();
            event.stopPropagation();

            // Simulacro de envío de correo (usando 'mailto' para el intento de llamada a app de correo)
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Construir el enlace mailto
            const mailtoLink = `mailto:info@amigosfieles.com?subject=Mensaje de ${nombre}&body=Correo: ${email}%0A%0AMensaje:%0A${mensaje}`;

            // Abrir la aplicación de correo (esto es lo que dispara la detección)
            window.open(mailtoLink, '_blank');
            
            // Mostrar la ventana modal de confirmación
            const confirmationModal = new bootstrap.Modal(document.getElementById('confirmationModal'));
            confirmationModal.show();
            
            // Limpiar el formulario después del simulacro
            form.reset();
            form.classList.remove('was-validated');

        } else {
            // Si la validación de Bootstrap falla, marca el formulario como validado para mostrar feedback
            form.classList.add('was-validated');
        }

    }, false);
})();


// Detección de Apertura de Correo y Ventana Modal
// La lógica para que "detecte cuando se abre la aplicación de correo" 
// es un desafío directo en JS moderno por restricciones de seguridad/UX. 
// La mejor práctica es la simulación que ya se hizo arriba: 
// 1. Abrir 'mailto:' que invoca la app. 
// 2. Mostrar inmediatamente el modal de confirmación al usuario.
// Esto garantiza la UX de confirmación sin depender de una detección imposible.

// Inicialización del Carrusel (Asegurando el funcionamiento)
document.addEventListener('DOMContentLoaded', function () {
    const testimoniosCarousel = document.getElementById('testimoniosCarousel');
    if (testimoniosCarousel) {
        new bootstrap.Carousel(testimoniosCarousel, {
            interval: false // Desactivamos el auto-slide
        });
    }
});