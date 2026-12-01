// =========================================================
// CineClub — Catálogo de 50 series y vista de reseña
// Responsable: Gian (rama: gian-series)
// =========================================================

const GENEROS_OFICIALES = ["Acción", "Aventura", "Ciencia ficción", "Comedia", "Drama", "Fantasía", "Animación", "Romance", "Suspenso / Thriller", "Terror / Horror"];

// Puedes agregar pósteres reales en la propiedad "poster" (ej: "img/series/breaking-bad.jpg").
// Si está vacía o la imagen no existe todavía, se muestra automáticamente la portada estilizada.
const SERIES = [
  {
    "id": "breaking-bad",
    "titulo": "Breaking Bad",
    "tagline": "Nadie cruza la línea de golpe; se cruza una decisión a la vez.",
    "anio": 2008,
    "temporadas": 5,
    "episodios": 62,
    "creador": "Vince Gilligan",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.6,
    "sinopsis": "Walter White, un profesor de química de secundaria diagnosticado con cáncer terminal, se asocia con un exalumno para fabricar y vender metanfetamina con el fin de asegurar el futuro económico de su familia.",
    "titularResena": "La transformación moral mejor escrita de la televisión",
    "justificacion": [
      "Breaking Bad construye su tensión sin recurrir a atajos: cada consecuencia nace de una decisión previa de Walter White y de su ego cada vez más difícil de contener. La química entre Bryan Cranston y Aaron Paul sostiene el corazón emocional incluso en los momentos más oscuros.",
      "Además del guion milimétrico, su puesta en escena en el desierto de Albuquerque, el uso del color y un cierre que no deja cabos sueltos la convierten en el estándar contra el que todavía se mide el drama moderno."
    ],
    "veredicto": "Una obra maestra de progresión dramática que sube el nivel temporada tras temporada hasta un final impecable.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Apple TV",
        "modalidad": "Alquiler / Compra"
      }
    ],
    "poster": "",
    "paleta": [
      "#0F2E28",
      "#07141F"
    ]
  },
  {
    "id": "better-call-saul",
    "titulo": "Better Call Saul",
    "tagline": "Antes de Saul Goodman hubo un hombre que solo quería que lo tomaran en serio.",
    "anio": 2015,
    "temporadas": 6,
    "episodios": 63,
    "creador": "Vince Gilligan y Peter Gould",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.4,
    "sinopsis": "Seis años antes de conocer a Walter White, el abogado de poca monta Jimmy McGill lucha por abrirse camino mientras enfrenta la desconfianza de su hermano y las tentaciones del mundo criminal.",
    "titularResena": "Paciencia, encuadre y tragedia a fuego lento",
    "justificacion": [
      "Lo que parecía un derivado ligero termina siendo un estudio de personaje todavía más sutil que su predecesora. Bob Odenkirk y Rhea Seehorn entregan interpretaciones memorables que convierten disputas legales cotidianas en duelos cargados de tensión.",
      "Cada plano está pensado con una elegancia visual poco común en televisión, demostrando que no hace falta acción constante cuando el conflicto humano es tan sólido."
    ],
    "veredicto": "Una precuela extraordinaria que brilla con identidad propia y entrega una de las mejores parejas dramáticas de la pantalla.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2B1F12",
      "#0B162C"
    ]
  },
  {
    "id": "the-sopranos",
    "titulo": "The Sopranos",
    "tagline": "Dirigir una familia criminal es difícil; sobrevivir a la propia, todavía más.",
    "anio": 1999,
    "temporadas": 6,
    "episodios": 86,
    "creador": "David Chase",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.5,
    "sinopsis": "Tony Soprano, jefe de la mafia de Nueva Jersey, intenta equilibrar las exigencias de su organización delictiva con los problemas domésticos mientras acude en secreto a sesiones de terapia tras sufrir ataques de pánico.",
    "titularResena": "El punto de partida del drama televisivo moderno",
    "justificacion": [
      "The Sopranos rompió las reglas al poner un antihéroe contradictorio en el centro de la historia y mirarlo sin romantizar sus actos. James Gandolfini logra que Tony sea temible, carismático y patético en una misma escena.",
      "Su mezcla de humor ácido, crítica social y análisis psicológico mantiene intacta su fuerza más de dos décadas después de su estreno."
    ],
    "veredicto": "Un retrato monumental del poder, la culpa y la vida cotidiana que redefinió para siempre lo que puede ser una serie.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2A1219",
      "#091326"
    ]
  },
  {
    "id": "the-wire",
    "titulo": "The Wire",
    "tagline": "Todas las piezas importan cuando miras la ciudad completa.",
    "anio": 2002,
    "temporadas": 5,
    "episodios": 60,
    "creador": "David Simon",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.5,
    "sinopsis": "A través de escuchas policiales en Baltimore, la serie retrata cómo el narcotráfico, la policía, los puertos, la política, las escuelas y la prensa forman un mismo engranaje roto.",
    "titularResena": "Una novela audiovisual sobre una ciudad entera",
    "justificacion": [
      "The Wire no busca explicar todo en el primer episodio; exige atención y la recompensa con el retrato más honesto y complejo que se ha filmado sobre las instituciones modernas. Ningún personaje es una caricatura.",
      "Cada temporada abre una capa distinta de Baltimore sin perder el hilo de las anteriores, logrando una sensación de realismo que muy pocas ficciones han alcanzado."
    ],
    "veredicto": "Exigente al principio, inolvidable al final: televisión con la ambición y profundidad de la gran literatura.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182538",
      "#070F1E"
    ]
  },
  {
    "id": "chernobyl",
    "titulo": "Chernobyl",
    "tagline": "¿Cuál es el costo de las mentiras?",
    "anio": 2019,
    "temporadas": 1,
    "episodios": 5,
    "creador": "Craig Mazin",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.5,
    "sinopsis": "Miniserie que reconstruye la explosión del reactor nuclear de Chernóbil en abril de 1986 y la carrera contrarreloj de científicos, bomberos y trabajadores para contener una catástrofe sin precedentes.",
    "titularResena": "Tensión clínica contra un enemigo invisible",
    "justificacion": [
      "En apenas cinco episodios, Chernobyl logra generar más angustia que la mayoría de las producciones de terror. El sonido del dosímetro, la fotografía fría y la sobriedad del reparto convierten los datos técnicos en puro suspenso.",
      "Más allá del desastre físico, su verdadero golpe está en mostrar cómo el miedo institucional y el encubrimiento multiplican la tragedia humana."
    ],
    "veredicto": "Cinco horas magistrales, sobrias y demoledoras en las que no sobra ni un solo minuto.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#162B2C",
      "#08121E"
    ]
  },
  {
    "id": "succession",
    "titulo": "Succession",
    "tagline": "El dinero compra todo, menos la aprobación de un padre.",
    "anio": 2018,
    "temporadas": 4,
    "episodios": 39,
    "creador": "Jesse Armstrong",
    "generos": [
      "Drama",
      "Comedia"
    ],
    "calificacion": 9.2,
    "sinopsis": "Cuando el envejecido magnate mediático Logan Roy comienza a perder control sobre su imperio Waystar Royco, sus cuatro hijos desatan una guerra despiadada por heredar el trono corporativo.",
    "titularResena": "Diálogos afilados como cuchillos en salones de lujo",
    "justificacion": [
      "Succession brilla por un guion verbalmente eléctrico y una cámara en mano que sigue a los personajes como si fuera un documental incómodo. Resulta fascinante ver a personas tan privilegiadas mostrarse tan frágiles.",
      "Su balance entre comedia mordaz y tragedia familiar, sumado a la partitura de Nicholas Britell, la mantiene adictiva de principio a fin."
    ],
    "veredicto": "Sátira brutal y drama shakesperiano envueltos en los mejores diálogos de los últimos años.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1B263B",
      "#09101F"
    ]
  },
  {
    "id": "the-bear",
    "titulo": "The Bear",
    "tagline": "Cada segundo cuenta cuando intentas reconstruir tu vida entre fogones.",
    "anio": 2022,
    "temporadas": 4,
    "episodios": 38,
    "creador": "Christopher Storer",
    "generos": [
      "Drama",
      "Comedia"
    ],
    "calificacion": 8.9,
    "sinopsis": "Carmy Berzatto, un joven chef formado en la alta cocina, regresa a Chicago para hacerse cargo de la caótica sandwichería familiar tras una pérdida personal y transformar tanto el local como a su equipo.",
    "titularResena": "Adrenalina culinaria y emociones al límite",
    "justificacion": [
      "El montaje frenético de The Bear transmite el estrés real de una cocina al borde del colapso, pero sabe frenar en el momento justo para regalar episodios íntimos sobre el duelo, el oficio y la vocación.",
      "Aunque sus temporadas más recientes son algo más desiguales en ritmo, el nivel actoral del elenco —con Jeremy Allen White, Ayo Edebiri y Ebon Moss-Bachrach— mantiene el estándar muy alto."
    ],
    "veredicto": "Intensa, humana y visualmente vibrante: una carta de amor al oficio y al trabajo en equipo.",
    "plataformas": [
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#132A45",
      "#071122"
    ]
  },
  {
    "id": "peaky-blinders",
    "titulo": "Peaky Blinders",
    "tagline": "Por orden de los Peaky Blinders, Birmingham tiene dueño.",
    "anio": 2013,
    "temporadas": 6,
    "episodios": 36,
    "creador": "Steven Knight",
    "generos": [
      "Drama",
      "Acción"
    ],
    "calificacion": 8.8,
    "sinopsis": "En la Birmingham industrial posterior a la Primera Guerra Mundial, el ambicioso Tommy Shelby lidera una banda criminal familiar dispuesta a escalar hasta las más altas esferas del poder británico.",
    "titularResena": "Estilo desbordante con un protagonista magnético",
    "justificacion": [
      "Cillian Murphy construye en Tommy Shelby a un estratega marcado por el trauma de la guerra cuya calma resulta más amenazante que cualquier grito. La fotografía entre humo industrial y su banda sonora anacrónica le dan una identidad inconfundible.",
      "Aunque algunas tramas políticas de temporadas intermedias se estiran más de la cuenta, su carisma visual y sus grandes enfrentamientos la mantienen siempre entretenida."
    ],
    "veredicto": "Elegante, intensa y llena de actitud, apoyada en un personaje central absolutamente icónico.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1F2430",
      "#080E1A"
    ]
  },
  {
    "id": "gambito-de-dama",
    "titulo": "Gambito de dama",
    "tagline": "El tablero de sesenta y cuatro casillas es el único lugar que controla.",
    "anio": 2020,
    "temporadas": 1,
    "episodios": 7,
    "creador": "Scott Frank y Allan Scott",
    "generos": [
      "Drama"
    ],
    "calificacion": 8.9,
    "sinopsis": "En la década de los cincuenta, la huérfana Beth Harmon descubre un talento prodigioso para el ajedrez y emprende un ascenso meteórico hacia la cima mundial mientras combate sus propias adicciones.",
    "titularResena": "Ajedrez filmado con la emoción de un deporte de contacto",
    "justificacion": [
      "No hace falta saber jugar ajedrez para vibrar con Gambito de dama: la dirección ágil, la estética impecable de época y el magnetismo de Anya Taylor-Joy convierten cada partida en un duelo fascinante.",
      "En siete episodios redondos entrega un arco de superación satisfactorio, elegante y sin relleno."
    ],
    "veredicto": "Adictiva, estilosa y brillante: una miniserie prácticamente perfecta para ver en un fin de semana.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182D30",
      "#0A1324"
    ]
  },
  {
    "id": "el-pinguino",
    "titulo": "El Pingüino",
    "tagline": "Gotham pertenece a quien esté dispuesto a ensuciarse las manos.",
    "anio": 2024,
    "temporadas": 1,
    "episodios": 8,
    "creador": "Lauren LeFranc",
    "generos": [
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 8.8,
    "sinopsis": "Tras los acontecimientos de The Batman, el subestimado gánster Oz Cobb aprovecha el vacío de poder en los bajos fondos de Gotham para abrirse paso a base de engaños, alianzas y violencia.",
    "titularResena": "Cine negro criminal con actuaciones memorables",
    "justificacion": [
      "El Pingüino funciona como un drama mafioso clásico sin depender de apariciones de superhéroes. Colin Farrell desaparece bajo la caracterización y Cristin Milioti se roba cada escena como Sofia Falcone.",
      "Oscura, callejera y con un guion sin concesiones, retrata la ambición desmedida con un final que deja huella."
    ],
    "veredicto": "Un drama criminal crudo y absorbente que demuestra la fuerza de contar historias a ras de calle.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#231B2E",
      "#08101E"
    ]
  },
  {
    "id": "dark",
    "titulo": "Dark",
    "tagline": "La pregunta no es dónde ni quién, sino cuándo.",
    "anio": 2017,
    "temporadas": 3,
    "episodios": 26,
    "creador": "Baran bo Odar y Jantje Friese",
    "generos": [
      "Ciencia ficción",
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.3,
    "sinopsis": "La desaparición de dos niños en el pequeño pueblo alemán de Winden destapa una red de secretos familiares que atraviesa varias generaciones y desafía las leyes del tiempo.",
    "titularResena": "Un rompecabezas temporal diseñado con precisión alemana",
    "justificacion": [
      "Dark logra algo rarísimo en la ciencia ficción: plantear un misterio descomunal y cerrarlo de forma coherente en tres temporadas planificadas desde el inicio. Su casting entre distintas épocas es sencillamente asombroso.",
      "La atmósfera lluviosa, la música hipnótica y el peso emocional de sus paradojas recompensan con creces la concentración que exige seguir sus árboles genealógicos."
    ],
    "veredicto": "Una de las obras de ciencia ficción más inteligentes y mejor cerradas de la era del streaming.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#102636",
      "#060D1A"
    ]
  },
  {
    "id": "severance",
    "titulo": "Severance",
    "tagline": "El equilibrio perfecto entre vida y trabajo tiene un precio inquietante.",
    "anio": 2022,
    "temporadas": 2,
    "episodios": 19,
    "creador": "Dan Erickson",
    "generos": [
      "Ciencia ficción",
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.2,
    "sinopsis": "Los empleados de la corporación Lumon aceptan someterse a un procedimiento quirúrgico que separa por completo sus recuerdos laborales de su vida personal, hasta que empiezan a cuestionar qué hacen realmente allí.",
    "titularResena": "Minimalismo inquietante y sátira laboral brillante",
    "justificacion": [
      "Severance toma una premisa de ciencia ficción sencilla y la exprime con enorme ingenio visual y narrativo. Los pasillos blancos infinitos de Lumon se sienten tan hipnóticos como claustrofóbicos.",
      "Su ritmo contenido prepara clímax demoledores y plantea preguntas genuinamente perturbadoras sobre identidad, consentimiento y cultura corporativa."
    ],
    "veredicto": "Original, elegante y adictiva: el thriller de ciencia ficción más estimulante de la actualidad.",
    "plataformas": [
      {
        "nombre": "Apple TV+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#0E3042",
      "#071225"
    ]
  },
  {
    "id": "stranger-things",
    "titulo": "Stranger Things",
    "tagline": "Bajo un pueblo tranquilo se esconde un mundo al revés.",
    "anio": 2016,
    "temporadas": 5,
    "episodios": 42,
    "creador": "Matt y Ross Duffer",
    "generos": [
      "Ciencia ficción",
      "Terror / Horror",
      "Aventura"
    ],
    "calificacion": 8.8,
    "sinopsis": "En la década de los ochenta, la desaparición de un niño en Hawkins lleva a sus amigos y familia a descubrir experimentos gubernamentales secretos y una dimensión paralela poblada por criaturas letales.",
    "titularResena": "Nostalgia ochentera con corazón de aventura juvenil",
    "justificacion": [
      "Más allá de sus guiños al cine de los ochenta y su excelente banda sonora de sintetizadores, Stranger Things funciona porque el grupo de protagonistas tiene una química entrañable que hace que te importe lo que les pase.",
      "A medida que creció en escala y duración de episodios perdió parte de la sencillez de su primera temporada, pero sigue entregando espectáculo de primer nivel."
    ],
    "veredicto": "Un fenómeno pop tremendamente entretenido que mezcla misterio, amistad y monstruos con gran oficio.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2C1024",
      "#091026"
    ]
  },
  {
    "id": "black-mirror",
    "titulo": "Black Mirror",
    "tagline": "El futuro cercano se refleja en cada pantalla apagada.",
    "anio": 2011,
    "temporadas": 7,
    "episodios": 33,
    "creador": "Charlie Brooker",
    "generos": [
      "Ciencia ficción",
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 8.7,
    "sinopsis": "Antología de historias independientes que exploran el lado más oscuro, irónico y humano de nuestra relación con la tecnología, las redes sociales y la inteligencia artificial.",
    "titularResena": "Espejos incómodos que se quedan rondando días enteros",
    "justificacion": [
      "Al ser antológica, Black Mirror te permite ver episodios sueltos sin compromiso y encontrarte joyas tan distintas como San Junipero, White Christmas o Nosedive.",
      "No todos los capítulos alcanzan el mismo nivel de impacto, pero cuando acierta consigue reflexiones incisivas que envejecen con una precisión casi profética."
    ],
    "veredicto": "Irregular como toda antología, pero imprescindible por sus episodios brillantes e inquietantes.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#13263A",
      "#050B18"
    ]
  },
  {
    "id": "andor",
    "titulo": "Andor",
    "tagline": "Las rebeliones no nacen de héroes elegidos, sino de gente común.",
    "anio": 2022,
    "temporadas": 2,
    "episodios": 24,
    "creador": "Tony Gilroy",
    "generos": [
      "Ciencia ficción",
      "Acción",
      "Drama"
    ],
    "calificacion": 9.1,
    "sinopsis": "Cinco años antes de Rogue One, el cínico buscavidas Cassian Andor se ve arrastrado a una red clandestina que intenta encender la chispa de la rebelión frente al creciente autoritarismo del Imperio.",
    "titularResena": "Thriller político adulto dentro de una galaxia conocida",
    "justificacion": [
      "Andor prescinde de los guiños fáciles para construir un drama de espionaje tenso, con escenarios tangibles, vestuario soberbio y discursos que ponen la piel de gallina.",
      "Su estructura en arcos de tres episodios le da el pulso de varias películas de gran presupuesto, haciendo que el Imperio vuelva a sentirse genuinamente amenazador."
    ],
    "veredicto": "La propuesta más madura, valiente y mejor escrita que ha salido del universo Star Wars.",
    "plataformas": [
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182C3E",
      "#0A1120"
    ]
  },
  {
    "id": "the-expanse",
    "titulo": "The Expanse",
    "tagline": "El espacio no nos hizo mejores; solo nos dio un tablero más grande.",
    "anio": 2015,
    "temporadas": 6,
    "episodios": 62,
    "creador": "Mark Fergus y Hawk Ostby",
    "generos": [
      "Ciencia ficción",
      "Aventura",
      "Drama"
    ],
    "calificacion": 8.9,
    "sinopsis": "Doscientos años en el futuro, con la humanidad dividida entre la Tierra, Marte y el Cinturón de Asteroides, una tripulación improvisada descubre una conspiración que amenaza con desatar una guerra interplanetaria.",
    "titularResena": "Ciencia ficción rigurosa con escala geopolítica",
    "justificacion": [
      "The Expanse respeta la física espacial como pocas series —gravedad, comunicaciones con retraso, batallas realistas— mientras construye un mundo político creíble y fascinante.",
      "Superados sus primeros episodios introductorios, la tripulación de la Rocinante y la política de Chrisjen Avasarala te atrapan en una ópera espacial de primer nivel."
    ],
    "veredicto": "Imprescindible para fans del espacio: ambiciosa, inteligente y con batallas visuales espectaculares.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#102A49",
      "#060D1E"
    ]
  },
  {
    "id": "fallout",
    "titulo": "Fallout",
    "tagline": "El fin del mundo nunca tuvo una sonrisa tan optimista.",
    "anio": 2024,
    "temporadas": 1,
    "episodios": 8,
    "creador": "Geneva Robertson-Dworet y Graham Wagner",
    "generos": [
      "Ciencia ficción",
      "Aventura",
      "Acción"
    ],
    "calificacion": 8.6,
    "sinopsis": "Doscientos años después del apocalipsis nuclear, una ingenua habitante de un refugio subterráneo sale a la superficie radiactiva para rescatar a su padre y descubre un yermo tan absurdo como despiadado.",
    "titularResena": "Humor negro y aventura retrofuturista de alto nivel",
    "justificacion": [
      "Fallout entiende a la perfección el tono del videojuego sin exigir que lo hayas jugado: combina estética retro de los cincuenta, violencia exagerada y un misterio corporativo muy bien dosificado.",
      "Ella Purnell y Walton Goggins forman un contraste brillante entre inocencia y cinismo que sostiene los ocho episodios sin perder impulso."
    ],
    "veredicto": "Divertida, imaginativa y sorprendentemente bien producida: una de las mejores adaptaciones recientes.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#14314A",
      "#0C1826"
    ]
  },
  {
    "id": "game-of-thrones",
    "titulo": "Game of Thrones",
    "tagline": "Cuando juegas el juego de tronos, ganas o mueres.",
    "anio": 2011,
    "temporadas": 8,
    "episodios": 73,
    "creador": "David Benioff y D. B. Weiss",
    "generos": [
      "Fantasía",
      "Drama",
      "Aventura"
    ],
    "calificacion": 9.1,
    "sinopsis": "Varias casas nobles compiten por el Trono de Hierro de los Siete Reinos mientras antiguas fuerzas sobrenaturales despiertan más allá del Muro helado del Norte.",
    "titularResena": "El espectáculo épico que cambió la escala televisiva",
    "justificacion": [
      "Durante sus primeras seis temporadas, Game of Thrones entregó la mejor intriga política fantástica jamás filmada, con diálogos memorables, personajes grises y giros que marcaron a toda una generación.",
      "Aunque su última temporada se sintió apresurada y redujo la puntuación final, el peso de sus mejores episodios y su ambición técnica siguen siendo históricos."
    ],
    "veredicto": "A pesar de un cierre polémico, su viaje sigue siendo uno de los grandes hitos de la fantasía audiovisual.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1F2B3D",
      "#0A101E"
    ]
  },
  {
    "id": "house-of-the-dragon",
    "titulo": "House of the Dragon",
    "tagline": "Lo único que puede derribar a la Casa Targaryen es ella misma.",
    "anio": 2022,
    "temporadas": 2,
    "episodios": 18,
    "creador": "Ryan Condal y George R. R. Martin",
    "generos": [
      "Fantasía",
      "Drama",
      "Acción"
    ],
    "calificacion": 8.5,
    "sinopsis": "Doscientos años antes de Game of Thrones, una disputa sucesoria en el seno de la familia Targaryen divide a los Siete Reinos y desata una guerra civil con dragones.",
    "titularResena": "Intriga palaciega bajo la sombra de los dragones",
    "justificacion": [
      "House of the Dragon apuesta por un conflicto más concentrado e íntimo, centrado en la fractura de una amistad y en las ambiciones de una dinastía que se cree intocable. Los dragones lucen imponentes y con personalidad propia.",
      "La segunda temporada se toma su tiempo preparando el tablero bélico, pero su diseño de producción y actuaciones principales sostienen muy bien el drama."
    ],
    "veredicto": "Un regreso sólido a Poniente con foco en la tragedia familiar y la tensión política.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#33141B",
      "#091020"
    ]
  },
  {
    "id": "the-sandman",
    "titulo": "The Sandman",
    "tagline": "Sin sueños, la humanidad pierde su brújula.",
    "anio": 2022,
    "temporadas": 2,
    "episodios": 23,
    "creador": "Neil Gaiman, David S. Goyer y Allan Heinberg",
    "generos": [
      "Fantasía",
      "Drama"
    ],
    "calificacion": 8.2,
    "sinopsis": "Tras pasar un siglo cautivo por un ocultista, Morfeo —el Rey de los Sueños— debe recuperar sus artefactos de poder y reconstruir el Reino del Sueño antes de que la realidad se desmorone.",
    "titularResena": "Imaginación gótica que respeta el espíritu del cómic",
    "justificacion": [
      "The Sandman se atreve a cambiar de tono entre episodios: pasa de la fantasía mítica al terror íntimo y luego a relatos filosóficos sobre la muerte y la inmortalidad, siempre con una estética cuidada.",
      "Tom Sturridge encarna con acierto la solemnidad de Sueño, regalando capítulos inolvidables como el encuentro con su hermana Muerte."
    ],
    "veredicto": "Una fantasía poética y distinta a lo habitual, ideal para quienes buscan relatos llenos de simbolismo.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1D1A3B",
      "#070E20"
    ]
  },
  {
    "id": "shadow-and-bone",
    "titulo": "Sombra y hueso",
    "tagline": "Para cruzar la oscuridad hace falta una luz que nadie esperaba.",
    "anio": 2021,
    "temporadas": 2,
    "episodios": 16,
    "creador": "Eric Heisserer",
    "generos": [
      "Fantasía",
      "Aventura",
      "Romance"
    ],
    "calificacion": 8.0,
    "sinopsis": "En un mundo dividido por una peligrosa franja de oscuridad perpetua, una joven cartógrafa descubre que posee un poder solar extraordinario que podría unir a su nación o convertirla en un peón político.",
    "titularResena": "Universo mágico vistoso y un grupo de ladrones carismático",
    "justificacion": [
      "Sombra y hueso construye un mundo fantástico con estética imperial muy atractiva, donde los trajes, la magia elemental y las intrigas de los Cuervos de Ketterdam le dan ritmo constante.",
      "Su segunda temporada acelera demasiado la trama de los libros, pero sigue siendo una aventura fantástica ágil y entretenida."
    ],
    "veredicto": "Fantasía juvenil con gran diseño artístico y personajes secundarios que se roban el espectáculo.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1D253E",
      "#0A0F1F"
    ]
  },
  {
    "id": "the-boys",
    "titulo": "The Boys",
    "tagline": "Nunca conozcas a tus héroes.",
    "anio": 2019,
    "temporadas": 4,
    "episodios": 32,
    "creador": "Eric Kripke",
    "generos": [
      "Acción",
      "Ciencia ficción",
      "Comedia"
    ],
    "calificacion": 8.8,
    "sinopsis": "En un mundo donde los superhéroes son celebridades corruptas manejadas por una megacorporación, un grupo de vigilantes sin poderes decide exponer sus crímenes y derribarlos.",
    "titularResena": "Sátira feroz y uno de los villanos más temibles de la TV",
    "justificacion": [
      "The Boys dinamita el género de superhéroes con humor salvaje, crítica mediática directa y un antagonista inolvidable: el Homelander de Antony Starr, cuya sola presencia genera una tensión asfixiante.",
      "A veces recarga demasiado el impacto visual, pero su energía irreverente y el choque entre Butcher y los Siete la mantienen completamente adictiva."
    ],
    "veredicto": "Irreverente, brutal y afilada: la antítesis perfecta del cine tradicional de superhéroes.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2C1524",
      "#091326"
    ]
  },
  {
    "id": "daredevil",
    "titulo": "Daredevil",
    "tagline": "La justicia es ciega, pero en Hell's Kitchen alguien siempre escucha.",
    "anio": 2015,
    "temporadas": 3,
    "episodios": 39,
    "creador": "Drew Goddard",
    "generos": [
      "Acción",
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 8.9,
    "sinopsis": "Abogado de día y vigilante enmascarado de noche, el ciego Matt Murdock utiliza sus sentidos agudizados para combatir el crimen organizado que domina su barrio en Nueva York.",
    "titularResena": "Coreografías memorables y conflicto moral real",
    "justificacion": [
      "Daredevil demostró que una historia de superhéroes podía sentirse cruda, urbana y dramáticamente seria. Sus famosos planos secuencia de peleas en pasillos siguen siendo referencia absoluta en acción televisiva.",
      "Charlie Cox y Vincent D'Onofrio como Wilson Fisk construyen una de las rivalidades mejor desarrolladas del género, especialmente en su brillante tercera temporada."
    ],
    "veredicto": "Acción contundente, fotografía noir y personajes con peso dramático real.",
    "plataformas": [
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#31121B",
      "#080F1E"
    ]
  },
  {
    "id": "vikings",
    "titulo": "Vikings",
    "tagline": "La curiosidad de un granjero cambió la historia de Europa.",
    "anio": 2013,
    "temporadas": 6,
    "episodios": 89,
    "creador": "Michael Hirst",
    "generos": [
      "Acción",
      "Aventura",
      "Drama"
    ],
    "calificacion": 8.5,
    "sinopsis": "Inspirada en las sagas nórdicas, narra el ascenso de Ragnar Lothbrok de agricultor y guerrero a legendario rey vikingo, así como el legado turbulento de sus hijos.",
    "titularResena": "Épica cruda, exploración y choque de culturas",
    "justificacion": [
      "Vikings cautiva durante sus primeras cuatro temporadas gracias al carisma impredecible de Travis Fimmel como Ragnar y al fascinante contraste entre las creencias nórdicas y los reinos cristianos.",
      "Tras el relevo generacional pierde algo de cohesión, pero sus batallas de muros de escudos, su música tribal y su sentido de aventura la mantienen muy disfrutable."
    ],
    "veredicto": "Una epopeya visceral de conquista y ambición encabezada por un protagonista inolvidable.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#152936",
      "#07101C"
    ]
  },
  {
    "id": "la-casa-de-papel",
    "titulo": "La casa de papel",
    "tagline": "El atraco perfecto depende de no romper nunca la primera regla.",
    "anio": 2017,
    "temporadas": 5,
    "episodios": 41,
    "creador": "Álex Pina",
    "generos": [
      "Acción",
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 8.3,
    "sinopsis": "Un enigmático estratega conocido como El Profesor recluta a ocho delincuentes con nombres de ciudades para ejecutar el mayor atraco en la historia de la Fábrica Nacional de Moneda y Timbre.",
    "titularResena": "Adrenalina pura y giros imposibles que enganchan",
    "justificacion": [
      "La casa de papel domina el arte del suspenso episódico: sus dos primeras partes mantienen un ritmo trepidante con un plan ingenioso y personajes carismáticos como Berlín, Nairobi y Tokio.",
      "En sus entregas posteriores abraza la exageración y el espectáculo puro, pero nunca pierde su capacidad de entretener y acelerar el pulso."
    ],
    "veredicto": "Un thriller de atracos vertiginoso y adictivo que conquistó al público internacional con sello propio.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#331418",
      "#0A1120"
    ]
  },
  {
    "id": "the-last-of-us",
    "titulo": "The Last of Us",
    "tagline": "Cuando estás perdido en la oscuridad, busca la luz.",
    "anio": 2023,
    "temporadas": 2,
    "episodios": 16,
    "creador": "Craig Mazin y Neil Druckmann",
    "generos": [
      "Aventura",
      "Drama",
      "Terror / Horror"
    ],
    "calificacion": 8.9,
    "sinopsis": "Veinte años después de que una infección fúngica colapsara la civilización, el endurecido contrabandista Joel recibe el encargo de escoltar a la joven Ellie a través de un Estados Unidos devastado.",
    "titularResena": "Un viaje postapocalíptico donde lo que importa son los vínculos",
    "justificacion": [
      "Lo mejor de The Last of Us no son solo sus criaturas infectadas ni sus ciudades devoradas por la vegetación, sino el vínculo creíble y emotivo que construyen Pedro Pascal y Bella Ramsey.",
      "Además de respetar el alma del videojuego original, se permite expandir historias secundarias con una sensibilidad que deja algunos de los episodios más conmovedores de la televisión reciente."
    ],
    "veredicto": "Emotiva, tensa y visualmente impecable: el estándar dorado de las adaptaciones de videojuegos.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182E26",
      "#08121E"
    ]
  },
  {
    "id": "the-mandalorian",
    "titulo": "The Mandalorian",
    "tagline": "Este es el camino.",
    "anio": 2019,
    "temporadas": 3,
    "episodios": 24,
    "creador": "Jon Favreau",
    "generos": [
      "Aventura",
      "Ciencia ficción",
      "Acción"
    ],
    "calificacion": 8.6,
    "sinopsis": "En los confines de la galaxia tras la caída del Imperio, un cazarrecompensas solitario rompe su código profesional para proteger a una misteriosa criatura sensible a la Fuerza.",
    "titularResena": "Western espacial ágil y lleno de encanto",
    "justificacion": [
      "The Mandalorian recuperó el espíritu aventurero de Star Wars con capítulos autocontenidos que beben directamente del cine western y de samuráis. La relación silenciosa entre Din Djarin y Grogu conquistó al público desde el primer episodio.",
      "Su tercera temporada dispersó un poco el enfoque central, pero sigue siendo una experiencia entretenida, accesible y con música memorable de Ludwig Göransson."
    ],
    "veredicto": "Aventura clásica en formato espacial que funciona tanto para fans veteranos como para nuevos espectadores.",
    "plataformas": [
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1B2C3E",
      "#0A1220"
    ]
  },
  {
    "id": "shogun",
    "titulo": "Shōgun",
    "tagline": "En el Japón feudal, la paciencia es un arma más letal que la espada.",
    "anio": 2024,
    "temporadas": 1,
    "episodios": 10,
    "creador": "Rachel Kondo y Justin Marks",
    "generos": [
      "Aventura",
      "Drama",
      "Acción"
    ],
    "calificacion": 9.2,
    "sinopsis": "En el año 1600, el naufragio de un navegante inglés en costas japonesas coincide con la lucha secreta de Lord Yoshii Toranaga por sobrevivir a un consejo de regentes empeñado en destruirlo.",
    "titularResena": "Majestuosidad histórica y ajedrez político magistral",
    "justificacion": [
      "Shōgun deslumbra desde el primer plano por su autenticidad cultural, vestuario y fotografía cinematográfica. Hiroyuki Sanada y Anna Sawai transmiten todo un mundo de estrategia y contención en cada diálogo.",
      "En lugar de depender de batallas constantes, convierte la traducción, el protocolo y las alianzas en un thriller absorbente de diez horas."
    ],
    "veredicto": "Cine histórico de altísimo calibre en formato serie; impecable en fondo y forma.",
    "plataformas": [
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2B1F1A",
      "#0A1324"
    ]
  },
  {
    "id": "one-piece-live-action",
    "titulo": "One Piece (Live Action)",
    "tagline": "Todos los grandes viajes empiezan con un sombrero de paja y una promesa.",
    "anio": 2023,
    "temporadas": 1,
    "episodios": 8,
    "creador": "Matt Owens y Steven Maeda",
    "generos": [
      "Aventura",
      "Acción",
      "Fantasía"
    ],
    "calificacion": 8.4,
    "sinopsis": "El entusiasta y elástico joven pirata Monkey D. Luffy zarpa en busca de una tripulación leal y del legendario tesoro One Piece para convertirse en el Rey de los Piratas.",
    "titularResena": "Espíritu aventurero contagioso y barcos construidos de verdad",
    "justificacion": [
      "Contra todo pronóstico, esta adaptación en acción real captura la alegría, la amistad y el corazón del material original gracias a escenarios físicos enormes y un elenco que irradia química desde el minuto uno.",
      "Iñaki Godoy encarna a un Luffy imposible de no querer, convirtiendo sus ocho episodios en pura aventura luminosa."
    ],
    "veredicto": "Divertida, entrañable y llena de energía: una aventura pirata que conquista incluso a quienes no conocen el manga.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#11354D",
      "#0A1629"
    ]
  },
  {
    "id": "true-detective",
    "titulo": "True Detective",
    "tagline": "Algunos casos nunca terminan de cerrarse del todo.",
    "anio": 2014,
    "temporadas": 4,
    "episodios": 30,
    "creador": "Nic Pizzolatto",
    "generos": [
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.0,
    "sinopsis": "Serie antológica policial donde distintas parejas de detectives investigan crímenes perturbadores que ponen a prueba su cordura y destapan secretos enterrados durante años.",
    "titularResena": "Atmósfera densa y detectives inolvidables",
    "justificacion": [
      "La primera temporada de True Detective, con Matthew McConaughey y Woody Harrelson en la Luisiana húmeda y sombría, es una de las cumbres absolutas del thriller televisivo moderno.",
      "Aunque las entregas posteriores varían en solidez, el sello visual gótico y la obsesión psicológica de sus investigadores la mantienen como referente del género."
    ],
    "veredicto": "Solo por su primera temporada ya merece un lugar en el olimpo del suspenso televisivo.",
    "plataformas": [
      {
        "nombre": "Max",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1A2729",
      "#07101B"
    ]
  },
  {
    "id": "mindhunter",
    "titulo": "Mindhunter",
    "tagline": "Para atrapar a lo incomprensible primero hay que escucharlo.",
    "anio": 2017,
    "temporadas": 2,
    "episodios": 19,
    "creador": "Joe Penhall",
    "generos": [
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.1,
    "sinopsis": "A finales de los años setenta, dos agentes del FBI y una psicóloga pionera entrevistan a asesinos en serie encarcelados para sentar las bases de la perfilación criminal moderna.",
    "titularResena": "Suspenso helado basado en pura conversación",
    "justificacion": [
      "Con el sello visual impecable de David Fincher en la producción y dirección de varios capítulos, Mindhunter logra una tensión eléctrica usando apenas una mesa, una grabadora y diálogos perturbadores.",
      "Las recreaciones de entrevistas reales son escalofriantes y el desgaste emocional de los protagonistas se siente totalmente verosímil. Su único defecto es haber quedado inconclusa."
    ],
    "veredicto": "Elegante, meticulosa y escalofriante: un thriller psicológico que atrapa sin necesidad de persecuciones.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182433",
      "#070E1A"
    ]
  },
  {
    "id": "mr-robot",
    "titulo": "Mr. Robot",
    "tagline": "El control es solo una ilusión.",
    "anio": 2015,
    "temporadas": 4,
    "episodios": 45,
    "creador": "Sam Esmail",
    "generos": [
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.0,
    "sinopsis": "Elliot Alderson, un brillante ingeniero de ciberseguridad con ansiedad social, es reclutado por un misterioso anarquista para ejecutar un ataque digital contra la corporación que controla la economía mundial.",
    "titularResena": "Realismo técnico, paranoia visual y un cierre brillante",
    "justificacion": [
      "Mr. Robot es la serie que mejor ha representado la ciberseguridad en pantalla, pero su verdadera fuerza está en la mirada fragmentada de Elliot, interpretado de forma prodigiosa por Rami Malek.",
      "Su composición de planos descentrados, sus experimentos formales y su extraordinaria cuarta temporada la elevan a obra de culto."
    ],
    "veredicto": "Audaz, estilizada y profundamente humana debajo de su fachada tecnológica.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Alquiler / Compra"
      },
      {
        "nombre": "Apple TV",
        "modalidad": "Alquiler / Compra"
      }
    ],
    "poster": "",
    "paleta": [
      "#14242E",
      "#050B18"
    ]
  },
  {
    "id": "sherlock",
    "titulo": "Sherlock",
    "tagline": "El juego está en marcha en el Londres del siglo XXI.",
    "anio": 2010,
    "temporadas": 4,
    "episodios": 13,
    "creador": "Steven Moffat y Mark Gatiss",
    "generos": [
      "Suspenso / Thriller",
      "Drama"
    ],
    "calificacion": 9.0,
    "sinopsis": "Actualización contemporánea del célebre detective Sherlock Holmes y el doctor John Watson resolviendo crímenes imposibles en el Londres moderno con ayuda de la deducción y la tecnología.",
    "titularResena": "Ingenio vertiginoso en formato de películas breves",
    "justificacion": [
      "La química chispeante entre Benedict Cumberbatch y Martin Freeman, sumada al ingenioso montaje con textos flotantes en pantalla, convirtió cada episodio de noventa minutos en un evento televisivo.",
      "Aunque la cuarta temporada resulta más rebuscada, las dos primeras entregas y el duelo contra Moriarty son puro entretenimiento brillante."
    ],
    "veredicto": "Ágil, carismática y llena de deducciones geniales: una reinvención modélica de un clásico.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Apple TV",
        "modalidad": "Alquiler / Compra"
      }
    ],
    "poster": "",
    "paleta": [
      "#13243B",
      "#070F20"
    ]
  },
  {
    "id": "el-juego-del-calamar",
    "titulo": "El juego del calamar",
    "tagline": "Cientos de jugadores endeudados. Juegos infantiles. Un solo ganador.",
    "anio": 2021,
    "temporadas": 3,
    "episodios": 22,
    "creador": "Hwang Dong-hyuk",
    "generos": [
      "Suspenso / Thriller",
      "Drama",
      "Acción"
    ],
    "calificacion": 8.5,
    "sinopsis": "Cientos de personas desesperadas por sus deudas aceptan participar en una misteriosa competencia de juegos infantiles por un premio multimillonario, sin saber que perder significa la muerte.",
    "titularResena": "Colores vibrantes para una fábula brutal sobre la desigualdad",
    "justificacion": [
      "El impacto visual de sus escenarios geométricos y trajes de colores contrasta de forma brillante con la desesperación de sus concursantes. Su primera temporada es una clase maestra de suspenso sostenido.",
      "Aunque las continuaciones pierden el factor sorpresa inicial, mantienen el pulso dramático y el peso emocional de su protagonista Gi-hun."
    ],
    "veredicto": "Adictiva, tensa y visualmente icónica: un fenómeno global que sabe golpear donde duele.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2F1429",
      "#0A1B29"
    ]
  },
  {
    "id": "la-maldicion-de-hill-house",
    "titulo": "La maldición de Hill House",
    "tagline": "Los fantasmas que más asustan son los recuerdos que cargamos.",
    "anio": 2018,
    "temporadas": 1,
    "episodios": 10,
    "creador": "Mike Flanagan",
    "generos": [
      "Terror / Horror",
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 9.0,
    "sinopsis": "Alternando entre pasado y presente, cinco hermanos marcados por el verano que vivieron en una mansión embrujada deben reunirse tras una tragedia y enfrentar los horrores que nunca los abandonaron.",
    "titularResena": "Terror elegante con el corazón de un drama familiar",
    "justificacion": [
      "Mike Flanagan logra asustar de verdad sin depender de sobresaltos vacíos: esconde presencias sutiles en el fondo de los planos y construye episodios técnicos impresionantes como el de la funeraria en planos secuencia.",
      "Lo que hace inolvidable a Hill House es que cada aparición refleja el duelo, la culpa y las heridas reales de la familia Crain."
    ],
    "veredicto": "Probablemente la mejor serie de terror moderno: aterradora, conmovedora y magistralmente dirigida.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#162235",
      "#070D19"
    ]
  },
  {
    "id": "misa-de-medianoche",
    "titulo": "Misa de medianoche",
    "tagline": "En una isla olvidada, los milagros siempre exigen fe ciega.",
    "anio": 2021,
    "temporadas": 1,
    "episodios": 7,
    "creador": "Mike Flanagan",
    "generos": [
      "Terror / Horror",
      "Drama",
      "Suspenso / Thriller"
    ],
    "calificacion": 8.6,
    "sinopsis": "La llegada de un carismático sacerdote a una pequeña comunidad pesquera aislada coincide con sucesos milagrosos y presagios inquietantes que transforman el fervor religioso del pueblo.",
    "titularResena": "Horror gótico cocinado a fuego lento sobre fe y fanatismo",
    "justificacion": [
      "Misa de medianoche se toma su tiempo para presentar a los habitantes de la isla Crockett antes de desatar el terror, logrando que el descenso colectivo hacia el fanatismo resulte inquietantemente creíble.",
      "Hamish Linklater ofrece una actuación hipnótica en una miniserie que se atreve a dialogar sobre la muerte, el perdón y los peligros de la certeza absoluta."
    ],
    "veredicto": "Pausada, atmosférica y valiente: terror de autor con un cierre memorable.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1F1A30",
      "#081020"
    ]
  },
  {
    "id": "from",
    "titulo": "From",
    "tagline": "Puedes entrar por accidente, pero al caer la noche nadie sale.",
    "anio": 2022,
    "temporadas": 3,
    "episodios": 30,
    "creador": "John Griffin",
    "generos": [
      "Terror / Horror",
      "Suspenso / Thriller",
      "Ciencia ficción"
    ],
    "calificacion": 8.3,
    "sinopsis": "Los viajeros que cruzan por error un pueblo aislado en Estados Unidos descubren que la carretera siempre los devuelve al mismo lugar, mientras criaturas sonrientes acechan desde el bosque al anochecer.",
    "titularResena": "Misterio adictivo con noches genuinamente aterradoras",
    "justificacion": [
      "From hereda el espíritu de misterio enigmático de grandes series de isla y enigma, pero lo combina con un terror nocturno muy efectivo donde las reglas de supervivencia crean situaciones límite.",
      "Harold Perrineau ancla el lado humano de la comunidad y, aunque acumula preguntas más rápido de lo que las responde, cuesta muchísimo detenerse tras cada episodio."
    ],
    "veredicto": "Un rompecabezas de terror sumamente adictivo que te atrapa desde su primer anochecer.",
    "plataformas": [
      {
        "nombre": "Paramount+",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Prime Video",
        "modalidad": "Alquiler / Compra"
      }
    ],
    "poster": "",
    "paleta": [
      "#231B1A",
      "#09111E"
    ]
  },
  {
    "id": "the-walking-dead",
    "titulo": "The Walking Dead",
    "tagline": "Los caminantes son el peligro; los vivos, la verdadera amenaza.",
    "anio": 2010,
    "temporadas": 11,
    "episodios": 177,
    "creador": "Frank Darabont",
    "generos": [
      "Terror / Horror",
      "Drama",
      "Acción"
    ],
    "calificacion": 8.1,
    "sinopsis": "Tras despertar de un coma en un mundo invadido por muertos vivientes, el alguacil Rick Grimes busca a su familia y lidera a un grupo de sobrevivientes en una lucha constante por mantener su humanidad.",
    "titularResena": "El fenómeno zombi que marcó una década entera",
    "justificacion": [
      "En sus primeras temporadas, The Walking Dead entregó tensión de supervivencia brutal, maquillaje espectacular y personajes inolvidables como Rick, Daryl, Carol y Michonne.",
      "Su larga duración trajo altibajos inevitables de ritmo, pero sus grandes arcos dramáticos y su influencia en la televisión moderna siguen pesando mucho."
    ],
    "veredicto": "Desigual por su extensión, pero llena de momentos icónicos para cualquier fan del terror postapocalíptico.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#222822",
      "#09101C"
    ]
  },
  {
    "id": "the-office",
    "titulo": "The Office (US)",
    "tagline": "El trabajo más aburrido del mundo nunca fue tan divertido.",
    "anio": 2005,
    "temporadas": 9,
    "episodios": 201,
    "creador": "Greg Daniels",
    "generos": [
      "Comedia"
    ],
    "calificacion": 9.1,
    "sinopsis": "En formato de falso documental, sigue la rutina absurda de los empleados de la papelera Dunder Mifflin en Scranton bajo el mando de su bienintencionado pero desastroso gerente Michael Scott.",
    "titularResena": "Humor incómodo que termina convirtiéndose en casa",
    "justificacion": [
      "Superada una primera temporada corta que aún buscaba su tono propio, The Office se transforma en una máquina perfecta de comedia de personajes donde cada mirada a cámara vale oro.",
      "Lo que la hace revisible una y otra vez no son solo las bromas de Jim a Dwight o las metidas de pata de Michael, sino el cariño genuino que acabas sintiendo por toda la oficina."
    ],
    "veredicto": "La comedia de confort definitiva: brillante en sus chistes y sorprendentemente cálida en su corazón.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#152A40",
      "#0A1426"
    ]
  },
  {
    "id": "ted-lasso",
    "titulo": "Ted Lasso",
    "tagline": "Creer no resuelve todo, pero cambia cómo juegas el partido.",
    "anio": 2020,
    "temporadas": 3,
    "episodios": 34,
    "creador": "Jason Sudeikis, Bill Lawrence, Brendan Hunt y Joe Kelly",
    "generos": [
      "Comedia",
      "Drama"
    ],
    "calificacion": 8.9,
    "sinopsis": "Un optimista entrenador de fútbol americano universitario es contratado para dirigir un equipo de la Premier League inglesa sin saber prácticamente nada de fútbol, ganándose poco a poco al vestuario.",
    "titularResena": "Optimismo inteligente que no le teme a la vulnerabilidad",
    "justificacion": [
      "Ted Lasso desarma el cinismo con ingenio rápido y personajes que crecen de verdad: detrás del humor amable hay conversaciones honestas sobre salud mental, paternidad y segundas oportunidades.",
      "Su tercera temporada se alarga un poco en subtramas, pero el encanto del AFC Richmond y su cierre emotivo dejan una sonrisa difícil de borrar."
    ],
    "veredicto": "Luminosa, divertida y empática: una serie que te deja mejor de lo que estabas antes de verla.",
    "plataformas": [
      {
        "nombre": "Apple TV+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#132F4C",
      "#09152B"
    ]
  },
  {
    "id": "brooklyn-nine-nine",
    "titulo": "Brooklyn Nine-Nine",
    "tagline": "Resolver crímenes nunca impidió hacer apuestas en la comisaría.",
    "anio": 2013,
    "temporadas": 8,
    "episodios": 153,
    "creador": "Dan Goor y Michael Schur",
    "generos": [
      "Comedia",
      "Acción"
    ],
    "calificacion": 8.6,
    "sinopsis": "El talentoso pero inmaduro detective Jake Peralta choca con la estricta disciplina del nuevo capitán Raymond Holt dentro de la excéntrica comisaría 99 de Brooklyn.",
    "titularResena": "Ritmo veloz y una química de elenco impecable",
    "justificacion": [
      "Brooklyn Nine-Nine mantiene un ritmo de chistes rapidísimo y algunos de los mejores inicios breves de la televisión. La dupla entre Andy Samberg y el inolvidable Andre Braugher es oro puro.",
      "Sus tradicionales episodios de robos de Halloween y el compañerismo sincero del precinto la vuelven una apuesta segura para desconectar y reír."
    ],
    "veredicto": "Ágil, ingeniosa y llena de personajes entrañables que funcionan como un reloj.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#162B47",
      "#081326"
    ]
  },
  {
    "id": "fleabag",
    "titulo": "Fleabag",
    "tagline": "Romper la cuarta pared es fácil; dejar entrar a alguien, no tanto.",
    "anio": 2016,
    "temporadas": 2,
    "episodios": 12,
    "creador": "Phoebe Waller-Bridge",
    "generos": [
      "Comedia",
      "Drama",
      "Romance"
    ],
    "calificacion": 9.1,
    "sinopsis": "Una joven londinense sarcástica y caótica intenta mantener a flote su cafetería y su vida afectiva mientras lidia con el duelo y una familia tan brillante como disfuncional.",
    "titularResena": "Doce episodios perfectos de humor ácido y verdad emocional",
    "justificacion": [
      "Phoebe Waller-Bridge convierte sus miradas cómplices a cámara en un recurso narrativo genial, especialmente en una segunda temporada extraordinaria donde el personaje del sacerdote logra ver a través de ese escudo.",
      "En apenas seis horas totales te hace reír a carcajadas y, segundos después, te rompe el corazón con una honestidad desarmante."
    ],
    "veredicto": "Breve, afilada y brillante: una joya moderna que supo terminar exactamente en su punto más alto.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#2C1929",
      "#091224"
    ]
  },
  {
    "id": "arcane",
    "titulo": "Arcane",
    "tagline": "Dos hermanas, dos ciudades y un poder capaz de cambiarlo todo.",
    "anio": 2021,
    "temporadas": 2,
    "episodios": 18,
    "creador": "Christian Linke y Alex Yee",
    "generos": [
      "Animación",
      "Acción",
      "Fantasía"
    ],
    "calificacion": 9.4,
    "sinopsis": "En medio de la tensión entre la próspera ciudad de Piltover y el subsuelo oprimido de Zaun, dos hermanas huérfanas quedan atrapadas en bandos opuestos mientras una nueva tecnología mágica altera el equilibrio.",
    "titularResena": "Animación pictórica al servicio de una tragedia imponente",
    "justificacion": [
      "El estudio Fortiche eleva cada fotograma de Arcane a una pintura en movimiento: las expresiones faciales, la iluminación y las secuencias musicales de acción son un prodigio artístico.",
      "No necesitas saber nada de League of Legends para emocionarte con el drama de Vi y Jinx, escrito con matices donde casi nadie es simplemente bueno o malo."
    ],
    "veredicto": "Un triunfo visual y narrativo que marca un antes y un después en la animación para adultos.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#182C4D",
      "#1E1233"
    ]
  },
  {
    "id": "avatar-la-leyenda-de-aang",
    "titulo": "Avatar: La leyenda de Aang",
    "tagline": "Dominar los cuatro elementos es solo el comienzo del viaje.",
    "anio": 2005,
    "temporadas": 3,
    "episodios": 61,
    "creador": "Michael Dante DiMartino y Bryan Konietzko",
    "generos": [
      "Animación",
      "Aventura",
      "Fantasía"
    ],
    "calificacion": 9.4,
    "sinopsis": "Tras pasar cien años congelado, el joven Avatar Aang debe aprender a dominar agua, tierra y fuego junto a sus amigos para detener la guerra de conquista de la Nación del Fuego.",
    "titularResena": "Aventura atemporal con el mejor arco de redención animado",
    "justificacion": [
      "Avatar combina humor encantador, artes marciales coreografiadas con elegancia y una madurez temática sorprendente sobre la guerra, el perdón y la responsabilidad.",
      "La evolución de personajes como Zuko, Katara, Sokka y Toph, junto con la sabiduría del tío Iroh, hace que funcione igual de bien a los diez que a los treinta años."
    ],
    "veredicto": "Una aventura perfecta de principio a fin: emotiva, divertida y construida con enorme corazón.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Paramount+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#12344D",
      "#091529"
    ]
  },
  {
    "id": "invincible",
    "titulo": "Invincible",
    "tagline": "Heredar los poderes de tu padre no te prepara para descubrir quién es.",
    "anio": 2021,
    "temporadas": 3,
    "episodios": 24,
    "creador": "Robert Kirkman",
    "generos": [
      "Animación",
      "Acción",
      "Ciencia ficción"
    ],
    "calificacion": 8.9,
    "sinopsis": "Mark Grayson, un adolescente aparentemente normal cuyo padre es el superhéroe más poderoso de la Tierra, desarrolla sus propios poderes y descubre rápidamente el costo real de llevar capa.",
    "titularResena": "Impacto emocional y acción superheroica sin filtros",
    "justificacion": [
      "Invincible engaña con la apariencia de una serie animada juvenil para luego dar un golpe seco de drama familiar y consecuencias brutales. El reparto de voces encabezado por Steven Yeun y J. K. Simmons es sobresaliente.",
      "Más allá de sus espectaculares combates, acierta al mostrar cómo cada decisión heroica desgasta las relaciones personales de Mark."
    ],
    "veredicto": "Emocionante, contundente y con giros que te dejan pegado a la pantalla.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#153054",
      "#0C1428"
    ]
  },
  {
    "id": "bojack-horseman",
    "titulo": "BoJack Horseman",
    "tagline": "Fama de los noventa, humor absurdo y verdades que duelen.",
    "anio": 2014,
    "temporadas": 6,
    "episodios": 77,
    "creador": "Raphael Bob-Waksberg",
    "generos": [
      "Animación",
      "Comedia",
      "Drama"
    ],
    "calificacion": 9.1,
    "sinopsis": "BoJack, una antigua estrella de televisión de los noventa que vive en un Hollywood poblado por humanos y animales antropomórficos, intenta relanzar su carrera mientras sabotea sus propias relaciones.",
    "titularResena": "Detrás de los chistes animales se esconde un drama demoledor",
    "justificacion": [
      "BoJack Horseman empieza como una sátira ácida de Hollywood llena de juegos de palabras visuales, pero pronto revela uno de los retratos más lúcidos y valientes sobre la depresión, la adicción y la responsabilidad personal.",
      "Episodios experimentales como Fish Out of Water o Free Churro prueban una ambición creativa difícil de igualar."
    ],
    "veredicto": "Graciosa, ingeniosa y profundamente conmovedora: una obra maestra disfrazada de comedia animada.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#1F2547",
      "#091024"
    ]
  },
  {
    "id": "normal-people",
    "titulo": "Normal People",
    "tagline": "Algunas personas te cambian para siempre, incluso en silencio.",
    "anio": 2020,
    "temporadas": 1,
    "episodios": 12,
    "creador": "Sally Rooney y Alice Birch",
    "generos": [
      "Romance",
      "Drama"
    ],
    "calificacion": 8.7,
    "sinopsis": "Desde sus últimos días de secundaria en un pueblo irlandés hasta sus años universitarios en Dublín, Connell y Marianne atraviesan idas y vueltas marcadas por el afecto, las diferencias de clase y la dificultad de comunicarse.",
    "titularResena": "Intimidad delicada y actuaciones a flor de piel",
    "justificacion": [
      "Normal People evita los clichés del melodrama romántico para centrarse en gestos pequeños, silencios incómodos y esa sensación real de crecer junto a alguien que te entiende mejor que nadie.",
      "Paul Mescal y Daisy Edgar-Jones logran una química tan natural y honesta que cada episodio breve se siente cercano y memorable."
    ],
    "veredicto": "Sensible, realista y bellamente filmada: uno de los romances televisivos más honestos de la década.",
    "plataformas": [
      {
        "nombre": "Prime Video",
        "modalidad": "Alquiler / Compra"
      },
      {
        "nombre": "Apple TV",
        "modalidad": "Alquiler / Compra"
      }
    ],
    "poster": "",
    "paleta": [
      "#1C2B3B",
      "#091222"
    ]
  },
  {
    "id": "bridgerton",
    "titulo": "Bridgerton",
    "tagline": "En la alta sociedad londinense, un rumor vale más que una fortuna.",
    "anio": 2020,
    "temporadas": 3,
    "episodios": 24,
    "creador": "Chris Van Dusen",
    "generos": [
      "Romance",
      "Drama"
    ],
    "calificacion": 8.1,
    "sinopsis": "Cada temporada sigue la historia amorosa de uno de los hermanos de la influyente familia Bridgerton durante la competitiva temporada social de Londres, bajo la pluma anónima de Lady Whistledown.",
    "titularResena": "Romance de época con vestuario vibrante y puro escapismo",
    "justificacion": [
      "Bridgerton abraza sin complejos el placer del romance clásico: bailes fastuosos, versiones instrumentales de canciones pop modernas y tensiones románticas diseñadas para enganchar.",
      "Aunque sus tramas siguen fórmulas conocidas del género, el carisma de sus protagonistas y su esplendor visual la hacen ideal para disfrutar sin prisa."
    ],
    "veredicto": "Colorida, entretenida y romántica: evasión de época ejecutada con muchísimo estilo.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#232245",
      "#0A1328"
    ]
  },
  {
    "id": "heartstopper",
    "titulo": "Heartstopper",
    "tagline": "A veces un simple hola cambia toda tu historia.",
    "anio": 2022,
    "temporadas": 3,
    "episodios": 24,
    "creador": "Alice Oseman",
    "generos": [
      "Romance",
      "Drama",
      "Comedia"
    ],
    "calificacion": 8.5,
    "sinopsis": "Charlie, un estudiante sensible y soñador, y Nick, un popular jugador de rugby, forjan una amistad inesperada en el instituto que pronto evoluciona hacia un primer amor lleno de descubrimientos.",
    "titularResena": "Ternura juvenil con estética de cómic llena de vida",
    "justificacion": [
      "Heartstopper destaca por su tono luminoso y respetuoso: acompaña las dudas adolescentes con empatía real y añade pequeños trazos animados en pantalla que reflejan los nervios del primer amor.",
      "Con el avance de sus temporadas aborda temas más complejos sin perder la calidez ni la química natural de Kit Connor y Joe Locke."
    ],
    "veredicto": "Dulce, sincera y visualmente encantadora: un relato juvenil que reconforta de principio a fin.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#153147",
      "#111D35"
    ]
  },
  {
    "id": "outlander",
    "titulo": "Outlander",
    "tagline": "Dos siglos de distancia no bastan para separar dos destinos.",
    "anio": 2014,
    "temporadas": 7,
    "episodios": 91,
    "creador": "Ronald D. Moore",
    "generos": [
      "Romance",
      "Aventura",
      "Fantasía"
    ],
    "calificacion": 8.4,
    "sinopsis": "En 1945, la enfermera británica Claire Randall toca unas piedras ancestrales en Escocia y viaja misteriosamente al año 1743, donde su vida se cruza con el valiente guerrero escocés Jamie Fraser.",
    "titularResena": "Aventura histórica y pasión en las Tierras Altas",
    "justificacion": [
      "Outlander brilla por sus espectaculares paisajes escoceses, su detallada ambientación histórica y la química extraordinaria entre Caitríona Balfe y Sam Heughan.",
      "Combina viajes en el tiempo, batallas históricas y romance épico con un nivel de producción notable, aunque en temporadas largas el drama a veces se vuelve muy intenso."
    ],
    "veredicto": "Épica romántica de gran escala para quienes aman la historia mezclada con un toque fantástico.",
    "plataformas": [
      {
        "nombre": "Netflix",
        "modalidad": "Suscripción"
      },
      {
        "nombre": "Disney+",
        "modalidad": "Suscripción"
      }
    ],
    "poster": "",
    "paleta": [
      "#132B38",
      "#0A1424"
    ]
  }
];

// ---------- Estado de filtros ----------
const estado = {
  genero: "Todos",
  plataforma: "Todas",
  busqueda: "",
  orden: "nota-desc",
};

// ---------- Referencias del DOM ----------
const vistaCatalogo = document.getElementById("vista-catalogo");
const vistaDetalle = document.getElementById("vista-detalle");
const gridSeries = document.getElementById("grid-series");
const filtrosGeneroEl = document.getElementById("filtros-genero");
const buscadorEl = document.getElementById("buscador");
const filtroPlataformaEl = document.getElementById("filtro-plataforma");
const ordenSeriesEl = document.getElementById("orden-series");
const contadorEl = document.getElementById("contador-resultados");
const btnLimpiarEl = document.getElementById("btn-limpiar");
const estadoVacioEl = document.getElementById("estado-vacio");
const btnResetVacioEl = document.getElementById("btn-reset-vacio");
const statTotalEl = document.getElementById("stat-total");
const statPromedioEl = document.getElementById("stat-promedio");

// ---------- Utilidades ----------
function escaparHtml(texto) {
  return String(texto)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function textoTemporadas(n) {
  return n === 1 ? "1 temp." : `${n} temp.`;
}

function textoTemporadasLargo(n) {
  return n === 1 ? "1 temporada" : `${n} temporadas`;
}

function obtenerIniciales(titulo) {
  return titulo
    .replace(/[^\p{L}\p{N}\s]/gu, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

function crearHtmlPoster(serie, incluirBadges = true) {
  const [c1, c2] = serie.paleta || ["#111D35", "#071225"];
  const iniciales = obtenerIniciales(serie.titulo);
  const badgesHtml = incluirBadges
    ? `
      <span class="badge-tipo">Serie</span>
      <span class="badge-nota"><span class="estrella">★</span> ${serie.calificacion.toFixed(1)}</span>
    `
    : "";

  const fallbackArte = `
    <div class="poster-arte" style="background: linear-gradient(155deg, ${c1} 0%, ${c2} 100%);">
      <span class="poster-monograma" aria-hidden="true">${escaparHtml(iniciales)}</span>
      <span class="poster-arte-titulo">${escaparHtml(serie.titulo)}</span>
      <span class="poster-arte-meta">${serie.anio} · ${textoTemporadas(serie.temporadas)}</span>
    </div>
  `;

  if (serie.poster && serie.poster.trim() !== "") {
    return `
      <div class="poster-caja">
        ${badgesHtml}
        <img
          class="poster-img"
          src="${escaparHtml(serie.poster)}"
          alt="Póster de ${escaparHtml(serie.titulo)}"
          loading="lazy"
          onerror="this.replaceWith(this.nextElementSibling.content.cloneNode(true))"
        >
        <template>${fallbackArte}</template>
      </div>
    `;
  }

  return `
    <div class="poster-caja">
      ${badgesHtml}
      ${fallbackArte}
    </div>
  `;
}

// ---------- Renderizado de botones de género ----------
function renderFiltrosGenero() {
  const opciones = ["Todos", ...GENEROS_OFICIALES];
  filtrosGeneroEl.innerHTML = opciones
    .map((g) => {
      const activo = estado.genero === g ? "activo" : "";
      return `<button type="button" class="chip-genero ${activo}" data-genero="${escaparHtml(g)}">${escaparHtml(g)}</button>`;
    })
    .join("");
}

// ---------- Filtrado y ordenamiento ----------
function obtenerSeriesFiltradas() {
  const q = estado.busqueda.trim().toLowerCase();

  const filtradas = SERIES.filter((s) => {
    const coincideGenero =
      estado.genero === "Todos" || s.generos.includes(estado.genero);

    const coincidePlataforma =
      estado.plataforma === "Todas" ||
      s.plataformas.some((p) => p.nombre === estado.plataforma);

    const coincideTexto =
      q === "" ||
      s.titulo.toLowerCase().includes(q) ||
      s.creador.toLowerCase().includes(q) ||
      s.sinopsis.toLowerCase().includes(q) ||
      s.generos.some((g) => g.toLowerCase().includes(q)) ||
      s.plataformas.some((p) => p.nombre.toLowerCase().includes(q));

    return coincideGenero && coincidePlataforma && coincideTexto;
  });

  filtradas.sort((a, b) => {
    switch (estado.orden) {
      case "anio-desc":
        return b.anio - a.anio || b.calificacion - a.calificacion;
      case "titulo-asc":
        return a.titulo.localeCompare(b.titulo, "es");
      case "temp-asc":
        return a.temporadas - b.temporadas || b.calificacion - a.calificacion;
      case "nota-desc":
      default:
        return b.calificacion - a.calificacion || b.anio - a.anio;
    }
  });

  return filtradas;
}

// ---------- Renderizado de tarjetas ----------
function crearTarjetaHtml(serie) {
  const plataformaPrincipal = serie.plataformas[0];
  const extraPlat = serie.plataformas.length > 1 ? ` +${serie.plataformas.length - 1}` : "";
  const generosHtml = serie.generos
    .map((g) => `<span class="tag-genero">${escaparHtml(g)}</span>`)
    .join("");

  return `
    <article class="tarjeta-serie" tabindex="0" role="button" data-id="${escaparHtml(serie.id)}" aria-label="Ver reseña de ${escaparHtml(serie.titulo)}">
      ${crearHtmlPoster(serie, true)}
      <div class="tarjeta-cuerpo">
        <div>
          <h2 class="tarjeta-titulo">${escaparHtml(serie.titulo)}</h2>
          <p class="tarjeta-meta">${serie.anio} · ${textoTemporadas(serie.temporadas)} · ${serie.episodios} ep.</p>
        </div>
        <div class="tarjeta-generos">${generosHtml}</div>
        <p class="tarjeta-sinopsis">${escaparHtml(serie.sinopsis)}</p>
        <div class="tarjeta-pie">
          <span class="plataforma-mini">${escaparHtml(plataformaPrincipal.nombre)}${extraPlat} · ${escaparHtml(plataformaPrincipal.modalidad)}</span>
          <span class="ver-link">Ver reseña →</span>
        </div>
      </div>
    </article>
  `;
}

function renderCatalogo() {
  const lista = obtenerSeriesFiltradas();
  const hayFiltros =
    estado.genero !== "Todos" ||
    estado.plataforma !== "Todas" ||
    estado.busqueda.trim() !== "";

  contadorEl.textContent = `Mostrando ${lista.length} de ${SERIES.length} series`;
  btnLimpiarEl.classList.toggle("oculto", !hayFiltros);

  if (lista.length === 0) {
    gridSeries.innerHTML = "";
    estadoVacioEl.classList.remove("oculto");
    return;
  }

  estadoVacioEl.classList.add("oculto");
  gridSeries.innerHTML = lista.map(crearTarjetaHtml).join("");
}

// ---------- Renderizado de vista de detalle ----------
function mostrarDetalle(id, actualizarHash = true) {
  const serie = SERIES.find((s) => s.id === id);
  if (!serie) {
    mostrarCatalogo(false);
    return;
  }

  if (actualizarHash && window.location.hash !== `#${serie.id}`) {
    window.location.hash = serie.id;
  }

  const plataformasHtml = serie.plataformas
    .map((p) => {
      const esSuscripcion = p.modalidad.toLowerCase().includes("suscrip");
      const claseMod = esSuscripcion ? "modalidad-suscripcion" : "modalidad-alquiler";
      return `
        <div class="plataforma-card">
          <span class="plataforma-nombre">${escaparHtml(p.nombre)}</span>
          <span class="modalidad-badge ${claseMod}">${escaparHtml(p.modalidad)}</span>
        </div>
      `;
    })
    .join("");

  const parrafosHtml = serie.justificacion
    .map((p) => `<p class="resena-texto">${escaparHtml(p)}</p>`)
    .join("");

  const relacionadas = SERIES.filter(
    (otra) => otra.id !== serie.id && otra.generos[0] === serie.generos[0]
  )
    .sort((a, b) => b.calificacion - a.calificacion)
    .slice(0, 4);

  const relacionadasHtml = relacionadas.length
    ? `
      <section class="relacionadas">
        <h3>Más series de ${escaparHtml(serie.generos[0])}</h3>
        <div class="grid-relacionadas">
          ${relacionadas.map(crearTarjetaHtml).join("")}
        </div>
      </section>
    `
    : "";

  vistaDetalle.innerHTML = `
    <section class="detalle-hero">
      <div class="contenedor detalle-hero-grid">
        <div class="detalle-poster">
          ${crearHtmlPoster(serie, false)}
        </div>
        <div>
          <button type="button" class="btn-volver" id="btn-volver-catalogo">← Volver a series</button>
          <div>
            <span class="eyebrow">RESEÑA DE SERIE</span>
            <h1 class="detalle-titulo">${escaparHtml(serie.titulo)}</h1>
            <p class="detalle-tagline">“${escaparHtml(serie.tagline)}”</p>
            <div class="detalle-meta-linea">
              <span>${serie.anio}</span>
              <span>·</span>
              <span>${textoTemporadas(serie.temporadas)}</span>
              <span>·</span>
              <span>${serie.episodios} episodios</span>
              <span>·</span>
              <span>${escaparHtml(serie.generos.join(" · "))}</span>
              <span class="nota-pill-grande"><span class="estrella">★</span> ${serie.calificacion.toFixed(1)} / 10</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div class="contenedor">
      <div class="detalle-cuerpo">
        <div class="resena-bloque">
          <span class="eyebrow">LA MIRADA CINECLUB</span>
          <h2>${escaparHtml(serie.titularResena)}</h2>

          <h3 class="resena-subtitulo">Sinopsis</h3>
          <p class="resena-texto">${escaparHtml(serie.sinopsis)}</p>

          <h3 class="resena-subtitulo">Por qué le dimos ${serie.calificacion.toFixed(1)} / 10</h3>
          ${parrafosHtml}

          <div class="caja-veredicto">
            <span class="veredicto-label"><span class="estrella">★</span> Veredicto</span>
            <p class="veredicto-frase">${escaparHtml(serie.veredicto)}</p>
          </div>

          <div class="donde-ver-bloque">
            <h3 class="resena-subtitulo">Dónde verla</h3>
            <div class="plataformas-lista">${plataformasHtml}</div>
          </div>
        </div>

        <aside class="ficha-rapida" aria-label="Ficha rápida de la serie">
          <h2 class="ficha-titulo">Ficha rápida</h2>
          <ul class="ficha-lista">
            <li>
              <span class="ficha-clave">Formato</span>
              <span class="ficha-valor">Serie</span>
            </li>
            <li>
              <span class="ficha-clave">Creación</span>
              <span class="ficha-valor">${escaparHtml(serie.creador)}</span>
            </li>
            <li>
              <span class="ficha-clave">Estreno</span>
              <span class="ficha-valor">${serie.anio}</span>
            </li>
            <li>
              <span class="ficha-clave">Temporadas</span>
              <span class="ficha-valor">${textoTemporadasLargo(serie.temporadas)}</span>
            </li>
            <li>
              <span class="ficha-clave">Episodios</span>
              <span class="ficha-valor">${serie.episodios}</span>
            </li>
            <li>
              <span class="ficha-clave">Género principal</span>
              <span class="ficha-valor">${escaparHtml(serie.generos[0])}</span>
            </li>
            <li>
              <span class="ficha-clave">Nota</span>
              <span class="ficha-valor ficha-nota">${serie.calificacion.toFixed(1)} / 10</span>
            </li>
          </ul>
        </aside>
      </div>

      ${relacionadasHtml}
    </div>
  `;

  vistaCatalogo.classList.add("oculto");
  vistaDetalle.classList.remove("oculto");
  document.title = `${serie.titulo} | Series | CineClub`;
  window.scrollTo({ top: 0, behavior: "smooth" });

  document.getElementById("btn-volver-catalogo").addEventListener("click", () => {
    mostrarCatalogo(true);
  });
}

function mostrarCatalogo(limpiarHash = true) {
  vistaDetalle.classList.add("oculto");
  vistaCatalogo.classList.remove("oculto");
  document.title = "Series | CineClub";
  if (limpiarHash && window.location.hash) {
    history.pushState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Eventos ----------
filtrosGeneroEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip-genero");
  if (!btn) return;
  estado.genero = btn.dataset.genero;
  renderFiltrosGenero();
  renderCatalogo();
});

buscadorEl.addEventListener("input", (e) => {
  estado.busqueda = e.target.value;
  renderCatalogo();
});

filtroPlataformaEl.addEventListener("change", (e) => {
  estado.plataforma = e.target.value;
  renderCatalogo();
});

ordenSeriesEl.addEventListener("change", (e) => {
  estado.orden = e.target.value;
  renderCatalogo();
});

function limpiarFiltros() {
  estado.genero = "Todos";
  estado.plataforma = "Todas";
  estado.busqueda = "";
  estado.orden = "nota-desc";
  buscadorEl.value = "";
  filtroPlataformaEl.value = "Todas";
  ordenSeriesEl.value = "nota-desc";
  renderFiltrosGenero();
  renderCatalogo();
}

btnLimpiarEl.addEventListener("click", limpiarFiltros);
btnResetVacioEl.addEventListener("click", limpiarFiltros);

// Delegación de clics y teclado en tarjetas (tanto catálogo como relacionadas)
function manejarSeleccionTarjeta(e) {
  const tarjeta = e.target.closest(".tarjeta-serie");
  if (!tarjeta) return;
  mostrarDetalle(tarjeta.dataset.id, true);
}

gridSeries.addEventListener("click", manejarSeleccionTarjeta);
vistaDetalle.addEventListener("click", manejarSeleccionTarjeta);

document.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  const tarjeta = document.activeElement?.closest?.(".tarjeta-serie");
  if (!tarjeta) return;
  e.preventDefault();
  mostrarDetalle(tarjeta.dataset.id, true);
});

// Navegación con botones Atrás / Adelante del navegador
window.addEventListener("hashchange", () => {
  const id = window.location.hash.replace("#", "").trim();
  if (id) {
    mostrarDetalle(id, false);
  } else {
    mostrarCatalogo(false);
  }
});

// Menú móvil
const menuToggle = document.getElementById("menu-toggle");
const menuPrincipal = document.getElementById("menu-principal");
if (menuToggle && menuPrincipal) {
  menuToggle.addEventListener("click", () => {
    const abierto = menuPrincipal.classList.toggle("abierto");
    menuToggle.setAttribute("aria-expanded", String(abierto));
  });
}

// ---------- Inicialización ----------
function iniciar() {
  const promedio =
    SERIES.reduce((acc, s) => acc + s.calificacion, 0) / SERIES.length;
  statTotalEl.textContent = String(SERIES.length);
  statPromedioEl.textContent = promedio.toFixed(1);

  renderFiltrosGenero();
  renderCatalogo();

  const hashInicial = window.location.hash.replace("#", "").trim();
  if (hashInicial) {
    mostrarDetalle(hashInicial, false);
  }
}

iniciar();
