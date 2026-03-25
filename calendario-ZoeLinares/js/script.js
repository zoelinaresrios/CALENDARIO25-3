
// Días patrios
const diasPatrios = {
  "2-4": "Dia del veterano y los caidos en guerra de Malvinas",
  "1-5": "Dia de la Constitucion Nacional",
  "25-5": " Dia de la Revolución de Mayo",
  "20-6": "Dia de la Bandera",
  "9-7": "Día de la Independencia",
  "17-8": "paso a la inmortalidad del general Jose de san Martin"
};


let hoy = new Date(); // fecha actual
let mesActual = hoy.getMonth(); // mes actual
let añoActual = hoy.getFullYear(); // año actual

function crearCalendario(mes, año) {
  const tabla = document.getElementById("calendario");
  const mesAnio = document.getElementById("mes-anio");
  const nombresMeses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
                        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
  
  mesAnio.textContent = `${nombresMeses[mes]} ${año}`; 
  tabla.innerHTML = ""; 

  const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  let filaCabecera = "<tr>" + diasSemana.map(d => `<th>${d}</th>`).join("") + "</tr>";
  tabla.innerHTML += filaCabecera;

  let primerDia = new Date(año, mes, 1).getDay(); 
  let diasEnMes = new Date(año, mes + 1, 0).getDate(); 
  let fila = "<tr>" + "<td></td>".repeat(primerDia); 

  for (let dia = 1; dia <= diasEnMes; dia++) {
    let clase = "";
    let clave = `${dia}-${mes + 1}`;
    if (diasPatrios[clave]) clase = "patrio"; 
    let fechaHoy = new Date();
    if (dia === fechaHoy.getDate() && mes === fechaHoy.getMonth() && año === fechaHoy.getFullYear()) {
      clase += " today"; 
    }
    fila += `<td class="${clase}">${dia}</td>`;
    if ((primerDia + dia) % 7 === 0) {
      fila += "</tr><tr>"; 
    }
  }

  fila += "</tr>";
  tabla.innerHTML += fila;
}


function cambiarMes(delta) {
  mesActual += delta;
  if (mesActual > 11) {
    mesActual = 0;
    añoActual++;
  } else if (mesActual < 0) {
    mesActual = 11;
    añoActual--;
  }
  crearCalendario(mesActual, añoActual);
}

crearCalendario(mesActual, añoActual); 
