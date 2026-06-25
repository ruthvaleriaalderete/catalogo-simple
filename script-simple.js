/* ============ BOTI: ASISTENTE FLOTANTE ============ */

const respuestasBoti = {
  categorias: "Tenemos productos para Rostro, Cabello, Cuerpo, y Ritual & Spa. Podés scrollear el catálogo para verlos todos con su precio y descripción.",
  envios: "¡Sí! Hacemos envíos a todo el país 🌿",
  pagos: "Aceptamos efectivo, transferencia bancaria y todas las tarjetas de crédito y débito."
};

function inicializarBoti(){

  const launcher = document.getElementById("botiLauncher");
  const panel = document.getElementById("botiPanel");
  const cerrar = document.getElementById("botiCerrar");
  const cuerpo = document.getElementById("botiCuerpo");
  const opciones = document.getElementById("botiOpciones");

  launcher.addEventListener("click", () => {
    panel.classList.add("abierto");
    launcher.style.display = "none";
  });

  cerrar.addEventListener("click", () => {
    panel.classList.remove("abierto");
    launcher.style.display = "flex";
  });

  opciones.addEventListener("click", (e) => {
    const boton = e.target.closest(".boti-opcion");
    if(!boton) return;

    const burbujaUsuario = document.createElement("div");
    burbujaUsuario.className = "boti-burbuja usuario";
    burbujaUsuario.textContent = boton.textContent;
    cuerpo.appendChild(burbujaUsuario);

    const burbujaBot = document.createElement("div");
    burbujaBot.className = "boti-burbuja bot";
    burbujaBot.textContent = respuestasBoti[boton.dataset.r] || "Gracias por tu consulta, te respondemos a la brevedad.";

    setTimeout(() => {
      cuerpo.appendChild(burbujaBot);
      cuerpo.scrollTop = cuerpo.scrollHeight;
    }, 400);
  });
}

document.addEventListener("DOMContentLoaded", inicializarBoti);
