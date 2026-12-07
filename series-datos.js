// Datos de las 50 series de CineClub (responsable: Gian, rama: gian-series)
// Valoraciones: promedio de IMDb (/10) y SensaCine (/5 x 2). Imagenes cargadas con TVMaze.
const SERIES = [
    {
        "id":  "breaking-bad",
        "titulo":  "Breaking Bad",
        "tagline":  "Nadie cruza la línea de golpe; se cruza una decisión a la vez.",
        "anio":  2008,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  9.4,
        "sinopsis":  "Walter White, un profesor de química de secundaria diagnosticado con cáncer terminal, se asocia con un exalumno para fabricar y vender metanfetamina con el fin de asegurar el futuro económico de su familia.",
        "justificacion":  "Breaking Bad construye su tensión sin recurrir a atajos: cada consecuencia nace de una decisión previa de Walter White y de su ego cada vez más difícil de contener. La química entre Bryan Cranston y Aaron Paul sostiene el corazón emocional incluso en los momentos más oscuros. Además del guion milimétrico, su puesta en escena en el desierto de Albuquerque, el uso del color y un cierre que no deja cabos sueltos la convierten en el estándar contra el que todavía se mide el drama moderno.",
        "veredicto":  "Una obra maestra de progresión dramática que sube el nivel temporada tras temporada hasta un final impecable.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Apple TV",
                                "modalidad":  "Alquiler / Compra"
                            }
                        ],
        "temporadas":  5,
        "episodios":  62,
        "creador":  "Vince Gilligan",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/547904.jpg",
        "trailer":  "2gTC4uWP3_Y",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012681.jpg",
                            "titulo":  "T1 · Ep. 1: Pilot"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012682.jpg",
                            "titulo":  "T1 · Ep. 2: Cat\u0027s in the Bag..."
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012683.jpg",
                            "titulo":  "T1 · Ep. 3: ...and the Bag\u0027s in the River"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012684.jpg",
                            "titulo":  "T1 · Ep. 4: Cancer Man"
                        }
                    ],
        "imdb":  9.5,
        "sensacine":  4.6
    },
    {
        "id":  "better-call-saul",
        "titulo":  "Better Call Saul",
        "tagline":  "Antes de Saul Goodman hubo un hombre que solo quería que lo tomaran en serio.",
        "anio":  2015,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  9.0,
        "sinopsis":  "Seis años antes de conocer a Walter White, el abogado de poca monta Jimmy McGill lucha por abrirse camino mientras enfrenta la desconfianza de su hermano y las tentaciones del mundo criminal.",
        "justificacion":  "Lo que parecía un derivado ligero termina siendo un estudio de personaje todavía más sutil que su predecesora. Bob Odenkirk y Rhea Seehorn entregan interpretaciones memorables que convierten disputas legales cotidianas en duelos cargados de tensión. Cada plano está pensado con una elegancia visual poco común en televisión, demostrando que no hace falta acción constante cuando el conflicto humano es tan sólido.",
        "veredicto":  "Una precuela extraordinaria que brilla con identidad propia y entrega una de las mejores parejas dramáticas de la pantalla.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  63,
        "creador":  "Vince Gilligan y Peter Gould",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/501/1253515.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/118/297100.jpg",
        "trailer":  "HN4oydykJFc",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/998482.jpg",
                            "titulo":  "T1 · Ep. 1: Uno"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/998483.jpg",
                            "titulo":  "T1 · Ep. 2: Mijo"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/998484.jpg",
                            "titulo":  "T1 · Ep. 3: Nacho"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/998485.jpg",
                            "titulo":  "T1 · Ep. 4: Hero"
                        }
                    ],
        "imdb":  9.0,
        "sensacine":  4.5
    },
    {
        "id":  "the-sopranos",
        "titulo":  "The Sopranos",
        "tagline":  "Dirigir una familia criminal es difícil; sobrevivir a la propia, todavía más.",
        "anio":  1999,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  9.2,
        "sinopsis":  "Tony Soprano, jefe de la mafia de Nueva Jersey, intenta equilibrar las exigencias de su organización delictiva con los problemas domésticos mientras acude en secreto a sesiones de terapia tras sufrir ataques de pánico.",
        "justificacion":  "The Sopranos rompió las reglas al poner un antihéroe contradictorio en el centro de la historia y mirarlo sin romantizar sus actos. James Gandolfini logra que Tony sea temible, carismático y patético en una misma escena. Su mezcla de humor ácido, crítica social y análisis psicológico mantiene intacta su fuerza más de dos décadas después de su estreno.",
        "veredicto":  "Un retrato monumental del poder, la culpa y la vida cotidiana que redefinió para siempre lo que puede ser una serie.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  86,
        "creador":  "David Chase",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/4/11341.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/194/486526.jpg",
        "trailer":  "eQQGQa3lTGs",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/201/504282.jpg",
                            "titulo":  "T1 · Ep. 1: Pilot"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/201/504283.jpg",
                            "titulo":  "T1 · Ep. 2: 46 Long"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/201/504284.jpg",
                            "titulo":  "T1 · Ep. 3: Denial, Anger, Acceptance"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/201/504285.jpg",
                            "titulo":  "T1 · Ep. 4: Meadowlands"
                        }
                    ],
        "imdb":  9.2,
        "sensacine":  4.6
    },
    {
        "id":  "the-wire",
        "titulo":  "The Wire",
        "tagline":  "Todas las piezas importan cuando miras la ciudad completa.",
        "anio":  2002,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  9.3,
        "sinopsis":  "A través de escuchas policiales en Baltimore, la serie retrata cómo el narcotráfico, la policía, los puertos, la política, las escuelas y la prensa forman un mismo engranaje roto.",
        "justificacion":  "The Wire no busca explicar todo en el primer episodio; exige atención y la recompensa con el retrato más honesto y complejo que se ha filmado sobre las instituciones modernas. Ningún personaje es una caricatura. Cada temporada abre una capa distinta de Baltimore sin perder el hilo de las anteriores, logrando una sensación de realismo que muy pocas ficciones han alcanzado.",
        "veredicto":  "Exigente al principio, inolvidable al final: televisión con la ambición y profundidad de la gran literatura.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  5,
        "episodios":  60,
        "creador":  "David Simon",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/504/1260189.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/220/550796.jpg",
        "trailer":  "lUeOCo0HeJo",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/94/236937.jpg",
                            "titulo":  "T1 · Ep. 1: The Target"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/94/236928.jpg",
                            "titulo":  "T1 · Ep. 2: The Detail"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/94/236930.jpg",
                            "titulo":  "T1 · Ep. 3: The Buys"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/25/63545.jpg",
                            "titulo":  "T1 · Ep. 4: Old Cases"
                        }
                    ],
        "imdb":  9.3,
        "sensacine":  4.6
    },
    {
        "id":  "chernobyl",
        "titulo":  "Chernobyl",
        "tagline":  "¿Cuál es el costo de las mentiras?",
        "anio":  2019,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  9.3,
        "sinopsis":  "Miniserie que reconstruye la explosión del reactor nuclear de Chernóbil en abril de 1986 y la carrera contrarreloj de científicos, bomberos y trabajadores para contener una catástrofe sin precedentes.",
        "justificacion":  "En apenas cinco episodios, Chernobyl logra generar más angustia que la mayoría de las producciones de terror. El sonido del dosímetro, la fotografía fría y la sobriedad del reparto convierten los datos técnicos en puro suspenso. Más allá del desastre físico, su verdadero golpe está en mostrar cómo el miedo institucional y el encubrimiento multiplican la tragedia humana.",
        "veredicto":  "Cinco horas magistrales, sobrias y demoledoras en las que no sobra ni un solo minuto.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  5,
        "creador":  "Craig Mazin",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/193/482599.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/183/458073.jpg",
        "trailer":  "s9APLXM9Ei8",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/194/485593.jpg",
                            "titulo":  "T1 · Ep. 1: 1:23:45"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/195/487666.jpg",
                            "titulo":  "T1 · Ep. 2: Please Remain Calm"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/196/491554.jpg",
                            "titulo":  "T1 · Ep. 3: Open Wide, O Earth"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/197/492747.jpg",
                            "titulo":  "T1 · Ep. 4: The Happiness of All Mankind"
                        }
                    ],
        "imdb":  9.3,
        "sensacine":  4.6
    },
    {
        "id":  "succession",
        "titulo":  "Succession",
        "tagline":  "El dinero compra todo, menos la aprobación de un padre.",
        "anio":  2018,
        "generos":  [
                        "Drama",
                        "Comedia"
                    ],
        "nota":  8.8,
        "sinopsis":  "Cuando el envejecido magnate mediático Logan Roy comienza a perder control sobre su imperio Waystar Royco, sus cuatro hijos desatan una guerra despiadada por heredar el trono corporativo.",
        "justificacion":  "Succession brilla por un guion verbalmente eléctrico y una cámara en mano que sigue a los personajes como si fuera un documental incómodo. Resulta fascinante ver a personas tan privilegiadas mostrarse tan frágiles. Su balance entre comedia mordaz y tragedia familiar, sumado a la partitura de Nicholas Britell, la mantiene adictiva de principio a fin.",
        "veredicto":  "Sátira brutal y drama shakesperiano envueltos en los mejores diálogos de los últimos años.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  4,
        "episodios":  39,
        "creador":  "Jesse Armstrong",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/453/1134275.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/547657.jpg",
        "trailer":  "ZO-XX1UpsqY",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/157/394168.jpg",
                            "titulo":  "T1 · Ep. 1: Celebration"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/158/395868.jpg",
                            "titulo":  "T1 · Ep. 2: Sh*t Show at the F**k Factory"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/158/397206.jpg",
                            "titulo":  "T1 · Ep. 3: Lifeboats"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/159/398579.jpg",
                            "titulo":  "T1 · Ep. 4: Sad Sack Wasp Trap"
                        }
                    ],
        "imdb":  8.8,
        "sensacine":  4.4
    },
    {
        "id":  "the-bear",
        "titulo":  "The Bear",
        "tagline":  "Cada segundo cuenta cuando intentas reconstruir tu vida entre fogones.",
        "anio":  2022,
        "generos":  [
                        "Drama",
                        "Comedia"
                    ],
        "nota":  8.6,
        "sinopsis":  "Carmy Berzatto, un joven chef formado en la alta cocina, regresa a Chicago para hacerse cargo de la caótica sandwichería familiar tras una pérdida personal y transformar tanto el local como a su equipo.",
        "justificacion":  "El montaje frenético de The Bear transmite el estrés real de una cocina al borde del colapso, pero sabe frenar en el momento justo para regalar episodios íntimos sobre el duelo, el oficio y la vocación. Aunque sus temporadas más recientes son algo más desiguales en ritmo, el nivel actoral del elenco —con Jeremy Allen White, Ayo Edebiri y Ebon Moss-Bachrach— mantiene el estándar muy alto.",
        "veredicto":  "Intensa, humana y visualmente vibrante: una carta de amor al oficio y al trabajo en equipo.",
        "plataformas":  [
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  4,
        "episodios":  38,
        "creador":  "Christopher Storer",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/629/1574642.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/413/1034281.jpg",
        "trailer":  "gBmkI4jlaIo",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/413/1034362.jpg",
                            "titulo":  "T1 · Ep. 1: System"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/465/1164943.jpg",
                            "titulo":  "T1 · Ep. 2: Hands"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/465/1164944.jpg",
                            "titulo":  "T1 · Ep. 3: Brigade"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/465/1164945.jpg",
                            "titulo":  "T1 · Ep. 4: Dogs"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.3
    },
    {
        "id":  "peaky-blinders",
        "titulo":  "Peaky Blinders",
        "tagline":  "Por orden de los Peaky Blinders, Birmingham tiene dueño.",
        "anio":  2013,
        "generos":  [
                        "Drama",
                        "Acción"
                    ],
        "nota":  8.9,
        "sinopsis":  "En la Birmingham industrial posterior a la Primera Guerra Mundial, el ambicioso Tommy Shelby lidera una banda criminal familiar dispuesta a escalar hasta las más altas esferas del poder británico.",
        "justificacion":  "Cillian Murphy construye en Tommy Shelby a un estratega marcado por el trauma de la guerra cuya calma resulta más amenazante que cualquier grito. La fotografía entre humo industrial y su banda sonora anacrónica le dan una identidad inconfundible. Aunque algunas tramas políticas de temporadas intermedias se estiran más de la cuenta, su carisma visual y sus grandes enfrentamientos la mantienen siempre entretenida.",
        "veredicto":  "Elegante, intensa y llena de actitud, apoyada en un personaje central absolutamente icónico.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  36,
        "creador":  "Steven Knight",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/48/122213.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/90/226570.jpg",
        "trailer":  "Ruyl8_PT_y8",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/999232.jpg",
                            "titulo":  "T1 · Ep. 1: Episode 1"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/999233.jpg",
                            "titulo":  "T1 · Ep. 2: Episode 2"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/999234.jpg",
                            "titulo":  "T1 · Ep. 3: Episode 3"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/399/999235.jpg",
                            "titulo":  "T1 · Ep. 4: Episode 4"
                        }
                    ],
        "imdb":  8.8,
        "sensacine":  4.5
    },
    {
        "id":  "gambito-de-dama",
        "titulo":  "Gambito de dama",
        "tagline":  "El tablero de sesenta y cuatro casillas es el único lugar que controla.",
        "anio":  2020,
        "generos":  [
                        "Drama"
                    ],
        "nota":  8.7,
        "sinopsis":  "En la década de los cincuenta, la huérfana Beth Harmon descubre un talento prodigioso para el ajedrez y emprende un ascenso meteórico hacia la cima mundial mientras combate sus propias adicciones.",
        "justificacion":  "No hace falta saber jugar ajedrez para vibrar con Gambito de dama: la dirección ágil, la estética impecable de época y el magnetismo de Anya Taylor-Joy convierten cada partida en un duelo fascinante. En siete episodios redondos entrega un arco de superación satisfactorio, elegante y sin relleno.",
        "veredicto":  "Adictiva, estilosa y brillante: una miniserie prácticamente perfecta para ver en un fin de semana.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  7,
        "creador":  "Scott Frank y Allan Scott",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/510/1275203.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/279/698833.jpg",
        "trailer":  "-BBgzgNgzeQ",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/279/698826.jpg",
                            "titulo":  "T1 · Ep. 1: Openings"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/279/698827.jpg",
                            "titulo":  "T1 · Ep. 2: Exchanges"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/279/698828.jpg",
                            "titulo":  "T1 · Ep. 3: Doubled Pawns"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/279/698829.jpg",
                            "titulo":  "T1 · Ep. 4: Middle Game"
                        }
                    ],
        "imdb":  8.5,
        "sensacine":  4.4
    },
    {
        "id":  "el-pinguino",
        "titulo":  "El Pingüino",
        "tagline":  "Gotham pertenece a quien esté dispuesto a ensuciarse las manos.",
        "anio":  2024,
        "generos":  [
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  8.6,
        "sinopsis":  "Tras los acontecimientos de The Batman, el subestimado gánster Oz Cobb aprovecha el vacío de poder en los bajos fondos de Gotham para abrirse paso a base de engaños, alianzas y violencia.",
        "justificacion":  "El Pingüino funciona como un drama mafioso clásico sin depender de apariciones de superhéroes. Colin Farrell desaparece bajo la caracterización y Cristin Milioti se roba cada escena como Sofia Falcone. Oscura, callejera y con un guion sin concesiones, retrata la ambición desmedida con un final que deja huella.",
        "veredicto":  "Un drama criminal crudo y absorbente que demuestra la fuerza de contar historias a ras de calle.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  8,
        "creador":  "Lauren LeFranc",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1340329.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/535/1339909.jpg",
        "trailer":  "sfJG6IiA_s8",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/535/1339913.jpg",
                            "titulo":  "T1 · Ep. 1: After Hours"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1342263.jpg",
                            "titulo":  "T1 · Ep. 2: Inside Man"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/538/1345312.jpg",
                            "titulo":  "T1 · Ep. 3: Bliss"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/539/1347593.jpg",
                            "titulo":  "T1 · Ep. 4: Cent\u0027Anni"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.3
    },
    {
        "id":  "dark",
        "titulo":  "Dark",
        "tagline":  "La pregunta no es dónde ni quién, sino cuándo.",
        "anio":  2017,
        "generos":  [
                        "Ciencia ficción",
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.8,
        "sinopsis":  "La desaparición de dos niños en el pequeño pueblo alemán de Winden destapa una red de secretos familiares que atraviesa varias generaciones y desafía las leyes del tiempo.",
        "justificacion":  "Dark logra algo rarísimo en la ciencia ficción: plantear un misterio descomunal y cerrarlo de forma coherente en tres temporadas planificadas desde el inicio. Su casting entre distintas épocas es sencillamente asombroso. La atmósfera lluviosa, la música hipnótica y el peso emocional de sus paradojas recompensan con creces la concentración que exige seguir sus árboles genealógicos.",
        "veredicto":  "Una de las obras de ciencia ficción más inteligentes y mejor cerradas de la era del streaming.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  26,
        "creador":  "Baran bo Odar y Jantje Friese",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/504/1262352.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/547866.jpg",
        "trailer":  "rrwycJ08PSA",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/408/1020106.jpg",
                            "titulo":  "T1 · Ep. 1: Geheimnisse"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/408/1020107.jpg",
                            "titulo":  "T1 · Ep. 2: Lügen"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/408/1020108.jpg",
                            "titulo":  "T1 · Ep. 3: Gestern und Heute"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/408/1020109.jpg",
                            "titulo":  "T1 · Ep. 4: Doppelleben"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "severance",
        "titulo":  "Severance",
        "tagline":  "El equilibrio perfecto entre vida y trabajo tiene un precio inquietante.",
        "anio":  2022,
        "generos":  [
                        "Ciencia ficción",
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.8,
        "sinopsis":  "Los empleados de la corporación Lumon aceptan someterse a un procedimiento quirúrgico que separa por completo sus recuerdos laborales de su vida personal, hasta que empiezan a cuestionar qué hacen realmente allí.",
        "justificacion":  "Severance toma una premisa de ciencia ficción sencilla y la exprime con enorme ingenio visual y narrativo. Los pasillos blancos infinitos de Lumon se sienten tan hipnóticos como claustrofóbicos. Su ritmo contenido prepara clímax demoledores y plantea preguntas genuinamente perturbadoras sobre identidad, consentimiento y cultura corporativa.",
        "veredicto":  "Original, elegante y adictiva: el thriller de ciencia ficción más estimulante de la actualidad.",
        "plataformas":  [
                            {
                                "nombre":  "Apple TV+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  19,
        "creador":  "Dan Erickson",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/548/1371406.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/384/960581.jpg",
        "trailer":  "xEQP4VVuyrY",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/396/991497.jpg",
                            "titulo":  "T1 · Ep. 1: Good News About Hell"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/396/991498.jpg",
                            "titulo":  "T1 · Ep. 2: Half Loop"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/396/991499.jpg",
                            "titulo":  "T1 · Ep. 3: In Perpetuity"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/398/996068.jpg",
                            "titulo":  "T1 · Ep. 4: The You You Are"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "stranger-things",
        "titulo":  "Stranger Things",
        "tagline":  "Bajo un pueblo tranquilo se esconde un mundo al revés.",
        "anio":  2016,
        "generos":  [
                        "Ciencia ficción",
                        "Terror / Horror",
                        "Aventura"
                    ],
        "nota":  8.9,
        "sinopsis":  "En la década de los ochenta, la desaparición de un niño en Hawkins lleva a sus amigos y familia a descubrir experimentos gubernamentales secretos y una dimensión paralela poblada por criaturas letales.",
        "justificacion":  "Más allá de sus guiños al cine de los ochenta y su excelente banda sonora de sintetizadores, Stranger Things funciona porque el grupo de protagonistas tiene una química entrañable que hace que te importe lo que les pase. A medida que creció en escala y duración de episodios perdió parte de la sencillez de su primera temporada, pero sigue entregando espectáculo de primer nivel.",
        "veredicto":  "Un fenómeno pop tremendamente entretenido que mezcla misterio, amistad y monstruos con gran oficio.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  5,
        "episodios":  42,
        "creador":  "Matt y Ross Duffer",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/595/1489169.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/70/175852.jpg",
        "trailer":  "b9EkMc79ZSU",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/855786.jpg",
                            "titulo":  "T1 · Ep. 1: Chapter One: The Vanishing of Will Byers"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/855787.jpg",
                            "titulo":  "T1 · Ep. 2: Chapter Two: The Weirdo on Maple Street"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/855788.jpg",
                            "titulo":  "T1 · Ep. 3: Chapter Three: Holly, Jolly"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/855789.jpg",
                            "titulo":  "T1 · Ep. 4: Chapter Four: The Body"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.5
    },
    {
        "id":  "black-mirror",
        "titulo":  "Black Mirror",
        "tagline":  "El futuro cercano se refleja en cada pantalla apagada.",
        "anio":  2011,
        "generos":  [
                        "Ciencia ficción",
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.7,
        "sinopsis":  "Antología de historias independientes que exploran el lado más oscuro, irónico y humano de nuestra relación con la tecnología, las redes sociales y la inteligencia artificial.",
        "justificacion":  "Al ser antológica, Black Mirror te permite ver episodios sueltos sin compromiso y encontrarte joyas tan distintas como San Junipero, White Christmas o Nosedive. No todos los capítulos alcanzan el mismo nivel de impacto, pero cuando acierta consigue reflexiones incisivas que envejecen con una precisión casi profética.",
        "veredicto":  "Irregular como toda antología, pero imprescindible por sus episodios brillantes e inquietantes.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  7,
        "episodios":  33,
        "creador":  "Charlie Brooker",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/564/1411764.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/202/505185.jpg",
        "trailer":  "di6emt8_ie8",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1008339.jpg",
                            "titulo":  "T1 · Ep. 1: The National Anthem"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1008340.jpg",
                            "titulo":  "T1 · Ep. 2: Fifteen Million Merits"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1008341.jpg",
                            "titulo":  "T1 · Ep. 3: The Entire History of You"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.3
    },
    {
        "id":  "andor",
        "titulo":  "Andor",
        "tagline":  "Las rebeliones no nacen de héroes elegidos, sino de gente común.",
        "anio":  2022,
        "generos":  [
                        "Ciencia ficción",
                        "Acción",
                        "Drama"
                    ],
        "nota":  8.6,
        "sinopsis":  "Cinco años antes de Rogue One, el cínico buscavidas Cassian Andor se ve arrastrado a una red clandestina que intenta encender la chispa de la rebelión frente al creciente autoritarismo del Imperio.",
        "justificacion":  "Andor prescinde de los guiños fáciles para construir un drama de espionaje tenso, con escenarios tangibles, vestuario soberbio y discursos que ponen la piel de gallina. Su estructura en arcos de tres episodios le da el pulso de varias películas de gran presupuesto, haciendo que el Imperio vuelva a sentirse genuinamente amenazador.",
        "veredicto":  "La propuesta más madura, valiente y mejor escrita que ha salido del universo Star Wars.",
        "plataformas":  [
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  24,
        "creador":  "Tony Gilroy",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/564/1411766.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/412/1030743.jpg",
        "trailer":  "cKOegEuCcfw",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/427/1068018.jpg",
                            "titulo":  "T1 · Ep. 1: Kassa"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/427/1068019.jpg",
                            "titulo":  "T1 · Ep. 2: That Would Be Me"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/427/1068020.jpg",
                            "titulo":  "T1 · Ep. 3: Reckoning"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/427/1068021.jpg",
                            "titulo":  "T1 · Ep. 4: Aldhani"
                        }
                    ],
        "imdb":  8.5,
        "sensacine":  4.3
    },
    {
        "id":  "the-expanse",
        "titulo":  "The Expanse",
        "tagline":  "El espacio no nos hizo mejores; solo nos dio un tablero más grande.",
        "anio":  2015,
        "generos":  [
                        "Ciencia ficción",
                        "Aventura",
                        "Drama"
                    ],
        "nota":  8.5,
        "sinopsis":  "Doscientos años en el futuro, con la humanidad dividida entre la Tierra, Marte y el Cinturón de Asteroides, una tripulación improvisada descubre una conspiración que amenaza con desatar una guerra interplanetaria.",
        "justificacion":  "The Expanse respeta la física espacial como pocas series —gravedad, comunicaciones con retraso, batallas realistas— mientras construye un mundo político creíble y fascinante. Superados sus primeros episodios introductorios, la tripulación de la Rocinante y la política de Chrisjen Avasarala te atrapan en una ópera espacial de primer nivel.",
        "veredicto":  "Imprescindible para fans del espacio: ambiciosa, inteligente y con batallas visuales espectaculares.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  62,
        "creador":  "Mark Fergus y Hawk Ostby",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/445/1114081.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/83/208782.jpg",
        "trailer":  "M0QwBp_da28",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/108/270390.jpg",
                            "titulo":  "T1 · Ep. 1: Dulcinea"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/108/270402.jpg",
                            "titulo":  "T1 · Ep. 2: The Big Empty"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/35/87631.jpg",
                            "titulo":  "T1 · Ep. 3: Remember the Cant"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/35/87659.jpg",
                            "titulo":  "T1 · Ep. 4: CQB"
                        }
                    ],
        "imdb":  8.5,
        "sensacine":  4.2
    },
    {
        "id":  "fallout",
        "titulo":  "Fallout",
        "tagline":  "El fin del mundo nunca tuvo una sonrisa tan optimista.",
        "anio":  2024,
        "generos":  [
                        "Ciencia ficción",
                        "Aventura",
                        "Acción"
                    ],
        "nota":  8.4,
        "sinopsis":  "Doscientos años después del apocalipsis nuclear, una ingenua habitante de un refugio subterráneo sale a la superficie radiactiva para rescatar a su padre y descubre un yermo tan absurdo como despiadado.",
        "justificacion":  "Fallout entiende a la perfección el tono del videojuego sin exigir que lo hayas jugado: combina estética retro de los cincuenta, violencia exagerada y un misterio corporativo muy bien dosificado. Ella Purnell y Walton Goggins forman un contraste brillante entre inocencia y cinismo que sostiene los ocho episodios sin perder impulso.",
        "veredicto":  "Divertida, imaginativa y sorprendentemente bien producida: una de las mejores adaptaciones recientes.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  8,
        "creador":  "Geneva Robertson-Dworet y Graham Wagner",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/599/1499142.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/514/1285808.jpg",
        "trailer":  "0kQ8i2FpRDk",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/513/1283686.jpg",
                            "titulo":  "T1 · Ep. 1: The End"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/513/1283687.jpg",
                            "titulo":  "T1 · Ep. 2: The Target"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/513/1283688.jpg",
                            "titulo":  "T1 · Ep. 3: The Head"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/513/1283693.jpg",
                            "titulo":  "T1 · Ep. 4: The Ghouls"
                        }
                    ],
        "imdb":  8.3,
        "sensacine":  4.2
    },
    {
        "id":  "game-of-thrones",
        "titulo":  "Game of Thrones",
        "tagline":  "Cuando juegas el juego de tronos, ganas o mueres.",
        "anio":  2011,
        "generos":  [
                        "Fantasía",
                        "Drama",
                        "Aventura"
                    ],
        "nota":  9.2,
        "sinopsis":  "Varias casas nobles compiten por el Trono de Hierro de los Siete Reinos mientras antiguas fuerzas sobrenaturales despiertan más allá del Muro helado del Norte.",
        "justificacion":  "Durante sus primeras seis temporadas, Game of Thrones entregó la mejor intriga política fantástica jamás filmada, con diálogos memorables, personajes grises y giros que marcaron a toda una generación. Aunque su última temporada se sintió apresurada y redujo la puntuación final, el peso de sus mejores episodios y su ambición técnica siguen siendo históricos.",
        "veredicto":  "A pesar de un cierre polémico, su viaje sigue siendo uno de los grandes hitos de la fantasía audiovisual.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  8,
        "episodios":  73,
        "creador":  "David Benioff y D. B. Weiss",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/498/1245274.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/213/533549.jpg",
        "trailer":  "bjqEWgDVPe0",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/478/1195111.jpg",
                            "titulo":  "T1 · Ep. 1: Winter is Coming"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/478/1195110.jpg",
                            "titulo":  "T1 · Ep. 2: The Kingsroad"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/478/1195109.jpg",
                            "titulo":  "T1 · Ep. 3: Lord Snow"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/478/1195107.jpg",
                            "titulo":  "T1 · Ep. 4: Cripples, Bastards, and Broken Things"
                        }
                    ],
        "imdb":  9.2,
        "sensacine":  4.6
    },
    {
        "id":  "house-of-the-dragon",
        "titulo":  "House of the Dragon",
        "tagline":  "Lo único que puede derribar a la Casa Targaryen es ella misma.",
        "anio":  2022,
        "generos":  [
                        "Fantasía",
                        "Drama",
                        "Acción"
                    ],
        "nota":  8.4,
        "sinopsis":  "Doscientos años antes de Game of Thrones, una disputa sucesoria en el seno de la familia Targaryen divide a los Siete Reinos y desata una guerra civil con dragones.",
        "justificacion":  "House of the Dragon apuesta por un conflicto más concentrado e íntimo, centrado en la fractura de una amistad y en las ambiciones de una dinastía que se cree intocable. Los dragones lucen imponentes y con personalidad propia. La segunda temporada se toma su tiempo preparando el tablero bélico, pero su diseño de producción y actuaciones principales sostienen muy bien el drama.",
        "veredicto":  "Un regreso sólido a Poniente con foco en la tragedia familiar y la tensión política.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  18,
        "creador":  "Ryan Condal y George R. R. Martin",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/627/1568449.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/218/547436.jpg",
        "trailer":  "DotnJ7tTA34",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/419/1048768.jpg",
                            "titulo":  "T1 · Ep. 1: The Heirs of the Dragon"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/420/1050933.jpg",
                            "titulo":  "T1 · Ep. 2: The Rogue Prince"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/421/1053005.jpg",
                            "titulo":  "T1 · Ep. 3: Second of His Name"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/421/1054698.jpg",
                            "titulo":  "T1 · Ep. 4: King of the Narrow Sea"
                        }
                    ],
        "imdb":  8.4,
        "sensacine":  4.2
    },
    {
        "id":  "the-sandman",
        "titulo":  "The Sandman",
        "tagline":  "Sin sueños, la humanidad pierde su brújula.",
        "anio":  2022,
        "generos":  [
                        "Fantasía",
                        "Drama"
                    ],
        "nota":  7.9,
        "sinopsis":  "Tras pasar un siglo cautivo por un ocultista, Morfeo —el Rey de los Sueños— debe recuperar sus artefactos de poder y reconstruir el Reino del Sueño antes de que la realidad se desmorone.",
        "justificacion":  "The Sandman se atreve a cambiar de tono entre episodios: pasa de la fantasía mítica al terror íntimo y luego a relatos filosóficos sobre la muerte y la inmortalidad, siempre con una estética cuidada. Tom Sturridge encarna con acierto la solemnidad de Sueño, regalando capítulos inolvidables como el encuentro con su hermana Muerte.",
        "veredicto":  "Una fantasía poética y distinta a lo habitual, ideal para quienes buscan relatos llenos de simbolismo.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  23,
        "creador":  "Neil Gaiman, David S. Goyer y Allan Heinberg",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/423/1059631.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/412/1030254.jpg",
        "trailer":  "Z6pdYkqeT7A",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/418/1045098.jpg",
                            "titulo":  "T1 · Ep. 1: Chapter 1: Sleep of the Just"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/418/1045099.jpg",
                            "titulo":  "T1 · Ep. 2: Chapter 2: Imperfect Hosts"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/418/1045100.jpg",
                            "titulo":  "T1 · Ep. 3: Chapter 3: Dream a Little Dream of Me"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/418/1045101.jpg",
                            "titulo":  "T1 · Ep. 4: Chapter 4: A Hope in Hell"
                        }
                    ],
        "imdb":  7.7,
        "sensacine":  4.0
    },
    {
        "id":  "shadow-and-bone",
        "titulo":  "Sombra y hueso",
        "tagline":  "Para cruzar la oscuridad hace falta una luz que nadie esperaba.",
        "anio":  2021,
        "generos":  [
                        "Fantasía",
                        "Aventura",
                        "Romance"
                    ],
        "nota":  7.6,
        "sinopsis":  "En un mundo dividido por una peligrosa franja de oscuridad perpetua, una joven cartógrafa descubre que posee un poder solar extraordinario que podría unir a su nación o convertirla en un peón político.",
        "justificacion":  "Sombra y hueso construye un mundo fantástico con estética imperial muy atractiva, donde los trajes, la magia elemental y las intrigas de los Cuervos de Ketterdam le dan ritmo constante. Su segunda temporada acelera demasiado la trama de los libros, pero sigue siendo una aventura fantástica ágil y entretenida.",
        "veredicto":  "Fantasía juvenil con gran diseño artístico y personajes secundarios que se roban el espectáculo.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  16,
        "creador":  "Eric Heisserer",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/447/1118982.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/294/736659.jpg",
        "trailer":  "b1WHQTbJ7vE",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/310/775383.jpg",
                            "titulo":  "T1 · Ep. 1: A Searing Burst of Light"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/310/775384.jpg",
                            "titulo":  "T1 · Ep. 2: We\u0027re All Someone\u0027s Monster"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/310/775385.jpg",
                            "titulo":  "T1 · Ep. 3: The Making at the Heart of the World"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/310/775386.jpg",
                            "titulo":  "T1 · Ep. 4: Otkazat\u0027sya"
                        }
                    ],
        "imdb":  7.5,
        "sensacine":  3.8
    },
    {
        "id":  "the-boys",
        "titulo":  "The Boys",
        "tagline":  "Nunca conozcas a tus héroes.",
        "anio":  2019,
        "generos":  [
                        "Acción",
                        "Ciencia ficción",
                        "Comedia"
                    ],
        "nota":  8.8,
        "sinopsis":  "En un mundo donde los superhéroes son celebridades corruptas manejadas por una megacorporación, un grupo de vigilantes sin poderes decide exponer sus crímenes y derribarlos.",
        "justificacion":  "The Boys dinamita el género de superhéroes con humor salvaje, crítica mediática directa y un antagonista inolvidable: el Homelander de Antony Starr, cuya sola presencia genera una tensión asfixiante. A veces recarga demasiado el impacto visual, pero su energía irreverente y el choque entre Butcher y los Siete la mantienen completamente adictiva.",
        "veredicto":  "Irreverente, brutal y afilada: la antítesis perfecta del cine tradicional de superhéroes.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  4,
        "episodios":  32,
        "creador":  "Eric Kripke",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/619/1547768.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/206/515805.jpg",
        "trailer":  "FG1EByNnHUU",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/206/515724.jpg",
                            "titulo":  "T1 · Ep. 1: The Name of the Game"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/206/515781.jpg",
                            "titulo":  "T1 · Ep. 2: Cherry"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/206/515785.jpg",
                            "titulo":  "T1 · Ep. 3: Get Some"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/206/515787.jpg",
                            "titulo":  "T1 · Ep. 4: The Female of the Species"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "daredevil",
        "titulo":  "Daredevil",
        "tagline":  "La justicia es ciega, pero en Hell\u0027s Kitchen alguien siempre escucha.",
        "anio":  2015,
        "generos":  [
                        "Acción",
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  8.7,
        "sinopsis":  "Abogado de día y vigilante enmascarado de noche, el ciego Matt Murdock utiliza sus sentidos agudizados para combatir el crimen organizado que domina su barrio en Nueva York.",
        "justificacion":  "Daredevil demostró que una historia de superhéroes podía sentirse cruda, urbana y dramáticamente seria. Sus famosos planos secuencia de peleas en pasillos siguen siendo referencia absoluta en acción televisiva. Charlie Cox y Vincent D\u0027Onofrio como Wilson Fisk construyen una de las rivalidades mejor desarrolladas del género, especialmente en su brillante tercera temporada.",
        "veredicto":  "Acción contundente, fotografía noir y personajes con peso dramático real.",
        "plataformas":  [
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  39,
        "creador":  "Drew Goddard",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/171/429391.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/549563.jpg",
        "trailer":  "aJly_qoD9tQ",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/10/25293.jpg",
                            "titulo":  "T1 · Ep. 1: Into the Ring"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/10/25294.jpg",
                            "titulo":  "T1 · Ep. 2: Cut Man"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/10/25295.jpg",
                            "titulo":  "T1 · Ep. 3: Rabbit in a Snowstorm"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/10/25296.jpg",
                            "titulo":  "T1 · Ep. 4: In the Blood"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.4
    },
    {
        "id":  "vikings",
        "titulo":  "Vikings",
        "tagline":  "La curiosidad de un granjero cambió la historia de Europa.",
        "anio":  2013,
        "generos":  [
                        "Acción",
                        "Aventura",
                        "Drama"
                    ],
        "nota":  8.7,
        "sinopsis":  "Inspirada en las sagas nórdicas, narra el ascenso de Ragnar Lothbrok de agricultor y guerrero a legendario rey vikingo, así como el legado turbulento de sus hijos.",
        "justificacion":  "Vikings cautiva durante sus primeras cuatro temporadas gracias al carisma impredecible de Travis Fimmel como Ragnar y al fascinante contraste entre las creencias nórdicas y los reinos cristianos. Tras el relevo generacional pierde algo de cohesión, pero sus batallas de muros de escudos, su música tribal y su sentido de aventura la mantienen muy disfrutable.",
        "veredicto":  "Una epopeya visceral de conquista y ambición encabezada por un protagonista inolvidable.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  89,
        "creador":  "Michael Hirst",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/286/715906.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/0/251.jpg",
        "trailer":  "7rcozIVtujw",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21463.jpg",
                            "titulo":  "T1 · Ep. 1: Rites of Passage"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21464.jpg",
                            "titulo":  "T1 · Ep. 2: Wrath of the Northmen"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21465.jpg",
                            "titulo":  "T1 · Ep. 3: Dispossessed"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/363/907717.jpg",
                            "titulo":  "T1 · Ep. 4: Trial"
                        }
                    ],
        "imdb":  8.5,
        "sensacine":  4.4
    },
    {
        "id":  "la-casa-de-papel",
        "titulo":  "La casa de papel",
        "tagline":  "El atraco perfecto depende de no romper nunca la primera regla.",
        "anio":  2017,
        "generos":  [
                        "Acción",
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.3,
        "sinopsis":  "Un enigmático estratega conocido como El Profesor recluta a ocho delincuentes con nombres de ciudades para ejecutar el mayor atraco en la historia de la Fábrica Nacional de Moneda y Timbre.",
        "justificacion":  "La casa de papel domina el arte del suspenso episódico: sus dos primeras partes mantienen un ritmo trepidante con un plan ingenioso y personajes carismáticos como Berlín, Nairobi y Tokio. En sus entregas posteriores abraza la exageración y el espectáculo puro, pero nunca pierde su capacidad de entretener y acelerar el pulso.",
        "veredicto":  "Un thriller de atracos vertiginoso y adictivo que conquistó al público internacional con sello propio.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  5,
        "episodios":  41,
        "creador":  "Álex Pina",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/376/940830.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/209/523445.jpg",
        "trailer":  "nJ0Jik9Tokk",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/442/1105759.jpg",
                            "titulo":  "T1 · Ep. 1: Efectuar lo acordado"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/442/1105760.jpg",
                            "titulo":  "T1 · Ep. 2: Imprudencias letales"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/442/1105761.jpg",
                            "titulo":  "T1 · Ep. 3: Errar al disparar"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/442/1105762.jpg",
                            "titulo":  "T1 · Ep. 4: Caballo de Troya"
                        }
                    ],
        "imdb":  8.2,
        "sensacine":  4.2
    },
    {
        "id":  "the-last-of-us",
        "titulo":  "The Last of Us",
        "tagline":  "Cuando estás perdido en la oscuridad, busca la luz.",
        "anio":  2023,
        "generos":  [
                        "Aventura",
                        "Drama",
                        "Terror / Horror"
                    ],
        "nota":  8.8,
        "sinopsis":  "Veinte años después de que una infección fúngica colapsara la civilización, el endurecido contrabandista Joel recibe el encargo de escoltar a la joven Ellie a través de un Estados Unidos devastado.",
        "justificacion":  "Lo mejor de The Last of Us no son solo sus criaturas infectadas ni sus ciudades devoradas por la vegetación, sino el vínculo creíble y emotivo que construyen Pedro Pascal y Bella Ramsey. Además de respetar el alma del videojuego original, se permite expandir historias secundarias con una sensibilidad que deja algunos de los episodios más conmovedores de la televisión reciente.",
        "veredicto":  "Emotiva, tensa y visualmente impecable: el estándar dorado de las adaptaciones de videojuegos.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  16,
        "creador":  "Craig Mazin y Neil Druckmann",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/563/1409008.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/429/1072778.jpg",
        "trailer":  "yyGetSp7CIc",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/442/1106184.jpg",
                            "titulo":  "T1 · Ep. 1: When You\u0027re Lost in the Darkness"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/443/1108478.jpg",
                            "titulo":  "T1 · Ep. 2: Infected"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/444/1110064.jpg",
                            "titulo":  "T1 · Ep. 3: Long, Long Time"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/445/1112976.jpg",
                            "titulo":  "T1 · Ep. 4: Please Hold to My Hand"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "the-mandalorian",
        "titulo":  "The Mandalorian",
        "tagline":  "Este es el camino.",
        "anio":  2019,
        "generos":  [
                        "Aventura",
                        "Ciencia ficción",
                        "Acción"
                    ],
        "nota":  8.7,
        "sinopsis":  "En los confines de la galaxia tras la caída del Imperio, un cazarrecompensas solitario rompe su código profesional para proteger a una misteriosa criatura sensible a la Fuerza.",
        "justificacion":  "The Mandalorian recuperó el espíritu aventurero de Star Wars con capítulos autocontenidos que beben directamente del cine western y de samuráis. La relación silenciosa entre Din Djarin y Grogu conquistó al público desde el primer episodio. Su tercera temporada dispersó un poco el enfoque central, pero sigue siendo una experiencia entretenida, accesible y con música memorable de Ludwig Göransson.",
        "veredicto":  "Aventura clásica en formato espacial que funciona tanto para fans veteranos como para nuevos espectadores.",
        "plataformas":  [
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  24,
        "creador":  "Jon Favreau",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/501/1253498.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/218/547389.jpg",
        "trailer":  "XmI7WKrAtqs",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/222/556622.jpg",
                            "titulo":  "T1 · Ep. 1: Chapter 1: The Mandalorian"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/224/560488.jpg",
                            "titulo":  "T1 · Ep. 2: Chapter 2: The Child"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/227/567694.jpg",
                            "titulo":  "T1 · Ep. 3: Chapter 3: The Sin"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/228/571800.jpg",
                            "titulo":  "T1 · Ep. 4: Chapter 4: Sanctuary"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.4
    },
    {
        "id":  "shogun",
        "titulo":  "Shōgun",
        "tagline":  "En el Japón feudal, la paciencia es un arma más letal que la espada.",
        "anio":  2024,
        "generos":  [
                        "Aventura",
                        "Drama",
                        "Acción"
                    ],
        "nota":  8.7,
        "sinopsis":  "En el año 1600, el naufragio de un navegante inglés en costas japonesas coincide con la lucha secreta de Lord Yoshii Toranaga por sobrevivir a un consejo de regentes empeñado en destruirlo.",
        "justificacion":  "Shōgun deslumbra desde el primer plano por su autenticidad cultural, vestuario y fotografía cinematográfica. Hiroyuki Sanada y Anna Sawai transmiten todo un mundo de estrategia y contención en cada diálogo. En lugar de depender de batallas constantes, convierte la traducción, el protocolo y las alianzas en un thriller absorbente de diez horas.",
        "veredicto":  "Cine histórico de altísimo calibre en formato serie; impecable en fondo y forma.",
        "plataformas":  [
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  10,
        "creador":  "Rachel Kondo y Justin Marks",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/506/1265637.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/505/1262957.jpg",
        "trailer":  "yAN5uspO_hk",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/506/1265151.jpg",
                            "titulo":  "T1 · Ep. 1: Anjin"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/506/1265154.jpg",
                            "titulo":  "T1 · Ep. 2: Servants of Two Masters"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/507/1268012.jpg",
                            "titulo":  "T1 · Ep. 3: Tomorrow Is Tomorrow"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/508/1270601.jpg",
                            "titulo":  "T1 · Ep. 4: The Eightfold Fence"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.4
    },
    {
        "id":  "one-piece-live-action",
        "titulo":  "One Piece (Live Action)",
        "tagline":  "Todos los grandes viajes empiezan con un sombrero de paja y una promesa.",
        "anio":  2023,
        "generos":  [
                        "Aventura",
                        "Acción",
                        "Fantasía"
                    ],
        "nota":  8.4,
        "sinopsis":  "El entusiasta y elástico joven pirata Monkey D. Luffy zarpa en busca de una tripulación leal y del legendario tesoro One Piece para convertirse en el Rey de los Piratas.",
        "justificacion":  "Contra todo pronóstico, esta adaptación en acción real captura la alegría, la amistad y el corazón del material original gracias a escenarios físicos enormes y un elenco que irradia química desde el minuto uno. Iñaki Godoy encarna a un Luffy imposible de no querer, convirtiendo sus ocho episodios en pura aventura luminosa.",
        "veredicto":  "Divertida, entrañable y llena de energía: una aventura pirata que conquista incluso a quienes no conocen el manga.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  8,
        "creador":  "Matt Owens y Steven Maeda",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/617/1543011.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/375/937644.jpg",
        "trailer":  "JoO7TGG2Kms",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/474/1187145.jpg",
                            "titulo":  "T1 · Ep. 1: Romance Dawn"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/474/1187146.jpg",
                            "titulo":  "T1 · Ep. 2: The Man in the Straw Hat"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/474/1187147.jpg",
                            "titulo":  "T1 · Ep. 3: Tell No Tales"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/474/1187148.jpg",
                            "titulo":  "T1 · Ep. 4: The Pirates Are Coming"
                        }
                    ],
        "imdb":  8.3,
        "sensacine":  4.2
    },
    {
        "id":  "true-detective",
        "titulo":  "True Detective",
        "tagline":  "Algunos casos nunca terminan de cerrarse del todo.",
        "anio":  2014,
        "generos":  [
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  9.0,
        "sinopsis":  "Serie antológica policial donde distintas parejas de detectives investigan crímenes perturbadores que ponen a prueba su cordura y destapan secretos enterrados durante años.",
        "justificacion":  "La primera temporada de True Detective, con Matthew McConaughey y Woody Harrelson en la Luisiana húmeda y sombría, es una de las cumbres absolutas del thriller televisivo moderno. Aunque las entregas posteriores varían en solidez, el sello visual gótico y la obsesión psicológica de sus investigadores la mantienen como referente del género.",
        "veredicto":  "Solo por su primera temporada ya merece un lugar en el olimpo del suspenso televisivo.",
        "plataformas":  [
                            {
                                "nombre":  "HBO Max",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  4,
        "episodios":  30,
        "creador":  "Nic Pizzolatto",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/490/1226764.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/165/414272.jpg",
        "trailer":  "YpUznQds8p4",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21961.jpg",
                            "titulo":  "T1 · Ep. 1: The Long Bright Dark"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21962.jpg",
                            "titulo":  "T1 · Ep. 2: Seeing Things"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21963.jpg",
                            "titulo":  "T1 · Ep. 3: The Locked Room"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/8/21964.jpg",
                            "titulo":  "T1 · Ep. 4: Who Goes There"
                        }
                    ],
        "imdb":  8.9,
        "sensacine":  4.5
    },
    {
        "id":  "mindhunter",
        "titulo":  "Mindhunter",
        "tagline":  "Para atrapar a lo incomprensible primero hay que escucharlo.",
        "anio":  2017,
        "generos":  [
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.7,
        "sinopsis":  "A finales de los años setenta, dos agentes del FBI y una psicóloga pionera entrevistan a asesinos en serie encarcelados para sentar las bases de la perfilación criminal moderna.",
        "justificacion":  "Con el sello visual impecable de David Fincher en la producción y dirección de varios capítulos, Mindhunter logra una tensión eléctrica usando apenas una mesa, una grabadora y diálogos perturbadores. Las recreaciones de entrevistas reales son escalofriantes y el desgaste emocional de los protagonistas se siente totalmente verosímil. Su único defecto es haber quedado inconclusa.",
        "veredicto":  "Elegante, meticulosa y escalofriante: un thriller psicológico que atrapa sin necesidad de persecuciones.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  19,
        "creador":  "Joe Penhall",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/501/1253490.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/547656.jpg",
        "trailer":  "ShNq5ToeCe8",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/131/328608.jpg",
                            "titulo":  "T1 · Ep. 1: Episode 1"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/131/328626.jpg",
                            "titulo":  "T1 · Ep. 2: Episode 2"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/131/328628.jpg",
                            "titulo":  "T1 · Ep. 3: Episode 3"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/206/516087.jpg",
                            "titulo":  "T1 · Ep. 4: Episode 4"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.4
    },
    {
        "id":  "mr-robot",
        "titulo":  "Mr. Robot",
        "tagline":  "El control es solo una ilusión.",
        "anio":  2015,
        "generos":  [
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  8.6,
        "sinopsis":  "Elliot Alderson, un brillante ingeniero de ciberseguridad con ansiedad social, es reclutado por un misterioso anarquista para ejecutar un ataque digital contra la corporación que controla la economía mundial.",
        "justificacion":  "Mr. Robot es la serie que mejor ha representado la ciberseguridad en pantalla, pero su verdadera fuerza está en la mirada fragmentada de Elliot, interpretado de forma prodigiosa por Rami Malek. Su composición de planos descentrados, sus experimentos formales y su extraordinaria cuarta temporada la elevan a obra de culto.",
        "veredicto":  "Audaz, estilizada y profundamente humana debajo de su fachada tecnológica.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Alquiler / Compra"
                            },
                            {
                                "nombre":  "Apple TV",
                                "modalidad":  "Alquiler / Compra"
                            }
                        ],
        "temporadas":  4,
        "episodios":  45,
        "creador":  "Sam Esmail",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/211/528026.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/70/175827.jpg",
        "trailer":  "N6HGuJC--rk",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/106/266370.jpg",
                            "titulo":  "T1 · Ep. 1: eps1.0_hellofriend.mov"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/106/266683.jpg",
                            "titulo":  "T1 · Ep. 2: eps1.1_ones-and-zer0es.mpeg"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/106/266701.jpg",
                            "titulo":  "T1 · Ep. 3: eps1.2_d3bug.mkv"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/106/267080.jpg",
                            "titulo":  "T1 · Ep. 4: eps1.3_da3m0ns.mp4"
                        }
                    ],
        "imdb":  8.5,
        "sensacine":  4.3
    },
    {
        "id":  "sherlock",
        "titulo":  "Sherlock",
        "tagline":  "El juego está en marcha en el Londres del siglo XXI.",
        "anio":  2010,
        "generos":  [
                        "Suspenso / Thriller",
                        "Drama"
                    ],
        "nota":  9.1,
        "sinopsis":  "Actualización contemporánea del célebre detective Sherlock Holmes y el doctor John Watson resolviendo crímenes imposibles en el Londres moderno con ayuda de la deducción y la tecnología.",
        "justificacion":  "La química chispeante entre Benedict Cumberbatch y Martin Freeman, sumada al ingenioso montaje con textos flotantes en pantalla, convirtió cada episodio de noventa minutos en un evento televisivo. Aunque la cuarta temporada resulta más rebuscada, las dos primeras entregas y el duelo contra Moriarty son puro entretenimiento brillante.",
        "veredicto":  "Ágil, carismática y llena de deducciones geniales: una reinvención modélica de un clásico.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Apple TV",
                                "modalidad":  "Alquiler / Compra"
                            }
                        ],
        "temporadas":  4,
        "episodios":  13,
        "creador":  "Steven Moffat y Mark Gatiss",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/171/428042.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/88/221873.jpg",
        "trailer":  "gGqWqGOSTGQ",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/432/1082204.jpg",
                            "titulo":  "T1 · Ep. 1: A Study in Pink"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/432/1082205.jpg",
                            "titulo":  "T1 · Ep. 2: The Blind Banker"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/432/1082206.jpg",
                            "titulo":  "T1 · Ep. 3: The Great Game"
                        }
                    ],
        "imdb":  9.1,
        "sensacine":  4.5
    },
    {
        "id":  "el-juego-del-calamar",
        "titulo":  "El juego del calamar",
        "tagline":  "Cientos de jugadores endeudados. Juegos infantiles. Un solo ganador.",
        "anio":  2021,
        "generos":  [
                        "Suspenso / Thriller",
                        "Drama",
                        "Acción"
                    ],
        "nota":  8.1,
        "sinopsis":  "Cientos de personas desesperadas por sus deudas aceptan participar en una misteriosa competencia de juegos infantiles por un premio multimillonario, sin saber que perder significa la muerte.",
        "justificacion":  "El impacto visual de sus escenarios geométricos y trajes de colores contrasta de forma brillante con la desesperación de sus concursantes. Su primera temporada es una clase maestra de suspenso sostenido. Aunque las continuaciones pierden el factor sorpresa inicial, mantienen el pulso dramático y el peso emocional de su protagonista Gi-hun.",
        "veredicto":  "Adictiva, tensa y visualmente icónica: un fenómeno global que sabe golpear donde duele.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  22,
        "creador":  "Hwang Dong-hyuk",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/576/1440521.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/352/881314.jpg",
        "trailer":  "5gquha3ICHE",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/357/894856.jpg",
                            "titulo":  "T1 · Ep. 1: Red Light, Green Light"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/357/894857.jpg",
                            "titulo":  "T1 · Ep. 2: Hell"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/357/894858.jpg",
                            "titulo":  "T1 · Ep. 3: The Man with the Umbrella"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/357/894859.jpg",
                            "titulo":  "T1 · Ep. 4: Stick to the Team"
                        }
                    ],
        "imdb":  8.0,
        "sensacine":  4.1
    },
    {
        "id":  "la-maldicion-de-hill-house",
        "titulo":  "La maldición de Hill House",
        "tagline":  "Los fantasmas que más asustan son los recuerdos que cargamos.",
        "anio":  2018,
        "generos":  [
                        "Terror / Horror",
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  8.6,
        "sinopsis":  "Alternando entre pasado y presente, cinco hermanos marcados por el verano que vivieron en una mansión embrujada deben reunirse tras una tragedia y enfrentar los horrores que nunca los abandonaron.",
        "justificacion":  "Mike Flanagan logra asustar de verdad sin depender de sobresaltos vacíos: esconde presencias sutiles en el fondo de los planos y construye episodios técnicos impresionantes como el de la funeraria en planos secuencia. Lo que hace inolvidable a Hill House es que cada aparición refleja el duelo, la culpa y las heridas reales de la familia Crain.",
        "veredicto":  "Probablemente la mejor serie de terror moderno: aterradora, conmovedora y magistralmente dirigida.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  10,
        "creador":  "Mike Flanagan",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/498/1246083.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/174/437311.jpg",
        "trailer":  "mTvNeafShH0",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1341200.jpg",
                            "titulo":  "T1 · Ep. 1: Steven Sees a Ghost"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1341206.jpg",
                            "titulo":  "T1 · Ep. 2: Open Casket"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1341209.jpg",
                            "titulo":  "T1 · Ep. 3: Touch"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1341211.jpg",
                            "titulo":  "T1 · Ep. 4: The Twin Thing"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.3
    },
    {
        "id":  "misa-de-medianoche",
        "titulo":  "Misa de medianoche",
        "tagline":  "En una isla olvidada, los milagros siempre exigen fe ciega.",
        "anio":  2021,
        "generos":  [
                        "Terror / Horror",
                        "Drama",
                        "Suspenso / Thriller"
                    ],
        "nota":  7.9,
        "sinopsis":  "La llegada de un carismático sacerdote a una pequeña comunidad pesquera aislada coincide con sucesos milagrosos y presagios inquietantes que transforman el fervor religioso del pueblo.",
        "justificacion":  "Misa de medianoche se toma su tiempo para presentar a los habitantes de la isla Crockett antes de desatar el terror, logrando que el descenso colectivo hacia el fanatismo resulte inquietantemente creíble. Hamish Linklater ofrece una actuación hipnótica en una miniserie que se atreve a dialogar sobre la muerte, el perdón y los peligros de la certeza absoluta.",
        "veredicto":  "Pausada, atmosférica y valiente: terror de autor con un cierre memorable.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  1,
        "episodios":  7,
        "creador":  "Mike Flanagan",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/354/885283.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/360/900567.jpg",
        "trailer":  "89UV8vmWXlY",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/360/900542.jpg",
                            "titulo":  "T1 · Ep. 1: Book I: Genesis"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/360/900561.jpg",
                            "titulo":  "T1 · Ep. 2: Book II: Psalms"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/360/900562.jpg",
                            "titulo":  "T1 · Ep. 3: Book III: Proverbs"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/360/900563.jpg",
                            "titulo":  "T1 · Ep. 4: Book IV: Lamentations"
                        }
                    ],
        "imdb":  7.7,
        "sensacine":  4.0
    },
    {
        "id":  "from",
        "titulo":  "From",
        "tagline":  "Puedes entrar por accidente, pero al caer la noche nadie sale.",
        "anio":  2022,
        "generos":  [
                        "Terror / Horror",
                        "Suspenso / Thriller",
                        "Ciencia ficción"
                    ],
        "nota":  8.0,
        "sinopsis":  "Los viajeros que cruzan por error un pueblo aislado en Estados Unidos descubren que la carretera siempre los devuelve al mismo lugar, mientras criaturas sonrientes acechan desde el bosque al anochecer.",
        "justificacion":  "From hereda el espíritu de misterio enigmático de grandes series de isla y enigma, pero lo combina con un terror nocturno muy efectivo donde las reglas de supervivencia crean situaciones límite. Harold Perrineau ancla el lado humano de la comunidad y, aunque acumula preguntas más rápido de lo que las responde, cuesta muchísimo detenerse tras cada episodio.",
        "veredicto":  "Un rompecabezas de terror sumamente adictivo que te atrapa desde su primer anochecer.",
        "plataformas":  [
                            {
                                "nombre":  "Paramount+",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Alquiler / Compra"
                            }
                        ],
        "temporadas":  3,
        "episodios":  30,
        "creador":  "John Griffin",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/621/1554646.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/443/1109435.jpg",
        "trailer":  "pDHqAj4eJcM",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1009472.jpg",
                            "titulo":  "T1 · Ep. 1: Long Day\u0027s Journey Into Night"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1009470.jpg",
                            "titulo":  "T1 · Ep. 2: The Way Things Are Now"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1009469.jpg",
                            "titulo":  "T1 · Ep. 3: Choosing Day"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/403/1009468.jpg",
                            "titulo":  "T1 · Ep. 4: A Rock and a Farway"
                        }
                    ],
        "imdb":  7.8,
        "sensacine":  4.1
    },
    {
        "id":  "the-walking-dead",
        "titulo":  "The Walking Dead",
        "tagline":  "Los caminantes son el peligro; los vivos, la verdadera amenaza.",
        "anio":  2010,
        "generos":  [
                        "Terror / Horror",
                        "Drama",
                        "Acción"
                    ],
        "nota":  8.3,
        "sinopsis":  "Tras despertar de un coma en un mundo invadido por muertos vivientes, el alguacil Rick Grimes busca a su familia y lidera a un grupo de sobrevivientes en una lucha constante por mantener su humanidad.",
        "justificacion":  "En sus primeras temporadas, The Walking Dead entregó tensión de supervivencia brutal, maquillaje espectacular y personajes inolvidables como Rick, Daryl, Carol y Michonne. Su larga duración trajo altibajos inevitables de ritmo, pero sus grandes arcos dramáticos y su influencia en la televisión moderna siguen pesando mucho.",
        "veredicto":  "Desigual por su extensión, pero llena de momentos icónicos para cualquier fan del terror postapocalíptico.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  11,
        "episodios":  177,
        "creador":  "Frank Darabont",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/424/1061900.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/4/12052.jpg",
        "trailer":  "0Izd-jD-s1k",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/0/2104.jpg",
                            "titulo":  "T1 · Ep. 1: Days Gone Bye"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/1/3424.jpg",
                            "titulo":  "T1 · Ep. 2: Guts"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/1/3425.jpg",
                            "titulo":  "T1 · Ep. 3: Tell It to the Frogs"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/1/3426.jpg",
                            "titulo":  "T1 · Ep. 4: Vatos"
                        }
                    ],
        "imdb":  8.1,
        "sensacine":  4.2
    },
    {
        "id":  "the-office",
        "titulo":  "The Office (US)",
        "tagline":  "El trabajo más aburrido del mundo nunca fue tan divertido.",
        "anio":  2005,
        "generos":  [
                        "Comedia"
                    ],
        "nota":  9.0,
        "sinopsis":  "En formato de falso documental, sigue la rutina absurda de los empleados de la papelera Dunder Mifflin en Scranton bajo el mando de su bienintencionado pero desastroso gerente Michael Scott.",
        "justificacion":  "Superada una primera temporada corta que aún buscaba su tono propio, The Office se transforma en una máquina perfecta de comedia de personajes donde cada mirada a cámara vale oro. Lo que la hace revisible una y otra vez no son solo las bromas de Jim a Dwight o las metidas de pata de Michael, sino el cariño genuino que acabas sintiendo por toda la oficina.",
        "veredicto":  "La comedia de confort definitiva: brillante en sus chistes y sorprendentemente cálida en su corazón.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  9,
        "episodios":  201,
        "creador":  "Greg Daniels",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/481/1204342.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/220/550710.jpg",
        "trailer":  "iwAXbka97vU",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/49/124795.jpg",
                            "titulo":  "T1 · Ep. 1: Pilot"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/49/124859.jpg",
                            "titulo":  "T1 · Ep. 2: Diversity Day"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/50/125614.jpg",
                            "titulo":  "T1 · Ep. 3: Health Care"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/50/125615.jpg",
                            "titulo":  "T1 · Ep. 4: The Alliance"
                        }
                    ],
        "imdb":  9.0,
        "sensacine":  4.5
    },
    {
        "id":  "ted-lasso",
        "titulo":  "Ted Lasso",
        "tagline":  "Creer no resuelve todo, pero cambia cómo juegas el partido.",
        "anio":  2020,
        "generos":  [
                        "Comedia",
                        "Drama"
                    ],
        "nota":  8.8,
        "sinopsis":  "Un optimista entrenador de fútbol americano universitario es contratado para dirigir un equipo de la Premier League inglesa sin saber prácticamente nada de fútbol, ganándose poco a poco al vestuario.",
        "justificacion":  "Ted Lasso desarma el cinismo con ingenio rápido y personajes que crecen de verdad: detrás del humor amable hay conversaciones honestas sobre salud mental, paternidad y segundas oportunidades. Su tercera temporada se alarga un poco en subtramas, pero el encanto del AFC Richmond y su cierre emotivo dejan una sonrisa difícil de borrar.",
        "veredicto":  "Luminosa, divertida y empática: una serie que te deja mejor de lo que estabas antes de verla.",
        "plataformas":  [
                            {
                                "nombre":  "Apple TV+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  34,
        "creador":  "Jason Sudeikis, Bill Lawrence, Brendan Hunt y Joe Kelly",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/634/1585930.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/265/662928.jpg",
        "trailer":  "3u7EIiohs6U",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/856397.jpg",
                            "titulo":  "T1 · Ep. 1: Pilot"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/856398.jpg",
                            "titulo":  "T1 · Ep. 2: Biscuits"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/342/856399.jpg",
                            "titulo":  "T1 · Ep. 3: Trent Crimm: The Independent"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/268/670419.jpg",
                            "titulo":  "T1 · Ep. 4: For the Children"
                        }
                    ],
        "imdb":  8.8,
        "sensacine":  4.4
    },
    {
        "id":  "brooklyn-nine-nine",
        "titulo":  "Brooklyn Nine-Nine",
        "tagline":  "Resolver crímenes nunca impidió hacer apuestas en la comisaría.",
        "anio":  2013,
        "generos":  [
                        "Comedia",
                        "Acción"
                    ],
        "nota":  8.5,
        "sinopsis":  "El talentoso pero inmaduro detective Jake Peralta choca con la estricta disciplina del nuevo capitán Raymond Holt dentro de la excéntrica comisaría 99 de Brooklyn.",
        "justificacion":  "Brooklyn Nine-Nine mantiene un ritmo de chistes rapidísimo y algunos de los mejores inicios breves de la televisión. La dupla entre Andy Samberg y el inolvidable Andre Braugher es oro puro. Sus tradicionales episodios de robos de Halloween y el compañerismo sincero del precinto la vuelven una apuesta segura para desconectar y reír.",
        "veredicto":  "Ágil, ingeniosa y llena de personajes entrañables que funcionan como un reloj.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  8,
        "episodios":  153,
        "creador":  "Dan Goor y Michael Schur",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/402/1007484.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/13/34649.jpg",
        "trailer":  "-6Up7CG5d6M",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/406/1015857.jpg",
                            "titulo":  "T1 · Ep. 1: Pilot"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/406/1015858.jpg",
                            "titulo":  "T1 · Ep. 2: The Tagger"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/406/1015859.jpg",
                            "titulo":  "T1 · Ep. 3: The Slump"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/406/1015860.jpg",
                            "titulo":  "T1 · Ep. 4: M.E. Time"
                        }
                    ],
        "imdb":  8.4,
        "sensacine":  4.3
    },
    {
        "id":  "fleabag",
        "titulo":  "Fleabag",
        "tagline":  "Romper la cuarta pared es fácil; dejar entrar a alguien, no tanto.",
        "anio":  2016,
        "generos":  [
                        "Comedia",
                        "Drama",
                        "Romance"
                    ],
        "nota":  8.8,
        "sinopsis":  "Una joven londinense sarcástica y caótica intenta mantener a flote su cafetería y su vida afectiva mientras lidia con el duelo y una familia tan brillante como disfuncional.",
        "justificacion":  "Phoebe Waller-Bridge convierte sus miradas cómplices a cámara en un recurso narrativo genial, especialmente en una segunda temporada extraordinaria donde el personaje del sacerdote logra ver a través de ese escudo. En apenas seis horas totales te hace reír a carcajadas y, segundos después, te rompe el corazón con una honestidad desarmante.",
        "veredicto":  "Breve, afilada y brillante: una joya moderna que supo terminar exactamente en su punto más alto.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  12,
        "creador":  "Phoebe Waller-Bridge",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/192/482341.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/219/547903.jpg",
        "trailer":  "aX2ViKQFL_k",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/281/703978.jpg",
                            "titulo":  "T1 · Ep. 1: Episode 1"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/281/703977.jpg",
                            "titulo":  "T1 · Ep. 2: Episode 2"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/281/703975.jpg",
                            "titulo":  "T1 · Ep. 3: Episode 3"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/281/703974.jpg",
                            "titulo":  "T1 · Ep. 4: Episode 4"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "arcane",
        "titulo":  "Arcane",
        "tagline":  "Dos hermanas, dos ciudades y un poder capaz de cambiarlo todo.",
        "anio":  2021,
        "generos":  [
                        "Animación",
                        "Acción",
                        "Fantasía"
                    ],
        "nota":  9.0,
        "sinopsis":  "En medio de la tensión entre la próspera ciudad de Piltover y el subsuelo oprimido de Zaun, dos hermanas huérfanas quedan atrapadas en bandos opuestos mientras una nueva tecnología mágica altera el equilibrio.",
        "justificacion":  "El estudio Fortiche eleva cada fotograma de Arcane a una pintura en movimiento: las expresiones faciales, la iluminación y las secuencias musicales de acción son un prodigio artístico. No necesitas saber nada de League of Legends para emocionarte con el drama de Vi y Jinx, escrito con matices donde casi nadie es simplemente bueno o malo.",
        "veredicto":  "Un triunfo visual y narrativo que marca un antes y un después en la animación para adultos.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  2,
        "episodios":  18,
        "creador":  "Christian Linke y Alex Yee",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/536/1340287.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/314/785517.jpg",
        "trailer":  "fXmAurh012s",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/373/933222.jpg",
                            "titulo":  "T1 · Ep. 1: Welcome to the Playground"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/373/933223.jpg",
                            "titulo":  "T1 · Ep. 2: Some Mysteries Are Better Left Unsolved"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/373/933224.jpg",
                            "titulo":  "T1 · Ep. 3: The Base Violence Necessary for Change"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/375/938099.jpg",
                            "titulo":  "T1 · Ep. 4: Happy Progress Day!"
                        }
                    ],
        "imdb":  9.0,
        "sensacine":  4.5
    },
    {
        "id":  "avatar-la-leyenda-de-aang",
        "titulo":  "Avatar: La leyenda de Aang",
        "tagline":  "Dominar los cuatro elementos es solo el comienzo del viaje.",
        "anio":  2005,
        "generos":  [
                        "Animación",
                        "Aventura",
                        "Fantasía"
                    ],
        "nota":  9.3,
        "sinopsis":  "Tras pasar cien años congelado, el joven Avatar Aang debe aprender a dominar agua, tierra y fuego junto a sus amigos para detener la guerra de conquista de la Nación del Fuego.",
        "justificacion":  "Avatar combina humor encantador, artes marciales coreografiadas con elegancia y una madurez temática sorprendente sobre la guerra, el perdón y la responsabilidad. La evolución de personajes como Zuko, Katara, Sokka y Toph, junto con la sabiduría del tío Iroh, hace que funcione igual de bien a los diez que a los treinta años.",
        "veredicto":  "Una aventura perfecta de principio a fin: emotiva, divertida y construida con enorme corazón.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Paramount+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  61,
        "creador":  "Michael Dante DiMartino y Bryan Konietzko",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/79/199224.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/71/178922.jpg",
        "trailer":  "",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/570/1427274.jpg",
                            "titulo":  "T1 · Ep. 1: Book One: Water - Chapter One: The Boy in the Iceberg"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/570/1427281.jpg",
                            "titulo":  "T1 · Ep. 2: Book One: Water - Chapter Two: The Avatar Returns"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/574/1435708.jpg",
                            "titulo":  "T1 · Ep. 3: Book One: Water - Chapter Three: The Southern Air Temple"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/199/499565.jpg",
                            "titulo":  "T1 · Ep. 4: Book One: Water - Chapter Four: The Warriors of Kyoshi"
                        }
                    ],
        "imdb":  9.3,
        "sensacine":  4.6
    },
    {
        "id":  "invincible",
        "titulo":  "Invincible",
        "tagline":  "Heredar los poderes de tu padre no te prepara para descubrir quién es.",
        "anio":  2021,
        "generos":  [
                        "Animación",
                        "Acción",
                        "Ciencia ficción"
                    ],
        "nota":  8.8,
        "sinopsis":  "Mark Grayson, un adolescente aparentemente normal cuyo padre es el superhéroe más poderoso de la Tierra, desarrolla sus propios poderes y descubre rápidamente el costo real de llevar capa.",
        "justificacion":  "Invincible engaña con la apariencia de una serie animada juvenil para luego dar un golpe seco de drama familiar y consecuencias brutales. El reparto de voces encabezado por Steven Yeun y J. K. Simmons es sobresaliente. Más allá de sus espectaculares combates, acierta al mostrar cómo cada decisión heroica desgasta las relaciones personales de Mark.",
        "veredicto":  "Emocionante, contundente y con giros que te dejan pegado a la pantalla.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  24,
        "creador":  "Robert Kirkman",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/618/1545777.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/472/1181322.jpg",
        "trailer":  "-bfAVpuko5o",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/300/752426.jpg",
                            "titulo":  "T1 · Ep. 1: It\u0027s About Time"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/300/752427.jpg",
                            "titulo":  "T1 · Ep. 2: Here Goes Nothing"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/300/752429.jpg",
                            "titulo":  "T1 · Ep. 3: Who You Calling Ugly?"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/301/754393.jpg",
                            "titulo":  "T1 · Ep. 4: Neil Armstrong, Eat Your Heart Out"
                        }
                    ],
        "imdb":  8.7,
        "sensacine":  4.4
    },
    {
        "id":  "bojack-horseman",
        "titulo":  "BoJack Horseman",
        "tagline":  "Fama de los noventa, humor absurdo y verdades que duelen.",
        "anio":  2014,
        "generos":  [
                        "Animación",
                        "Comedia",
                        "Drama"
                    ],
        "nota":  8.8,
        "sinopsis":  "BoJack, una antigua estrella de televisión de los noventa que vive en un Hollywood poblado por humanos y animales antropomórficos, intenta relanzar su carrera mientras sabotea sus propias relaciones.",
        "justificacion":  "BoJack Horseman empieza como una sátira ácida de Hollywood llena de juegos de palabras visuales, pero pronto revela uno de los retratos más lúcidos y valientes sobre la depresión, la adicción y la responsabilidad personal. Episodios experimentales como Fish Out of Water o Free Churro prueban una ambición creativa difícil de igualar.",
        "veredicto":  "Graciosa, ingeniosa y profundamente conmovedora: una obra maestra disfrazada de comedia animada.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  6,
        "episodios":  77,
        "creador":  "Raphael Bob-Waksberg",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012627.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1012641.jpg",
        "trailer":  "i1eJMig5Ik4",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/284/711564.jpg",
                            "titulo":  "T1 · Ep. 1: The BoJack Horseman Story, Chapter One"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/284/711565.jpg",
                            "titulo":  "T1 · Ep. 2: BoJack Hates the Troops"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/284/711566.jpg",
                            "titulo":  "T1 · Ep. 3: Prickly-Muffin"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/284/711567.jpg",
                            "titulo":  "T1 · Ep. 4: Zoës and Zeldas"
                        }
                    ],
        "imdb":  8.8,
        "sensacine":  4.4
    },
    {
        "id":  "normal-people",
        "titulo":  "Normal People",
        "tagline":  "Algunas personas te cambian para siempre, incluso en silencio.",
        "anio":  2020,
        "generos":  [
                        "Romance",
                        "Drama"
                    ],
        "nota":  8.4,
        "sinopsis":  "Desde sus últimos días de secundaria en un pueblo irlandés hasta sus años universitarios en Dublín, Connell y Marianne atraviesan idas y vueltas marcadas por el afecto, las diferencias de clase y la dificultad de comunicarse.",
        "justificacion":  "Normal People evita los clichés del melodrama romántico para centrarse en gestos pequeños, silencios incómodos y esa sensación real de crecer junto a alguien que te entiende mejor que nadie. Paul Mescal y Daisy Edgar-Jones logran una química tan natural y honesta que cada episodio breve se siente cercano y memorable.",
        "veredicto":  "Sensible, realista y bellamente filmada: uno de los romances televisivos más honestos de la década.",
        "plataformas":  [
                            {
                                "nombre":  "Prime Video",
                                "modalidad":  "Alquiler / Compra"
                            },
                            {
                                "nombre":  "Apple TV",
                                "modalidad":  "Alquiler / Compra"
                            }
                        ],
        "temporadas":  1,
        "episodios":  12,
        "creador":  "Sally Rooney y Alice Birch",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/249/623354.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/249/623353.jpg",
        "trailer":  "4p5yY0qdsWg",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/253/634043.jpg",
                            "titulo":  "T1 · Ep. 1: Episode 1"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/253/634044.jpg",
                            "titulo":  "T1 · Ep. 2: Episode 2"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/253/634045.jpg",
                            "titulo":  "T1 · Ep. 3: Episode 3"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/253/634046.jpg",
                            "titulo":  "T1 · Ep. 4: Episode 4"
                        }
                    ],
        "imdb":  8.4,
        "sensacine":  4.2
    },
    {
        "id":  "bridgerton",
        "titulo":  "Bridgerton",
        "tagline":  "En la alta sociedad londinense, un rumor vale más que una fortuna.",
        "anio":  2020,
        "generos":  [
                        "Romance",
                        "Drama"
                    ],
        "nota":  7.6,
        "sinopsis":  "Cada temporada sigue la historia amorosa de uno de los hermanos de la influyente familia Bridgerton durante la competitiva temporada social de Londres, bajo la pluma anónima de Lady Whistledown.",
        "justificacion":  "Bridgerton abraza sin complejos el placer del romance clásico: bailes fastuosos, versiones instrumentales de canciones pop modernas y tensiones románticas diseñadas para enganchar. Aunque sus tramas siguen fórmulas conocidas del género, el carisma de sus protagonistas y su esplendor visual la hacen ideal para disfrutar sin prisa.",
        "veredicto":  "Colorida, entretenida y romántica: evasión de época ejecutada con muchísimo estilo.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  24,
        "creador":  "Chris Van Dusen",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/614/1535959.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/400/1000749.jpg",
        "trailer":  "gpv7ayf_tyE",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/290/726546.jpg",
                            "titulo":  "T1 · Ep. 1: Diamond of the First Water"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/290/726547.jpg",
                            "titulo":  "T1 · Ep. 2: Shock and Delight"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/290/726548.jpg",
                            "titulo":  "T1 · Ep. 3: Art of the Swoon"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/290/726549.jpg",
                            "titulo":  "T1 · Ep. 4: An Affair of Honor"
                        }
                    ],
        "imdb":  7.4,
        "sensacine":  3.9
    },
    {
        "id":  "heartstopper",
        "titulo":  "Heartstopper",
        "tagline":  "A veces un simple hola cambia toda tu historia.",
        "anio":  2022,
        "generos":  [
                        "Romance",
                        "Drama",
                        "Comedia"
                    ],
        "nota":  8.6,
        "sinopsis":  "Charlie, un estudiante sensible y soñador, y Nick, un popular jugador de rugby, forjan una amistad inesperada en el instituto que pronto evoluciona hacia un primer amor lleno de descubrimientos.",
        "justificacion":  "Heartstopper destaca por su tono luminoso y respetuoso: acompaña las dudas adolescentes con empatía real y añade pequeños trazos animados en pantalla que reflejan los nervios del primer amor. Con el avance de sus temporadas aborda temas más complejos sin perder la calidez ni la química natural de Kit Connor y Joe Locke.",
        "veredicto":  "Dulce, sincera y visualmente encantadora: un relato juvenil que reconforta de principio a fin.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  3,
        "episodios":  24,
        "creador":  "Alice Oseman",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/632/1580747.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/406/1016947.jpg",
        "trailer":  "FrK4xPy4ahg",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1014909.jpg",
                            "titulo":  "T1 · Ep. 1: 1. Meet"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1014910.jpg",
                            "titulo":  "T1 · Ep. 2: 2. Crush"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1014911.jpg",
                            "titulo":  "T1 · Ep. 3: 3. Kiss"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/405/1014912.jpg",
                            "titulo":  "T1 · Ep. 4: 4. Secret"
                        }
                    ],
        "imdb":  8.6,
        "sensacine":  4.3
    },
    {
        "id":  "outlander",
        "titulo":  "Outlander",
        "tagline":  "Dos siglos de distancia no bastan para separar dos destinos.",
        "anio":  2014,
        "generos":  [
                        "Romance",
                        "Aventura",
                        "Fantasía"
                    ],
        "nota":  8.5,
        "sinopsis":  "En 1945, la enfermera británica Claire Randall toca unas piedras ancestrales en Escocia y viaja misteriosamente al año 1743, donde su vida se cruza con el valiente guerrero escocés Jamie Fraser.",
        "justificacion":  "Outlander brilla por sus espectaculares paisajes escoceses, su detallada ambientación histórica y la química extraordinaria entre Caitríona Balfe y Sam Heughan. Combina viajes en el tiempo, batallas históricas y romance épico con un nivel de producción notable, aunque en temporadas largas el drama a veces se vuelve muy intenso.",
        "veredicto":  "Épica romántica de gran escala para quienes aman la historia mezclada con un toque fantástico.",
        "plataformas":  [
                            {
                                "nombre":  "Netflix",
                                "modalidad":  "Suscripción"
                            },
                            {
                                "nombre":  "Disney+",
                                "modalidad":  "Suscripción"
                            }
                        ],
        "temporadas":  7,
        "episodios":  91,
        "creador":  "Ronald D. Moore",
        "poster":  "https://static.tvmaze.com/uploads/images/original_untouched/616/1541142.jpg",
        "fondo":  "https://static.tvmaze.com/uploads/images/original_untouched/71/178687.jpg",
        "trailer":  "PFFKjptRr7Y",
        "escenas":  [
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/54/135755.jpg",
                            "titulo":  "T1 · Ep. 1: Sassenach"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/55/138271.jpg",
                            "titulo":  "T1 · Ep. 2: Castle Leoch"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/54/135758.jpg",
                            "titulo":  "T1 · Ep. 3: The Way Out"
                        },
                        {
                            "img":  "https://static.tvmaze.com/uploads/images/original_untouched/54/135759.jpg",
                            "titulo":  "T1 · Ep. 4: The Gathering"
                        }
                    ],
        "imdb":  8.4,
        "sensacine":  4.3
    }
];
