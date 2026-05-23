const vuelos = [
  {
    aerolinea: "LATAM",
    origen: "Lima",
    destino: "Madrid",
    hora: "08:30",
    precio: "$850"
  },

  {
    aerolinea: "Iberia",
    origen: "Lima",
    destino: "Miami",
    hora: "13:45",
    precio: "$620"
  },

  {
    aerolinea: "Air France",
    origen: "Lima",
    destino: "París",
    hora: "22:10",
    precio: "$980"
  }
];

/* MOSTRAR VUELOS */

function mostrarVuelos(lista){

  const contenedor = document.getElementById("lista-vuelos");

  contenedor.innerHTML = "";

  if(lista.length === 0){

    contenedor.innerHTML =
      "<p>No se encontraron vuelos.</p>";

    return;
  }

  lista.forEach(vuelo => {

    contenedor.innerHTML += `
    
      <div class="flight-card">

        <div class="flight-info">

          <div>
            <strong>Aerolínea</strong>
            <p>${vuelo.aerolinea}</p>
          </div>

          <div>
            <strong>Ruta</strong>
            <p>${vuelo.origen} → ${vuelo.destino}</p>
          </div>

          <div>
            <strong>Hora</strong>
            <p>${vuelo.hora}</p>
          </div>

        </div>

        <div>
          <div class="price">
            ${vuelo.precio}
          </div>

          <button>
            Reservar
          </button>
        </div>

      </div>

    `;
  });
}

/* BUSCAR VUELOS */

function buscarVuelos(){

  const origen =
    document.getElementById("origen")
    .value
    .toLowerCase();

  const destino =
    document.getElementById("destino")
    .value
    .toLowerCase();

  const filtrados = vuelos.filter(vuelo => {

    return (
      vuelo.origen.toLowerCase().includes(origen) &&
      vuelo.destino.toLowerCase().includes(destino)
    );

  });

  mostrarVuelos(filtrados);
}

/* INICIAR */

mostrarVuelos(vuelos);