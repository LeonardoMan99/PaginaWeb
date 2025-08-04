document.getElementById("ayudaContainer").innerHTML = `
  <button id="botonAyuda" class="boton-ayuda">Ayuda</button>
  <div id="modalAyuda" class="modal">
    <div class="modal-contenido">
      <span class="cerrar">&times;</span>
      <h2>¿Necesitas ayuda?</h2>
      <p>Aquí puedes encontrar orientación sobre cómo navegar esta plataforma:</p>
      <ul>
        <li><strong>Inicio:</strong> Te lleva a la página principal.</li>
        <li><strong>Unidades:</strong> Haz clic en cada una para acceder a su contenido.</li>
        <li><strong>Actividades:</strong> Están al final de cada unidad y debes completarlas.</li>
        <li><strong>Menú de navegación:</strong> Puedes usarlo para moverte fácilmente entre secciones.</li>
      </ul>
    </div>
  </div>
`;

document.getElementById("botonAyuda").onclick = () => {
  document.getElementById("modalAyuda").style.display = "block";
};

document.querySelector(".cerrar").onclick = () => {
  document.getElementById("modalAyuda").style.display = "none";
};

window.onclick = function(event) {
  if (event.target === document.getElementById("modalAyuda")) {
    document.getElementById("modalAyuda").style.display = "none";
  }
};