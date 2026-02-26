function initMap() {
    const location = { lat: 22.7196, lng: 75.8577 };
}
    const map = new google.maps.Map(document.getElementById("map"), {
        zoom: 12,
        center: location
    });

    new google.maps.Marker({
        position: location,
        map: map
    });