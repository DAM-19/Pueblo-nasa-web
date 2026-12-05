// ========================================================
// APLICACIÓN PRINCIPAL - PUEBLO NASA (NASA KIWE)
// Lógica de Mapa Interactivo, Google Maps, Multimedia y Editor
// ========================================================

// Manejador universal de imágenes usando la fotografía real de territorio
function handleImageError(img) {
  if (!img) return;
  img.onerror = null;
  img.src = 'assets/images/territorio-laguna.jpg';
}
window.handleImageError = handleImageError;

// Estado global de la aplicación
const AppState = {
  map: null,
  markersGroup: null,
  currentSites: [],
  userSites: [],
  draftSites: [],
  activeCategory: 'all',
  searchQuery: '',
  selectedSite: null,
  isAddMode: false,
  tempClickCoord: null,
  tempMarker: null,
  baseLayers: {},
  activeVideotecaIndex: 0,
  editingSiteId: null,
  selectedPresetImage: null
};

// Inicialización cuando carga el DOM
document.addEventListener('DOMContentLoaded', () => {
  loadStoredSites();
  initMap();
  renderSitesList();
  initMapFilters();
  initAddSiteModal();
  initEditorTabs();
  initPresetSelectors();
  initLivePreviewListeners();
  initVideoteca();
  initVisualGallery();
  initGlossary();
  initChumbeExplorer();
  initTimeline();
  initQuiz();
  initMobileMenu();
});

// ========================================================
// MANEJO DE ALMACENAMIENTO LOCAL (SITIOS PUBLICADOS Y BORRADORES)
// ========================================================
function loadStoredSites() {
  try {
    const storedPublished = localStorage.getItem('nasa_custom_sites');
    if (storedPublished) {
      AppState.userSites = JSON.parse(storedPublished);
    }
  } catch (e) {
    console.error('Error cargando sitios publicados:', e);
    AppState.userSites = [];
  }

  try {
    const storedDrafts = localStorage.getItem('nasa_draft_sites');
    if (storedDrafts) {
      AppState.draftSites = JSON.parse(storedDrafts);
    }
  } catch (e) {
    console.error('Error cargando borradores:', e);
    AppState.draftSites = [];
  }

  // Sitios visibles en el mapa: Sitios iniciales + Sitios publicados por el usuario
  AppState.currentSites = [...AppState.userSites, ...INITIAL_NASA_SITES];
}

function saveUserSites() {
  try {
    localStorage.setItem('nasa_custom_sites', JSON.stringify(AppState.userSites));
  } catch (e) {
    console.error('Error guardando sitios:', e);
  }
}

function saveDraftSites() {
  try {
    localStorage.setItem('nasa_draft_sites', JSON.stringify(AppState.draftSites));
  } catch (e) {
    console.error('Error guardando borradores:', e);
  }
}

// Extractor de ID de YouTube
function extractYouTubeId(url) {
  if (!url) return null;
  url = url.trim();
  if (url.length === 11 && !url.includes('/') && !url.includes('.')) {
    return url;
  }
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
}

// ========================================================
// INICIALIZACIÓN DEL MAPA INTERACTIVO (LEAFLET + GOOGLE MAPS)
// ========================================================
function initMap() {
  const defaultCenter = [2.82, -76.22];
  const defaultZoom = 9;

  AppState.map = L.map('nasa-map', {
    center: defaultCenter,
    zoom: defaultZoom,
    zoomControl: false,
    minZoom: 6,
    maxZoom: 18
  });

  // Capa 1: Google Maps Satélite con Etiquetas (Híbrido)
  const googleHybridLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
    attribution: '&copy; Google Maps',
    maxZoom: 20
  });

  // Capa 2: Google Maps Relieve / Terreno
  const googleTerrainLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
    attribution: '&copy; Google Maps',
    maxZoom: 20
  });

  // Capa 3: Google Maps Estándar (Calles)
  const googleStreetsLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
    attribution: '&copy; Google Maps',
    maxZoom: 20
  });

  // Capa 4: OpenStreetMap Estándar
  const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  });

  // Capa 5: Esri Relieve Topográfico
  const topoLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 18
  });

  // Capa activa por defecto
  googleHybridLayer.addTo(AppState.map);

  AppState.baseLayers = {
    "🛰️ Google Maps Satelital": googleHybridLayer,
    "⛰️ Google Maps Terreno": googleTerrainLayer,
    "🗺️ Google Maps Callejero": googleStreetsLayer,
    "🌲 Relieve Topográfico Esri": topoLayer,
    "📍 OpenStreetMap": osmLayer
  };

  L.control.layers(AppState.baseLayers, null, { position: 'topright' }).addTo(AppState.map);
  L.control.zoom({ position: 'bottomright' }).addTo(AppState.map);
  L.control.scale({ imperial: false, position: 'bottomleft' }).addTo(AppState.map);

  AppState.markersGroup = L.layerGroup().addTo(AppState.map);

  renderMarkers();

  // Escuchar clic en el mapa para marcar punto
  AppState.map.on('click', (e) => {
    if (AppState.isAddMode) {
      handleMapClickToAdd(e.latlng);
    }
  });
}

// Alternar capas directamente desde el panel de herramientas del mapa
window.switchBaseLayer = function(layerType) {
  if (!AppState.map || !AppState.baseLayers) return;

  Object.values(AppState.baseLayers).forEach(layer => {
    if (AppState.map.hasLayer(layer)) {
      AppState.map.removeLayer(layer);
    }
  });

  let targetLayer = null;
  if (layerType === 'sat') {
    targetLayer = AppState.baseLayers["🛰️ Google Maps Satelital"];
  } else if (layerType === 'terrain') {
    targetLayer = AppState.baseLayers["⛰️ Google Maps Terreno"];
  } else if (layerType === 'streets') {
    targetLayer = AppState.baseLayers["🗺️ Google Maps Callejero"];
  }

  if (targetLayer) {
    targetLayer.addTo(AppState.map);
  }

  document.querySelectorAll('.layer-pill-btn').forEach(btn => {
    if (btn.getAttribute('data-layer') === layerType) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
};

function getCategoryPinClass(category) {
  switch (category) {
    case 'sagrado': return { class: 'pin-sagrado', icon: '⛰️' };
    case 'resguardo': return { class: 'pin-resguardo', icon: '🌿' };
    case 'historico': return { class: 'pin-historico', icon: '🏛️' };
    case 'comunidad': return { class: 'pin-comunidad', icon: '👥' };
    case 'usuario': return { class: 'pin-usuario', icon: '📍' };
    default: return { class: 'pin-usuario', icon: '📍' };
  }
}

// Renderizar marcadores con miniaturas y visualización rica
function renderMarkers() {
  AppState.markersGroup.clearLayers();
  const filtered = getFilteredSites();

  filtered.forEach(site => {
    const pinInfo = getCategoryPinClass(site.category);
    
    const customIcon = L.divIcon({
      className: 'nasa-custom-div-icon',
      html: `
        <div class="custom-nasa-pin ${pinInfo.class}" title="${site.name}">
          <span>${pinInfo.icon}</span>
        </div>
      `,
      iconSize: [38, 38],
      iconAnchor: [19, 38],
      popupAnchor: [0, -36]
    });

    const marker = L.marker(site.coords, { icon: customIcon });

    const imgSrc = site.image || 'assets/images/territorio-laguna.jpg';
    const videoPill = site.videoId ? `<span style="background: #e63946; color:#fff; font-size:0.65rem; font-weight:800; padding:1px 5px; border-radius:4px; margin-left:4px;">▶ Video</span>` : '';

    const popupContent = `
      <div style="font-family: var(--font-body); max-width: 250px; padding: 2px;">
        <div style="width: 100%; height: 95px; border-radius: 6px; overflow: hidden; margin-bottom: 6px; background: #334155;">
          <img src="${imgSrc}" alt="${site.name}" style="width:100%; height:100%; object-fit: cover;" onerror="handleImageError(this)">
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
          <span class="site-card-badge badge-${site.category}">${site.categoryLabel || 'Sitio'}</span>
          ${videoPill}
        </div>
        <h4 style="font-size: 0.95rem; margin: 3px 0 2px; color: var(--color-primary-dark); font-weight: 700; line-height: 1.25;">${site.name}</h4>
        ${site.nasaName ? `<small style="color: var(--color-accent-warm); font-style: italic; display:block; margin-bottom: 4px;">${site.nasaName}</small>` : ''}
        <p style="font-size: 0.78rem; color: #555; margin: 0 0 8px; line-height: 1.35;">${site.summary.substring(0, 85)}...</p>
        <button onclick="openSiteDetailModal('${site.id}')" style="background: var(--color-primary); color: #fff; border:none; padding: 6px 10px; border-radius: 9999px; font-size: 0.75rem; font-weight: 700; cursor: pointer; width: 100%; box-shadow: 0 2px 6px rgba(0,0,0,0.15);">
          Ver Ficha e Imágenes ➔
        </button>
      </div>
    `;

    marker.bindPopup(popupContent);
    marker.on('click', () => {
      selectSiteInList(site.id);
    });

    AppState.markersGroup.addLayer(marker);
  });
}

// ========================================================
// RENDERIZADO DE LISTA LATERAL CON FOTOS Y FILTROS
// ========================================================
function getFilteredSites() {
  return AppState.currentSites.filter(site => {
    const matchesCat = AppState.activeCategory === 'all' || 
      (AppState.activeCategory === 'usuario' ? site.isUserCreated : site.category === AppState.activeCategory);

    if (!AppState.searchQuery) return matchesCat;

    const q = AppState.searchQuery.toLowerCase();
    const matchesQuery = 
      site.name.toLowerCase().includes(q) ||
      (site.nasaName && site.nasaName.toLowerCase().includes(q)) ||
      (site.municipality && site.municipality.toLowerCase().includes(q)) ||
      (site.summary && site.summary.toLowerCase().includes(q)) ||
      (site.tags && site.tags.some(t => t.toLowerCase().includes(q)));

    return matchesCat && matchesQuery;
  });
}

function renderSitesList() {
  const container = document.getElementById('sites-list-container');
  const countBadge = document.getElementById('sites-count-badge');
  const filtered = getFilteredSites();

  countBadge.textContent = `${filtered.length} sitios`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2.5rem 1rem; color: var(--color-text-muted);">
        <p style="font-size: 2rem; margin-bottom: 0.5rem;">🔍</p>
        <p style="font-weight: 600;">No se encontraron sitios con ese criterio.</p>
        <small>Intenta buscar por municipio (ej. Inzá, Toribío, Caldono, Silvia).</small>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(site => {
    const imgSrc = site.image || 'assets/images/territorio-laguna.jpg';
    const hasVideo = site.videoId || site.videoUrl;

    return `
      <div class="site-card ${AppState.selectedSite === site.id ? 'selected' : ''}" 
           id="card-${site.id}"
           onclick="flyToAndOpen('${site.id}')">
        
        <div class="site-card-thumb-wrap">
          <img class="site-card-thumb" src="${imgSrc}" alt="${site.name}" loading="lazy" onerror="handleImageError(this)">
          ${hasVideo ? `<span class="site-card-video-pill">▶ Video</span>` : ''}
        </div>

        <div class="site-card-body">
          <span class="site-card-badge badge-${site.category}">${site.categoryLabel || 'Sitio'}</span>
          <h4 class="site-card-title">${site.name}</h4>
          ${site.nasaName ? `<span class="site-card-nasa">${site.nasaName}</span>` : ''}
          <div class="site-card-meta">
            <span>📍 ${site.municipality || 'Cauca'}</span>
            ${site.elevation ? `<span>⛰️ ${site.elevation}</span>` : ''}
            ${site.isUserCreated ? `<span style="color: #7e22ce; font-weight:700;">★ Agregado</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function selectSiteInList(siteId) {
  AppState.selectedSite = siteId;
  const cards = document.querySelectorAll('.site-card');
  cards.forEach(c => c.classList.remove('selected'));
  const targetCard = document.getElementById(`card-${siteId}`);
  if (targetCard) {
    targetCard.classList.add('selected');
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function flyToAndOpen(siteId) {
  const site = AppState.currentSites.find(s => s.id === siteId);
  if (!site) return;

  selectSiteInList(siteId);

  AppState.map.flyTo(site.coords, 13, {
    animate: true,
    duration: 1.2
  });

  setTimeout(() => {
    openSiteDetailModal(siteId);
  }, 450);
}

function initMapFilters() {
  const chipButtons = document.querySelectorAll('.chip-btn');
  const searchInput = document.getElementById('search-sites-input');

  chipButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      chipButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.activeCategory = btn.dataset.category;
      renderMarkers();
      renderSitesList();
    });
  });

  searchInput.addEventListener('input', (e) => {
    AppState.searchQuery = e.target.value.trim();
    renderMarkers();
    renderSitesList();
  });

  const btnResetView = document.getElementById('btn-reset-map-view');
  if (btnResetView) {
    btnResetView.addEventListener('click', () => {
      AppState.map.flyTo([2.82, -76.22], 9, { animate: true, duration: 1.2 });
    });
  }
}

// ========================================================
// MODAL DE DETALLE VISUAL: FOTO + VIDEO EMBEBIDO + GOOGLE MAPS
// ========================================================
function openSiteDetailModal(siteId) {
  const site = AppState.currentSites.find(s => s.id === siteId);
  if (!site) return;

  const modalOverlay = document.getElementById('site-detail-modal');
  const modalContainer = document.getElementById('site-detail-content');

  const latFormatted = site.coords[0].toFixed(4);
  const lngFormatted = site.coords[1].toFixed(4);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.coords[0]},${site.coords[1]}`;

  const imgSrc = site.image || 'assets/images/territorio-laguna.jpg';
  const videoId = site.videoId || extractYouTubeId(site.videoUrl);

  modalContainer.innerHTML = `
    <!-- Cabecera Visual con Fotografía de Portada -->
    <div class="modal-hero-cover">
      <img class="modal-hero-img" src="${imgSrc}" alt="${site.name}" onerror="handleImageError(this)">
      <div class="modal-hero-overlay">
        <span class="site-card-badge badge-${site.category}" style="align-self: flex-start; margin-bottom: 0.4rem;">
          ${site.categoryLabel || 'Sitio Nasa'}
        </span>
        <h2 class="modal-hero-title">${site.name}</h2>
        ${site.nasaName ? `<p style="font-size: 1.05rem; color: #fde047; font-style: italic; margin-bottom: 0.2rem;">${site.nasaName}</p>` : ''}
        <span class="modal-hero-caption">📍 ${site.municipality || 'Cauca'}, Colombia ${site.elevation ? `• ⛰️ ${site.elevation}` : ''}</span>
      </div>
    </div>

    <!-- Pestañas Multimedia si hay Video -->
    ${videoId ? `
      <div class="media-tab-bar">
        <button id="modal-tab-desc" class="media-tab-btn active" onclick="switchModalMediaTab('desc')">
          📖 Historia y Reseña
        </button>
        <button id="modal-tab-video" class="media-tab-btn" onclick="switchModalMediaTab('video')">
          🎬 Video Documental
        </button>
      </div>
    ` : ''}

    <div class="modal-body">
      <!-- Panel de Video (oculto por defecto o visible al alternar) -->
      ${videoId ? `
        <div id="modal-video-container" style="display: none; margin-bottom: 1.5rem;">
          <h4 style="margin-bottom: 0.5rem; color: var(--color-primary-dark); font-size: 1rem;">
            🎥 Registro Audiovisual: ${site.videoTitle || site.name}
          </h4>
          <div class="video-responsive-wrap">
            <iframe id="modal-youtube-iframe" 
                    src="https://www.youtube.com/embed/${videoId}?rel=0" 
                    title="Video sobre ${site.name}" 
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
            </iframe>
          </div>
          <div style="margin-top: 0.6rem; text-align: right;">
            <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" rel="noopener noreferrer" class="btn-yt-direct" style="font-size:0.82rem; padding:0.35rem 0.8rem;">
              Ver en YouTube Oficial ↗
            </a>
          </div>
        </div>
      ` : ''}

      <div id="modal-desc-container">
        <p style="font-size: 1.05rem; line-height: 1.7; color: var(--color-text-main); margin-bottom: 1.2rem;">
          ${site.description}
        </p>

        ${site.culturalSignificance ? `
          <div class="cultural-box">
            <h4>🌿 Importancia Espiritual y Cosmovisión</h4>
            <p>${site.culturalSignificance}</p>
          </div>
        ` : ''}

        <div class="detail-info-grid">
          <div class="info-item">
            <small>Latitud / Longitud</small>
            <span>${latFormatted}, ${lngFormatted}</span>
          </div>
          <div class="info-item">
            <small>Municipio / Región</small>
            <span>${site.municipality || 'Cauca'}</span>
          </div>
        </div>

        ${site.tags && site.tags.length > 0 ? `
          <div class="site-detail-tags">
            ${site.tags.map(t => `<span class="site-tag">#${t}</span>`).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Barra de Acciones y Enlace Oficial a Google Maps -->
      <div class="modal-footer-actions">
        <div style="display:flex; gap: 0.6rem; flex-wrap: wrap;">
          <a href="${googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-gmaps" title="Ver en Google Maps con satélite">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            Abrir en Google Maps
          </a>
          <button onclick="copyCoords(${site.coords[0]}, ${site.coords[1]})" class="btn-secondary" style="padding: 0.6rem 1rem; font-size: 0.85rem;" title="Copiar coordenadas">
            📋 Copiar Coords
          </button>
        </div>

        ${site.isUserCreated ? `
          <div style="display:flex; gap: 0.5rem;">
            <button onclick="editUserSiteFromModal('${site.id}')" class="btn-secondary" style="color: var(--color-primary); font-size: 0.85rem; font-weight:700;">
              ✏️ Editar
            </button>
            <button onclick="deleteUserSite('${site.id}')" style="color: #dc2626; font-size: 0.85rem; font-weight: 700; padding: 0.5rem 0.8rem; border-radius: var(--radius-sm); border: 1px solid #fecaca; background: #fef2f2;">
              🗑️ Eliminar
            </button>
          </div>
        ` : ''}
      </div>
    </div>
  `;

  modalOverlay.classList.add('active');
}

function switchModalMediaTab(tab) {
  const descContainer = document.getElementById('modal-desc-container');
  const videoContainer = document.getElementById('modal-video-container');
  const btnDesc = document.getElementById('modal-tab-desc');
  const btnVideo = document.getElementById('modal-tab-video');

  if (tab === 'video') {
    if (descContainer) descContainer.style.display = 'none';
    if (videoContainer) videoContainer.style.display = 'block';
    if (btnDesc) btnDesc.classList.remove('active');
    if (btnVideo) btnVideo.classList.add('active');
  } else {
    if (descContainer) descContainer.style.display = 'block';
    if (videoContainer) videoContainer.style.display = 'none';
    if (btnDesc) btnDesc.classList.add('active');
    if (btnVideo) btnVideo.classList.remove('active');
  }
}

function closeSiteDetailModal() {
  const modalOverlay = document.getElementById('site-detail-modal');
  if (modalOverlay) {
    modalOverlay.classList.remove('active');
    // Detener audio/video al cerrar modal
    const iframe = document.getElementById('modal-youtube-iframe');
    if (iframe) iframe.src = '';
  }
}

function copyCoords(lat, lng) {
  navigator.clipboard.writeText(`${lat}, ${lng}`).then(() => {
    alert(`¡Coordenadas copiadas al portapapeles!\n${lat}, ${lng}`);
  }).catch(() => {
    alert(`Coordenadas: ${lat}, ${lng}`);
  });
}

// ========================================================
// TALLER DE CARTOGRAFÍA Y GESTOR DE BORRADORES / SITIOS
// ========================================================
function initAddSiteModal() {
  const btnToggleAdd = document.getElementById('btn-toggle-add-mode');
  const bannerNotice = document.getElementById('map-add-notice');

  if (btnToggleAdd) {
    btnToggleAdd.addEventListener('click', () => {
      AppState.isAddMode = !AppState.isAddMode;
      if (AppState.isAddMode) {
        btnToggleAdd.classList.add('mode-active');
        btnToggleAdd.innerHTML = `<span>❌</span> Cancelar Selección`;
        bannerNotice.style.display = 'flex';
      } else {
        exitAddMode();
      }
    });
  }
}

function exitAddMode() {
  AppState.isAddMode = false;
  const btnToggleAdd = document.getElementById('btn-toggle-add-mode');
  const bannerNotice = document.getElementById('map-add-notice');
  if (btnToggleAdd) {
    btnToggleAdd.classList.remove('mode-active');
    btnToggleAdd.innerHTML = `<span>➕</span> Agregar Sitio`;
  }
  if (bannerNotice) {
    bannerNotice.style.display = 'none';
  }
  if (AppState.tempMarker) {
    AppState.map.removeLayer(AppState.tempMarker);
    AppState.tempMarker = null;
  }
}

function handleMapClickToAdd(latlng) {
  AppState.tempClickCoord = [latlng.lat, latlng.lng];

  if (AppState.tempMarker) {
    AppState.map.removeLayer(AppState.tempMarker);
  }

  const tempIcon = L.divIcon({
    className: 'temp-pulse-icon',
    html: `
      <div style="width: 24px; height: 24px; background: #e63946; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 0 0 8px rgba(230, 57, 70, 0.4); animation: pulse-ring 1s infinite;"></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });

  AppState.tempMarker = L.marker(latlng, { icon: tempIcon }).addTo(AppState.map);

  // Abrir diseñador con estas coordenadas
  openSiteEditor(null, {
    lat: latlng.lat,
    lng: latlng.lng
  });
}

// Abrir Editor Territorial (con datos opcionales para edición)
function openSiteEditor(siteId = null, prefillData = null) {
  AppState.editingSiteId = siteId;
  const modal = document.getElementById('add-site-modal');
  if (!modal) return;

  switchEditorNavTab('designer');

  let data = {
    name: '',
    nasaName: '',
    category: 'sagrado',
    municipality: 'Inzá (Tierradentro)',
    lat: 2.5833,
    lng: -76.0333,
    summary: '',
    description: '',
    culturalSignificance: '',
    image: PRESET_SITE_IMAGES[0].url,
    videoUrl: '',
    isDraft: false
  };

  if (siteId) {
    // Buscar en publicados o borradores
    const existing = AppState.userSites.find(s => s.id === siteId) || AppState.draftSites.find(s => s.id === siteId);
    if (existing) {
      data = {
        name: existing.name,
        nasaName: existing.nasaName || '',
        category: existing.category,
        municipality: existing.municipality || 'Cauca',
        lat: existing.coords[0],
        lng: existing.coords[1],
        summary: existing.summary || '',
        description: existing.description || '',
        culturalSignificance: existing.culturalSignificance || '',
        image: existing.image || PRESET_SITE_IMAGES[0].url,
        videoUrl: existing.videoId ? `https://www.youtube.com/watch?v=${existing.videoId}` : (existing.videoUrl || ''),
        isDraft: existing.isDraft || false
      };
    }
  } else if (prefillData) {
    if (prefillData.lat) data.lat = prefillData.lat;
    if (prefillData.lng) data.lng = prefillData.lng;
    if (prefillData.municipality) data.municipality = prefillData.municipality;
  }

  // Rellenar campos del formulario
  document.getElementById('form-site-name').value = data.name;
  document.getElementById('form-site-nasaname').value = data.nasaName;
  document.getElementById('form-site-category').value = data.category;
  document.getElementById('form-site-municipality').value = data.municipality;
  document.getElementById('form-site-lat').value = data.lat.toFixed ? data.lat.toFixed(6) : data.lat;
  document.getElementById('form-site-lng').value = data.lng.toFixed ? data.lng.toFixed(6) : data.lng;
  document.getElementById('form-site-summary').value = data.summary;
  document.getElementById('form-site-description').value = data.description;
  document.getElementById('form-site-cultural').value = data.culturalSignificance;
  document.getElementById('form-site-image').value = data.image;
  document.getElementById('form-site-videourl').value = data.videoUrl;

  // Radio button de estado
  const radioDraft = document.getElementById('status-draft');
  const radioPublished = document.getElementById('status-published');
  if (data.isDraft) {
    if (radioDraft) radioDraft.checked = true;
  } else {
    if (radioPublished) radioPublished.checked = true;
  }

  // Marcar preset de imagen correspondiente
  highlightSelectedPresetImage(data.image);

  // Actualizar Live Preview en tiempo real
  updateLivePreview();

  modal.classList.add('active');
}

function closeAddSiteModal() {
  const modal = document.getElementById('add-site-modal');
  if (modal) modal.classList.remove('active');
  exitAddMode();
}

// Inicializar pestañas del editor
function initEditorTabs() {
  const tabDesigner = document.getElementById('tab-btn-designer');
  const tabDrafts = document.getElementById('tab-btn-drafts');

  if (tabDesigner) {
    tabDesigner.addEventListener('click', () => switchEditorNavTab('designer'));
  }
  if (tabDrafts) {
    tabDrafts.addEventListener('click', () => {
      switchEditorNavTab('drafts');
      renderDraftsManagerList();
    });
  }
}

function switchEditorNavTab(tab) {
  const tabDesigner = document.getElementById('tab-btn-designer');
  const tabDrafts = document.getElementById('tab-btn-drafts');
  const viewDesigner = document.getElementById('editor-view-designer');
  const viewDrafts = document.getElementById('editor-view-drafts');

  if (tab === 'designer') {
    if (tabDesigner) tabDesigner.classList.add('active');
    if (tabDrafts) tabDrafts.classList.remove('active');
    if (viewDesigner) viewDesigner.style.display = 'grid';
    if (viewDrafts) viewDrafts.style.display = 'none';
  } else {
    if (tabDesigner) tabDesigner.classList.remove('active');
    if (tabDrafts) tabDrafts.classList.add('active');
    if (viewDesigner) viewDesigner.style.display = 'none';
    if (viewDrafts) viewDrafts.style.display = 'block';
  }
}

// Inicializar Presets de Ubicación e Imágenes
function initPresetSelectors() {
  // Presets de ubicación rápida
  const locContainer = document.getElementById('location-presets-container');
  if (locContainer) {
    locContainer.innerHTML = PRESET_LOCATIONS.map((loc, i) => `
      <button type="button" class="preset-pill" onclick="applyLocationPreset(${i})">
        ${loc.name}
      </button>
    `).join('');
  }

  // Presets de imágenes
  const imgContainer = document.getElementById('preset-images-container');
  if (imgContainer) {
    imgContainer.innerHTML = PRESET_SITE_IMAGES.map((img, i) => `
      <button type="button" class="preset-img-btn" id="preset-img-${i}" onclick="applyImagePreset('${img.url}', ${i})" title="${img.title}">
        <img src="${img.url}" alt="${img.title}">
      </button>
    `).join('');
  }
}

function applyLocationPreset(index) {
  const loc = PRESET_LOCATIONS[index];
  if (!loc) return;
  document.getElementById('form-site-lat').value = loc.lat.toFixed(6);
  document.getElementById('form-site-lng').value = loc.lng.toFixed(6);
  document.getElementById('form-site-municipality').value = loc.muni;
  updateLivePreview();
}

function applyImagePreset(url, index) {
  document.getElementById('form-site-image').value = url;
  highlightSelectedPresetImage(url);
  updateLivePreview();
}

function highlightSelectedPresetImage(url) {
  const buttons = document.querySelectorAll('.preset-img-btn');
  buttons.forEach((btn, idx) => {
    if (PRESET_SITE_IMAGES[idx] && PRESET_SITE_IMAGES[idx].url === url) {
      btn.classList.add('selected');
    } else {
      btn.classList.remove('selected');
    }
  });
}

// Escuchar cambios en los inputs para actualizar Live Preview al instante
function initLivePreviewListeners() {
  const inputs = [
    'form-site-name',
    'form-site-nasaname',
    'form-site-category',
    'form-site-municipality',
    'form-site-lat',
    'form-site-lng',
    'form-site-summary',
    'form-site-description',
    'form-site-cultural',
    'form-site-image',
    'form-site-videourl'
  ];

  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updateLivePreview);
      el.addEventListener('change', updateLivePreview);
    }
  });

  const radios = document.querySelectorAll('input[name="site-publish-status"]');
  radios.forEach(r => r.addEventListener('change', updateLivePreview));
}

// Actualizar tarjeta y modal de previsualización en vivo
function updateLivePreview() {
  const name = document.getElementById('form-site-name')?.value.trim() || 'Nombre del Sitio Ancestral';
  const nasaName = document.getElementById('form-site-nasaname')?.value.trim() || '';
  const category = document.getElementById('form-site-category')?.value || 'sagrado';
  const municipality = document.getElementById('form-site-municipality')?.value.trim() || 'Cauca, Colombia';
  const summary = document.getElementById('form-site-summary')?.value.trim() || 'Resumen breve de la importancia y características del sitio...';
  const image = document.getElementById('form-site-image')?.value.trim() || PRESET_SITE_IMAGES[0].url;
  const videoUrl = document.getElementById('form-site-videourl')?.value.trim() || '';
  const isDraft = document.getElementById('status-draft')?.checked;

  const videoId = extractYouTubeId(videoUrl);

  const categoryLabels = {
    sagrado: 'Sitio Sagrado',
    resguardo: 'Resguardo y Autonomía',
    historico: 'Patrimonio y Memoria',
    comunidad: 'Vida Comunitaria',
    usuario: 'Sitio Comunitario'
  };

  const previewCardImg = document.getElementById('preview-card-img');
  const previewBadge = document.getElementById('preview-category-badge');
  const previewStatus = document.getElementById('preview-status-indicator');
  const previewTitle = document.getElementById('preview-card-title');
  const previewNasa = document.getElementById('preview-card-nasa');
  const previewSummary = document.getElementById('preview-card-summary');
  const previewMuni = document.getElementById('preview-card-muni');
  const previewVideoBadge = document.getElementById('preview-video-pill');

  if (previewCardImg) previewCardImg.src = image;
  if (previewBadge) {
    previewBadge.className = `site-card-badge badge-${category}`;
    previewBadge.textContent = categoryLabels[category] || 'Sitio';
  }
  if (previewStatus) {
    previewStatus.className = `preview-badge-status ${isDraft ? 'preview-status-draft' : 'preview-status-published'}`;
    previewStatus.textContent = isDraft ? '📝 Modo Borrador (Privado)' : '🚀 Publicado en el Mapa';
  }
  if (previewTitle) previewTitle.textContent = name;
  if (previewNasa) {
    previewNasa.textContent = nasaName;
    previewNasa.style.display = nasaName ? 'block' : 'none';
  }
  if (previewSummary) previewSummary.textContent = summary;
  if (previewMuni) previewMuni.textContent = `📍 ${municipality}`;
  if (previewVideoBadge) {
    previewVideoBadge.style.display = videoId ? 'inline-block' : 'none';
  }
}

// Guardar Sitio (como Borrador o Publicado)
function saveSiteFromEditor(asDraftOverride = null) {
  const name = document.getElementById('form-site-name').value.trim();
  const nasaName = document.getElementById('form-site-nasaname').value.trim();
  const category = document.getElementById('form-site-category').value;
  const municipality = document.getElementById('form-site-municipality').value.trim();
  const summary = document.getElementById('form-site-summary').value.trim();
  const description = document.getElementById('form-site-description').value.trim();
  const culturalSignificance = document.getElementById('form-site-cultural').value.trim();
  const image = document.getElementById('form-site-image').value.trim() || PRESET_SITE_IMAGES[0].url;
  const videoUrl = document.getElementById('form-site-videourl').value.trim();
  const lat = parseFloat(document.getElementById('form-site-lat').value);
  const lng = parseFloat(document.getElementById('form-site-lng').value);

  const isDraftRadio = document.getElementById('status-draft')?.checked;
  const isDraft = (asDraftOverride !== null) ? asDraftOverride : isDraftRadio;

  if (!name || isNaN(lat) || isNaN(lng)) {
    alert('Por favor completa al menos el nombre y las coordenadas válidas.');
    return;
  }

  const categoryLabels = {
    sagrado: 'Sitio Sagrado',
    resguardo: 'Resguardo y Autonomía',
    historico: 'Patrimonio y Memoria',
    comunidad: 'Vida Comunitaria',
    usuario: 'Sitio Comunitario'
  };

  const videoId = extractYouTubeId(videoUrl);

  const siteId = AppState.editingSiteId || ('user-site-' + Date.now());

  const siteObject = {
    id: siteId,
    name: name,
    nasaName: nasaName || '',
    category: category,
    categoryLabel: categoryLabels[category] || 'Sitio Personalizado',
    coords: [lat, lng],
    municipality: municipality || 'Cauca',
    department: 'Cauca',
    summary: summary || description.substring(0, 100),
    description: description || summary,
    culturalSignificance: culturalSignificance || 'Sitio de relevancia documentado por la comunidad.',
    image: image,
    videoUrl: videoUrl,
    videoId: videoId,
    isUserCreated: true,
    isDraft: isDraft,
    tags: ['Comunitario', municipality || 'Cauca'],
    updatedAt: new Date().toISOString()
  };

  // Si estaba antes en borradores o publicados, removerlo primero
  AppState.userSites = AppState.userSites.filter(s => s.id !== siteId);
  AppState.draftSites = AppState.draftSites.filter(s => s.id !== siteId);

  if (isDraft) {
    AppState.draftSites.unshift(siteObject);
    saveDraftSites();
    saveUserSites();
    loadStoredSites();
    renderMarkers();
    renderSitesList();
    alert(`¡Sitio guardado como Borrador!\nPodrás encontrarlo en la pestaña "Mis Borradores" para publicarlo cuando quieras.`);
    switchEditorNavTab('drafts');
    renderDraftsManagerList();
  } else {
    AppState.userSites.unshift(siteObject);
    saveUserSites();
    saveDraftSites();
    loadStoredSites();
    renderMarkers();
    renderSitesList();
    closeAddSiteModal();
    flyToAndOpen(siteObject.id);
  }
}

// Renderizar la lista de borradores y sitios creados
function renderDraftsManagerList() {
  const container = document.getElementById('drafts-list-container');
  if (!container) return;

  const allItems = [...AppState.userSites, ...AppState.draftSites];

  if (allItems.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
        <p style="font-size: 2.2rem; margin-bottom: 0.5rem;">📂</p>
        <h4 style="font-size: 1.15rem; color: var(--color-primary-dark); margin-bottom: 0.3rem;">No tienes borradores ni sitios creados aún</h4>
        <p style="font-size: 0.9rem; max-width: 450px; margin: 0 auto 1.5rem;">
          Utiliza la pestaña <strong>"Diseñador / Nuevo Sitio"</strong> para registrar sitios sagrados, huertas tradicionales o lugares de resistencia en el Cauca.
        </p>
        <button onclick="switchEditorNavTab('designer')" class="btn-primary" style="margin: 0 auto; font-size: 0.85rem;">
          ➕ Crear Mi Primer Sitio
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = allItems.map(item => {
    const isDraft = item.isDraft;
    const statusBadge = isDraft 
      ? `<span class="preview-badge-status preview-status-draft">📝 Borrador</span>`
      : `<span class="preview-badge-status preview-status-published">🚀 Publicado en Mapa</span>`;

    return `
      <div class="draft-item-card">
        <div class="draft-item-left">
          <img class="draft-item-thumb" src="${item.image || PRESET_SITE_IMAGES[0].url}" alt="${item.name}">
          <div>
            <div style="display:flex; align-items:center; gap: 0.5rem; margin-bottom: 0.2rem;">
              ${statusBadge}
              <span class="site-card-badge badge-${item.category}">${item.categoryLabel || 'Sitio'}</span>
            </div>
            <h4 style="font-size: 1rem; color: var(--color-primary-dark); margin-bottom: 0.15rem;">${item.name}</h4>
            <small style="color: var(--color-text-muted);">📍 ${item.municipality || 'Cauca'} • Coords: ${item.coords[0].toFixed(2)}, ${item.coords[1].toFixed(2)}</small>
          </div>
        </div>

        <div class="draft-item-actions">
          <button class="btn-draft-action" onclick="editDraftSite('${item.id}')" title="Editar en el Diseñador">
            ✏️ Editar
          </button>
          
          ${isDraft ? `
            <button class="btn-draft-action" style="color: #166534; font-weight:800;" onclick="publishDraftDirectly('${item.id}')" title="Publicar en el Mapa">
              🚀 Publicar
            </button>
          ` : `
            <button class="btn-draft-action" style="color: #92400e;" onclick="unpublishSiteToDraft('${item.id}')" title="Cambiar a Borrador">
              📝 A Borrador
            </button>
            <button class="btn-draft-action" style="color: var(--color-primary);" onclick="viewSiteOnMapFromDrafts('${item.id}')" title="Ver en el Mapa">
              🗺️ Ver en Mapa
            </button>
          `}

          <button class="btn-draft-action" style="color: #dc2626;" onclick="deleteUserSite('${item.id}')" title="Eliminar sitio">
            🗑️
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function editDraftSite(siteId) {
  openSiteEditor(siteId);
}

function editUserSiteFromModal(siteId) {
  closeSiteDetailModal();
  openSiteEditor(siteId);
}

function publishDraftDirectly(siteId) {
  const draft = AppState.draftSites.find(s => s.id === siteId);
  if (!draft) return;

  draft.isDraft = false;
  AppState.draftSites = AppState.draftSites.filter(s => s.id !== siteId);
  AppState.userSites.unshift(draft);

  saveUserSites();
  saveDraftSites();
  loadStoredSites();
  renderMarkers();
  renderSitesList();
  renderDraftsManagerList();

  alert(`¡Sitio "${draft.name}" publicado exitosamente en el mapa interactivo!`);
}

function unpublishSiteToDraft(siteId) {
  const published = AppState.userSites.find(s => s.id === siteId);
  if (!published) return;

  published.isDraft = true;
  AppState.userSites = AppState.userSites.filter(s => s.id !== siteId);
  AppState.draftSites.unshift(published);

  saveUserSites();
  saveDraftSites();
  loadStoredSites();
  renderMarkers();
  renderSitesList();
  renderDraftsManagerList();

  alert(`El sitio se ha movido a tus Borradores privados.`);
}

function viewSiteOnMapFromDrafts(siteId) {
  closeAddSiteModal();
  flyToAndOpen(siteId);
}

function deleteUserSite(siteId) {
  if (confirm('¿Estás seguro de que deseas eliminar este sitio?')) {
    AppState.userSites = AppState.userSites.filter(s => s.id !== siteId);
    AppState.draftSites = AppState.draftSites.filter(s => s.id !== siteId);
    saveUserSites();
    saveDraftSites();
    loadStoredSites();
    renderMarkers();
    renderSitesList();
    renderDraftsManagerList();
    closeSiteDetailModal();
  }
}

// Exportar sitios a GeoJSON para respaldo o intercambio
function exportSitesGeoJSON() {
  const allUserSites = [...AppState.userSites, ...AppState.draftSites];
  const geojson = {
    type: "FeatureCollection",
    features: allUserSites.map(site => ({
      type: "Feature",
      geometry: {
        type: "Point",
        coordinates: [site.coords[1], site.coords[0]]
      },
      properties: {
        id: site.id,
        name: site.name,
        nasaName: site.nasaName,
        category: site.category,
        municipality: site.municipality,
        summary: site.summary,
        description: site.description,
        culturalSignificance: site.culturalSignificance,
        image: site.image,
        videoUrl: site.videoUrl,
        isDraft: site.isDraft
      }
    }))
  };

  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(geojson, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `sitios_nasa_kiwe_${Date.now()}.geojson`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

// ========================================================
// SECCIÓN VIDEOTECA Y MEMORIA AUDIOVISUAL NASA
// ========================================================
function initVideoteca() {
  const playlistContainer = document.getElementById('videoteca-playlist');
  if (!playlistContainer) return;

  playlistContainer.innerHTML = NASA_VIDEOTECA.map((video, index) => {
    return `
      <div class="video-playlist-card ${index === AppState.activeVideotecaIndex ? 'active' : ''}" 
           id="video-card-${index}" 
           onclick="playVideotecaVideo(${index})">
        <div class="video-card-thumb-wrap">
          <img src="${video.thumbnail}" alt="${video.title}" loading="lazy" onerror="handleImageError(this)">
          <span class="video-card-duration">${video.duration}</span>
        </div>
        <div class="video-card-info">
          <span style="font-size:0.7rem; color: #2dd4bf; text-transform:uppercase; font-weight:800; display:block; margin-bottom: 2px;">
            ${video.badge}
          </span>
          <h4>${video.title}</h4>
          <span class="video-card-author">${video.author}</span>
        </div>
      </div>
    `;
  }).join('');

  setVideotecaMainPlayer(0);
}

function playVideotecaVideo(index) {
  AppState.activeVideotecaIndex = index;
  const cards = document.querySelectorAll('.video-playlist-card');
  cards.forEach((c, i) => {
    if (i === index) c.classList.add('active');
    else c.classList.remove('active');
  });

  setVideotecaMainPlayer(index);
}

function setVideotecaMainPlayer(index) {
  const video = NASA_VIDEOTECA[index];
  if (!video) return;

  const iframe = document.getElementById('videoteca-main-iframe');
  const title = document.getElementById('videoteca-main-title');
  const meta = document.getElementById('videoteca-main-meta');
  const desc = document.getElementById('videoteca-main-desc');
  const directYtBtn = document.getElementById('videoteca-direct-yt-btn');
  const coverWrap = document.getElementById('videoteca-cover-preview');

  const isLocalFile = window.location.protocol === 'file:';

  if (iframe) {
    if (!isLocalFile) {
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.src = `https://www.youtube.com/embed/${video.id}?rel=0`;
      iframe.style.display = 'block';
      if (coverWrap) coverWrap.style.display = 'none';
    } else {
      // En entorno local file://, YouTube bloquea el embebido con Error 153.
      // Ocultamos el iframe y mostramos el reproductor visual interactivo con poster y botón de lanzamiento
      iframe.style.display = 'none';
      if (coverWrap) {
        coverWrap.style.display = 'flex';
        coverWrap.innerHTML = `
          <div class="video-local-poster" style="background-image: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.88)), url('${video.thumbnail}');">
            <div class="video-poster-content">
              <span class="video-poster-badge">🎬 ${video.badge}</span>
              <h3 class="video-poster-title">${video.title}</h3>
              <p class="video-poster-sub">${video.author} · ${video.duration}</p>
              <a href="${video.youtubeUrl || `https://www.youtube.com/watch?v=${video.id}`}" target="_blank" rel="noopener noreferrer" class="btn-play-hero">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <span>Reproducir en YouTube Oficial</span>
              </a>
              <span class="video-poster-hint">⚡ Abre directamente sin el Error 153 de archivos locales</span>
            </div>
          </div>
        `;
      }
    }
  }

  if (directYtBtn) {
    directYtBtn.href = video.youtubeUrl || `https://www.youtube.com/watch?v=${video.id}`;
  }
  if (title) title.textContent = video.title;
  if (meta) {
    meta.innerHTML = `
      <span>🏛️ ${video.author}</span>
      <span>⏱️ Duración: ${video.duration}</span>
      <span class="site-card-badge" style="background:#0f766e; color:#fff;">${video.category}</span>
    `;
  }
  if (desc) desc.textContent = video.description;
}

// ========================================================
// SECCIÓN GALERÍA VISUAL: POSTALES DE NASA KIWE (COLOMBIA)
// ========================================================
const VISUAL_POSTALES = [
  {
    title: "Hipogeos y Templos Subterráneos de Tierradentro",
    siteId: "tierradentro-pisimbala",
    tag: "Arqueología Ancestral",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tierradentro%20Hypogea.jpg?width=800",
    description: "Cámaras fúnebres talladas en roca volcánica decoradas con figuras geométricas en rojo y negro."
  },
  {
    title: "El Wila: Volcán Sagrado del Huila",
    siteId: "nevado-del-huila",
    tag: "Sitio Sagrado",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nevado%20del%20Huila%20(5321495400).jpg?width=800",
    description: "Cúspide de la Cordillera Central (5.364 msnm), morada del espíritu del trueno y el agua."
  },
  {
    title: "Kiwe Thegnas: Guardia Indígena",
    siteId: "la-maria-piendamo",
    tag: "Defensa Territorial",
    image: "assets/images/portada-guardia.jpg",
    description: "Cuerpo civil desarmado guiado por el Bastón de Chonta y las cintas verde y roja de dignidad."
  },
  {
    title: "Territorio y Lagunas Sagradas de Páramo",
    siteId: "laguna-juan-tama",
    tag: "Territorio Sagrado",
    image: "assets/images/territorio-laguna.jpg",
    description: "Paisajes andinos de Tierradentro y páramos donde nacieron los caciques míticos del pueblo Nasa."
  },
  {
    title: "Asamblea y Minga Comunitaria del Cauca",
    siteId: "caldono-pueblo-nuevo",
    tag: "Comunidad y Diálogo",
    image: "assets/images/comunidad-asamblea.jpg",
    description: "Asambleas de cabildos y diálogo pacífico por la defensa de la vida y la salud ancestral."
  },
  {
    title: "Silvia: Encuentro Intercultural Andino",
    siteId: "silvia-guambia-intercultural",
    tag: "Cultura y Hermandad",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Silvia%20Cauca.jpg?width=800",
    description: "Espacio andino de intercambio solidario y trueque entre los pueblos originarios del Cauca."
  }
];

function initVisualGallery() {
  const container = document.getElementById('gallery-grid-container');
  if (!container) return;

  container.innerHTML = VISUAL_POSTALES.map(p => {
    return `
      <div class="gallery-item" onclick="flyToAndOpen('${p.siteId}')" title="Clic para ubicar en el mapa">
        <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="handleImageError(this)">
        <div class="gallery-item-overlay">
          <span class="gallery-tag">${p.tag}</span>
          <h3 class="gallery-item-title">${p.title}</h3>
          <p class="gallery-item-desc">${p.description}</p>
        </div>
      </div>
    `;
  }).join('');
}

// ========================================================
// SECCIÓN IDIOMA NASA YUWE (GLOSARIO + PRONUNCIACIÓN)
// ========================================================
function initGlossary() {
  const container = document.getElementById('glossary-grid');
  if (!container) return;

  container.innerHTML = NASA_GLOSSARY.map((item) => {
    return `
      <div class="glossary-card">
        <div class="glossary-top">
          <span class="glossary-word">${item.word}</span>
          <button class="btn-speak" onclick="speakNasaWord('${item.phonetic}', '${item.word}')" title="Escuchar pronunciación guiada">
            🔊
          </button>
        </div>
        <span class="glossary-phonetic">[${item.phonetic}]</span>
        <div class="glossary-meaning">${item.meaning}</div>
        <p class="glossary-note">${item.note}</p>
      </div>
    `;
  }).join('');
}

function speakNasaWord(phonetic, originalWord) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phonetic);
    utterance.lang = 'es-CO';
    utterance.rate = 0.85;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } else {
    alert(`Pronunciación fonética guiada de "${originalWord}":\n[ ${phonetic} ]`);
  }
}

// ========================================================
// SECCIÓN EL CHUMBE (SIMBOLOGÍA INTERACTIVA)
// ========================================================
function initChumbeExplorer() {
  const tabsContainer = document.getElementById('chumbe-tabs');
  const displayContainer = document.getElementById('chumbe-display');
  if (!tabsContainer || !displayContainer) return;

  tabsContainer.innerHTML = CHUMBE_SYMBOLS.map((item, index) => {
    return `
      <button class="chumbe-tab ${index === 0 ? 'active' : ''}" onclick="selectChumbeSymbol(${index})">
        <div class="chumbe-tab-icon">
          <svg viewBox="0 0 100 100">${item.symbolSvg}</svg>
        </div>
        <strong style="font-size: 0.9rem; display:block;">${item.name.split(' (')[0]}</strong>
      </button>
    `;
  }).join('');

  renderChumbeDisplay(0);
}

function selectChumbeSymbol(index) {
  const tabs = document.querySelectorAll('.chumbe-tab');
  tabs.forEach((t, i) => {
    if (i === index) t.classList.add('active');
    else t.classList.remove('active');
  });

  renderChumbeDisplay(index);
}

function renderChumbeDisplay(index) {
  const item = CHUMBE_SYMBOLS[index];
  const displayContainer = document.getElementById('chumbe-display');

  displayContainer.innerHTML = `
    <div class="chumbe-big-svg">
      <svg viewBox="0 0 100 100">
        ${item.symbolSvg}
      </svg>
    </div>
    <div>
      <span style="font-size: 0.82rem; font-weight: 800; text-transform: uppercase; color: var(--color-accent-red); letter-spacing: 1px;">
        Simbología y Memoria Viva
      </span>
      <h3 style="font-size: 1.6rem; margin: 0.3rem 0 1rem; color: var(--color-primary-dark);">${item.name}</h3>
      <p style="font-size: 1.05rem; line-height: 1.65; color: var(--color-text-main); margin-bottom: 1.2rem;">
        ${item.meaning}
      </p>
      <div style="background: rgba(45, 106, 79, 0.08); border-left: 4px solid var(--color-primary); padding: 0.9rem 1.2rem; border-radius: 0 var(--radius-sm) var(--radius-sm) 0;">
        <strong style="color: var(--color-primary-dark); font-size: 0.88rem; display: block; margin-bottom: 0.2rem;">Pensamiento Ancestral:</strong>
        <em style="color: var(--color-primary-light); font-size: 0.95rem;">"${item.philosophy}"</em>
      </div>
    </div>
  `;
}

// ========================================================
// SECCIÓN LÍNEA DE TIEMPO HISTÓRICA CON IMÁGENES
// ========================================================
function initTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  container.innerHTML = NASA_TIMELINE.map((item) => {
    const imgSrc = item.image || 'assets/images/territorio-laguna.jpg';
    return `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <div class="timeline-img-wrap">
            <img class="timeline-img" src="${imgSrc}" alt="${item.title}" loading="lazy" onerror="handleImageError(this)">
          </div>
          <span class="timeline-period">${item.period}</span>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
          ${item.imageCaption ? `<span class="timeline-img-caption">📷 ${item.imageCaption}</span>` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ========================================================
// QUIZ INTERACTIVO DE SABERES NASA
// ========================================================
const QUIZ_QUESTIONS = [
  {
    question: "¿Qué significa la palabra 'Nasa' en el idioma Nasa Yuwe?",
    options: [
      "Guerrero de la cordillera",
      "Gente, persona o ser humano",
      "Río de aguas frías",
      "Hijo de las estrellas"
    ],
    correct: 1,
    explanation: "En Nasa Yuwe, 'Nasa' significa 'Gente' o 'Ser humano', y 'Kiwe' significa tierra o territorio (Nasa Kiwe = Territorio de la gente)."
  },
  {
    question: "¿Cuál es la insignia pacífica que identifica a la Guardia Indígena (Kiwe Thegnas)?",
    options: [
      "Un arco con flechas ceremoniales",
      "El Bastón de Mando de chonta adornado con cintas verde y roja",
      "Un escudo de cuero de venado",
      "Una espada de madera tallada"
    ],
    correct: 1,
    explanation: "El Bastón de Mando no es un arma, sino un símbolo de autoridad moral, justicia y protección de la Madre Tierra, elaborado en madera de chonta con las cintas roja y verde."
  },
  {
    question: "¿Qué líder histórico Nasa lideró la resistencia legal y el fin del terraje en el siglo XX?",
    options: [
      "Juan Tama de la Estrella",
      "Manuel Quintín Lame Chantre",
      "La Cacica Gaitana",
      "Álvaro Ulcué Chocué"
    ],
    correct: 1,
    explanation: "Manuel Quintín Lame encabezó la rebelión pacífica contra las haciendas y el terraje, redactando memoriales jurídicos y fundando el movimiento indígena moderno."
  },
  {
    question: "¿Qué es el 'Chumbe' en la tradición y cultura de las mujeres Nasa?",
    options: [
      "Un sombrero de ala ancha tejido en caña brava",
      "Una faja tejida que abraza el vientre y narra historias en pictogramas",
      "Una flauta de carrizo para los rituales funerarios",
      "Un plato tradicional a base de maíz capio"
    ],
    correct: 1,
    explanation: "El Chumbe es considerado un libro vivo de la memoria. Sus figuras geométricas (rombos, espirales, zigzags) registran el ciclo de la vida y la historia familiar y comunitaria."
  },
  {
    question: "¿Cuál es el ritual mayor donde el pueblo Nasa consagra y ofrenda las semillas a la Madre Tierra?",
    options: [
      "El Saakhelu (o Sakhelu)",
      "El Inti Raymi",
      "La Danza del Fuego",
      "El Yipao de Tierradentro"
    ],
    correct: 0,
    explanation: "El Saakhelu es el ritual sagrado del despertar de las semillas, donde se danza en torno al árbol sagrado para pedir permiso, fertilidad y equilibrio cósmico."
  }
];

let currentQuizIndex = 0;
let quizScore = 0;

function initQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const container = document.getElementById('quiz-box');
  if (!container) return;

  if (currentQuizIndex >= QUIZ_QUESTIONS.length) {
    container.innerHTML = `
      <div style="text-align: center; padding: 2rem 1rem;">
        <div style="font-size: 3.5rem; margin-bottom: 1rem;">🎉</div>
        <h3 style="font-size: 1.8rem; margin-bottom: 0.5rem; color: var(--color-primary-dark);">¡Has completado el Desafío de Saberes Nasa!</h3>
        <p style="font-size: 1.15rem; color: var(--color-text-muted); margin-bottom: 1.5rem;">
          Puntaje: <strong style="color: var(--color-accent-red); font-size: 1.4rem;">${quizScore} / ${QUIZ_QUESTIONS.length}</strong> aciertos.
        </p>
        <p style="max-width: 550px; margin: 0 auto 2rem; font-size: 0.95rem; color: var(--color-text-main);">
          ${quizScore >= 4 
            ? '¡Excelente conocimiento y respeto por la memoria del pueblo Nasa! Eres un digno difusor de su legado ancestral.' 
            : '¡Buen intento! Te invitamos a repasar las secciones de cosmovisión, historia y mapa para profundizar en este pueblo milenario.'}
        </p>
        <button onclick="initQuiz()" class="btn-primary" style="margin: 0 auto;">
          🔄 Reintentar Desafío
        </button>
      </div>
    `;
    return;
  }

  const q = QUIZ_QUESTIONS[currentQuizIndex];

  container.innerHTML = `
    <div class="quiz-question-number">Pregunta ${currentQuizIndex + 1} de ${QUIZ_QUESTIONS.length}</div>
    <div class="quiz-question-text">${q.question}</div>
    <div class="quiz-options-list">
      ${q.options.map((opt, i) => `
        <button class="quiz-opt-btn" id="opt-${i}" onclick="checkQuizAnswer(${i})">
          ${opt}
        </button>
      `).join('')}
    </div>
    <div id="quiz-feedback-box" class="quiz-feedback"></div>
    <div id="quiz-next-btn-wrap" style="display: none; text-align: right;">
      <button onclick="nextQuizQuestion()" class="btn-primary" style="padding: 0.6rem 1.4rem; font-size: 0.9rem;">
        Siguiente Pregunta ➔
      </button>
    </div>
  `;
}

function checkQuizAnswer(selectedIndex) {
  const q = QUIZ_QUESTIONS[currentQuizIndex];
  const allBtns = document.querySelectorAll('.quiz-opt-btn');
  allBtns.forEach(b => b.disabled = true);

  const feedbackBox = document.getElementById('quiz-feedback-box');
  const nextWrap = document.getElementById('quiz-next-btn-wrap');

  if (selectedIndex === q.correct) {
    quizScore++;
    document.getElementById(`opt-${selectedIndex}`).classList.add('correct');
    feedbackBox.style.display = 'block';
    feedbackBox.style.background = '#dcfce7';
    feedbackBox.style.color = '#166534';
    feedbackBox.style.border = '1px solid #86efac';
    feedbackBox.innerHTML = `<strong>¡Correcto!</strong> ${q.explanation}`;
  } else {
    document.getElementById(`opt-${selectedIndex}`).classList.add('wrong');
    document.getElementById(`opt-${q.correct}`).classList.add('correct');
    feedbackBox.style.display = 'block';
    feedbackBox.style.background = '#fee2e2';
    feedbackBox.style.color = '#991b1b';
    feedbackBox.style.border = '1px solid #fca5a5';
    feedbackBox.innerHTML = `<strong>Respuesta incorrecta.</strong> ${q.explanation}`;
  }

  nextWrap.style.display = 'block';
}

function nextQuizQuestion() {
  currentQuizIndex++;
  renderQuizQuestion();
}

// Menú móvil
function initMobileMenu() {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '74px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = '#ffffff';
        navLinks.style.padding = '1.5rem';
        navLinks.style.boxShadow = 'var(--shadow-md)';
      }
    });
  }
}

// ========================================================
// EXPOSICIÓN DE FUNCIONES GLOBALES EN WINDOW
// ========================================================
window.AppState = AppState;
window.flyToAndOpen = flyToAndOpen;
window.openSiteDetailModal = openSiteDetailModal;
window.closeSiteDetailModal = closeSiteDetailModal;
window.switchModalMediaTab = switchModalMediaTab;
window.copyCoords = copyCoords;
window.openSiteEditor = openSiteEditor;
window.closeAddSiteModal = closeAddSiteModal;
window.switchEditorNavTab = switchEditorNavTab;
window.applyLocationPreset = applyLocationPreset;
window.applyImagePreset = applyImagePreset;
window.saveSiteFromEditor = saveSiteFromEditor;
window.editDraftSite = editDraftSite;
window.editUserSiteFromModal = editUserSiteFromModal;
window.publishDraftDirectly = publishDraftDirectly;
window.unpublishSiteToDraft = unpublishSiteToDraft;
window.viewSiteOnMapFromDrafts = viewSiteOnMapFromDrafts;
window.deleteUserSite = deleteUserSite;
window.exportSitesGeoJSON = exportSitesGeoJSON;
window.playVideotecaVideo = playVideotecaVideo;
window.speakNasaWord = speakNasaWord;
window.selectChumbeSymbol = selectChumbeSymbol;
window.checkQuizAnswer = checkQuizAnswer;
window.nextQuizQuestion = nextQuizQuestion;
window.initQuiz = initQuiz;
window.exitAddMode = exitAddMode;
