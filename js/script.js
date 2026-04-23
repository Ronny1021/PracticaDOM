const miFormulario = document.getElementById('formulario-contacto');
const elDivLista = document.getElementById('lista-contactos');
const inputIndex = document.getElementById('index-edicion');
const btnAccion = document.getElementById('btn-accion');

let listaContactos = JSON.parse(localStorage.getItem('contactos_taller')) || [];

// AQUÍ SE PINTA LA LISTA EN PANTALLA
function mostrarContactos() {
    elDivLista.innerHTML = '';

    listaContactos.forEach((persona, index) => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-contacto';
        
        let icono = persona.genero === 'mujer' ? '👩‍💼' : '👨‍💼';

        tarjeta.innerHTML = `
            <div class="info-izquierda">
                <span>${icono}</span>
                <span><b>${persona.nombre} ${persona.apellido}</b> – ${persona.ciudad}</span>
            </div>
            <div class="acciones-derecha">
                <button onclick="prepararEdicion(${index})" class="btn-icono">📝</button>
                <button onclick="borrar(${index})" class="btn-icono">🗑️</button>
            </div>
        `;
        elDivLista.appendChild(tarjeta);
    });
}

// AQUÍ SE GUARDA O SE ACTUALIZA EL CONTACTO
miFormulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const telefono = document.getElementById('telefono').value;
    const ciudad = document.getElementById('ciudad').value;
    const direccion = document.getElementById('direccion').value;
    const genero = document.querySelector('input[name="genero"]:checked')?.value;
    const index = parseInt(inputIndex.value);

    if (!genero) { alert("Selecciona un género"); return; }

    const contacto = { nombre, apellido, telefono, ciudad, direccion, genero };

    if (index === -1) {
        // Es un contacto nuevo
        listaContactos.push(contacto);
    } else {
        // Estamos editando uno existente
        listaContactos[index] = contacto;
        inputIndex.value = "-1"; // Resetear el modo edición
        btnAccion.innerText = "AGREGAR";
        btnAccion.style.backgroundColor = "#007bff";
    }

    localStorage.setItem('contactos_taller', JSON.stringify(listaContactos));
    miFormulario.reset();
    mostrarContactos();
});

// AQUÍ LA FUNCIÓN PARA EDITAR: Sube los datos al formulario
function prepararEdicion(index) {
    const p = listaContactos[index];
    
    // Llenamos los inputs con lo que ya estaba guardado
    document.getElementById('nombre').value = p.nombre;
    document.getElementById('apellido').value = p.apellido;
    document.getElementById('telefono').value = p.telefono;
    document.getElementById('ciudad').value = p.ciudad;
    document.getElementById('direccion').value = p.direccion;
    document.querySelector(`input[name="genero"][value="${p.genero}"]`).checked = true;

    // Cambiamos el formulario a "Modo Edición"
    inputIndex.value = index;
    btnAccion.innerText = "ACTUALIZAR";
    btnAccion.style.backgroundColor = "#28a745"; // Color verde para avisar que edita
    
    // Sube al formulario para que el usuario lo vea
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function borrar(index) {
    if(confirm("¿Eliminar contacto?")) {
        listaContactos.splice(index, 1);
        localStorage.setItem('contactos_taller', JSON.stringify(listaContactos));
        mostrarContactos();
    }
}

mostrarContactos();