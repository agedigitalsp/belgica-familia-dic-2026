// Contenido de la votación. Todo dato marcado «por confirmar» no se ha podido verificar.
// Campos: id, t (título), time (duración), price (precio), where (Interior/Exterior/Mixto),
// coat (abrigo: poco/medio/mucho), hours (horario), note (aviso corto), link (más info).

window.SECTIONS = [
  {
    id: "A", nav: "Monumentos",
    title: "A · Monumentos y visitas",
    intro: "Marca lo que te gustaría ver por dentro o de cerca.",
    groups: [
      { label: "Bruselas", opts: [
        { id: "m_grandplace", desc: "Plaza de mercado desde el siglo XII. En 1695 las tropas de Luis XIV la bombardearon y los gremios reconstruyeron las casas en poco tiempo, con fachadas barrocas llenas de detalles dorados. Es Patrimonio de la Humanidad (UNESCO, 1998) y una de las pocas plazas importantes sin iglesia.", t: "Grand-Place", time: "20 min", price: "Gratis", where: "Exterior", coat: "medio", hours: "Siempre accesible. Espectáculo de luz 18:00–22:00 (3 min, cada 20 min).", note: "La plaza más famosa de Bruselas.", link: "https://www.bruxelles.be/spectacle-son-et-lumiere-grand-place" },
        { id: "m_manneken", desc: "Estatuilla de bronce de 55,5 cm, encargada en 1619 al escultor Jérôme Duquesnoy el Viejo. Ya había una fuente con un niño a mediados del siglo XV. Desde 1965 la que se ve es una copia, porque el original fue robado y roto varias veces y está en el Museo de la Ciudad. Tiene más de 1.000 trajes.", t: "Manneken Pis", time: "10 min", price: "Gratis", where: "Exterior", coat: "medio", hours: "Siempre visible (calle Rue de l’Étuve).", note: "Si lleva traje esos días: por confirmar.", link: "https://www.mannekenpis.brussels/en/practical-information" },
        { id: "m_galeries", desc: "Tres galerías con techo de cristal, inauguradas el 20 de junio de 1847 por el rey Leopoldo I y diseñadas por Jean-Pierre Cluysenaar. Están entre las arcadas comerciales cubiertas más antiguas de Europa. Hoy tienen tiendas, chocolaterías y cafés.", t: "Galerías Reales de Saint-Hubert", time: "20 min", price: "Gratis", where: "Interior", coat: "poco", hours: "Arcada cubierta. Horario de tiendas: por confirmar.", note: "Con cafés y chocolaterías." },
        { id: "m_catedral", desc: "Gótico de Brabante. Se empezó en 1226 y se tardó más de 250 años, por eso mezcla tres fases del gótico. Guarda vidrieras del siglo XVI, como la del emperador Carlos V (1537). Ha sido escenario de bodas reales, como la de Felipe y Matilde en 1999.", t: "Catedral de San Miguel y Santa Gúdula", time: "30 min", price: "Gratis (tesoro 3 €, en efectivo)", where: "Interior", coat: "poco", hours: "Jueves y viernes 8:00–18:00. Sábado 8:00–17:00. No se visita durante las misas.", note: "Visita guiada gratis los sábados a las 14:00, en francés o inglés.", link: "https://cathedralisbruxellensis.be/visiter/" },
        { id: "m_sablon", desc: "La construyó hacia 1400 el gremio de ballesteros de Bruselas, en gótico brabantino flamígero. La familia Thurn und Taxis añadió capillas barrocas en el siglo XVII. Destaca por sus vidrieras, sobre todo de los siglos XIX y XX.", t: "Iglesia de Notre-Dame du Sablon", time: "20 min", price: "Gratis", where: "Interior", coat: "poco", hours: "Viernes 10:00–18:00. Sábado 9:00–18:00.", note: "Iglesia gótica junto a las antigüedades del Sablon.", link: "https://www.fondsamiseglisesablon.be/visiter-eglise-sablon/" },
        { id: "m_atomium", desc: "Se levantó para la Exposición Universal de 1958. Mide 102 m y representa un cristal de hierro ampliado 165.000 millones de veces: 9 esferas unidas por 20 tubos. Iba a desmontarse tras la exposición, pero gustó tanto que se quedó y hoy es un símbolo de Bruselas.", t: "Atomium", time: "1 h 30 (más el metro)", price: "17 €", where: "Interior", coat: "poco", hours: "Cada día 10:00–18:00. Última entrada 17:30.", note: "Ahora el mirador de arriba está cerrado y las entradas solo en taquilla, con esperas de 45 min a 2 h (según su web). Está lejos del centro: por confirmar el trayecto.", link: "https://atomium.be/tickets?lang=en" }
      ]},
      { label: "Brujas", opts: [
        { id: "m_markt", desc: "Plaza central de Brujas, usada para el comercio desde el siglo X. En medio está el monumento a Jan Breydel y Pieter de Coninck, líderes de la revuelta de 1302 contra Francia (inaugurado en 1887). A un lado se alza el Belfort sobre las antiguas lonjas.", t: "Plaza Markt", time: "15 min", price: "Gratis", where: "Exterior", coat: "medio", hours: "Siempre accesible. Mercadillo de Navidad el viernes 11:00–23:30.", note: "La plaza principal, con el campanario.", link: "https://www.visitbruges.be/en/winter-glow/christmas-markets" },
        { id: "m_belfort_brujas", desc: "Torre de 83 m sobre las antiguas lonjas del mercado. La base de piedra es de hacia 1240 y la parte octogonal de arriba se añadió en 1482–1486. Tiene un carillón de 47 campanas y desde arriba se ve toda la ciudad.", t: "Belfort de Brujas (torre, 366 escalones)", time: "1 h", price: "15 €", where: "Mixto", coat: "medio", hours: "Viernes 10:00–18:00. Sábado 9:00–20:00. Última entrada 1 h antes.", note: "Mejor reservar online. Cierra si hay viento fuerte.", link: "https://www.museabrugge.be/en/visit/locations/belfort" },
        { id: "m_burg", desc: "Ayuntamiento levantado entre 1376 y 1421, de los más antiguos de los Países Bajos. La Sala Gótica tiene una bóveda de madera policromada con ménsulas originales del siglo XIV y murales que cuentan la historia de Brujas.", t: "Plaza Burg y Ayuntamiento (Sala Gótica)", time: "30 min", price: "8 €", where: "Interior", coat: "poco", hours: "Cada día 9:30–17:00.", note: "La plaza es gratis; la sala gótica es de pago.", link: "https://www.museabrugge.be/en/visit/locations/stadhuis" },
        { id: "m_santasangre", desc: "Doble capilla del siglo XII. La de abajo, de San Basilio, es románica y casi intacta; la de arriba se rehízo en gótico a finales del siglo XV. Guarda la reliquia de la Santa Sangre: según la tradición la trajo de Jerusalén Thierry de Alsacia en 1150, y las pruebas más antiguas en Brujas son de la década de 1250.", t: "Basílica de la Santa Sangre", time: "30 min", price: "Gratis (museo 5 €)", where: "Interior", coat: "poco", hours: "10:00–17:15. Veneración de la reliquia: viernes 10:15–11:00 y cada día 14:00–16:00.", note: "Misa a las 11:00 (salvo lunes).", link: "https://www.holyblood.com/allgemeine-informationen" },
        { id: "m_olv", desc: "Su torre de ladrillo, de 115,5 m, es la segunda más alta del mundo de su tipo. Guarda la Virgen con el Niño de Miguel Ángel (hacia 1504–1506), la única escultura suya que salió de Italia en vida del artista. Allí están también las tumbas de María de Borgoña y de su padre, Carlos el Temerario.", t: "Iglesia de Nuestra Señora (Madonna de Miguel Ángel)", time: "30 min", price: "Nave gratis (museo 10 €)", where: "Interior", coat: "poco", hours: "Lunes a sábado 9:30–17:00.", note: "La escultura de Miguel Ángel está en el museo.", link: "https://www.museabrugge.be/en/visit/locations/olv-kerk-museum" },
        { id: "m_rozenhoed", desc: "El «Muelle del Rosario», donde se juntan los canales Dijver y Groenerei, con casas de ladrillo y el Belfort enmarcado al fondo. Antes se llamó Zoutdijk («dique de la sal»); desde finales del siglo XVIII los puestos de rosarios le dieron el nombre actual. Es el rincón más fotografiado de Brujas.", t: "Rozenhoedkaai (la vista clásica del canal)", time: "15 min", price: "Gratis", where: "Exterior", coat: "mucho", hours: "Siempre accesible.", note: "Para fotos." },
        { id: "m_begijnhof", desc: "Beaterio fundado hacia 1245 por la condesa Margarita de Constantinopla. En 1299 pasó a depender del rey Felipe el Hermoso, por eso se llama «principesco». Es Patrimonio de la Humanidad (UNESCO, 1998). Su puerta sur da al Minnewater, el «Lago del Amor».", t: "Beaterio (Begijnhof) y lago Minnewater", time: "40 min", price: "Gratis", where: "Exterior", coat: "mucho", hours: "Beaterio 7:30–18:30. Minnewater siempre abierto.", note: "Zona tranquila: se visita en silencio.", link: "https://www.citybreakgeek.com/bruges/beguinage-bruges/" },
        { id: "m_more", desc: "Fundado en 1629 por canonesas agustinas inglesas llegadas de Lovaina. Su capilla guarda una reliquia de Tomás Moro y el convento conserva una gran biblioteca y archivo. La visita guiada («Sacred Books, Secret Libraries») dura 1 h 30.", t: "Convento Inglés y reliquia de Santo Tomás Moro", time: "1 h 30", price: "35 € por persona", where: "Interior", coat: "poco", hours: "Visita guiada lunes, miércoles, jueves, viernes y sábado, a las 10:00 o a las 14:30.", note: "Hay que reservar (por confirmar). No hay iglesia de Santo Tomás Moro en Brujas ni Bruselas: esta es la conexión documentada.", link: "https://www.visitbruges.be/en/things-to-do/guided-tours-excursions/english-convent-sacred-books-secret-libraries-0" }
      ]},
      { label: "Gante", opts: [
        { id: "m_gravensteen", desc: "Castillo medieval construido en 1180 por Felipe de Alsacia, conde de Flandes, sobre una fortificación anterior. Fue sede de gobierno, tribunal y cárcel, y más tarde acabó convertido en fábrica de algodón. Se restauró a partir de 1894. La entrada incluye audioguía.", t: "Castillo de los Condes (Gravensteen)", time: "1 h 30", price: "15 €", where: "Interior", coat: "medio", hours: "Sábado 5: 10:00–20:00 (empieza ese día «Winterwonderkasteel»). Última entrada: por confirmar (normal 16:40).", note: "Tiene un bar de invierno gratis, sin entrada.", link: "https://historischehuizen.stad.gent/nl/gravensteen/bezoek/winterwonderkasteel-2026" },
        { id: "m_sanbavon", desc: "Aquí está el Políptico de Gante («La adoración del Cordero Místico»), de los hermanos Van Eyck, instalado en su capilla el 6 de mayo de 1432. Se salvó de la iconoclasia de 1566. En 1934 robaron dos paneles: uno se recuperó y el de los Jueces Justos sigue sin aparecer.", t: "Catedral de San Bavón y el Cordero Místico", time: "45 min", price: "Catedral gratis (retablo 12,50 €)", where: "Interior", coat: "poco", hours: "Catedral 8:30–17:30. Retablo 10:15–17:15.", note: "El retablo es la obra famosa.", link: "https://www.sintbaafskathedraal.be/en/practical/opening-hours/" },
        { id: "m_belfort_gante", desc: "Torre de 91 m construida entre 1313 y 1380 y coronada por el dragón dorado de Gante (1377). Servía de atalaya, de campana de alarma y de archivo de los privilegios de la ciudad. Es Patrimonio de la Humanidad, dentro de los campanarios de Bélgica y Francia.", t: "Belfort de Gante (torre)", time: "45 min", price: "13 €", where: "Mixto", coat: "medio", hours: "Cada día 10:00–18:00. Últimas entradas hacia las 17:00.", note: "Mejor reservar online.", link: "https://historischehuizen.stad.gent/en/belfry/visit/info-tarifs" },
        { id: "m_graslei", desc: "Fueron el puerto medieval de Gante entre los siglos XI y XVIII. Hoy son un muelle junto al canal, con casas gremiales y antiguos almacenes de grano, ideal para pasear y hacer fotos.", t: "Graslei, Korenlei y puente de San Miguel", time: "20 min", price: "Gratis", where: "Exterior", coat: "mucho", hours: "Siempre accesible.", note: "Las casas gremiales junto al canal: la postal de Gante." }
      ]}
    ]
  },

  {
    id: "B", nav: "Rutas",
    title: "B · Rutas a pie por el centro",
    intro: "Cada ruta es una opción. Los minutos de camino son solo andar, medidos con un mapa a pie. El total con paradas es aproximado.",
    groups: [
      { label: "Bruselas", opts: [
        { id: "r_bru1", desc: "Recorrido corto por el corazón de Bruselas: la Grand-Place, el Manneken Pis, la Jeanneke Pis y las galerías cubiertas de 1847.", t: "Ruta Bruselas 1 · Grand-Place, Manneken Pis y Galerías", time: "Andar 14 min · total 1 h", price: "Gratis", where: "Exterior", coat: "medio", stops: ["Grand-Place", "Manneken Pis", "Jeanneke Pis", "Galerías Saint-Hubert"], warm: "Entrar en calor: Mokafé, Galerie du Roi 9 (gofre desde 3,90 €, abierto hasta las 23:00).", note: "Vale para el jueves por la noche.", map: [[50.84671,4.35252],[50.84499,4.34999],[50.84852,4.35411],[50.84805,4.35528]] },
        { id: "r_bru2", desc: "De las galerías a la catedral gótica del siglo XIII, la Plaza Real y la iglesia gótica del Sablon.", t: "Ruta Bruselas 2 · Catedral, Plaza Real y Sablon", time: "Andar 21 min · total 1 h 30", price: "Gratis", where: "Mixto", coat: "medio", stops: ["Galerías Saint-Hubert", "Catedral de San Miguel y Santa Gúdula", "Plaza Real", "Notre-Dame du Sablon"], warm: "Entrar en calor: Wittamer, Place du Grand Sablon 12 (viernes y sábado hasta 18:30). Chocolate caliente: precio por confirmar.", note: "Mejor de día: la catedral cierra a las 17:00 el sábado.", map: [[50.84805,4.35528],[50.84784,4.36006],[50.84228,4.35910],[50.84033,4.35620]], link: "https://www.wittamer.com/nos-boutiques/" }
      ]},
      { label: "Brujas", opts: [
        { id: "r_bru_g1", desc: "Los cuatro clásicos de Brujas: la plaza Markt con el Belfort, la plaza Burg con la Santa Sangre, el canal de Rozenhoedkaai y la iglesia con la Madonna de Miguel Ángel.", t: "Ruta Brujas 1 · Lo imprescindible", time: "Andar 11 min · total 1 h 15", price: "Gratis (entradas aparte)", where: "Exterior", coat: "medio", stops: ["Plaza Markt y Belfort", "Plaza Burg y Santa Sangre", "Rozenhoedkaai", "Iglesia de Nuestra Señora"], warm: "Entrar en calor: Dumon, Mariastraat 14 (10:00–18:00). Si sirven bebida caliente: por confirmar.", note: "La ruta más corta y más típica.", map: [[51.20871,3.22440],[51.20859,3.22702],[51.20696,3.22708],[51.20463,3.22448]], link: "https://www.chocolatierdumon.be/nl/shops" },
        { id: "r_bru_g2", desc: "Zona sur, más tranquila: la iglesia de Nuestra Señora, la plaza Walplein, el beaterio del siglo XIII y el lago Minnewater.", t: "Ruta Brujas 2 · Beaterio y Minnewater", time: "Andar 15 min · total 1 h 15", price: "Gratis", where: "Exterior", coat: "mucho", stops: ["Iglesia de Nuestra Señora", "Walplein", "Beaterio", "Minnewater"], warm: "Para comer algo: Frituur ’t Walpleintje, Walplein 19 (viernes 11:00–21:00).", note: "La más tranquila, con tramos largos en la calle.", map: [[51.20463,3.22448],[51.20213,3.22467],[51.20135,3.22288],[51.19953,3.22398]] },
        { id: "r_bru_g3", desc: "Del centro al barrio del encaje: el Centro del encaje (Balstraat 16) y el Café Vlissinghe, un pub histórico.", t: "Ruta Brujas 3 · Barrio del encaje y café histórico", time: "Andar 19 min · total 1 h 30", price: "8 € (Centro del encaje)", where: "Mixto", coat: "medio", stops: ["Plaza Markt", "Plaza Burg", "Centro del encaje (Balstraat 16)", "Café Vlissinghe"], warm: "Entrar en calor: Café Vlissinghe, Blekersstraat 2 (cada día 11:00–21:00).", note: "Demostraciones de encaje de 14:00 a 17:00.", map: [[51.20871,3.22440],[51.20859,3.22702],[51.21313,3.23374],[51.21291,3.23022]], link: "https://www.kantcentrum.eu/en/info-contact" }
      ]},
      { label: "Gante", opts: [
        { id: "r_gan1", desc: "Los clásicos de Gante: catedral y Belfort, el puente de San Miguel, Graslei con sus casas gremiales y el castillo de los Condes.", t: "Ruta Gante 1 · Lo imprescindible", time: "Andar 12 min · total 1 h 30", price: "Gratis (entradas aparte)", where: "Exterior", coat: "medio", stops: ["Catedral y Belfort (Sint-Baafsplein)", "Puente de San Miguel", "Graslei", "Castillo de los Condes"], warm: "Entrar en calor: bar de invierno del Gravensteen, gratis sin entrada (10:00–19:00, sábado hasta 20:00). Precios: por confirmar.", note: "Acaba dentro del castillo si queréis.", map: [[51.05314,3.72626],[51.05387,3.72056],[51.05481,3.72077],[51.05718,3.72077]] },
        { id: "r_gan2", desc: "Del castillo a las callejuelas del Patershol, la plaza Vrijdagmarkt y la Groentenmarkt.", t: "Ruta Gante 2 · Patershol y Vrijdagmarkt", time: "Andar 10 min · total 1 h", price: "Gratis", where: "Exterior", coat: "mucho", stops: ["Castillo de los Condes", "Patershol (callejuelas)", "Vrijdagmarkt", "Groentenmarkt"], warm: "Entrar en calor: In Choc, frente al Gravensteen (martes a domingo 10:00–18:00). Chocolate caliente: precio por confirmar.", note: "Callejuelas con encanto y fritura para comer.", map: [[51.05718,3.72077],[51.05792,3.72263],[51.05733,3.72506],[51.05594,3.72260]], link: "https://www.inchocgent.be/nl" },
        { id: "r_gan3", desc: "Paseo por el antiguo puerto medieval (Korenmarkt y Graslei), el puente de San Miguel y la Sint-Baafsplein, donde está el mercadillo de invierno.", t: "Ruta Gante 3 · Canales y mercadillo de invierno", time: "Andar 11 min · total 1 h", price: "Gratis", where: "Exterior", coat: "mucho", stops: ["Korenmarkt", "Graslei", "Puente de San Miguel", "Sint-Baafsplein (mercadillo)"], warm: "Entrar en calor: Leonidas, Graslei 2A (cada día 10:00–18:00). Chocolate caliente: por confirmar.", note: "Mercadillo Winterfeesten el sábado 11:00–01:00.", map: [[51.05466,3.72192],[51.05481,3.72077],[51.05387,3.72056],[51.05314,3.72626]], link: "https://gentsewinterfeesten.be/faq" }
      ]}
    ]
  },

  {
    id: "C", nav: "Planes",
    title: "C · Actividades y planes",
    intro: "Para reír, misterio y planes bajo techo.",
    groups: [
      { label: "Para reírnos", opts: [
        { id: "p_gincana", t: "Gincana de fotos por equipos", time: "1–2 h", price: "Gratis", where: "Mixto", coat: "medio", note: "Retos absurdos: la foto más seria con una estatua, el gofre más grande." },
        { id: "p_gofres", t: "Concurso de gofres y chocolate caliente", time: "1 h", price: "Lo que se coma", where: "Interior", coat: "poco", note: "Cada uno elige uno distinto y puntúa." },
        { id: "p_escape", t: "Escape room en Bruselas", time: "60 min", price: "100 € (4 personas), 110 € (5), 114 € (6)", where: "Interior", coat: "poco", note: "Escape the Room Brussels, Rue Saint-Jean 37. En francés, inglés o neerlandés, no en español. Reservar.", link: "https://60minutes.be/en/" },
        { id: "p_coddy", t: "Juego de escape por la calle (Coddy)", time: "90–120 min", price: "39,99 € por equipo de 2 a 6", where: "Exterior", coat: "mucho", note: "Con el móvil, en español, en Brujas o Gante. Sin reserva. Mucho rato fuera.", link: "https://www.coddygames.com/en/family-friends/city/bruges" }
      ]},
      { label: "Misterio y leyendas", opts: [
        { id: "p_fantasmas_es", t: "Brujas: tour de leyendas y fantasmas, en español", time: "1 h 30", price: "Desde 2,99 € (o gratis con propina en GuruWalk)", where: "Exterior", coat: "mucho", note: "A las 18:00 y a las 20:00. Grupos de hasta 6. Termina con una cerveza de cortesía.", link: "https://www.explorevia.com/belgium/bruges-evening-legends-walking-tour-local-beer-stop_p-413452" },
        { id: "p_asesinatos_en", t: "Brujas: tour de asesinatos y misterio, en inglés", time: "2 h a 2 h 15", price: "Por confirmar", where: "Exterior", coat: "mucho", note: "A las 18:00 todos los días. Grupos pequeños.", link: "https://www.explorevia.com/belgium/bruges-night-walking-tour-with-dark-stories-small-group_p-412617" },
        { id: "p_misterio_bru", t: "Bruselas: «Misterios y leyendas», en español", time: "2 h", price: "Gratis (propina voluntaria)", where: "Exterior", coat: "mucho", note: "Sale de la Grand-Place. Hasta 6 personas por reserva. Hora: por confirmar al reservar.", link: "https://freetour.travel/pt/belgium/brussels/brussels-mysteries-legends-free-tour-194181/" },
        { id: "p_dark_gent", t: "Gante: tour «Dark side of Gent»", time: "1 h 45", price: "Por confirmar", where: "Exterior", coat: "mucho", note: "En inglés o español. Sale de Sint-Michielsplein 21. Leyendas y lado oscuro, no crímenes. Horario: por confirmar." }
      ]},
      { label: "Transporte turístico", opts: [
        { id: "p_bus_bru", t: "Bruselas: bus turístico de dos pisos", time: "60–90 min por línea", price: "23 € (24 h)", where: "Interior", coat: "poco", note: "Sábado 10:00–16:00, cada 30 min desde la estación Central. Con calefacción.", link: "https://www.citysightseeingbrussel.be/en" },
        { id: "p_tuk", t: "Bruselas: tuk-tuk eléctrico privado", time: "30 min o 1 h", price: "59 € / 89 € (por confirmar)", where: "Mixto", coat: "medio", note: "Hasta 6 personas, con asientos calefactados." },
        { id: "p_minibus", t: "Brujas: minibús panorámico", time: "50 min", price: "25 €", where: "Interior", coat: "poco", note: "Sale del Markt cada 30 min desde las 10:00. Con audioguía.", link: "https://www.visitbruges.be/en/things-to-do/sightseeing/city-tour-brugge-minibus-sightseeing-tour" },
        { id: "p_barco", t: "Gante: paseo en barco por los canales", time: "40 min", price: "11 €", where: "Mixto", coat: "medio", note: "Salidas cada 30 min, 10:45–15:45, desde Korenlei 4A. Con mantas. Si va techado: por confirmar.", link: "https://visit.gent.be/en/see-do/boat-gent" }
      ]},
      { label: "Museos y curiosidades", opts: [
        { id: "p_garderobe", desc: "Expone trajes del Manneken Pis. La colección pasa de 1.000, pero solo se enseñan unos 100–150 a la vez y la selección se renueva cada cierto tiempo.", t: "Bruselas: trajes del Manneken Pis (GardeRobe)", time: "45 min", price: "5 €", where: "Interior", coat: "poco", note: "Rue du Chêne 19. Martes a domingo 10:00–17:00.", link: "https://www.mannekenpis.brussels/en/practical-information" },
        { id: "p_chocostory", desc: "Museo junto a la Grand-Place (Rue de l’Étuve 41) que cuenta la historia del cacao, de los mayas y aztecas a la invención de la praliné belga. Incluye audioguía, degustaciones y una demostración de pralinés en directo. El taller añade 45–60 min para hacer tabletas, piruletas y mendiants.", t: "Bruselas: taller de chocolate (Choco-Story)", time: "1 h", price: "45 € por persona", where: "Interior", coat: "poco", note: "Desde 7 años. Sesiones 10:30, 12:00, 14:00 y 15:30. Incluye el museo.", link: "https://www.choco-story-brussels.be/en/workshop" },
        { id: "p_comic", desc: "Está en el antiguo almacén textil Waucquez (1906), obra del arquitecto Victor Horta en estilo Art Nouveau (Rue des Sables 20). La exposición permanente repasa el cómic belga, con el Tintín de Hergé y los Pitufos de Peyo.", t: "Bruselas: Museo del Cómic", time: "1 h 30", price: "14 €", where: "Interior", coat: "poco", note: "Martes a domingo 10:00–18:00.", link: "https://www.comicscenter.net/en/practical-information/opening-hours-and-admission-fees" },
        { id: "p_harrypotter", desc: "Exposición con películas, objetos y vestuario originales de la saga, recreaciones como la Gran Sala y la cabaña de Hagrid, y partes interactivas (pociones, hechizos, quidditch). Está en Brussels Expo, Palacio 2, en Heysel, junto al Atomium. Abierta hasta el 3 de enero de 2027. Se tarda entre 60 y 90 minutos.", t: "Bruselas: Harry Potter: The Exhibition (Heysel) · hay que reservar con hora", time: "60–90 min", price: "Adulto 29,60 €, niño de 3 a 12 años 19,40 € (menores de 3 gratis)", where: "Interior", coat: "poco", hours: "Por confirmar. Jueves 3: cerrado según la web oficial (cierra martes y jueves). Viernes 4: abre según la web oficial (10:00–15:00). Sábado 5 y domingo 6: abre según la web oficial (10:00–17:00). Visit.brussels dice 10:00–16:00 todos los días, así que no coinciden: miradlo en la reserva.", note: "HAY QUE RESERVAR: la entrada se compra online con día y hora (en Fever). Hay taquilla en el recinto, pero puede estar agotado y no aceptan efectivo. Precios de Fever a 2 dic 2026 (BRUZZ decía casi 30 € y casi 20 €); pueden cambiar. Reducido (13–17 años, mayores de 60) 24,90 €; pase flexible desde 35,60 €. Place de Belgique 1, 1020 Laeken.", link: "https://brussels.harrypotterexhibition.com/en", book: "https://feverup.com/m/674419/en", place: "Brussels Expo Palais 2, Place de Belgique 1, 1020 Bruxelles" },
        { id: "p_ilusiones", desc: "Salas pensadas para engañar a la vista: la Sala de Ames, donde pareces más grande o más pequeño, el túnel del vórtice y la sala infinita de espejos. Está en Rue du Fossé aux Loups 18. Conviene calcular al menos una hora.", t: "Bruselas: Museo de las Ilusiones", time: "1 h", price: "17,50 €", where: "Interior", coat: "poco", note: "Cada día 10:00–18:00 (cierra los miércoles fuera de vacaciones).", link: "https://museumofillusions.be/en/contact/" },
        { id: "p_encaje", desc: "Museo y centro del encaje de Brujas, en la antigua escuela de encaje de las Hermanas Apostolinas. Abajo se explican los tipos y técnicas; arriba se ve trabajar el encaje de bolillos de 14:00 a 17:00, incluido en la entrada.", t: "Brujas: Centro del encaje", time: "45 min", price: "8 €", where: "Interior", coat: "poco", note: "Balstraat 16. Lunes a sábado 9:30–17:00. Demostraciones 14:00–17:00.", link: "https://www.kantcentrum.eu/en/info-contact" }
      ]},
      { label: "Mercadillos y hielo (sin patinar)", opts: [
        { id: "p_plaisirs", t: "Bruselas: mercadillo Plaisirs d’Hiver", time: "1 h", price: "Gratis", where: "Exterior", coat: "mucho", note: "Más de 200 chalets, 12:00–22:00.", link: "https://www.bruxelles.be/plaisirs-dhiver" },
        { id: "p_curling", t: "Bruselas: curling en la plaza De Brouckère", time: "45 min", price: "8 €", where: "Por confirmar", coat: "mucho", note: "12:00–22:00. Juego de equipos que da risa. Si está cubierto: por confirmar.", link: "https://www.bruxelles.be/plaisirs-dhiver" },
        { id: "p_mercado_brujas", t: "Brujas: mercadillo de Navidad", time: "1 h", price: "Gratis", where: "Exterior", coat: "mucho", note: "Markt y Simon Stevinplein. Viernes 11:00–23:30.", link: "https://www.visitbruges.be/en/winter-glow/christmas-markets" },
        { id: "p_ijsgloed", t: "Brujas: bar IJsgloed junto a la pista de hielo", time: "45 min", price: "Precio por confirmar", where: "Por confirmar", coat: "mucho", note: "Parque Koning Albert I, 10:00–23:59. Bebida caliente y vistas. Si hay zona cubierta: por confirmar.", link: "https://www.visitbruges.be/en/whats-on/events-calendar/wintergloed-ijsgloed-winter-bar-0" },
        { id: "p_winterfeesten", t: "Gante: mercadillo Winterfeesten", time: "1 h", price: "Gratis", where: "Exterior", coat: "mucho", note: "Más de 150 chalets, sábado 11:00–01:00.", link: "https://gentsewinterfeesten.be/faq" },
        { id: "p_cristalline", t: "Gante: bar panorámico sobre la pista cubierta", time: "45 min", price: "Por confirmar", where: "Interior", coat: "poco", note: "Cristalline, Warmoezeniersweg 20. Horario del bar: por confirmar." }
      ]},
      { label: "Rastros y antigüedades", opts: [
        { id: "p_antiq_brujas", t: "Brujas: tiendas de antigüedades", time: "1 h", price: "Gratis mirar", where: "Mixto", coat: "medio", note: "Hoogstraat, Langestraat y Sint-Jakobsstraat. Horarios: por confirmar tienda a tienda." },
        { id: "p_antiq_gante", t: "Gante: mercadillo de antigüedades", time: "1 h", price: "Gratis mirar", where: "Exterior", coat: "mucho", note: "Beverhoutplein y Bij Sint-Jacobs, de viernes a domingo. Horario: por confirmar.", link: "https://visit.gent.be/en/see-do/ghent-paradise-fans-second-hand-and-vintage-items" },
        { id: "p_sablon", desc: "El mercado de antigüedades del Gran Sablon solo abre los fines de semana y existe desde 1960. El rastro de la Place du Jeu de Balle se instaló allí en 1873 y abre todos los días.", t: "Bruselas: antigüedades del Sablon y rastro Jeu de Balle", time: "1 h 30", price: "Gratis mirar", where: "Exterior", coat: "mucho", note: "Sablon: sábado 9:00–17:00 y domingo 9:00–15:00. Jeu de Balle: cada día hasta las 14:00 (fines de semana hasta las 15:00); hora de apertura por confirmar (7:00 o 9:00 según la fuente).", link: "https://www.bruxelles.be/marches-de-plein-air" }
      ]},
      { label: "Otros", opts: [
        { id: "p_espectaculo_luz", t: "Bruselas: espectáculo de luz «Birth» en el Ayuntamiento", time: "3 min", price: "Gratis", where: "Exterior", coat: "mucho", note: "18:00–22:00, cada 20 min.", link: "https://www.bruxelles.be/spectacle-son-et-lumiere-grand-place" },
        { id: "p_misa", t: "Bruselas: misa del sábado a las 17:30 en la catedral", time: "1 h", price: "Gratis", where: "Interior", coat: "poco", note: "Habría que volver de Gante a media tarde.", link: "https://cathedralisbruxellensis.be/visiter/" }
      ]}
    ]
  },

  {
    id: "D", nav: "Cena",
    title: "D · Cena y comida informal",
    intro: "La idea: comer callejero o informal, sin restaurante. Marca lo que os apetece.",
    groups: [
      { label: "Bruselas · cena del jueves", opts: [
        { id: "d_lafeh", t: "Shawarma o falafel para llevar (Lafeh, libanés)", time: "20 min", price: "Shawarma 7–9,50 €, falafel 6 €", where: "Exterior", coat: "medio", note: "Rue de la Fourche 2. Cada día 12:00–24:00 (un sitio dice cerrado los miércoles: por confirmar). No hay mesas.", link: "https://lafeh.be/" },
        { id: "d_antoine", t: "Cucurucho de frites en Maison Antoine", time: "30 min", price: "3,50–4 €, salsa 1 €", where: "Exterior", coat: "mucho", note: "Place Jourdan 1. Cada día 11:30–01:00. Hay reseñas de esperas de hasta 40 min en la calle. Distancia al centro: por confirmar.", link: "https://www.maisonantoine.be/" },
        { id: "d_burger", t: "Hamburguesa informal en el centro", time: "40 min", price: "Desde 8,50 €", where: "Interior", coat: "poco", note: "Manhattn’s Burgers (Rue Henri Maus), Belgian Frites (Rue de la Madeleine) o Ellis Gourmet Burger (Place Sainte-Catherine). Si hay mesas dentro: por confirmar." },
        { id: "d_wafflefactory", t: "Gofre salado o dulce en Waffle Factory", time: "20 min", price: "Salado 6,90–7,50 €, dulce 3,20 €", where: "Interior", coat: "poco", note: "Rue du Lombard 30. Jueves 8:30–21:00. Mesas: por confirmar.", link: "https://www.wafflefactory.com/" }
      ]},
      { label: "Brujas · comida o cena del viernes", opts: [
        { id: "d_chezvincent", t: "Frites en Chez Vincent (cerca de la catedral)", time: "20 min", price: "Pequeño ~3,50 €, grande ~4,50 €", where: "Exterior", coat: "mucho", note: "Sint-Salvatorskerkhof. Horario: por confirmar." },
        { id: "d_belfortfrietkot", t: "Frites con salsa de estofado en Belfort Frietkot", time: "20 min", price: "4–7 €", where: "Exterior", coat: "mucho", note: "Markt 7, al pie del campanario. Se come de pie. Mejor antes de las 12:00 o después de las 14:00." },
        { id: "d_walpleintje", t: "Frituur ’t Walpleintje (de barrio)", time: "30 min", price: "Por confirmar", where: "Mixto", coat: "medio", note: "Walplein 19. Viernes 11:00–21:00." },
        { id: "d_marketfood", t: "Picar en los chalets del mercadillo del Markt", time: "30 min", price: "Por confirmar", where: "Exterior", coat: "mucho", note: "Qué venden exactamente: por confirmar." }
      ]},
      { label: "Gante · comida o cena del sábado", opts: [
        { id: "d_jozef", t: "Frites en Frituur Jozef (Vrijdagmarkt)", time: "20 min", price: "Por confirmar", where: "Exterior", coat: "mucho", note: "Vrijdagmarkt 6. Sábado 12:00–23:00." },
        { id: "d_atelier", t: "Frites Atelier (frituur moderno)", time: "30 min", price: "Por confirmar", where: "Mixto", coat: "medio", note: "Groentenmarkt 20. 11:30–21:00.", link: "https://www.fritesatelier.com/" },
        { id: "d_tartaar", t: "Frituur Tartaar, con mostaza local", time: "30 min", price: "Por confirmar", where: "Mixto", coat: "medio", note: "Heilige-Geeststraat 3. 11:30–22:30.", link: "https://frituurtartaar.be" },
        { id: "d_beiruti", t: "Beiruti (libanés informal)", time: "40 min", price: "Por confirmar", where: "Interior", coat: "poco", note: "Voldersstraat 13. Sábado 11:00–22:00. Si hay comida para llevar: por confirmar.", link: "https://beiruti.eu/gent/" }
      ]},
      { label: "Desayuno del domingo (ligero y típico)", opts: [
        { id: "d_dom_dandoy", t: "Gofre y chocolate caliente en Maison Dandoy", time: "30 min", price: "Gofre 4,50–5,50 € (según guías)", where: "Interior", coat: "poco", note: "Galerie du Roi 2. Fin de semana desde las 9:00 (por confirmar)." },
        { id: "d_dom_mokafe", t: "Café, gofre y pastelería en Mokafé", time: "30 min", price: "Gofre desde 3,90 €", where: "Interior", coat: "poco", note: "Galerie du Roi 9. De martes a domingo desde las 7:30." },
        { id: "d_dom_wafflefactory", t: "Gofre rápido en Waffle Factory", time: "20 min", price: "Gofre de Lieja 3,20 €", where: "Interior", coat: "poco", note: "Rue du Lombard 30. Domingo 8:30–21:00.", link: "https://www.wafflefactory.com/" }
      ]}
    ],
    sit: {
      question: "¿Algún día os apetece cenar o comer sentados en un restaurante?",
      opts: [
        { id: "sit_no", t: "No, todo informal y callejero" },
        { id: "sit_jue", t: "Sí, el jueves" },
        { id: "sit_vie", t: "Sí, el viernes" },
        { id: "sit_sab", t: "Sí, el sábado" }
      ]
    }
  }
];

// Calendario de referencia (solo lectura, no se vota).
window.CALENDAR = [
  { day: "Jueves 3 · Bruselas", lines: [
    "Desde las 17:30. Antes no hay nada previsto.",
    "Paseo corto (ruta Bruselas 1) y cena informal.",
    "Pausa caliente en las Galerías Saint-Hubert."
  ]},
  { day: "Viernes 4 · Brujas", lines: [
    "Tren directo desde Bruselas: 1 h 04 y 15,20 € (billete simple, 2ª clase).",
    "Mañana: monumentos y una ruta por el centro.",
    "Comida informal, tarde de planes y, por la noche, tour de misterio."
  ]},
  { day: "Sábado 5 · Gante o Bruselas", lines: [
    "Gante: tren directo de 36 min y 10,30 € (billete simple, 2ª clase).",
    "Bruselas: bus turístico, museos curiosos y rutas por el centro.",
    "Lo decidimos con los votos."
  ]},
  { day: "Domingo 6 · Bruselas", lines: [
    "Solo un desayuno ligero y típico: gofre, pastelería o chocolate caliente.",
    "Sin excursiones. El horario de vuelo: por confirmar."
  ]}
];

window.LINKS = [
  ["Plaisirs d’Hiver, Bruselas", "https://www.bruxelles.be/plaisirs-dhiver"],
  ["Mercadillos de Navidad de Brujas", "https://www.visitbruges.be/en/winter-glow/christmas-markets"],
  ["Winterfeesten de Gante", "https://gentsewinterfeesten.be/faq"],
  ["Trenes Bruselas–Brujas (SNCB)", "https://www.belgiantrain.be/fr/travel-info/origin-destination/brussels-bruges"],
  ["Trenes Bruselas–Gante (SNCB)", "https://www.belgiantrain.be/fr/travel-info/origin-destination/brussels-ghent"]
];
