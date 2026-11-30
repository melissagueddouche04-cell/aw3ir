// Demande de la localisation à l'utilisateur
function getLocation() {
  const mapDiv = document.querySelector("#map");

  if (navigator.geolocation) {
    mapDiv.innerHTML = "<p class='text-muted mt-2'>Recherche de la position GPS...</p>";
    navigator.geolocation.getCurrentPosition(showPosition, showError, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });
  } else {
    mapDiv.innerHTML = "Geolocation is not supported by this browser.";
  }
}

// Si l'utilisateur l'autorise, on récupère les coordonnées dans l'objet "position"
function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  const zoom = 5;
  const delta = 0.05 / Math.pow(2, zoom - 10);

  const bboxEdges = {
    south: lat - delta,
    north: lat + delta,
    west: lon - delta,
    east: lon + delta,
  };

  const bbox = `${bboxEdges.west}%2C${bboxEdges.south}%2C${bboxEdges.east}%2C${bboxEdges.north}`;
  const iframeSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;

  document.getElementById("map").innerHTML = `
    <p class="small text-success mb-1">Latitude : ${lat} | Longitude : ${lon}</p>
    <iframe
      width="100%"
      height="200"
      frameborder="0"
      scrolling="no"
      src="${iframeSrc}">
    </iframe>
  `;
}

// Au cas où l'utilisateur refuse ou si une erreur arrive
function showError(error) {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      document.querySelector("#map").innerHTML =
        "User denied the request for Geolocation.";
      break;
    case error.POSITION_UNAVAILABLE:
      document.querySelector("#map").innerHTML =
        "Location information is unavailable.";
      break;
    case error.TIMEOUT:
      document.querySelector("#map").innerHTML =
        "The request to get user location timed out.";
      break;
    case error.UNKNOWN_ERROR:
      document.querySelector("#map").innerHTML = "An unknown error occurred.";
      break;
  }
}