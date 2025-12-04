// ===============================
// BOTÓN PARA SUBIR ARRIBA
// ===============================
const btn = document.getElementById('btnTop');
btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


// ===============================
// VALIDACIÓN DEL FORMULARIO
// ===============================
const form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
        alert("Por favor completá todos los campos.");
        return;
    }

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        alert("Ingresá un correo válido.");
        return;
    }

    alert("¡Gracias por tu mensaje! Te responderemos a la brevedad 😊");
    form.reset();
});


// // ===============================
// // SELECTOR DE TEMA (CLARO / OSCURO)
// // ===============================
// const toggle = document.getElementById("temaToggle");

// if (localStorage.getItem("tema") === "dark") {
//     document.body.classList.add("dark");
//     toggle.checked = true;
// }

// toggle.addEventListener("change", () => {
//     document.body.classList.toggle("dark");
//     localStorage.setItem("tema", document.body.classList.contains("dark") ? "dark" : "light");
// });


// ===============================
// LOGIN + PANEL ADMIN
// ===============================
const btnAdmin = document.getElementById("btnAdmin");
const modal = document.getElementById("modalLogin");
const cerrar = document.querySelector(".cerrar");
const btnLogin = document.getElementById("btnLogin");
const panelAdmin = document.getElementById("panelAdmin");

// Abrir modal
btnAdmin.addEventListener("click", () => {
    modal.style.display = "block";
});

// Cerrar modal
cerrar.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
});

// Login trucho
btnLogin.addEventListener("click", () => {
    const user = document.getElementById("user").value;
    const pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "1234") {
        localStorage.setItem("sesion", "activa");
        modal.style.display = "none";
        mostrarPanel();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
});

// Mostrar panel si hay sesión guardada
function mostrarPanel() {
    panelAdmin.classList.remove("oculto");
}

// Si vuelve a cargar la página, conserva la sesión
if (localStorage.getItem("sesion") === "activa") {
    mostrarPanel();
}


// ===============================
// AGREGAR PRODUCTOS
// ===============================
let productos = JSON.parse(localStorage.getItem("productos")) || [];

const lista = document.getElementById("listaProductos");
const btnAgregar = document.getElementById("agregarProd");

function actualizarLista() {
    lista.innerHTML = "";
    productos.forEach((p, index) => {
        lista.innerHTML += `<li>${p.nombre} - $${p.precio}</li>`;
    });
}

btnAgregar.addEventListener("click", () => {
    const nombre = document.getElementById("prodNombre").value;
    const precio = document.getElementById("prodPrecio").value;

    if (!nombre || !precio) {
        alert("Completá ambos campos");
        return;
    }

    productos.push({ nombre, precio });
    localStorage.setItem("productos", JSON.stringify(productos));
    actualizarLista();

    document.getElementById("prodNombre").value = "";
    document.getElementById("prodPrecio").value = "";
});

actualizarLista();


// ===============================
// LOGOUT
// ===============================
document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("sesion");
    panelAdmin.classList.add("oculto");
});


