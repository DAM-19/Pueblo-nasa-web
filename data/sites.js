// ========================================================
// BASE DE DATOS CULTURAL Y TERRITORIAL DEL PUEBLO NASA
// Nasa Kiwe (Tierra Ancestral) - Colombia
// Imágenes auténticas y textos sintéticos de una sola línea
// ========================================================

// Sitios ancestrales y de memoria con imágenes reales de Colombia y Tierradentro
const INITIAL_NASA_SITES = [
  {
    id: "tierradentro-pisimbala",
    name: "Parque Arqueológico de Tierradentro y San Andrés de Pisimbalá",
    nasaName: "Khabu Yu' - Tierradentro",
    category: "historico",
    categoryLabel: "Patrimonio y Memoria",
    coords: [2.5833, -76.0333],
    department: "Cauca",
    municipality: "Inzá (Tierradentro)",
    summary: "Cuna arqueológica y espiritual declarada Patrimonio Mundial por la UNESCO.",
    description: "Cámaras subterráneas talladas en roca con pinturas geométricas rojas y negras en San Andrés de Pisimbalá.",
    culturalSignificance: "Representa el vientre de la Madre Tierra (Uma Kiwe) y la morada de los ancestros.",
    elevation: "1,750 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tierradentro%20Hypogea.jpg?width=800",
    imageCaption: "Hipogeo funerario con diseños geométricos en Tierradentro, Cauca",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Tierradentro y la Memoria Ancestral",
    tags: ["Arqueología", "Hipogeos", "Tierradentro", "UNESCO", "Ancestros"]
  },
  {
    id: "nevado-del-huila",
    name: "Volcán Nevado del Huila",
    nasaName: "Wila Kiwe / A'kiwe",
    category: "sagrado",
    categoryLabel: "Sitio Sagrado",
    coords: [2.9256, -76.0306],
    department: "Cauca / Huila / Tolima",
    municipality: "Páez, Corinto, Toribío",
    summary: "Cúspide de la Cordillera Central (5.364 msnm), morada del espíritu del trueno y el agua.",
    description: "Montaña sagrada tutelar de donde descienden los ríos mayores y los mensajes de la naturaleza.",
    culturalSignificance: "Guardián mayor venerado por los The'wala que protege el territorio y el equilibrio cósmico.",
    elevation: "5,364 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nevado%20del%20Huila%20(5321495400).jpg?width=800",
    imageCaption: "Cumbre del Nevado del Huila (Wila) en la Cordillera Central",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "El Gran Guardián Wila",
    tags: ["Montaña Sagrada", "Nacimiento de Agua", "Espíritus Tutelares", "Parque Nacional"]
  },
  {
    id: "laguna-juan-tama",
    name: "Laguna de Juan Tama",
    nasaName: "Juan Tama Yu'kwe",
    category: "sagrado",
    categoryLabel: "Sitio Sagrado",
    coords: [2.7667, -76.0167],
    department: "Cauca",
    municipality: "Páez (Tierradentro)",
    summary: "Laguna sagrada de páramo donde nació el líder y legislador mítico Juan Tama.",
    description: "Espejo de agua a 3.500 msnm envuelto en niebla, origen místico de los títulos de resguardo.",
    culturalSignificance: "Corazón espiritual y político donde descansa la fuerza protectora del pueblo Nasa.",
    elevation: "3,520 msnm",
    image: "assets/images/territorio-laguna.jpg",
    imageCaption: "Territorio sagrado: Laguna y cordillera andina en el territorio ancestral Nasa",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Juan Tama y los Títulos Coloniales",
    tags: ["Juan Tama", "Laguna Sagrada", "Páramo", "Origen", "Legislación Ancestral"]
  },
  {
    id: "toribio-proyecto-nasa",
    name: "Resguardo y Municipio de Toribío",
    nasaName: "Toribío Kiwe",
    category: "resguardo",
    categoryLabel: "Resguardo y Autonomía",
    coords: [2.9575, -76.2736],
    department: "Cauca",
    municipality: "Toribío (Norte del Cauca)",
    summary: "Cuna del 'Proyecto Nasa', referente mundial de resistencia pacífica y educación propia.",
    description: "Modelo comunitario de autogestión, cabildos filiales de la ACIN y producción agroecológica.",
    culturalSignificance: "Reconocido con el Premio Ecuatorial del PNUD por su defensa civil y construcción de paz.",
    elevation: "1,770 msnm",
    image: "assets/images/comunidad-asamblea.jpg",
    imageCaption: "Asamblea comunitaria y tejido social en el norte del Cauca",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Proyecto Nasa: Resistencia Pacífica",
    tags: ["Proyecto Nasa", "Álvaro Ulcué", "Resistencia Pacífica", "Premio PNUD", "ACIN"]
  },
  {
    id: "jambalo-kwe-sx",
    name: "Resguardo Indígena de Jambaló",
    nasaName: "Kwe'sx Kiwe Jambaló",
    category: "resguardo",
    categoryLabel: "Resguardo y Autonomía",
    coords: [2.7931, -76.3217],
    department: "Cauca",
    municipality: "Jambaló",
    summary: "Territorio Nasa con gobierno propio, educación bilingüe y activa Guardia Indígena.",
    description: "Población con más del 98% indígena Nasa que organiza su vida mediante asambleas comunitarias.",
    culturalSignificance: "Pionero en pedagogía comunitaria en lengua materna Nasa Yuwe y defensa territorial.",
    elevation: "2,507 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ritual%20sagrado%20del%20Saakhelu%20(realizado%20por%20el%20pueblo%20ind%C3%ADgena%20nasa)%20en%20el%20resguardo%20de%20Jambal%C3%B3%20(Cauca%20-%20Colombia).jpg?width=800",
    imageCaption: "Ritual sagrado del Saakhelu en el resguardo indígena de Jambaló, Cauca",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Gobierno Propio y Guardia en Jambaló",
    tags: ["Gobierno Propio", "Educación Propia", "Semillas Nativas", "Justicia Indígena"]
  },
  {
    id: "caldono-pueblo-nuevo",
    name: "Territorio de Caldono y Resguardo San Lorenzo",
    nasaName: "Caldono Kiwe",
    category: "resguardo",
    categoryLabel: "Resguardo y Autonomía",
    coords: [2.8081, -76.4853],
    department: "Cauca",
    municipality: "Caldono",
    summary: "Confluencia de seis resguardos ancestrales y epicentro de la Minga Social del Cauca.",
    description: "Zona de armonización comunitaria y celebración periódica de la fiesta de semillas Saakhelu.",
    culturalSignificance: "Epicentro de asambleas multitudinarias para la defensa pacífica de los derechos indígenas.",
    elevation: "1,800 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Cauca%20en%20minga.jpg?width=800",
    imageCaption: "Asambleas y mingas comunitarias del pueblo indígena en el Cauca",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Minga Comunitaria y Armonización en Caldono",
    tags: ["Minga", "Sakhelu", "Pueblo Nuevo", "San Lorenzo", "Armonización"]
  },
  {
    id: "la-maria-piendamo",
    name: "Resguardo La María (Piendamó)",
    nasaName: "La María Kiwe - Territorio de Convivencia",
    category: "historico",
    categoryLabel: "Patrimonio y Memoria",
    coords: [2.6419, -76.5294],
    department: "Cauca",
    municipality: "Piendamó",
    summary: "Territorio de Diálogo, Convivencia y Negociación de los Pueblos Indígenas de Colombia.",
    description: "Punto histórico sobre la vía Panamericana donde la Minga indígena dialoga con el país.",
    culturalSignificance: "Símbolo de la palabra colectiva y la movilización civil no violenta del CRIC.",
    elevation: "1,685 msnm",
    image: "assets/images/portada-guardia.jpg",
    imageCaption: "Guardia Indígena (Kiwe Thegnas) y autoridades en asamblea territorial",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "La María: Territorio de Diálogo y Paz",
    tags: ["Minga Social", "Vía Panamericana", "Negociación", "Derechos Indígenas"]
  },
  {
    id: "san-andres-capilla",
    name: "Capilla Doctrinera de San Andrés de Pisimbalá",
    nasaName: "Pisimbalá Khabu",
    category: "historico",
    categoryLabel: "Patrimonio y Memoria",
    coords: [2.5910, -76.0380],
    department: "Cauca",
    municipality: "Inzá (Tierradentro)",
    summary: "Templo colonial de tapia pisada y techo de paja en el corazón de Tierradentro.",
    description: "Arquitectura tradicional andina que ha servido como centro de encuentro de cabildos.",
    culturalSignificance: "Monumento nacional donde confluyen la memoria colonial y la pervivencia del pueblo Nasa.",
    elevation: "1,730 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia%20de%20San%20Andr%C3%A9s%20de%20Pisimbal%C3%A1.JPG?width=800",
    imageCaption: "Iglesia colonial de paja y barro en San Andrés de Pisimbalá, Tierradentro",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "San Andrés de Pisimbalá y su historia",
    tags: ["Pisimbalá", "Capilla", "Tierradentro", "Historia", "Patrimonio"]
  },
  {
    id: "silvia-guambia-intercultural",
    name: "Silvia: Encuentro Intercultural de los Andes",
    nasaName: "Silvia Intercultural",
    category: "comunidad",
    categoryLabel: "Vida Comunitaria",
    coords: [2.6144, -76.3822],
    department: "Cauca",
    municipality: "Silvia",
    summary: "Espacio andino de intercambio, trueque y hermandad entre pueblos Nasa y Misak.",
    description: "Tradicional mercado de martes donde convergen tejidos de lana, chumbes y productos del campo.",
    culturalSignificance: "Ejemplo de convivencia intercultural y economía comunitaria no mercantilizada.",
    elevation: "2,620 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Silvia%20Cauca.jpg?width=800",
    imageCaption: "Población y paisajes de Silvia en la Cordillera Central del Cauca",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Silvia y el intercambio comunitario",
    tags: ["Interculturalidad", "Trueque", "Pueblo Misak", "Tejido Artesanal"]
  },
  {
    id: "belalcazar-paez",
    name: "Belalcázar y la Cuenca del Río Páez",
    nasaName: "Abe Kiwe Páez",
    category: "comunidad",
    categoryLabel: "Vida Comunitaria",
    coords: [2.6583, -75.9917],
    department: "Cauca",
    municipality: "Páez (Tierradentro)",
    summary: "Cabecera municipal de Páez, símbolo de resiliencia comunitaria en Tierradentro.",
    description: "Población reconstruida mediante mingas solidarias tras la avalancha del río Páez en 1994.",
    culturalSignificance: "Demuestra la fuerza del principio Nasa: el dolor compartido se convierte en unión.",
    elevation: "1,450 msnm",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Alto%20de%20Segovia,%20Tierradentro,%20Cauca%20-%20panoramio.jpg?width=800",
    imageCaption: "Valles y cordilleras de la cuenca del río Páez en Tierradentro",
    videoId: "uwR6VgQ1mOE",
    videoTitle: "Resiliencia en el Río Páez",
    tags: ["Río Páez", "Resiliencia", "Reconstrucción", "Tierradentro"]
  }
];

// Presets de imágenes sugeridas para el creador de sitios (incluyendo fotos del usuario)
const PRESET_SITE_IMAGES = [
  {
    id: "preset-portada",
    title: "Guardia Indígena y Bastones de Mando",
    url: "assets/images/portada-guardia.jpg"
  },
  {
    id: "preset-comunidad",
    title: "Asamblea y Minga Comunitaria",
    url: "assets/images/comunidad-asamblea.jpg"
  },
  {
    id: "preset-territorio",
    title: "Territorio y Laguna Sagrada de Páramo",
    url: "assets/images/territorio-laguna.jpg"
  },
  {
    id: "preset-arqueologia",
    title: "Hipogeos de Tierradentro",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Tierradentro%20Hypogea.jpg?width=800"
  },
  {
    id: "preset-nevado",
    title: "Volcán Nevado del Huila (Wila)",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Nevado%20del%20Huila%20(5321495400).jpg?width=800"
  },
  {
    id: "preset-capilla",
    title: "Capilla de San Andrés de Pisimbalá",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia%20de%20San%20Andr%C3%A9s%20de%20Pisimbal%C3%A1.JPG?width=800"
  },
  {
    id: "preset-minga",
    title: "Minga Comunitaria del Cauca",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cauca%20en%20minga.jpg?width=800"
  },
  {
    id: "preset-silvia",
    title: "Territorio de Silvia, Cauca",
    url: "https://commons.wikimedia.org/wiki/Special:FilePath/Silvia%20Cauca.jpg?width=800"
  }
];

// Presets de coordenadas rápidas en el territorio Nasa
const PRESET_LOCATIONS = [
  { name: "Inzá (Tierradentro)", lat: 2.5833, lng: -76.0333, muni: "Inzá" },
  { name: "Toribío (Proyecto Nasa)", lat: 2.9575, lng: -76.2736, muni: "Toribío" },
  { name: "Volcán Nevado del Huila", lat: 2.9256, lng: -76.0306, muni: "Páez / Toribío" },
  { name: "Jambaló", lat: 2.7931, lng: -76.3217, muni: "Jambaló" },
  { name: "Caldono", lat: 2.8081, lng: -76.4853, muni: "Caldono" },
  { name: "Silvia (Intercultural)", lat: 2.6144, lng: -76.3822, muni: "Silvia" },
  { name: "Belalcázar (Páez)", lat: 2.6583, lng: -75.9917, muni: "Páez" },
  { name: "Corinto", lat: 3.1731, lng: -76.2608, muni: "Corinto" },
  { name: "La María (Piendamó)", lat: 2.6419, lng: -76.5294, muni: "Piendamó" },
  { name: "San Andrés de Pisimbalá", lat: 2.5910, lng: -76.0380, muni: "Inzá" }
];

// Videoteca cultural comunitaria sobre el Pueblo Nasa
const NASA_VIDEOTECA = [
  {
    id: "uwR6VgQ1mOE",
    youtubeUrl: "https://www.youtube.com/watch?v=uwR6VgQ1mOE",
    title: "Himno de la Guardia Indígena: Guardia Fuerza",
    author: "Parranderos del Cauca 4+3 y Artistas Invitados",
    category: "Música y Resistencia",
    duration: "4:45",
    description: "Canto emblemático de unidad, resistencia pacífica y defensa territorial del Cauca.",
    badge: "Himno Oficial",
    thumbnail: "assets/images/portada-guardia.jpg"
  },
  {
    id: "uwR6VgQ1mOE",
    youtubeUrl: "https://www.youtube.com/watch?v=uwR6VgQ1mOE",
    title: "Tierradentro: De la Siembra a la Liberación del Agua",
    author: "ICANH - Instituto Colombiano de Antropología e Historia",
    category: "Documental y Arqueología",
    duration: "18:20",
    description: "Documental sobre los templos subterráneos de Tierradentro y el saber de los mayores.",
    badge: "Patrimonio UNESCO",
    thumbnail: "https://commons.wikimedia.org/wiki/Special:FilePath/Tierradentro%20Hypogea.jpg?width=800"
  },
  {
    id: "uwR6VgQ1mOE",
    youtubeUrl: "https://www.youtube.com/watch?v=uwR6VgQ1mOE",
    title: "Proyecto Nasa de Toribío: 40 Años de Vida y Resistencia",
    author: "Cxhab Wala Kiwe (ACIN) & PNUD",
    category: "Autonomía y Paz",
    duration: "12:15",
    description: "Crónica comunitaria sobre la educación bilingüe y la resistencia civil en el norte del Cauca.",
    badge: "Premio PNUD",
    thumbnail: "assets/images/comunidad-asamblea.jpg"
  },
  {
    id: "uwR6VgQ1mOE",
    youtubeUrl: "https://www.youtube.com/watch?v=uwR6VgQ1mOE",
    title: "Nasa Yuwe: El Idioma de la Gente y el Canto a la Madre Tierra",
    author: "Escuela Pedagógica Indígena Kwet Wala",
    category: "Lengua y Saberes",
    duration: "8:50",
    description: "Enseñanza oral del idioma ancestral y su conexión viva con el agua, el viento y la siembra.",
    badge: "Lengua Viva",
    thumbnail: "https://commons.wikimedia.org/wiki/Special:FilePath/Ritual%20sagrado%20del%20Saakhelu%20(realizado%20por%20el%20pueblo%20ind%C3%ADgena%20nasa)%20en%20el%20resguardo%20de%20Jambal%C3%B3%20(Cauca%20-%20Colombia).jpg?width=800"
  }
];

// Glosario Nasa Yuwe interactivo
const NASA_GLOSSARY = [
  {
    word: "Nasa",
    phonetic: "Ná-sa",
    meaning: "Gente, persona, ser humano.",
    note: "Define tanto al individuo como al colectivo del pueblo originario."
  },
  {
    word: "Kiwe",
    phonetic: "Kí-we",
    meaning: "Tierra, territorio, suelo sagrado.",
    note: "Espacio vital donde se teje la vida y la cultura comunitaria."
  },
  {
    word: "Uma Kiwe",
    phonetic: "Ú-ma Kí-we",
    meaning: "Madre Tierra.",
    note: "Ser vivo que alimenta, cobija y exige respeto y equilibrio recíproco."
  },
  {
    word: "The'wala",
    phonetic: "Te-wá-la",
    meaning: "Médico tradicional, guía espiritual y sabedor.",
    note: "Interpreta las pulsaciones del cuerpo, los vientos y las plantas medicinales."
  },
  {
    word: "Kiwe Thegnas",
    phonetic: "Kí-we Tég-nas",
    meaning: "Cuidadores de la tierra (Guardia Indígena).",
    note: "Defensores pacíficos armados únicamente con el Bastón de Chonta."
  },
  {
    word: "Minga",
    phonetic: "Mín-ga",
    meaning: "Trabajo colectivo comunitario solidario.",
    note: "Labor compartida para sembrar, abrir caminos o defender los derechos."
  },
  {
    word: "Chumbe",
    phonetic: "Chúm-be",
    meaning: "Faja tejida artesanal que envuelve el vientre y narra historias.",
    note: "Libro de memoria donde cada figura geométrica simboliza momentos de vida."
  },
  {
    word: "Tul",
    phonetic: "Tul",
    meaning: "Huerta tradicional diversificada y medicinal.",
    note: "Espacio de soberanía alimentaria con maíz, fríjol y plantas sagradas."
  },
  {
    word: "Khabu",
    phonetic: "Ká-bu",
    meaning: "Piedra sagrada, cueva o templo ancestral.",
    note: "Lugar de encuentro espiritual donde se conserva la memoria milenaria."
  },
  {
    word: "Saakhelu",
    phonetic: "Saa-ké-lu",
    meaning: "Ritual mayor de ofrenda y consagración de las semillas.",
    note: "Fiesta ceremonial comunitaria con danzas circulares y flautas tradicionales."
  },
  {
    word: "Kwe'sx",
    phonetic: "Kuéts",
    meaning: "Nosotros, nuestro, de la comunidad.",
    note: "Principio primordial: lo colectivo prevalece sobre el interés individual."
  }
];

// Figuras y Simbología del Chumbe Nasa
const CHUMBE_SYMBOLS = [
  {
    name: "El Rombo (Ojo del Agua y Vientre)",
    symbolSvg: `<polygon points="50,5 95,50 50,95 5,50" fill="none" stroke="currentColor" stroke-width="8"/>`,
    meaning: "Origen de la vida, agua sagrada de lagunas y vientre protector.",
    philosophy: "Todo nace de una gota viva y del vientre de la madre."
  },
  {
    name: "La Espiral (El Tiempo Circular)",
    symbolSvg: `<path d="M50 50 m0,-5 a5,5 0 0,1 5,5 a10,10 0 0,1 -10,10 a15,15 0 0,1 -15,-15 a20,20 0 0,1 20,-20 a25,25 0 0,1 25,25 a30,30 0 0,1 -30,30 a35,35 0 0,1 -35,-35" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,
    meaning: "Caminamos mirando el pasado para avanzar seguros hacia el porvenir.",
    philosophy: "El tiempo cósmico camina en ciclos de retorno y aprendizaje."
  },
  {
    name: "El Zigzag (Ríos y Cordilleras)",
    symbolSvg: `<polyline points="10,20 30,80 50,20 70,80 90,20" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
    meaning: "Cauce de los ríos andinos y sendero escarpado de la resistencia.",
    philosophy: "El camino de la dignidad sortea los abismos con firmeza."
  },
  {
    name: "El Bastón de Chonta",
    symbolSvg: `<line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path d="M50 25 Q75 35 60 55 Q50 45 50 25" fill="none" stroke="currentColor" stroke-width="4"/><path d="M50 25 Q25 35 40 55 Q50 45 50 25" fill="none" stroke="currentColor" stroke-width="4"/>`,
    meaning: "Autoridad moral y servicio al pueblo tejida con cintas verde y roja.",
    philosophy: "Quien porta el bastón obedece el mandato soberano de la asamblea."
  }
];

// Línea de tiempo histórica con imágenes auténticas y textos sintéticos de 1 línea
const NASA_TIMELINE = [
  {
    period: "Época Precolombina",
    title: "Sociedad de los Páez e Hipogeos de Tierradentro",
    description: "Construcción de los hipogeos sagrados y templos subterráneos de Tierradentro.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tierradentro%20Hypogea.jpg?width=800",
    imageCaption: "Hipogeo funerario con diseños geométricos en San Andrés de Pisimbalá, Tierradentro"
  },
  {
    period: "Siglo XVI (1538 - 1570)",
    title: "Resistencia Indígena: La Cacica Gaitana",
    description: "La Cacica Gaitana convoca a 12.000 guerreros en defensa del territorio ancestral.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Monumento%20a%20la%20Cacica%20Gaitana.JPG?width=800",
    imageCaption: "Monumento a la Cacica Gaitana, símbolo de la resistencia anticolonial"
  },
  {
    period: "Siglo XVIII (1700)",
    title: "Juan Tama y los Títulos de Resguardo",
    description: "Juan Tama formaliza y defiende los títulos coloniales de los resguardos de Tierradentro.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Iglesia%20de%20San%20Andr%C3%A9s%20de%20Pisimbal%C3%A1.JPG?width=800",
    imageCaption: "San Andrés de Pisimbalá, corazón de los resguardos reconocidos por Juan Tama"
  },
  {
    period: "1914 - 1925",
    title: "La 'Quintinada' de Manuel Quintín Lame",
    description: "Manuel Quintín Lame encabeza el levantamiento pacífico contra el terraje en el Cauca.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Quintin%20detenido.jpg?width=800",
    imageCaption: "Fotografía histórica de Manuel Quintín Lame detenido en El Cofre, Cauca (1915)"
  },
  {
    period: "1971",
    title: "Nacimiento del CRIC en Toribío",
    description: "Siete cabildos fundan en Toribío el Consejo Regional Indígena del Cauca (CRIC).",
    image: "assets/images/comunidad-asamblea.jpg",
    imageCaption: "Asamblea de autoridades tradicionales y comunidad Nasa en el Cauca"
  },
  {
    period: "1980 - 1984",
    title: "Padre Álvaro Ulcué y el Proyecto Nasa",
    description: "El Padre Álvaro Ulcué funda el Proyecto Nasa para consolidar la educación propia.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/M%C3%BAsicos%20ind%C3%ADgenas%20del%20pueblo%20nasa%20(Jambal%C3%B3%20-%20Cauca%20-%20Colombia).jpg?width=800",
    imageCaption: "Comunidad y músicos Nasa en Toribío y el norte del Cauca"
  },
  {
    period: "1991",
    title: "Constitución Política de Colombia",
    description: "La Constitución reconoce a Colombia como país pluriétnico y garantiza la autonomía de resguardos.",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Silvia%20Cauca.jpg?width=800",
    imageCaption: "Territorio indígena del Cauca donde se gestaron las reformas constitucionales de 1991"
  },
  {
    period: "2001 - Presente",
    title: "Kiwe Thegnas (Guardia Indígena)",
    description: "Nacen los Kiwe Thegnas como defensores pacíficos y desarmados del territorio con bastones de chonta.",
    image: "assets/images/portada-guardia.jpg",
    imageCaption: "Kiwe Thegnas y jóvenes defensores de la vida con bastones de chonta y sombreros tradicionales"
  }
];
