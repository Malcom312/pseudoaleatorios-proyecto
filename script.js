// ---------------- Métodos ---------------- //

function midSquare(x0, n=20, dig=4) {
  let resultados = [];
  let x = x0;
  for (let i=0; i<n; i++) {
    let cuadrado = (x*x).toString().padStart(dig*2,"0");
    let inicio = Math.floor((cuadrado.length - dig)/2);
    x = parseInt(cuadrado.substr(inicio,dig));
    resultados.push(x);
  }
  return resultados;
}

function productosMedios(x0, y, n=20, dig=4) {
  let resultados = [];
  let x = x0;
  for (let i=0; i<n; i++) {
    let prod = (x*y).toString().padStart(dig*2,"0");
    let inicio = Math.floor((prod.length - dig)/2);
    x = parseInt(prod.substr(inicio,dig));
    resultados.push(x);
  }
  return resultados;
}

function multiplicadorConstante(x0, a, n=20) {
  let resultados = [];
  let x = x0;
  for (let i=0; i<n; i++) {
    x = x * a;
    let s = x.toString();
    if (s.length>4) {
      x = parseInt(s.substr(s.length-4,4)); // últimos 4 dígitos
    }
    resultados.push(x);
  }
  return resultados;
}

// ---------------- Interfaz ---------------- //

function renderTabla(idTabla, resultados) {
  let tabla = document.getElementById(idTabla);
  tabla.innerHTML = `
    <tr>
      <th>Iteración</th>
      <th>Número</th>
    </tr>
  `;
  resultados.forEach((num, i) => {
    let fila = document.createElement("tr");
    fila.innerHTML = `<td>${i+1}</td><td>${num}</td>`;
    tabla.appendChild(fila);
  });
}

function generar(){
  let semilla = parseInt(document.getElementById("semilla").value);
  let constante = parseInt(document.getElementById("constante").value);
  let y = parseInt(document.getElementById("y").value);
  let n = parseInt(document.getElementById("n").value);

  renderTabla("tablaMidSquare", midSquare(semilla,n));
  renderTabla("tablaProductos", productosMedios(semilla,y,n));
  renderTabla("tablaConstante", multiplicadorConstante(semilla,constante,n));
}
