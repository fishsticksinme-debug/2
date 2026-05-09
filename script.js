const map = L.map('map', {
  center: [35.4, -82.7],
  zoom: 8,
  minZoom: 6,
  maxZoom: 14,
});

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap contributors',
}).addTo(map);

const zonePoints = [
  { coords: [35.5951, -82.5515], label: 'Asheville Zone: 11" rain, 9k outages' },
  { coords: [36.2168, -81.6746], label: 'Boone Zone: 7" rain, 4 shelters' },
  { coords: [35.3185, -82.4605], label: 'Hendersonville Zone: 8k outages, 2 flood alerts' },
  { coords: [35.2380, -83.2310], label: 'Sylva Zone: 12 evacuation zones, 5 shelters' },
  { coords: [35.7440, -81.6815], label: 'Morganton Zone: 6" rain, water rescue response' },
  { coords: [35.4870, -82.9888], label: 'Waynesville Zone: 9" rain, 7 road closures' },
  { coords: [35.4366, -83.4394], label: 'Bryson City Zone: 10" rain, 5 shelters' },
  { coords: [35.0866, -83.8380], label: 'Robbinsville Zone: 8.5" rain, mudslide alerts' },
];

function createZoneMarkers() {
  return zonePoints.map((point) =>
    L.circleMarker(point.coords, {
      radius: 8,
      weight: 2,
      color: '#8b5cf6',
      fillColor: '#a78bfa',
      fillOpacity: 0.9,
    }).bindPopup(point.label)
  );
}

const stormPath = L.polyline(
  [
    [35.9, -82.6],
    [35.8, -82.55],
    [35.7, -82.7],
    [35.6, -82.4],
    [35.45, -82.65],
    [35.3, -82.7],
  ],
  { color: '#60a5fa', weight: 5, opacity: 0.9 }
).bindPopup('Storm path for Hurricane Helene');

const stormLayer = L.layerGroup([
  stormPath,
  L.circle([35.8, -82.7], { radius: 14000, color: '#60a5fa', fillColor: '#bfdbfe', fillOpacity: 0.08 }).bindPopup('Storm influence zone'),
  ...createZoneMarkers(),
]);

const windLayer = L.layerGroup([
  L.circle([35.8, -82.5], { radius: 11000, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.18 }).bindPopup('Wind field: 80+ mph'),
  L.circle([35.6, -82.7], { radius: 9000, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.18 }).bindPopup('Wind field: 60-80 mph'),
  L.circle([35.3, -83.0], { radius: 7500, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.12 }).bindPopup('Wind advisory: 50-65 mph'),
  L.circle([35.9, -82.3], { radius: 8500, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.1 }).bindPopup('Wind advisory: 45-60 mph'),
  ...createZoneMarkers(),
]);

const rainLayer = L.layerGroup([
  L.polygon([
    [35.52, -82.9],
    [35.7, -82.65],
    [35.5, -82.4],
    [35.35, -82.55],
  ], { color: '#38bdf8', fillColor: '#38bdf8', fillOpacity: 0.18 }).bindPopup('Heavy Rainfall > 6 inches'),
  L.polygon([
    [35.9, -82.45],
    [35.75, -82.3],
    [35.55, -82.35],
    [35.48, -82.6],
  ], { color: '#38bdf8', fillColor: '#7dd3fc', fillOpacity: 0.14 }).bindPopup('Intense rain band'),
  L.circle([35.45, -83.0], { radius: 7000, color: '#38bdf8', fillColor: '#93c5fd', fillOpacity: 0.12 }).bindPopup('Localized totals > 10 inches'),
  ...createZoneMarkers(),
]);

const outageLayer = L.layerGroup([
  L.circleMarker([35.43, -82.6], { radius: 14, color: '#f97316', fillColor: '#f97316', fillOpacity: 0.9 }).bindPopup('Power outages cluster: 14k+'),
  L.circleMarker([35.7, -82.4], { radius: 10, color: '#f97316', fillColor: '#fdba74', fillOpacity: 0.8 }).bindPopup('Power outages cluster: 9k+'),
  L.circleMarker([35.5951, -82.5515], { radius: 12, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.8 }).bindPopup('Asheville outages: 9k+'),
  L.circleMarker([35.4870, -82.9888], { radius: 10, color: '#f97316', fillColor: '#fdba74', fillOpacity: 0.7 }).bindPopup('Waynesville outages: 4k+'),
  L.circleMarker([36.2168, -81.6746], { radius: 10, color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.7 }).bindPopup('Boone outages: 2.5k+'),
  ...createZoneMarkers(),
]);

const floodLayer = L.layerGroup([
  L.polygon([
    [35.45, -82.85],
    [35.5, -82.68],
    [35.42, -82.45],
    [35.3, -82.55],
  ], { color: '#0ea5e9', fillColor: '#38bdf8', fillOpacity: 0.15 }).bindPopup('Flood zone'),
  L.polygon([
    [35.7, -82.9],
    [35.8, -82.7],
    [35.55, -82.5],
    [35.45, -82.75],
  ], { color: '#0ea5e9', fillColor: '#7dd3fc', fillOpacity: 0.12 }).bindPopup('Secondary flood risk area'),
  L.circle([35.4, -83.1], { radius: 8000, color: '#0ea5e9', fillColor: '#bae6fd', fillOpacity: 0.12 }).bindPopup('River flood watch zone'),
  ...createZoneMarkers(),
]);

const zoneLayer = L.layerGroup([
  ...createZoneMarkers(),
  L.circle([35.5951, -82.5515], { radius: 7000, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Asheville region'),
  L.circle([36.2168, -81.6746], { radius: 6500, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Boone region'),
  L.circle([35.3185, -82.4605], { radius: 6000, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Hendersonville region'),
  L.circle([35.2380, -83.2310], { radius: 6000, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Sylva region'),
  L.circle([35.7440, -81.6815], { radius: 5500, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Morganton region'),
  L.circle([35.4870, -82.9888], { radius: 6000, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Waynesville region'),
  L.circle([35.4366, -83.4394], { radius: 5500, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Bryson City region'),
  L.circle([35.0866, -83.8380], { radius: 5000, color: '#8b5cf6', fillColor: '#a78bfa', fillOpacity: 0.1 }).bindPopup('Robbinsville region'),
]);

const layers = {
  storm: stormLayer,
  wind: windLayer,
  rain: rainLayer,
  outages: outageLayer,
  flood: floodLayer,
  zones: zoneLayer,
};

function setActiveLayer(key) {
  Object.keys(layers).forEach((layerKey) => {
    map.removeLayer(layers[layerKey]);
  });
  const layer = layers[key];
  if (layer) {
    layer.addTo(map);
  }
}

setActiveLayer('storm');

const buttons = document.querySelectorAll('.map-controls button');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    buttons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    setActiveLayer(button.dataset.layer);
  });
});

