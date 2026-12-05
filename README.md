# 🌿 Nasa Kiwe: Sitio Web Interactivo y Audiovisual del Pueblo Nasa de Colombia

Sitio web interactivo, multimedia, pedagógico y cultural dedicado al **Pueblo Indígena Nasa** (Nasa Kiwe) de Colombia, habitantes ancestrales de Tierradentro, Cauca, Huila, Valle del Cauca y Tolima.

El proyecto está diseñado con **textos sintéticos y directos de una sola línea**, información visual inmediata y fotografías 100% auténticas del Cauca y Colombia:
* Cartografía georreferenciada con **Google Maps y Leaflet**.
* **Controles del Mapa Separados**:
  - 🏷️ **Tipos de Sitios**: Filtros por categoría (Sitios Sagrados, Resguardos, Memoria Histórica, Vida Comunitaria, Sitios Agregados).
  - 🛠️ **Herramientas del Mapa**: Botones de navegación (Centrar, Marcar en Mapa, Agregar Nuevo Sitio) y Selector Directo de Capas (Satélite, Relieve, Calles).
* **Fotografías 100% Reales y Auténticas**: Imágenes patrimoniales de Tierradentro (hipogeos y capillas), Volcán Nevado del Huila (Wila), Manuel Quintín Lame (1915), Cacica Gaitana, Asambleas y Mingas del Cauca (CRIC), y Autoridades Tradicionales de Jambaló.
* **Taller Territorial & Creador de Sitios**: Interfaz visual con soporte para **Borradores**, **Publicación en Vivo**, **Live Preview en tiempo real** y **Exportación GeoJSON**.
* **Videoteca Cultural Resiliente (Sin Error 153)**: Soporte dual para archivos locales (`file:///`) mediante tarjeta visual interactiva con botón de apertura directa en YouTube Oficial, o reproducción embebida en servidor web.
* **Textos de Una Sola Línea**: Cada evento histórico, principio cosmovisivo, sitio territorial y valor comunitario ha sido sintetizado para una lectura ágil y contundente.

---

## 🗺️ Novedades Visuales y Funcionales

### 1. Mapa Interactivo Enriquecido con Imágenes y Videos
- **Fotografías de Portada**: Cada sitio en la barra lateral y en los marcadores del mapa cuenta con su miniatura fotográfica de paisajes reales del Cauca y Tierradentro.
- **Videos Documentales Embebidos**: Al abrir la ficha detallada de sitios emblemáticos (Tierradentro, Volcán Nevado del Huila, Toribío, Jambaló, Caldono, La María Piendamó), puedes alternar entre la reseña escrita y el **reproductor de video oficial de YouTube**.
- **Capas de Google Maps**: Vista Satelital de Alta Resolución con etiquetas de veredas y vías, Relieve / Terreno andino y mapa callejero.
- **Enlace Directo Oficial**: Cada ficha cuenta con el botón **"Abrir en Google Maps"** para navegar en Google Maps oficial con las coordenadas exactas.

---

### 2. ✨ Taller Territorial & Creador de Sitios (Borradores & Publicar)
Una interfaz completa accesible desde la barra de navegación o desde el mapa (`"Editor de Sitios ✨"`):
- **Pestaña 1: Diseñador / Nuevo Sitio**:
  - **Selector de Estado**: Permite elegir entre `[📝 Guardar como Borrador]` (privado en tu navegador) o `[🚀 Publicar en el Mapa]` (visible de inmediato con marcador propio).
  - **Ubicación Rápida**: Botones de un clic para autocompletar coordenadas de *Tierradentro, Toribío, Nevado del Huila, Jambaló, Caldono, Silvia, Corinto, Belalcázar, etc.* O haz clic directo sobre cualquier punto del mapa.
  - **Galería de 8 Fotos Recomendadas**: Selector visual de miniaturas para elegir imágenes de la cordillera, hipogeos, lagunas de páramo, huertas tradicionales o pegar cualquier URL de internet.
  - **Soporte para Videos de YouTube**: Pega cualquier enlace de YouTube (`https://www.youtube.com/watch?v=...` o `https://youtu.be/...`) y se integrará automáticamente al sitio.
  - **👁️ Live Preview en Tiempo Real**: Mientras escribes el título, resumen o cambias la imagen y video, una tarjeta interactiva a la derecha te muestra exactamente cómo se verá.
- **Pestaña 2: Gestor de Borradores y Sitios Creados**:
  - Revisa todos tus borradores y sitios publicados.
  - Acciones rápidas: Editar, Publicar borrador, Despublicar a borrador, Ver en mapa o Eliminar.
  - **📥 Exportar GeoJSON**: Descarga tus registros territoriales en formato estándar GeoJSON para compartirlos con la comunidad o abrirlos en QGIS/Google Earth.

---

### 3. 🎬 Videoteca y Memoria Audiovisual
- Reproductor de video principal con selección fluida y soporte para `referrerpolicy="strict-origin-when-cross-origin"`.
- Botón directo **"▶ Ver en YouTube Oficial ↗"** en la barra superior del reproductor para abrir el video original en YouTube en caso de restricciones de embebido del navegador (Error 153 en archivos locales).
- Playlist curada con producciones audiovisuales sobre el Pueblo Nasa:
  - *Himno de la Guardia Indígena: Guardia Fuerza* (ft. Parranderos del Cauca 4+3 y artistas invitados).
  - *Tierradentro: De la Siembra a la Liberación del Agua* (ICANH).
  - *Proyecto Nasa de Toribío: 40 Años de Resistencia Pacífica y Educación Propia*.
  - *Nasa Yuwe: El Canto Ancestral y la Voz de la Madre Tierra*.
- Fallbacks automáticos de imagen con `onerror="handleImageError(this)"` para evitar miniaturas rotas si una URL externa cambia.

---

### 4. 📸 Galería Visual: Postales de Nasa Kiwe
- Mosaico fotográfico interactivo con leyendas sobre la arquitectura funeraria de Tierradentro, el Nevado del Huila (Wila), los Kiwe Thegnas, la huerta Tul y el mercado de Silvia.
- Al hacer clic en cualquier postal, el mapa vuela de inmediato a ese territorio.

---

## 🚀 Cómo Ejecutar el Proyecto

### Opción 1: Con Python (Recomendado)
Abre PowerShell o tu terminal en la carpeta del proyecto y ejecuta:
```bash
python server.py
```
El navegador se abrirá automáticamente en `http://localhost:8000`.

### Opción 2: Abrir directamente el archivo HTML
Haz doble clic sobre el archivo [index.html](file:///C:/Users/alejo/.gemini/antigravity/scratch/pueblo-nasa-web/index.html) en cualquier navegador moderno (Google Chrome, Edge, Firefox, Safari).

---

## 📁 Estructura del Proyecto

```
pueblo-nasa-web/
├── index.html        # Estructura semántica, Videoteca, Galería, Editor de Borradores y Modales
├── styles.css        # Estilos visuales, paleta CRIC, diseño responsive y separación de controles
├── app.js            # Lógica interactiva: Leaflet + Google Maps, Live Preview, Editor y YouTube
├── server.py         # Servidor local de desarrollo
├── assets/
│   └── images/       # Fotografías auténticas provistas por la comunidad (portada, asamblea, territorio)
├── data/
│   └── sites.js      # Base de datos con fotos reales, presets de ubicación y videoteca
└── README.md         # Documentación del proyecto
```
