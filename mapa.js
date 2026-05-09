// Inicializar mapa
const map = L.map('map').setView([18.465995782503725, -69.87173594833226], 12);

// Capa del mapa
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {

    attribution: '&copy; OpenStreetMap Contributors'

}).addTo(map);

// Icono personalizado
const myIcon = L.divIcon({

    className: 'my-icon',
    html: 'P'

});

// Coordenadas de parqueos
const parkingLocations = [

    [18.4990000, -69.9900000],
    [18.5000000, -69.9800000],
    [18.5010000, -69.9700000],
    [18.4980000, -69.9600000],
    [18.47226168153056, -69.88548705644381]

];

// Crear marcadores
const mapMarkers = [];

parkingLocations.forEach(function(coords){

    const marker = L.marker(coords, { icon: myIcon })
        .addTo(map)
        .bindPopup("Parqueo disponible");

    mapMarkers.push(marker);

});

// Seleccionar parqueo desde el select
document.getElementById('select-parck').addEventListener('change', function(e){

    if(e.target.value !== ""){

        const coords = e.target.value.split(",");

        map.flyTo(coords, 16);

    }

});

// Búsqueda simple local
document.getElementById('search-box').addEventListener('input', function(e){

    const text = e.target.value.toLowerCase();

    if(text.includes("1")){

        map.flyTo([18.4990000, -69.9900000], 16);

    } else if(text.includes("2")){

        map.flyTo([18.5000000, -69.9800000], 16);

    } else if(text.includes("3")){

        map.flyTo([18.5010000, -69.9700000], 16);

    } else if(text.includes("4")){

        map.flyTo([18.4980000, -69.9600000], 16);

    } else if(text.includes("5")){

        map.flyTo([18.47226168153056, -69.88548705644381], 16);

    }

});