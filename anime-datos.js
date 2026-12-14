// Datos de anime de CineClub (generados desde Excel_para_sistcolab_anime.xlsx)
// Calificación = puntuación de MyAnimeList
const ANIMES = [
 {
  "id": "ataque-a-los-titanes-temporada-3-parte-2",
  "titulo": "Ataque a los Titanes: Temporada 3 Parte 2",
  "anio": 2019,
  "generos": [
   "Acción",
   "Drama",
   "Suspenso",
   "Shonen"
  ],
  "nota": 9.06,
  "sinopsis": "La Legión de Reconocimiento intenta recuperar el Muro María mientras los Titanes vuelven a amenazar a la humanidad. Eren y sus compañeros descubren pistas sobre un plan oculto y sobre los secretos de la familia Jaeger.",
  "justificacion": "Tensión constante, animación y giros de trama entre lo mejor de la serie; en MyAnimeList tiene 9.06.",
  "estudio": "Wit Studio",
  "episodios": "10 episodios",
  "plataformas": [
   "Crunchyroll",
   "Netflix"
  ],
  "veredicto": "Un clímax televisivo inolvidable donde cada revelación y cada batalla golpean con máxima intensidad."
 },
 {
  "id": "hunter-x-hunter-2011",
  "titulo": "Hunter x Hunter (2011)",
  "anio": 2011,
  "generos": [
   "Aventura",
   "Acción",
   "Fantasía",
   "Shonen"
  ],
  "nota": 9.03,
  "sinopsis": "Gon, un niño de 12 años, quiere convertirse en Hunter para encontrar a su padre. En el examen conoce a Killua, Kurapika y Leorio, y juntos se adentran en un mundo peligroso.",
  "justificacion": "Personajes muy bien escritos, sistema de poderes ingenioso y arcos que mantienen el nivel en sus 148 episodios; 9.03 en MyAnimeList.",
  "estudio": "Madhouse",
  "episodios": "148 episodios",
  "plataformas": [
   "Netflix",
   "Pluto TV"
  ],
  "veredicto": "Una obra maestra del shonen moderno que brilla por su inteligencia narrativa y evolución de personajes."
 },
 {
  "id": "one-punch-man",
  "titulo": "One Punch Man",
  "anio": 2015,
  "generos": [
   "Acción",
   "Comedia",
   "Superpoderes",
   "Seinen"
  ],
  "nota": 8.47,
  "sinopsis": "Saitama derrota a cualquier enemigo de un solo golpe y por eso vive aburrido. Junto al cyborg Genos se une a la Asociación de Héroes buscando volver a sentir la emoción de pelear.",
  "justificacion": "Humor y peleas con animación sobresaliente en la primera temporada; la historia es más simple que en otras series de su nivel (8.47 en MyAnimeList).",
  "estudio": "Madhouse",
  "episodios": "12 episodios",
  "plataformas": [
   "Netflix",
   "Crunchyroll"
  ],
  "veredicto": "Sátira brillante y espectáculo visual deslumbrante que convierte cada combate en pura diversión."
 },
 {
  "id": "mazinger-z",
  "titulo": "Mazinger Z",
  "anio": 1972,
  "generos": [
   "Mecha",
   "Acción",
   "Aventura",
   "Ciencia ficción",
   "Shonen"
  ],
  "nota": 7.31,
  "sinopsis": "El Dr. Infierno envía bestias mecánicas a conquistar el mundo. Koji Kabuto pilota Mazinger Z, un robot gigante de Súper Aleación Z, para detenerlo.",
  "justificacion": "Clásico fundador del género mecha: su animación es de su época, pero su influencia es enorme (7.31 en MyAnimeList).",
  "estudio": "Toei Animation",
  "episodios": "92 episodios",
  "plataformas": [
   "Sin confirmar (estuvo en Netflix Latinoamérica desde 2020)"
  ],
  "veredicto": "Una pieza histórica indispensable cuyo legado sigue vivo en toda la animación japonesa."
 },
 {
  "id": "inuyasha",
  "titulo": "InuYasha",
  "anio": 2000,
  "generos": [
   "Fantasía",
   "Acción",
   "Aventura",
   "Romance",
   "Shonen"
  ],
  "nota": 7.88,
  "sinopsis": "Kagome, una estudiante de 15 años, cae por un pozo hacia el Japón feudal. Allí conoce al semidemonio Inuyasha y juntos buscan los fragmentos de la Perla de Shikon.",
  "justificacion": "Mezcla muy buena de aventura, romance y mitología japonesa, con personajes memorables (7.88 en MyAnimeList).",
  "estudio": "Sunrise",
  "episodios": "167 episodios",
  "plataformas": [
   "Netflix",
   "Pluto TV"
  ],
  "veredicto": "Un clásico nostálgico con encanto propio que equilibra a la perfección aventura y romance."
 },
 {
  "id": "goblin-slayer",
  "titulo": "Goblin Slayer",
  "anio": 2018,
  "generos": [
   "Fantasía",
   "Acción",
   "Aventura",
   "Seinen"
  ],
  "nota": 7.41,
  "sinopsis": "Una sacerdotisa novata sobrevive a un ataque de goblins gracias al Goblin Slayer, un aventurero que dedica su vida a exterminarlos. Ella se une a él en sus misiones.",
  "justificacion": "Ambientación oscura y protagonista distinto a lo habitual; su tono duro no es para todos (7.41 en MyAnimeList).",
  "estudio": "White Fox",
  "episodios": "12 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Cruda, directa y enfocada en el lado más implacable de la fantasía oscura."
 },
 {
  "id": "los-caballeros-del-zodiaco-the-lost-canvas",
  "titulo": "Los Caballeros del Zodiaco: The Lost Canvas",
  "anio": 2009,
  "generos": [
   "Acción",
   "Aventura",
   "Fantasía",
   "Shonen"
  ],
  "nota": 8.0,
  "sinopsis": "Precuela ambientada en el siglo XVIII, durante la Guerra Santa entre Atenea y Hades. Tenma, futuro caballero de Pegaso, y su amigo Alone se ven envueltos en un destino que los enfrenta.",
  "justificacion": "Historia emotiva y personajes bien desarrollados que muchos fans prefieren sobre la serie original (8.00 en MyAnimeList).",
  "estudio": "TMS Entertainment",
  "episodios": "13 episodios (OVA)",
  "plataformas": [
   "Crunchyroll",
   "HBO Max"
  ],
  "veredicto": "Una precuela vibrante y emotiva que hace justicia total al espíritu épico de la franquicia."
 },
 {
  "id": "supercampeones-captain-tsubasa-2018",
  "titulo": "Supercampeones: Captain Tsubasa (2018)",
  "anio": 2018,
  "generos": [
   "Deportes",
   "Shonen"
  ],
  "nota": 7.44,
  "sinopsis": "Tsubasa Oozora vive para el fútbol. Se muda a Nankatsu, donde se encuentra con rivales y nuevos amigos mientras persigue su sueño de representar a Japón en el Mundial.",
  "justificacion": "Entretenida y fiel al espíritu clásico, aunque con ritmo lento en los partidos (7.44 en MyAnimeList).",
  "estudio": "David Production",
  "episodios": "52 episodios",
  "plataformas": [
   "Crunchyroll",
   "Netflix",
   "Pluto TV"
  ],
  "veredicto": "Un regreso respetuoso y entretenido que revive la emoción clásica del fútbol animado."
 },
 {
  "id": "violet-evergarden",
  "titulo": "Violet Evergarden",
  "anio": 2018,
  "generos": [
   "Drama",
   "Fantasía"
  ],
  "nota": 8.7,
  "sinopsis": "Tras el fin de la guerra, Violet, una antigua soldado que no entiende las emociones, trabaja como Muñeca de Recuerdos Automáticos escribiendo cartas ajenas para comprender el significado de las palabras.",
  "justificacion": "Animación de primer nivel, banda sonora y una historia muy emotiva (8.70 en MyAnimeList).",
  "estudio": "Kyoto Animation",
  "episodios": "13 episodios",
  "plataformas": [
   "Netflix"
  ],
  "veredicto": "Delicada, visualmente deslumbrante y profundamente humana en cada historia que cuenta."
 },
 {
  "id": "the-seven-deadly-sins-los-cuatro-jinetes-del-apocalipsis",
  "titulo": "The Seven Deadly Sins: Los cuatro jinetes del apocalipsis",
  "anio": 2023,
  "generos": [
   "Acción",
   "Aventura",
   "Fantasía",
   "Shonen"
  ],
  "nota": 7.23,
  "sinopsis": "Percival vive tranquilo con su abuelo en una isla sobre las nubes hasta que un intruso lo obliga a salir. En su viaje conoce aliados y descubre su vínculo con el fin del mundo.",
  "justificacion": "Buena aventura y personajes carismáticos, continuación de una saga muy querida (7.23 en MyAnimeList).",
  "estudio": "Telecom Animation Film",
  "episodios": "24 episodios",
  "plataformas": [
   "Netflix"
  ],
  "veredicto": "Una continuación ágil y aventurera que recupera el espíritu ligero de su universo."
 },
 {
  "id": "monster",
  "titulo": "Monster",
  "anio": 2004,
  "generos": [
   "Misterio",
   "Drama",
   "Suspenso",
   "Psicológico",
   "Seinen"
  ],
  "nota": 8.9,
  "sinopsis": "Un neurocirujano japonés en Alemania desobedece a su director para salvar la vida de un niño. Años después, ese acto regresa a perseguirlo y lo obliga a buscar al responsable de una serie de crímenes.",
  "justificacion": "Thriller psicológico con un ritmo y una tensión impecables; está en el top 25 de MyAnimeList (8.90).",
  "estudio": "Madhouse",
  "episodios": "74 episodios",
  "plataformas": [
   "Netflix",
   "Anime Onegai"
  ],
  "veredicto": "Un thriller adulto, absorbente y magistral que atrapa sin necesidad de fantasía ni artificios."
 },
 {
  "id": "code-geass-la-rebelion-de-lelouch-r2",
  "titulo": "Code Geass: La Rebelión de Lelouch R2",
  "anio": 2008,
  "generos": [
   "Acción",
   "Drama",
   "Ciencia ficción",
   "Mecha",
   "Suspenso"
  ],
  "nota": 8.92,
  "sinopsis": "Un año después de la Rebelión Negra, Lelouch vive en paz sin recordar su pasado mientras la resistencia busca a su líder desaparecido. C.C. intenta devolverle su propósito.",
  "justificacion": "Estrategia, giros constantes y un final muy comentado; 8.92 en MyAnimeList.",
  "estudio": "Sunrise",
  "episodios": "25 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Adictiva, teatral y coronada por uno de los cierres más memorables del anime."
 },
 {
  "id": "fate-zero-segunda-temporada",
  "titulo": "Fate/Zero (Segunda temporada)",
  "anio": 2012,
  "generos": [
   "Acción",
   "Fantasía",
   "Mitología"
  ],
  "nota": 8.53,
  "sinopsis": "La Cuarta Guerra del Santo Grial sigue sin un claro vencedor. Masters y Servants deben aliarse ante una amenaza que pone en riesgo la ciudad de Fuyuki.",
  "justificacion": "Animación de ufotable, peleas espectaculares y conflictos morales entre los personajes; 8.53 en MyAnimeList.",
  "estudio": "ufotable",
  "episodios": "12 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Fantasía oscura de alto calibre con una factura técnica impecable y gran peso dramático."
 },
 {
  "id": "rascal-does-not-dream-of-bunny-girl-senpai",
  "titulo": "Rascal Does Not Dream of Bunny Girl Senpai",
  "anio": 2018,
  "generos": [
   "Romance",
   "Drama",
   "Sobrenatural"
  ],
  "nota": 8.23,
  "sinopsis": "El Síndrome de la Pubertad, una enfermedad inexplicable que afecta a adolescentes, es real. Sakuta ayuda a Mai Sakurajima, una actriz a la que nadie nota vestida de conejita, y conoce a otras chicas afectadas.",
  "justificacion": "Diálogos inteligentes y personajes bien escritos que mezclan romance y drama con lo sobrenatural; 8.23 en MyAnimeList.",
  "estudio": "CloverWorks",
  "episodios": "13 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Ingeniosa, cercana y emocionalmente honesta más allá de su llamativa premisa."
 },
 {
  "id": "tengen-toppa-gurren-lagann",
  "titulo": "Tengen Toppa Gurren Lagann",
  "anio": 2007,
  "generos": [
   "Mecha",
   "Acción",
   "Aventura",
   "Ciencia ficción"
  ],
  "nota": 8.65,
  "sinopsis": "Simon y Kamina viven en una aldea subterránea hasta que descubren una misteriosa llave que activa un arma antigua. Con Yoko salen a la superficie para enfrentar a las bestias-hombre.",
  "justificacion": "Energía y emoción desbordantes, aunque su tramo final es algo exagerado (8.65 en MyAnimeList).",
  "estudio": "Gainax",
  "episodios": "27 episodios",
  "plataformas": [
   "Netflix"
  ],
  "veredicto": "Un torbellino de épica, optimismo y adrenalina que va siempre un paso más allá."
 },
 {
  "id": "one-piece",
  "titulo": "One Piece",
  "anio": 1999,
  "generos": [
   "Aventura",
   "Acción",
   "Fantasía",
   "Shonen"
  ],
  "nota": 8.72,
  "sinopsis": "Monkey D. Luffy, un joven con cuerpo de goma, forma una tripulación pirata y navega la Grand Line en busca del tesoro One Piece para convertirse en el Rey de los Piratas.",
  "justificacion": "Mundo enorme, personajes memorables y emoción en cada arco; 8.72 en MyAnimeList.",
  "estudio": "Toei Animation",
  "episodios": "1177+ episodios (en emisión)",
  "plataformas": [
   "Crunchyroll",
   "Netflix"
  ],
  "veredicto": "Una aventura irrepetible con una construcción de mundo monumental y un corazón enorme."
 },
 {
  "id": "bleach-guerra-sangrienta-de-los-mil-anos-la-calamidad",
  "titulo": "Bleach: Guerra Sangrienta de los Mil Años – La Calamidad",
  "anio": 2026,
  "generos": [
   "Acción",
   "Aventura",
   "Fantasía",
   "Shonen"
  ],
  "nota": 8.77,
  "sinopsis": "Parte final de la Guerra Sangrienta de los Mil Años, donde Shinigamis y Quincys libran la batalla decisiva por la Sociedad de Almas.",
  "justificacion": "Cierre épico con animación de gran nivel (8.77 en MyAnimeList).",
  "estudio": "Pierrot Films",
  "episodios": "10 episodios",
  "plataformas": [
   "Disney+"
  ],
  "veredicto": "Un regreso triunfal y visualmente impecable que eleva la recta final de la saga."
 },
 {
  "id": "trigun",
  "titulo": "Trigun",
  "anio": 1998,
  "generos": [
   "Acción",
   "Aventura",
   "Ciencia ficción"
  ],
  "nota": 8.22,
  "sinopsis": "Vash the Stampede tiene una recompensa de 60.000 millones de dólares y se le conoce como el Tifón Humanoide, pero en realidad es un pacifista que adora las donas. Dos agentes de seguros lo siguen mientras su pasado sale a la luz.",
  "justificacion": "Mezcla muy buena de humor y drama en un mundo estilo western futurista (8.22 en MyAnimeList).",
  "estudio": "Madhouse",
  "episodios": "26 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Carismática, entrañable y con un trasfondo moral más profundo de lo que aparenta al inicio."
 },
 {
  "id": "akame-ga-kill",
  "titulo": "Akame ga Kill!",
  "anio": 2014,
  "generos": [
   "Acción",
   "Aventura",
   "Fantasía",
   "Shonen"
  ],
  "nota": 7.49,
  "sinopsis": "Tatsumi, un joven de un pueblo pobre, se une a Night Raid, un grupo de asesinos que combate a un imperio corrupto.",
  "justificacion": "Buenas peleas y personajes, pero con altibajos en la historia y un final que no convence a todos (7.49 en MyAnimeList).",
  "estudio": "White Fox",
  "episodios": "24 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Ágil y sin miedo a arriesgar, ideal si buscas acción directa con un tono implacable."
 },
 {
  "id": "elfen-lied",
  "titulo": "Elfen Lied",
  "anio": 2004,
  "generos": [
   "Drama",
   "Terror",
   "Acción",
   "Romance",
   "Seinen"
  ],
  "nota": 7.45,
  "sinopsis": "Lucy, una Diclonius con cuernos y poderes telequinéticos, escapa de un laboratorio del gobierno. Tras una herida queda con personalidad dividida y es acogida por dos jóvenes.",
  "justificacion": "Historia intensa y banda sonora inolvidable, aunque con violencia muy explícita (7.45 en MyAnimeList).",
  "estudio": "Arms",
  "episodios": "13 episodios",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Perturbadora, melancólica y recordada por su fuerte contraste entre ternura y crudeza."
 },
 {
  "id": "frieren-beyond-journey-s-end",
  "titulo": "Frieren: Beyond Journey's End",
  "anio": 2023,
  "generos": [
   "Fantasía",
   "Aventura",
   "Drama",
   "Shonen"
  ],
  "nota": 9.24,
  "sinopsis": "Tras derrotar al Rey Demonio, la maga elfa Frieren, que vive más de mil años, comprende con el tiempo cuánto significó su grupo de héroes y emprende un nuevo viaje para entender a los humanos.",
  "justificacion": "Narrativa tranquila y emotiva, la serie mejor puntuada de MyAnimeList (9.24).",
  "estudio": "Madhouse",
  "episodios": "28 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Sensible, pausada y magistral: una joya moderna sobre el paso del tiempo y los recuerdos."
 },
 {
  "id": "yu-yu-hakusho-los-guerreros-del-mas-alla",
  "titulo": "Yu Yu Hakusho: Los guerreros del más allá",
  "anio": 1992,
  "generos": [
   "Acción",
   "Aventura",
   "Sobrenatural",
   "Shonen"
  ],
  "nota": 8.46,
  "sinopsis": "Yusuke Urameshi, un delincuente de 14 años, muere salvando a un niño y recibe una segunda oportunidad como Detective Espiritual junto a Kuwabara, Hiei y Kurama.",
  "justificacion": "Clásico del shonen con peleas y personajes memorables (8.46 en MyAnimeList).",
  "estudio": "Studio Pierrot",
  "episodios": "112 episodios",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Un pilar del género que sigue destacando por el carisma de su grupo protagonista."
 },
 {
  "id": "black-clover",
  "titulo": "Black Clover",
  "anio": 2017,
  "generos": [
   "Acción",
   "Fantasía",
   "Comedia",
   "Shonen"
  ],
  "nota": 8.15,
  "sinopsis": "Asta y Yuno, criados juntos en una iglesia, compiten por ser el próximo Rey Mago. Yuno tiene un talento mágico enorme; Asta no puede usar magia y entrena sin descanso.",
  "justificacion": "Protagonista carismático, mucha acción y humor, aunque es muy largo (8.15 en MyAnimeList).",
  "estudio": "Studio Pierrot",
  "episodios": "170 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Enérgica y perseverante: una aventura clásica de superación que gana fuerza con cada arco."
 },
 {
  "id": "mob-psycho-100-iii",
  "titulo": "Mob Psycho 100 III",
  "anio": 2022,
  "generos": [
   "Acción",
   "Comedia",
   "Sobrenatural",
   "Shonen"
  ],
  "nota": 8.72,
  "sinopsis": "Mob sigue ayudando a Reigen con casos paranormales mientras busca más independencia y madurez emocional.",
  "justificacion": "Cierre emotivo con animación muy creativa (8.72 en MyAnimeList).",
  "estudio": "Bones",
  "episodios": "12 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Un desenlace brillante y conmovedor que cierra con maestría el crecimiento de su protagonista."
 },
 {
  "id": "hellsing",
  "titulo": "Hellsing",
  "anio": 2001,
  "generos": [
   "Acción",
   "Terror",
   "Sobrenatural",
   "Seinen"
  ],
  "nota": 7.5,
  "sinopsis": "La organización Hellsing combate amenazas sobrenaturales. Envía a su vampiro Alucard a eliminar a otro vampiro, y Seras Victoria, una joven policía, termina convertida en parte del equipo.",
  "justificacion": "Ambientación oscura y protagonista carismático (7.50 en MyAnimeList).",
  "estudio": "Gonzo",
  "episodios": "13 episodios",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Estilizada, oscura y sostenida por uno de los antihéroes más imponentes del anime."
 },
 {
  "id": "black-jack",
  "titulo": "Black Jack",
  "anio": 1993,
  "generos": [
   "Drama",
   "Misterio"
  ],
  "nota": 7.77,
  "sinopsis": "Black Jack, un cirujano genio sin licencia, y su asistente Pinoko salvan vidas imposibles a precios exorbitantes mientras tratan enfermedades extrañas.",
  "justificacion": "Historias médicas con mucho corazón, de un clásico de Osamu Tezuka (7.77 en MyAnimeList).",
  "estudio": "Tezuka Productions",
  "episodios": "12 episodios (OVA)",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Sobria, humana y fascinante; un clásico atemporal del drama médico animado."
 },
 {
  "id": "samurai-x-rurouni-kenshin",
  "titulo": "Samurai X (Rurouni Kenshin)",
  "anio": 1996,
  "generos": [
   "Acción",
   "Aventura",
   "Romance",
   "Histórico",
   "Shonen"
  ],
  "nota": 8.27,
  "sinopsis": "Kenshin Himura, un exasesino legendario de la era Bakumatsu, vaga como espadachín prometiendo no volver a matar. Se instala en el dojo de Kaoru y protege a los más débiles.",
  "justificacion": "Clásico con gran protagonista y arcos memorables (8.27 en MyAnimeList).",
  "estudio": "Gallop, Studio Deen",
  "episodios": "94 episodios",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Un referente histórico que combina duelos memorables con una gran historia de redención."
 },
 {
  "id": "konosuba-bendiciones-para-este-mundo-maravilloso-3",
  "titulo": "KonoSuba: ¡Bendiciones para este mundo maravilloso! 3",
  "anio": 2024,
  "generos": [
   "Comedia",
   "Aventura",
   "Fantasía",
   "Isekai"
  ],
  "nota": 8.33,
  "sinopsis": "Kazuma, Aqua, Megumin y Darkness regresan y reciben una invitación de una princesa para contar sus supuestas hazañas, lo que desencadena una nueva aventura.",
  "justificacion": "Humor muy bueno con personajes que no fallan (8.33 en MyAnimeList).",
  "estudio": "Drive",
  "episodios": "11 episodios",
  "plataformas": [
   "Crunchyroll"
  ],
  "veredicto": "Comedia desatada con un elenco en estado de gracia que garantiza risas constantes."
 },
 {
  "id": "kingdom-tercera-temporada",
  "titulo": "Kingdom (Tercera temporada)",
  "anio": 2020,
  "generos": [
   "Acción",
   "Drama",
   "Histórico",
   "Seinen"
  ],
  "nota": 8.85,
  "sinopsis": "El ejército de Qin avanza hacia la unificación de China, pero una coalición de seis estados invade su territorio y pone al reino en peligro.",
  "justificacion": "Estrategia militar y batallas a gran escala muy bien contadas (8.85 en MyAnimeList).",
  "estudio": "Studio Pierrot, Studio Signpost",
  "episodios": "26 episodios",
  "plataformas": [
   "Sin confirmar"
  ],
  "veredicto": "Épica bélica de primer nivel donde cada estrategia y cada choque se sienten monumentales."
 },
 {
  "id": "las-quintillizas-5-toubun-no-hanayome",
  "titulo": "Las quintillizas (5-toubun no Hanayome)",
  "anio": 2019,
  "generos": [
   "Romance",
   "Comedia",
   "Escolar",
   "Shonen"
  ],
  "nota": 7.62,
  "sinopsis": "Futaro, un estudiante brillante de familia endeudada, acepta ser tutor de cinco hermanas quintillizas que no quieren estudiar.",
  "justificacion": "Entretenida, pero de las menos originales de su género (7.62 en MyAnimeList).",
  "estudio": "Tezuka Productions",
  "episodios": "12 episodios",
  "plataformas": [
   "Netflix",
   "Crunchyroll"
  ],
  "veredicto": "Ligera, simpática y entretenida para quienes disfrutan las comedias románticas escolares."
 }
];
