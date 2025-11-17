// Comprobar si hay una sesión activa al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('stremFriendUser');
    const rememberMe = localStorage.getItem('stremFriendRememberMe') === 'true';

    if (savedUser && rememberMe) {
        // Si hay un usuario guardado y recordar sesión está activado
        const user = JSON.parse(savedUser);
        showPlatform(user);
    }
});

// Funcionalidad para alternar entre login y registro
document.getElementById('showRegister').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('registerBox').style.display = 'block';
});

document.getElementById('showRegisterLink').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('registerBox').style.display = 'block';
});

document.getElementById('showLogin').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('registerBox').style.display = 'none';
});

// Manejo del formulario de login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Simulación de login exitoso
    if (email && password) {
        const user = {
            email: email,
            name: email.split('@')[0] // Nombre a partir del email
        };

        // Guardar en localStorage si el usuario quiere recordar sesión
        if (rememberMe) {
            localStorage.setItem('stremFriendUser', JSON.stringify(user));
            localStorage.setItem('stremFriendRememberMe', 'true');
        } else {
            // Si no quiere recordar sesión, limpiar cualquier dato previo
            localStorage.removeItem('stremFriendUser');
            localStorage.removeItem('stremFriendRememberMe');
        }

        showPlatform(user);
    } else {
        alert('Por favor, completa todos los campos');
    }
});

// Manejo del formulario de registro
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Las contraseñas no coinciden');
        return;
    }

    // Simulación de registro exitoso
    if (name && email && password) {
        const user = {
            email: email,
            name: name
        };

        // Guardar en localStorage
        localStorage.setItem('stremFriendUser', JSON.stringify(user));
        localStorage.setItem('stremFriendRememberMe', 'true');

        alert('¡Cuenta creada con éxito! Bienvenido a Strem Friend Pro.');
        showPlatform(user);
    }
});

// Mostrar la plataforma
function showPlatform(user) {
    document.getElementById('loginContainer').style.display = 'none';
    document.getElementById('platform').style.display = 'block';

    // Mostrar inicial del usuario en el avatar
    document.getElementById('userAvatar').textContent = user.name.charAt(0).toUpperCase();

    // Actualizar interfaz con el nombre del usuario
    const heroTitle = document.querySelector('.hero-title');
    heroTitle.textContent = `Bienvenido, ${user.name}`;
}

// Menú desplegable de usuario
document.getElementById('userAvatar').addEventListener('click', function() {
    document.getElementById('userDropdown').classList.toggle('show');
});

// Cerrar menú desplegable al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.user-avatar')) {
        document.getElementById('userDropdown').classList.remove('show');
    }
});

// Cerrar sesión
document.getElementById('logoutButton').addEventListener('click', function() {
    // Eliminar datos de sesión
    localStorage.removeItem('stremFriendUser');
    localStorage.removeItem('stremFriendRememberMe');

    // Ocultar plataforma y mostrar login
    document.getElementById('platform').style.display = 'none';
    document.getElementById('loginContainer').style.display = 'flex';

    // Limpiar formularios
    document.getElementById('loginForm').reset();
});

// Efecto de cambio de fondo en el header al hacer scroll
window.addEventListener('scroll', function() {
    const header = document.getElementById('main-header');
    if (header && window.scrollY > 50) {
        header.classList.add('scrolled');
    } else if (header) {
        header.classList.remove('scrolled');
    }
});

// Toggle del buscador
document.getElementById('searchToggle').addEventListener('click', function() {
    const searchContainer = document.getElementById('searchContainer');
    searchContainer.classList.toggle('active');

    if (searchContainer.classList.contains('active')) {
        document.getElementById('inputBusqueda').focus();
    }
});

function verPelicula(url, img, titulo) {
    const historial = JSON.parse(localStorage.getItem('historial')) || [];

    const ahora = new Date();
    let hora = ahora.getHours();
    const minutos = ahora.getMinutes().toString().padStart(2, '0');
    const ampm = hora >= 12 ? 'PM' : 'AM';
    hora = hora % 12 || 12;
    const hora12 = `${hora}:${minutos} ${ampm}`;
    const fechaCompleta = `${ahora.toLocaleDateString()} - ${hora12}`;

    const nueva = { url, img, titulo, fecha: fechaCompleta };
    const sinDuplicados = historial.filter(p => p.url !== url);
    sinDuplicados.unshift(nueva);
    localStorage.setItem('historial', JSON.stringify(sinDuplicados.slice(0, 20)));

    window.location.href = url;
}

function buscar() {
    const valor = document.getElementById("inputBusqueda").value.toLowerCase();
    const peliculas = document.querySelectorAll(".pelicula");
    peliculas.forEach(p => {
        const texto = p.innerText.toLowerCase();
        p.style.display = texto.includes(valor) ? "" : "none";
    });

    // Mostrar mensaje si no hay resultados
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        const visiblePelis = section.querySelectorAll('.pelicula:not([style*="display: none"])').length;
        if (visiblePelis === 0) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }
    });
}
