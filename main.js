// ========= CONFIG =========
const GS_BASE = "http://localhost:8080/geoserver";
const WORKSPACE = "ne";

// WMS endpoint
const WMS_URL = `${GS_BASE}/${WORKSPACE}/wms`;

// Layer names (GeoServer)
const LAYER_PARKS = `${WORKSPACE}:parks_500m`;
const LAYER_BUFFER = `${WORKSPACE}:buffer_500m`;

// Salzburg (ungefähr)
const SALZBURG_LONLAT = [13.04, 47.80];

// ========= HELPERS =========
const statusBox = document.getElementById("statusBox");
function setStatus(msg) {
  statusBox.textContent = msg;
}

// ========= BASEMAP =========
const osm = new ol.layer.Tile({
  source: new ol.source.OSM()
});

// ========= WMS LAYERS =========
const bufferLayer = new ol.layer.Tile({
  visible: true,
  opacity: 0.35,
  source: new ol.source.TileWMS({
    url: WMS_URL,
    params: {
      LAYERS: LAYER_BUFFER,
      TILED: true
    },
    serverType: "geoserver",
    transition: 0
  })
});

const parksLayer = new ol.layer.Tile({
  visible: true,
  opacity: 1,
  source: new ol.source.TileWMS({
    url: WMS_URL,
    params: {
      LAYERS: LAYER_PARKS,
      TILED: true
    },
    serverType: "geoserver",
    transition: 0
  })
});

// ========= MAP =========
const view = new ol.View({
  center: ol.proj.fromLonLat(SALZBURG_LONLAT),
  zoom: 13
});

const map = new ol.Map({
  target: "map",
  layers: [osm, bufferLayer, parksLayer],
  view
});

// Scale line
map.addControl(new ol.control.ScaleLine());

// ========= POPUP =========
const container = document.getElementById("popup");
const content = document.getElementById("popup-content");
const closer = document.getElementById("popup-closer");

const overlay = new ol.Overlay({
  element: container,
  autoPan: true,
  autoPanAnimation: { duration: 200 }
});
map.addOverlay(overlay);

closer.onclick = function () {
  overlay.setPosition(undefined);
  closer.blur();
  return false;
};

// ========= MOUSE COORDS =========
const mouseCoords = document.getElementById("mouseCoords");

map.on("pointermove", (evt) => {
  const lonLat = ol.proj.toLonLat(evt.coordinate);
  mouseCoords.textContent = `Lon/Lat: ${lonLat[0].toFixed(5)}, ${lonLat[1].toFixed(5)}`;
});

// ========= UI: TOGGLES + OPACITY =========
document.getElementById("toggleBuffer").addEventListener("change", function () {
  bufferLayer.setVisible(this.checked);
});

document.getElementById("toggleParks").addEventListener("change", function () {
  parksLayer.setVisible(this.checked);
});

document.getElementById("bufferOpacity").addEventListener("input", function () {
  bufferLayer.setOpacity(parseFloat(this.value));
});

document.getElementById("parksOpacity").addEventListener("input", function () {
  parksLayer.setOpacity(parseFloat(this.value));
});

// ========= BUTTONS =========
document.getElementById("btnZoomSalzburg").addEventListener("click", () => {
  view.animate({
    center: ol.proj.fromLonLat(SALZBURG_LONLAT),
    zoom: 13,
    duration: 450
  });
});

document.getElementById("btnFit").addEventListener("click", async () => {
  // Fit via WMS GetCapabilities → bbox rausziehen wäre möglich,
  // aber einfach: wir zoomen auf Salzburg als "Fit".
  view.animate({
    center: ol.proj.fromLonLat(SALZBURG_LONLAT),
    zoom: 13,
    duration: 450
  });
});

// ========= GETFEATUREINFO POPUP =========
map.on("singleclick", async (evt) => {
  overlay.setPosition(undefined);
  content.innerHTML = "";
  setStatus("Klick erkannt… frage GeoServer (GetFeatureInfo).");

  // Nur Parks abfragen (macht Sinn für Popup)
  const source = parksLayer.getSource();
  const viewResolution = view.getResolution();

  const url = source.getFeatureInfoUrl(
    evt.coordinate,
    viewResolution,
    view.getProjection(),
    {
      INFO_FORMAT: "application/json",
      FEATURE_COUNT: 5
    }
  );

  if (!url) {
    setStatus("Kein FeatureInfo-URL. Prüfe Layer/Projection.");
    return;
  }

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    if (!data || !data.features || data.features.length === 0) {
      setStatus("Kein Park an dieser Stelle gefunden.");
      return;
    }

    const f = data.features[0];
    const props = f.properties || {};

    // Schönes HTML
    let html = `<div style="font-weight:800;margin-bottom:6px;">Park-Info</div>`;
    html += `<div style="font-size:12px;color:#374151;margin-bottom:10px;">
      Layer: ${LAYER_PARKS}
    </div>`;

    html += `<table style="width:100%;border-collapse:collapse;font-size:13px;">`;
    for (const [k, v] of Object.entries(props)) {
      html += `
        <tr>
          <td style="padding:6px 8px;border-top:1px solid #e5e7eb;color:#111827;font-weight:650;">${escapeHtml(k)}</td>
          <td style="padding:6px 8px;border-top:1px solid #e5e7eb;color:#111827;">${escapeHtml(String(v))}</td>
        </tr>`;
    }
    html += `</table>`;

    content.innerHTML = html;
    overlay.setPosition(evt.coordinate);
    setStatus(`Treffer: ${data.features.length} Feature(s) gefunden.`);
  } catch (err) {
    console.error(err);
    setStatus("Fehler bei GetFeatureInfo. Prüfe GeoServer/WMS Queryable.");
    content.innerHTML = `
      <div style="font-weight:800;margin-bottom:6px;color:#b91c1c;">Fehler</div>
      <div style="font-size:13px;">
        GetFeatureInfo hat nicht funktioniert.<br/>
        Prüfe in GeoServer bei deinem Layer:
        <ul style="margin:8px 0 0 18px;">
          <li>WMS aktiviert</li>
          <li>Layer ist „Queryable“</li>
          <li>Workspace/Layername stimmt</li>
        </ul>
      </div>`;
    overlay.setPosition(evt.coordinate);
  }
});

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Initial status
setStatus("Bereit. Layer toggeln oder auf einen Park klicken.");