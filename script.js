function guardarDatosPersonales() {
  const persona = {
    nombre: document.getElementById('nombre').value,
    edad: document.getElementById('edad').value,
    direccion: document.getElementById('direccion').value
  };
  localStorage.setItem('datosPersonales', JSON.stringify(persona));
  alert('✅ Datos personales guardados correctamente.');
}

function agregarFamiliar() {
  const nombreF = document.getElementById('nombreF').value;
  const parentesco = document.getElementById('parentesco').value;
  const edadF = document.getElementById('edadF').value;

  const familiar = { nombreF, parentesco, edadF };
  let lista = JSON.parse(localStorage.getItem('familiares')) || [];
  lista.push(familiar);
  localStorage.setItem('familiares', JSON.stringify(lista));
  mostrarFamiliares();
}

function mostrarFamiliares() {
  const lista = JSON.parse(localStorage.getItem('familiares')) || [];
  const ul = document.getElementById('listaFamiliares') || document.getElementById('mostrarFamiliares');
  if (!ul) return;
  ul.innerHTML = '';
  lista.forEach(f => {
    const li = document.createElement('li');
    li.textContent = `${f.nombreF} (${f.parentesco}) - ${f.edadF} años`;
    ul.appendChild(li);
  });
}

function agregarCondicion() {
  const enfermedad = document.getElementById('enfermedad').value;
  const tiempo = document.getElementById('tiempo').value;
  const tratamiento = document.getElementById('tratamiento').value;
  const observaciones = document.getElementById('observaciones').value;

  const condicion = { enfermedad, tiempo, tratamiento, observaciones };
  let lista = JSON.parse(localStorage.getItem('condiciones')) || [];
  lista.push(condicion);
  localStorage.setItem('condiciones', JSON.stringify(lista));
  mostrarCondiciones();
}

function mostrarCondiciones() {
  const lista = JSON.parse(localStorage.getItem('condiciones')) || [];
  const ul = document.getElementById('listaCondiciones') || document.getElementById('mostrarCondiciones');
  if (!ul) return;
  ul.innerHTML = '';
  lista.forEach(c => {
    const li = document.createElement('li');
    li.textContent = `${c.enfermedad} (${c.tiempo} años) - Tratamiento: ${c.tratamiento || 'N/A'}`;
    ul.appendChild(li);
  });
}


function agregarInternamiento() {
  const fecha = document.getElementById('fecha').value;
  const centro = document.getElementById('centro').value;
  const diagnostico = document.getElementById('diagnostico').value;
  const duracion = document.getElementById('duracion').value;
  const resultado = document.getElementById('resultado').value;

  const internamiento = { fecha, centro, diagnostico, duracion, resultado };
  let lista = JSON.parse(localStorage.getItem('internamientos')) || [];
  lista.push(internamiento);
  localStorage.setItem('internamientos', JSON.stringify(lista));
  mostrarInternamientos();
}

function mostrarInternamientos() {
  const lista = JSON.parse(localStorage.getItem('internamientos')) || [];
  const ul = document.getElementById('listaInternamientos') || document.getElementById('mostrarInternamientos');
  if (!ul) return;
  ul.innerHTML = '';
  lista.forEach(i => {
    const li = document.createElement('li');
    li.textContent = `${i.fecha} - ${i.centro} (${i.diagnostico}) - ${i.duracion} días`;
    ul.appendChild(li);
  });
}


function mostrarResumen() {
  const persona = JSON.parse(localStorage.getItem('datosPersonales')) || {};
  const div = document.getElementById('mostrarDatosPersonales');
  if (div && persona.nombre) {
    div.innerHTML = `
      <p><b>Nombre:</b> ${persona.nombre}</p>
      <p><b>Edad:</b> ${persona.edad}</p>
      <p><b>Dirección:</b> ${persona.direccion}</p>
    `;
  }
  mostrarFamiliares();
  mostrarCondiciones();
  mostrarInternamientos();
}


function limpiarTodo() {
  if (confirm("¿Deseas borrar todos los datos guardados?")) {
    localStorage.clear();
    location.reload();
  }
}

window.onload = mostrarResumen;
