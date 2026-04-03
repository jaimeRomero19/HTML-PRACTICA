let contador = 0;

const contadorElemento = document.getElementById("contador");
const notificacion = document.getElementById("notificacion");

function agregarCarrito(producto) {
    contador++;
    contadorElemento.textContent = contador;

    mostrarNotificacion(producto);
}

function mostrarNotificacion(producto) {
    notificacion.textContent = `${producto} agregado al carrito 🛒`;
    notificacion.style.display = "block";

    setTimeout(() => {
        notificacion.style.display = "none";
    }, 2000);
}