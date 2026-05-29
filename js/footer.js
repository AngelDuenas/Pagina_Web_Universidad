document.addEventListener("DOMContentLoaded", () => {
    // --- LÓGICA AUTOMÁTICA DE VISTA ACTIVA ---
    const rutaActual = window.location.pathname.split("/").pop();
    
    const enlacesMenu = document.querySelectorAll(".navbar-nav .nav-link, .dropdown-menu-item");
    
    enlacesMenu.forEach(enlace => {
        const hrefTarget = enlace.getAttribute("href");
        if (rutaActual === hrefTarget) {
            enlace.classList.add("active");
            
            // Si el enlace está dentro de un desplegable, activa también al padre "Acerca de"
            const dropdownPadre = enlace.closest(".dropdown");
            if (dropdownPadre) {
                dropdownPadre.querySelector(".dropdown-toggle").classList.add("active");
            }
        }
    });

    // --- FORMULARIO DE CONTACTO CENTRADO ---
    const formContacto = document.getElementById("formContactoCentrado");
    if (formContacto) {
        formContacto.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("¡Solicitud registrada de forma formal! Nos comunicaremos a la brevedad.");
            formContacto.reset();
        });
    }
});