// Obtener todos los elementos del menú
const menuItems = document.querySelectorAll('.menu-item');
const toggleCheckbox = document.querySelector('#toggle');

// Añadir un evento de clic a cada opción del menú
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        // Desmarcar el checkbox para cerrar el menú
        toggleCheckbox.checked = false;
    });
});
