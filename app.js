const map = L.map('map').setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marker Japon
const japon = L.marker([36.2048, 138.2529]).addTo(map);
japon.bindPopup("Clique pour découvrir le masque Tengu");

japon.on('click', () => {
    const modalJapan = new bootstrap.Modal(document.getElementById('modalJapan'));
    modalJapan.show();
});

// Marker Mexique
const mexique = L.marker([23.6345, -102.5528]).addTo(map);
mexique.bindPopup("Clique pour découvrir la Catrina");

mexique.on('click', () => {
    const modalMexique = new bootstrap.Modal(document.getElementById('modalMexique'));
    modalMexique.show();
});

// Marker Chine
const chine = L.marker([35.8617, 104.1954]).addTo(map);
chine.bindPopup("Clique pour découvrir la Jonque Impériale");

chine.on('click', () => {
    const modalChine = new bootstrap.Modal(document.getElementById('modalChine'));
    modalChine.show();
});
