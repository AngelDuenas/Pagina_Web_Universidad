document.addEventListener("DOMContentLoaded", () => {
    // 1. Cargar Navbar de forma dinámica
    const navbarContenedor = document.getElementById("navbar-dinamico");
    if (navbarContenedor) {
        fetch("navbar.html")
            .then(response => response.text())
            .then(html => {
                navbarContenedor.innerHTML = html;
                iluminarVistaActiva(); 
            })
            .catch(err => console.error("Error cargando el navbar:", err));
    }

    // 2. Cargar Footer de forma dinámica desde su archivo propio
    const footerContenedor = document.getElementById("footer-dinamico");
    if (footerContenedor) {
        fetch("footer.html")
            .then(response => response.text())
            .then(html => {
                footerContenedor.innerHTML = html;
            })
            .catch(err => console.error("Error cargando el footer:", err));
    }
});

// Función para marcar de forma inteligente en qué página está metido el usuario
function iluminarVistaActiva() {
    const ubicacion = window.location.pathname.split("/").pop();
    const paginaActiva = ubicacion === "" ? "index.html" : ubicacion;
    
    const enlaces = document.querySelectorAll(".navbar-nav .nav-link, .dropdown-menu-item, .btn-nav-cita");
    
    enlaces.forEach(enlace => {
        if (enlace.getAttribute("href") === paginaActiva) {
            enlace.classList.add("active");
            
            const menuDesplegable = enlace.closest(".dropdown");
            if (menuDesplegable) {
                menuDesplegable.querySelector(".dropdown-toggle").classList.add("active");
            }
        }
    });
}

// 3. Marquesina Dinámica
document.addEventListener("DOMContentLoaded", function () {
    const contenedorMarquesina = document.getElementById("marquesina-dinamica");
    if (contenedorMarquesina) {
        contenedorMarquesina.innerHTML = `
            <div class="marquesina-superior">
                <div class="marquesina-contenido">
                    <span> Carnet: 0900-26-7846 </span>
                    <span> Nombre: Angel Raul Boch Dueñas</span>
                    <span> Materia: Introduccion a los sistemas </span>
                </div>
            </div>
        `;
    }
});