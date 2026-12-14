// Datos de las películas de CineClub (generados desde fichas_peliculas.xlsx)
const PELICULAS = [
 {
  "id": "deadpool",
  "titulo": "Deadpool",
  "anio": 2016,
  "generos": [
   "Acción",
   "Comedia",
   "Superhéroes",
   "Ciencia ficción"
  ],
  "nota": 7.7,
  "sinopsis": "Wade Wilson, un exmilitar convertido en mercenario, se somete a un experimento que le da una capacidad de curación acelerada pero lo deja desfigurado. Bajo la identidad de Deadpool, busca vengarse de quien arruinó su vida.",
  "justificacion": "Si buscas reírte y ver buena acción, esta es para ti. No se toma nada en serio y eso la hace muy divertida, aunque la historia es bastante simple.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 108,
  "director": "Tim Miller",
  "veredicto": "Irreverente, ágil y con mucha personalidad; perfecta si buscas acción sin filtros y humor ácido."
 },
 {
  "id": "avengers-infinity-war",
  "titulo": "Avengers: Infinity War",
  "anio": 2018,
  "generos": [
   "Acción",
   "Ciencia ficción",
   "Superhéroes",
   "Aventura"
  ],
  "nota": 7.9,
  "sinopsis": "Los Vengadores y sus aliados deben unirse para detener a Thanos, un titán que busca reunir las Gemas del Infinito y eliminar a la mitad de la vida del universo.",
  "justificacion": "Ver a tantos héroes juntos en una sola película es un puntazo. Thanos es un villano que da miedo y tiene sus razones, pero te conviene haber visto las películas anteriores.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 149,
  "director": "Anthony Russo y Joe Russo",
  "veredicto": "Un espectáculo épico donde el villano se roba la película y deja uno de los finales más impactantes del cine de superhéroes."
 },
 {
  "id": "spider-man-sin-camino-a-casa",
  "titulo": "Spider-Man: Sin camino a casa",
  "anio": 2021,
  "generos": [
   "Acción",
   "Aventura",
   "Ciencia ficción",
   "Superhéroes"
  ],
  "nota": 8.2,
  "sinopsis": "Tras revelarse su identidad, Peter Parker pide ayuda al Doctor Strange para que todos olviden quién es. El hechizo sale mal y abre el multiverso a viejos enemigos.",
  "justificacion": "Una de las mejores de Spider-Man. Tiene mucha emoción y momentos que los fans de toda la vida van a agradecer.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 148,
  "director": "Jon Watts",
  "veredicto": "Un regalo para cualquier seguidor del trepamuros que logra equilibrar nostalgia, humor y emoción genuina."
 },
 {
  "id": "john-wick",
  "titulo": "John Wick",
  "anio": 2014,
  "generos": [
   "Acción",
   "Suspenso / Thriller",
   "Crimen"
  ],
  "nota": 7.6,
  "sinopsis": "Un exsicario retirado sale de su retiro cuando un grupo de gánsteres le roba el auto y mata a su perro, último regalo de su difunta esposa.",
  "justificacion": "La historia es sencilla, pero las peleas están muy bien hechas y se entienden. Va directo a la acción, sin darle vueltas a nada.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 101,
  "director": "Chad Stahelski",
  "veredicto": "Cine de acción puro, elegante y coreografiado al milímetro que revitalizó el género."
 },
 {
  "id": "mision-imposible-repercusion",
  "titulo": "Misión Imposible: Repercusión",
  "anio": 2018,
  "generos": [
   "Acción",
   "Aventura",
   "Suspenso / Thriller"
  ],
  "nota": 8.7,
  "sinopsis": "Ethan Hunt y su equipo deben recuperar unas armas nucleares antes de que lleguen a manos de una organización terrorista, mientras la CIA sospecha de ellos.",
  "justificacion": "Sus escenas de acción se sienten reales y te dejan sin aliento. Es de las mejores de la saga y no te deja aburrirte ni un minuto.",
  "plataformas": [
   "Paramount+"
  ],
  "duracion": 147,
  "director": "Christopher McQuarrie",
  "veredicto": "Adrenalina de primer nivel con acrobacias reales que la colocan en lo más alto del cine de acción moderno."
 },
 {
  "id": "mad-max-furia-en-el-camino",
  "titulo": "Mad Max: Furia en el camino",
  "anio": 2015,
  "generos": [
   "Acción",
   "Ciencia ficción",
   "Aventura"
  ],
  "nota": 8.9,
  "sinopsis": "En un desierto postapocalíptico, Max se une a la comandante Furiosa para huir de un tirano que controla el agua y a un ejército de seguidores fanáticos.",
  "justificacion": "Casi toda es una persecución y aun así no cansa. Está tan bien hecha que casi no necesitas diálogos para entenderla.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 120,
  "director": "George Miller",
  "veredicto": "Una obra maestra del ritmo visual y la acción desenfrenada que no da un segundo de respiro."
 },
 {
  "id": "rapidos-y-furiosos-5in-control",
  "titulo": "Rápidos y furiosos: 5in control",
  "anio": 2011,
  "generos": [
   "Acción",
   "Crimen",
   "Suspenso / Thriller"
  ],
  "nota": 7.2,
  "sinopsis": "Dom Toretto, Brian y Mia huyen a Río de Janeiro y planean un último golpe contra un poderoso narcotraficante, mientras un agente federal los persigue.",
  "justificacion": "Es exagerada y poco creíble, pero justo eso la hace divertida. Disfrutarás el equipo de personajes y el gran robo del final.",
  "plataformas": [
   "Netflix",
   "Prime Video"
  ],
  "duracion": 130,
  "director": "Justin Lin",
  "veredicto": "El punto exacto donde la saga abrazó el espectáculo puro y encontró su fórmula más entretenida."
 },
 {
  "id": "piratas-del-caribe-la-maldicion-del-perla-negra",
  "titulo": "Piratas del Caribe: La maldición del Perla Negra",
  "anio": 2003,
  "generos": [
   "Aventura",
   "Fantasía",
   "Acción",
   "Comedia"
  ],
  "nota": 7.4,
  "sinopsis": "El herrero Will Turner se alía con el excéntrico pirata Jack Sparrow para rescatar a la hija del gobernador, secuestrada por una tripulación maldita.",
  "justificacion": "Jack Sparrow es el alma de esta película, no vas a poder dejar de mirarlo. Piratas, tesoros y maldiciones en una aventura que siempre se disfruta.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 143,
  "director": "Gore Verbinski",
  "veredicto": "Aventura clásica con ritmo impecable y un personaje icónico que sostiene cada escena."
 },
 {
  "id": "jumanji-en-la-selva",
  "titulo": "Jumanji: En la selva",
  "anio": 2017,
  "generos": [
   "Aventura",
   "Comedia",
   "Acción",
   "Fantasía"
  ],
  "nota": 6.8,
  "sinopsis": "Cuatro adolescentes en detención quedan atrapados dentro de un videojuego y deben superar sus niveles asumiendo los avatares de personajes muy distintos a ellos.",
  "justificacion": "Una película ligera para pasar el rato. Lo más gracioso es ver a cada adolescente actuando dentro de un cuerpo muy distinto al suyo.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 119,
  "director": "Jake Kasdan",
  "veredicto": "Una propuesta fresca y muy simpática que cumple con creces como entretenimiento ligero."
 },
 {
  "id": "una-aventura-extraordinaria",
  "titulo": "Una aventura extraordinaria",
  "anio": 2012,
  "generos": [
   "Aventura",
   "Drama",
   "Fantasía"
  ],
  "nota": 8.2,
  "sinopsis": "Un joven indio sobrevive a un naufragio y queda a la deriva en el océano Pacífico en un bote salvavidas, acompañado únicamente por un tigre de Bengala.",
  "justificacion": "Sus paisajes en el mar son preciosos y la historia te deja pensando. Tiene partes lentas, pero el final hace que valga la pena.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 127,
  "director": "Ang Lee",
  "veredicto": "Visualmente deslumbrante y con un trasfondo espiritual que permanece mucho después de los créditos."
 },
 {
  "id": "indiana-jones-y-los-cazadores-del-arca-perdida",
  "titulo": "Indiana Jones y los cazadores del arca perdida",
  "anio": 1981,
  "generos": [
   "Aventura",
   "Acción",
   "Fantasía"
  ],
  "nota": 8.7,
  "sinopsis": "En 1936, el arqueólogo Indiana Jones debe encontrar el Arca de la Alianza antes que los nazis, que quieren usarla como arma.",
  "justificacion": "Una aventura de las de siempre, con tesoros, trampas y persecuciones. Aunque ya es vieja, sigue siendo emocionante gracias al carisma de Indiana Jones.",
  "plataformas": [
   "Paramount+",
   "Prime Video"
  ],
  "duracion": 115,
  "director": "Steven Spielberg",
  "veredicto": "El molde definitivo del cine de aventuras: ritmo perfecto, humor y carisma inagotable."
 },
 {
  "id": "la-momia",
  "titulo": "La momia",
  "anio": 1999,
  "generos": [
   "Aventura",
   "Acción",
   "Fantasía",
   "Terror / Horror"
  ],
  "nota": 5.8,
  "sinopsis": "En el Egipto de 1926, un aventurero, una bibliotecaria y su hermano despiertan por accidente a un sacerdote momificado que busca recuperar su poder.",
  "justificacion": "No es perfecta, pero es muy divertida. Mezcla aventura, humor y un poquito de miedo, y es muy fácil de ver.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 125,
  "director": "Stephen Sommers",
  "veredicto": "Encantadora, nostálgica y con el equilibrio justo entre aventura pulp y diversión sin pretensiones."
 },
 {
  "id": "los-juegos-del-hambre-en-llamas",
  "titulo": "Los juegos del hambre: En llamas",
  "anio": 2013,
  "generos": [
   "Aventura",
   "Ciencia ficción",
   "Acción",
   "Drama"
  ],
  "nota": 8.0,
  "sinopsis": "Katniss y Peeta, vencedores de los Juegos, viajan por los distritos mientras crece la rebelión. El Capitolio los obliga a participar de nuevo en una edición especial.",
  "justificacion": "Es más intensa que la primera y hay más en juego. Jennifer Lawrence hace que sientas el miedo y la fuerza de Katniss.",
  "plataformas": [
   "Netflix",
   "Prime Video"
  ],
  "duracion": 146,
  "director": "Francis Lawrence",
  "veredicto": "Supera a su antecesora en tensión, escala y profundidad emocional."
 },
 {
  "id": "interestelar",
  "titulo": "Interestelar",
  "anio": 2014,
  "generos": [
   "Ciencia ficción",
   "Aventura",
   "Drama"
  ],
  "nota": 7.8,
  "sinopsis": "Con la Tierra al borde del colapso, un grupo de astronautas viaja a través de un agujero de gusano en busca de un nuevo hogar para la humanidad.",
  "justificacion": "Una historia del espacio con el amor de un papá por su hija en el centro. Es larga y a veces cuesta entender la ciencia, pero la música y las escenas te atrapan.",
  "plataformas": [
   "Paramount+"
  ],
  "duracion": 169,
  "director": "Christopher Nolan",
  "veredicto": "Ambiciosa, emocionante y respaldada por una banda sonora inolvidable que eleva su lado más humano."
 },
 {
  "id": "matrix",
  "titulo": "Matrix",
  "anio": 1999,
  "generos": [
   "Ciencia ficción",
   "Acción",
   "Suspenso / Thriller"
  ],
  "nota": 8.1,
  "sinopsis": "Un programador descubre que la realidad que conoce es una simulación creada por máquinas y se une a un grupo rebelde para liberar a la humanidad.",
  "justificacion": "Te hace preguntarte si lo que vives es real. Sus peleas y efectos fueron algo nuevo en su época y todavía se ven geniales.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 136,
  "director": "Lana Wachowski y Lilly Wachowski",
  "veredicto": "Un antes y un después en la ciencia ficción moderna que sigue tan vigente e hipnótica como en su estreno."
 },
 {
  "id": "avatar",
  "titulo": "Avatar",
  "anio": 2009,
  "generos": [
   "Ciencia ficción",
   "Aventura",
   "Acción",
   "Fantasía"
  ],
  "nota": 8.1,
  "sinopsis": "Un exmarine parapléjico es enviado al planeta Pandora para infiltrarse entre los nativos na'vi, pero termina dividido entre su misión y su nueva comunidad.",
  "justificacion": "Pandora es tan hermosa que parece otro mundo. La historia es simple, pero visualmente es una de las mejores que vas a ver.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 162,
  "director": "James Cameron",
  "veredicto": "Una experiencia inmersiva de primer orden que brilla por la construcción de su mundo."
 },
 {
  "id": "duna-parte-dos",
  "titulo": "Duna: Parte Dos",
  "anio": 2024,
  "generos": [
   "Ciencia ficción",
   "Aventura",
   "Drama",
   "Acción"
  ],
  "nota": 8.5,
  "sinopsis": "Paul Atreides se une a los fremen para vengar a su familia y enfrentarse al imperio, mientras debe decidir cuál será su verdadero destino.",
  "justificacion": "Se ve espectacular y su mundo está muy bien construido. Es larga y seria, pero la historia mejora mucho respecto a la primera parte.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 166,
  "director": "Denis Villeneuve",
  "veredicto": "Ciencia ficción monumental con una puesta en escena imponente que consolida la saga."
 },
 {
  "id": "alien-el-octavo-pasajero",
  "titulo": "Alien: El octavo pasajero",
  "anio": 1979,
  "generos": [
   "Ciencia ficción",
   "Terror / Horror",
   "Suspenso / Thriller"
  ],
  "nota": 8.9,
  "sinopsis": "La tripulación de una nave comercial recoge una señal desconocida y, sin saberlo, permite que una criatura mortal entre a bordo.",
  "justificacion": "Da miedo sin enseñar demasiado: lo que asusta es el silencio y no saber dónde está la criatura. Aunque es de 1979, todavía te pone tenso.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 117,
  "director": "Ridley Scott",
  "veredicto": "Una clase magistral de atmósfera y suspenso espacial que no ha envejecido un solo día."
 },
 {
  "id": "titanes-del-pacifico",
  "titulo": "Titanes del Pacífico",
  "anio": 2013,
  "generos": [
   "Ciencia ficción",
   "Acción",
   "Aventura"
  ],
  "nota": 6.7,
  "sinopsis": "Para frenar a monstruos gigantes que surgen del océano, la humanidad crea robots colosales pilotados por dos personas conectadas mentalmente.",
  "justificacion": "Robots gigantes contra monstruos, ¿qué más se puede pedir? La historia es sencilla, pero las peleas son muy divertidas.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 131,
  "director": "Guillermo del Toro",
  "veredicto": "Puro espectáculo visual hecho con cariño por el género mecha y los monstruos gigantes."
 },
 {
  "id": "tron-el-legado",
  "titulo": "Tron: El legado",
  "anio": 2010,
  "generos": [
   "Ciencia ficción",
   "Acción",
   "Aventura"
  ],
  "nota": 5.6,
  "sinopsis": "Sam Flynn entra a un mundo digital creado por su padre desaparecido y descubre que su legado está en peligro dentro del sistema.",
  "justificacion": "Visualmente es muy bonita, con luces de neón y buena música de Daft Punk. Lo flojo es la historia, que no engancha tanto.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 125,
  "director": "Joseph Kosinski",
  "veredicto": "Un festín audiovisual hipnótico cuya estética y música compensan con creces su sencillez narrativa."
 },
 {
  "id": "y-donde-estan-las-rubias",
  "titulo": "¿Y dónde están las rubias?",
  "anio": 2004,
  "generos": [
   "Comedia",
   "Crimen",
   "Acción"
  ],
  "nota": 6.8,
  "sinopsis": "Dos agentes del FBI se disfrazan de mujeres rubias de la alta sociedad para proteger a un par de herederas amenazadas por un secuestro.",
  "justificacion": "Una locura de comedia que no tiene mucho sentido, pero te hace reír. Ideal para verla con amigos y pasarla bien.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 109,
  "director": "Keenen Ivory Wayans",
  "veredicto": "Absurda, exagerada y todo un clásico del humor sin filtros para reír sin pensar."
 },
 {
  "id": "son-como-ninos",
  "titulo": "Son como niños",
  "anio": 2010,
  "generos": [
   "Comedia",
   "Familiar"
  ],
  "nota": 7.1,
  "sinopsis": "Cinco amigos de la infancia se reúnen con sus familias en una casa de lago para el fin de semana tras la muerte de su antiguo entrenador.",
  "justificacion": "Una comedia simple para reírse un rato en grupo o en familia. No es lo mejor del cine, pero las bromas entre amigos funcionan.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 102,
  "director": "Dennis Dugan",
  "veredicto": "Comedia ligera y cercana que funciona por la naturalidad y química de su reparto."
 },
 {
  "id": "que-paso-ayer",
  "titulo": "¿Qué pasó ayer?",
  "anio": 2009,
  "generos": [
   "Comedia",
   "Misterio",
   "Crimen"
  ],
  "nota": 7.6,
  "sinopsis": "Tres amigos despiertan tras una despedida de soltero en Las Vegas sin recordar nada, y con el novio desaparecido.",
  "justificacion": "Armar lo que pasó en una noche que nadie recuerda es un misterio muy divertido. Tiene escenas graciosísimas y un final genial.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 100,
  "director": "Todd Phillips",
  "veredicto": "Una de las comedias más efectivas de su década, con un ritmo enredado que nunca pierde chispa."
 },
 {
  "id": "bad-boys-para-siempre",
  "titulo": "Bad Boys para siempre",
  "anio": 2020,
  "generos": [
   "Comedia",
   "Acción",
   "Crimen",
   "Suspenso / Thriller"
  ],
  "nota": 6.7,
  "sinopsis": "Los detectives Mike Lowrey y Marcus Burnett vuelven a trabajar juntos cuando un asesino empieza a atacar a personas cercanas a Mike.",
  "justificacion": "Lo mejor es la relación entre los dos policías: se pelean y se burlan, pero se cuidan. Tiene buena acción y es muy entretenida.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 124,
  "director": "Adil El Arbi y Bilall Fallah",
  "veredicto": "Un regreso sorprendentemente sólido que aprovecha al máximo el carisma de su dupla protagonista."
 },
 {
  "id": "ocean-s-8-las-estafadoras",
  "titulo": "Ocean's 8: Las estafadoras",
  "anio": 2018,
  "generos": [
   "Comedia",
   "Crimen",
   "Suspenso / Thriller"
  ],
  "nota": 6.4,
  "sinopsis": "Debbie Ocean sale de prisión y reúne a un equipo de expertas para robar un collar valioso durante la gala del Met.",
  "justificacion": "Un robo planeado solo por mujeres y con mucho estilo. No es tan ingeniosa como las anteriores, pero se ve bien y es divertida.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 110,
  "director": "Gary Ross",
  "veredicto": "Elegante, ágil y entretenida, ideal para disfrutar un golpe con mucho glamour."
 },
 {
  "id": "una-esposa-de-mentiras",
  "titulo": "Una esposa de mentiras",
  "anio": 2011,
  "generos": [
   "Comedia",
   "Romance"
  ],
  "nota": 6.4,
  "sinopsis": "Un cirujano plástico finge estar casado para seducir a mujeres y le pide a su asistente que haga el papel de su esposa, lo que complica todo cuando aparece su familia.",
  "justificacion": "Una comedia romántica ligera para ver sin pensar mucho. El ambiente de Hawái y los chistes entre Sandler y Aniston la hacen agradable.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 117,
  "director": "Dennis Dugan",
  "veredicto": "Simpática y fácil de ver, apoyada en una pareja cómica que siempre funciona."
 },
 {
  "id": "no-se-aceptan-devoluciones",
  "titulo": "No se aceptan devoluciones",
  "anio": 2013,
  "generos": [
   "Comedia",
   "Drama",
   "Familiar"
  ],
  "nota": 8.2,
  "sinopsis": "Un hombre sin responsabilidades recibe de pronto a una bebé que dice ser su hija y decide viajar a Los Ángeles para encontrar a su madre.",
  "justificacion": "Empieza como comedia y termina llegándote al corazón. La relación entre el papá y la niña es lo mejor, y puede que se te escape una lágrima.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 122,
  "director": "Eugenio Derbez",
  "veredicto": "Una montaña rusa emocional que pasa de la carcajada al nudo en la garganta con total naturalidad."
 },
 {
  "id": "lo-imposible",
  "titulo": "Lo imposible",
  "anio": 2012,
  "generos": [
   "Drama",
   "Suspenso / Thriller",
   "Histórico"
  ],
  "nota": 7.7,
  "sinopsis": "Basada en hechos reales, narra cómo una familia que vacaciona en Tailandia es separada por el tsunami de 2004 y lucha por reencontrarse.",
  "justificacion": "Es dura, pero está muy bien hecha. Te hace sentir el miedo de una familia que lucha por volver a encontrarse después del tsunami.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 114,
  "director": "J. A. Bayona",
  "veredicto": "Angustiante, conmovedora y sostenida por actuaciones entregadas de principio a fin."
 },
 {
  "id": "el-senor-de-los-anillos-el-retorno-del-rey",
  "titulo": "El Señor de los Anillos: El retorno del rey",
  "anio": 2003,
  "generos": [
   "Drama",
   "Fantasía",
   "Aventura",
   "Acción"
  ],
  "nota": 9.2,
  "sinopsis": "Mientras Frodo y Sam se acercan al Monte del Destino, Aragorn y sus aliados enfrentan la batalla final contra las fuerzas de Sauron.",
  "justificacion": "Cierra la trilogía de la mejor manera, con batallas enormes y un final muy emotivo. Es larguísima, pero no se siente pesada.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 201,
  "director": "Peter Jackson",
  "veredicto": "Un desenlace monumental a la altura de la leyenda, emotivo y épico hasta el último minuto."
 },
 {
  "id": "el-hombre-arana-2",
  "titulo": "El Hombre Araña 2",
  "anio": 2004,
  "generos": [
   "Drama",
   "Acción",
   "Superhéroes",
   "Ciencia ficción"
  ],
  "nota": 8.3,
  "sinopsis": "Peter Parker intenta equilibrar su vida personal con su papel de superhéroe mientras el doctor Octavius se convierte en una amenaza para la ciudad.",
  "justificacion": "Peter también tiene problemas de la vida real, no solo peleas con villanos. El Doctor Octopus es un gran villano y la escena del tren es genial.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 127,
  "director": "Sam Raimi",
  "veredicto": "El equilibrio ideal entre espectáculo superheroico y el drama humano detrás de la máscara."
 },
 {
  "id": "avengers-endgame",
  "titulo": "Avengers: Endgame",
  "anio": 2019,
  "generos": [
   "Drama",
   "Ciencia ficción",
   "Superhéroes",
   "Acción",
   "Aventura"
  ],
  "nota": 8.5,
  "sinopsis": "Tras la derrota ante Thanos, los Vengadores supervivientes buscan una forma de revertir el daño y restaurar el universo.",
  "justificacion": "Un cierre muy emotivo después de tantas películas de Marvel. Brilla más por los personajes y sus despedidas que por la acción.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 181,
  "director": "Anthony Russo y Joe Russo",
  "veredicto": "La culminación perfecta para más de una década de historias, hecha para emocionar a lo grande."
 },
 {
  "id": "el-senor-de-los-anillos-la-comunidad-del-anillo",
  "titulo": "El Señor de los Anillos: La Comunidad del Anillo",
  "anio": 2001,
  "generos": [
   "Fantasía",
   "Aventura",
   "Drama",
   "Acción"
  ],
  "nota": 9.1,
  "sinopsis": "El hobbit Frodo hereda un anillo con un poder oscuro y, junto a un grupo de compañeros, emprende un viaje para destruirlo.",
  "justificacion": "El comienzo perfecto de la aventura. Los paisajes, la música y los personajes hacen que se sienta como un viaje de verdad.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 178,
  "director": "Peter Jackson",
  "veredicto": "El inicio de un viaje inolvidable que estableció el estándar dorado de la fantasía en el cine."
 },
 {
  "id": "harry-potter-y-el-prisionero-de-azkaban",
  "titulo": "Harry Potter y el prisionero de Azkaban",
  "anio": 2004,
  "generos": [
   "Fantasía",
   "Aventura",
   "Misterio",
   "Familiar"
  ],
  "nota": 8.4,
  "sinopsis": "En su tercer año en Hogwarts, Harry se entera de que un peligroso prisionero ha escapado de Azkaban y que podría estar tras él.",
  "justificacion": "De las mejores de Harry Potter porque es más oscura y misteriosa. El giro del tiempo y el personaje de Sirius la hacen especial.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 142,
  "director": "Alfonso Cuarón",
  "veredicto": "El punto de madurez de la saga, con una atmósfera mucho más rica y cinematográfica."
 },
 {
  "id": "el-laberinto-del-fauno",
  "titulo": "El laberinto del fauno",
  "anio": 2006,
  "generos": [
   "Fantasía",
   "Drama",
   "Bélico",
   "Terror / Horror"
  ],
  "nota": 9.2,
  "sinopsis": "En la España de 1944, una niña descubre un mundo fantástico que contrasta con la violencia de la posguerra en la que vive.",
  "justificacion": "Es bonita y triste a la vez, con criaturas que dan algo de miedo. Mezcla la fantasía con la guerra, y eso la hace muy especial.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 118,
  "director": "Guillermo del Toro",
  "veredicto": "Una fábula oscura, poética y desgarradora que confirma el mejor cine fantástico en español."
 },
 {
  "id": "coraline-y-la-puerta-secreta",
  "titulo": "Coraline y la puerta secreta",
  "anio": 2009,
  "generos": [
   "Fantasía",
   "Animación",
   "Terror / Horror",
   "Aventura",
   "Familiar"
  ],
  "nota": 8.2,
  "sinopsis": "Coraline descubre una puerta que lleva a una versión paralela de su vida, donde todo parece mejor, pero esconde un peligro.",
  "justificacion": "Parece infantil, pero da bastante miedo, y eso es lo bueno. Su animación hecha a mano se ve preciosa.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 100,
  "director": "Henry Selick",
  "veredicto": "Una joya artesanal inquietante y fascinante que atrapa tanto a jóvenes como a adultos."
 },
 {
  "id": "las-cronicas-de-narnia-el-leon-la-bruja-y-el-ropero",
  "titulo": "Las Crónicas de Narnia: El león, la bruja y el ropero",
  "anio": 2005,
  "generos": [
   "Fantasía",
   "Aventura",
   "Familiar"
  ],
  "nota": 7.3,
  "sinopsis": "Cuatro hermanos descubren, a través de un ropero, el reino mágico de Narnia, donde deberán ayudar a Aslan a derrotar a la Bruja Blanca.",
  "justificacion": "Una buena aventura para ver en familia, con mucha magia y animales que hablan. No es la más original, pero el viaje de los hermanos engancha.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 143,
  "director": "Andrew Adamson",
  "veredicto": "Un relato clásico de fantasía con encanto familiar y una ambientación invernal memorable."
 },
 {
  "id": "star-wars-el-imperio-contraataca",
  "titulo": "Star Wars: El Imperio contraataca",
  "anio": 1980,
  "generos": [
   "Fantasía",
   "Ciencia ficción",
   "Aventura",
   "Acción"
  ],
  "nota": 8.8,
  "sinopsis": "El Imperio persigue a los rebeldes tras su derrota en Yavin, mientras Luke entrena con Yoda y Han Solo y la princesa Leia huyen de Darth Vader.",
  "justificacion": "De las de Star Wars más queridas porque todo se vuelve más serio y oscuro. El final te deja con ganas de seguir viendo.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 124,
  "director": "Irvin Kershner",
  "veredicto": "Más oscura, madura y audaz: la entrega que elevó la saga a mito moderno."
 },
 {
  "id": "el-mundo-magico-de-terabithia",
  "titulo": "El mundo mágico de Terabithia",
  "anio": 2007,
  "generos": [
   "Fantasía",
   "Drama",
   "Aventura",
   "Familiar"
  ],
  "nota": 7.7,
  "sinopsis": "Dos niños de colegio crean un reino imaginario en el bosque, al que llaman Terabithia, y que les ayuda a enfrentar sus problemas cotidianos.",
  "justificacion": "Una historia bonita de amistad, pero también muy triste. Habla de cómo la imaginación ayuda cuando estás pasando por algo difícil.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 96,
  "director": "Gábor Csupó",
  "veredicto": "Sensible, honesta y mucho más profunda de lo que aparenta a primera vista."
 },
 {
  "id": "coco",
  "titulo": "Coco",
  "anio": 2017,
  "generos": [
   "Animación",
   "Fantasía",
   "Familiar",
   "Musical",
   "Aventura"
  ],
  "nota": 8.7,
  "sinopsis": "Miguel, un niño que sueña con ser músico a pesar de la prohibición de su familia, viaja al mundo de los muertos durante el Día de Muertos.",
  "justificacion": "Te hace reír y también llorar. Habla de la familia, de los recuerdos y de seguir tus sueños, y su música es hermosa.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 105,
  "director": "Lee Unkrich y Adrian Molina",
  "veredicto": "Colorida, entrañable y profundamente emotiva; una carta de amor a la familia y la memoria."
 },
 {
  "id": "shrek-2",
  "titulo": "Shrek 2",
  "anio": 2004,
  "generos": [
   "Animación",
   "Comedia",
   "Fantasía",
   "Familiar",
   "Romance"
  ],
  "nota": 7.9,
  "sinopsis": "Shrek y Fiona viajan al reino de Muy Muy Lejano para conocer a los padres de ella, quienes no esperaban que su yerno fuera un ogro.",
  "justificacion": "Es más graciosa que la primera. El Gato con Botas es lo mejor y las burlas a los cuentos de hadas siguen funcionando.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 93,
  "director": "Andrew Adamson, Kelly Asbury y Conrad Vernon",
  "veredicto": "Una secuela brillante que supera a la original en ingenio, ritmo y humor para todas las edades."
 },
 {
  "id": "toy-story-3",
  "titulo": "Toy Story 3",
  "anio": 2010,
  "generos": [
   "Animación",
   "Aventura",
   "Comedia",
   "Familiar",
   "Fantasía"
  ],
  "nota": 9.1,
  "sinopsis": "Cuando Andy se prepara para ir a la universidad, los juguetes terminan por error en una guardería que resulta ser menos amigable de lo que parece.",
  "justificacion": "Es muy divertida, pero prepárate para llorar con el final. Habla de crecer y de despedirse de la infancia.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 103,
  "director": "Lee Unkrich",
  "veredicto": "Un cierre conmovedor y redondo que convierte la nostalgia en cine de altísimo nivel."
 },
 {
  "id": "intensa-mente",
  "titulo": "Intensa-Mente",
  "anio": 2015,
  "generos": [
   "Animación",
   "Comedia",
   "Aventura",
   "Familiar",
   "Fantasía"
  ],
  "nota": 9.1,
  "sinopsis": "Dentro de la mente de Riley, una niña de once años, las emociones Alegría, Tristeza, Furia, Miedo y Desagrado intentan guiarla tras una mudanza difícil.",
  "justificacion": "Ver las emociones como personajes es una idea genial. Es divertida y te recuerda que está bien sentirse triste a veces.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 95,
  "director": "Pete Docter",
  "veredicto": "Ingeniosa, tierna y brillante al traducir emociones complejas en una aventura inolvidable."
 },
 {
  "id": "ratatouille",
  "titulo": "Ratatouille",
  "anio": 2007,
  "generos": [
   "Animación",
   "Comedia",
   "Familiar",
   "Fantasía"
  ],
  "nota": 9.1,
  "sinopsis": "Remy, una rata con un gran talento culinario, se alía con un joven cocinero en París para cumplir su sueño de convertirse en chef.",
  "justificacion": "La historia de una rata que sueña con cocinar. Te dan ganas de perseguir tus sueños, y la comida se ve riquísima.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 111,
  "director": "Brad Bird",
  "veredicto": "Encantadora, sofisticada y llena de pasión por el arte de crear algo propio."
 },
 {
  "id": "kung-fu-panda-2",
  "titulo": "Kung Fu Panda 2",
  "anio": 2011,
  "generos": [
   "Animación",
   "Acción",
   "Comedia",
   "Aventura",
   "Familiar"
  ],
  "nota": 7.3,
  "sinopsis": "Po y los Cinco Furiosos deben detener a un pavo real que planea conquistar China con un arma capaz de acabar con el kung fu.",
  "justificacion": "Sigue siendo muy graciosa y tiene peleas geniales. Conoces más del pasado de Po, aunque es algo más seria que la primera.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 91,
  "director": "Jennifer Yuh Nelson",
  "veredicto": "Divertida, vibrante y con un corazón dramático mucho más profundo de lo esperado."
 },
 {
  "id": "zootopia",
  "titulo": "Zootopia",
  "anio": 2016,
  "generos": [
   "Animación",
   "Comedia",
   "Aventura",
   "Crimen",
   "Familiar"
  ],
  "nota": 8.4,
  "sinopsis": "En una ciudad habitada por animales, una coneja policía y un zorro estafador investigan juntos la desaparición de varios ciudadanos.",
  "justificacion": "Parece solo para niños, pero habla de los prejuicios de una forma que todos entendemos. Judy y Nick son una pareja genial y el misterio mantiene el interés.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 108,
  "director": "Byron Howard y Rich Moore",
  "veredicto": "Inteligente, ágil y con una dupla protagonista irresistible que funciona a múltiples niveles."
 },
 {
  "id": "titanic",
  "titulo": "Titanic",
  "anio": 1997,
  "generos": [
   "Romance",
   "Drama",
   "Histórico"
  ],
  "nota": 8.1,
  "sinopsis": "En el viaje inaugural del Titanic, una joven aristócrata y un artista de clase baja se enamoran poco antes del hundimiento del barco.",
  "justificacion": "Es larga, pero se pasa rápido gracias a su historia de amor. El final es muy triste y se nota todo el trabajo que tiene detrás.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 194,
  "director": "James Cameron",
  "veredicto": "Un clásico monumental que combina romance épico y espectáculo histórico como pocas películas."
 },
 {
  "id": "diario-de-una-pasion",
  "titulo": "Diario de una pasión",
  "anio": 2004,
  "generos": [
   "Romance",
   "Drama"
  ],
  "nota": 6.1,
  "sinopsis": "Un anciano le lee a una mujer la historia de dos jóvenes de clases distintas que se enamoran en el verano de 1940 y son separados por sus familias.",
  "justificacion": "Una historia de amor muy clásica y emotiva. A veces es demasiado dramática, pero la química de los protagonistas la hace especial.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 123,
  "director": "Nick Cassavetes",
  "veredicto": "Romance intenso y nostálgico hecho a medida para quienes disfrutan las grandes historias de amor."
 },
 {
  "id": "orgullo-y-prejuicio",
  "titulo": "Orgullo y prejuicio",
  "anio": 2005,
  "generos": [
   "Romance",
   "Drama",
   "Histórico"
  ],
  "nota": 8.2,
  "sinopsis": "Elizabeth Bennet, una joven de la Inglaterra rural del siglo XIX, debe lidiar con las presiones del matrimonio y con su atracción hacia el orgulloso señor Darcy.",
  "justificacion": "Elizabeth y Darcy se van conociendo poco a poco, con muchas peleas por el camino. Los paisajes y los vestidos se ven preciosos.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 129,
  "director": "Joe Wright",
  "veredicto": "Elegante, romántica y llena de ingenio, con una puesta en escena exquisita."
 },
 {
  "id": "yo-antes-de-ti",
  "titulo": "Yo antes de ti",
  "anio": 2016,
  "generos": [
   "Romance",
   "Drama",
   "Comedia"
  ],
  "nota": 6.8,
  "sinopsis": "Louisa, una joven sin rumbo, empieza a trabajar como cuidadora de Will, un hombre que quedó parapléjico, y ambos transforman la vida del otro.",
  "justificacion": "Es de esas en las que necesitas pañuelos. La relación entre los dos protagonistas es lo mejor, aunque el tema es delicado.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 106,
  "director": "Thea Sharrock",
  "veredicto": "Íntima y emotiva, sostenida por dos protagonistas con una química natural que conmueve."
 },
 {
  "id": "bajo-la-misma-estrella",
  "titulo": "Bajo la misma estrella",
  "anio": 2014,
  "generos": [
   "Romance",
   "Drama"
  ],
  "nota": 7.5,
  "sinopsis": "Hazel y Gus, dos adolescentes que se conocen en un grupo de apoyo para jóvenes con cáncer, inician una relación y viajan juntos a Ámsterdam.",
  "justificacion": "Triste pero muy bonita, con personajes que hablan como adolescentes de verdad. No es solo una historia de enfermedad, sino de vivir.",
  "plataformas": [
   "Disney+"
  ],
  "duracion": 126,
  "director": "Josh Boone",
  "veredicto": "Sincera, luminosa y desgarradora sin caer en el melodrama fácil."
 },
 {
  "id": "la-la-land-una-historia-de-amor",
  "titulo": "La La Land: Una historia de amor",
  "anio": 2016,
  "generos": [
   "Romance",
   "Drama",
   "Musical",
   "Comedia"
  ],
  "nota": 8.8,
  "sinopsis": "En Los Ángeles, una aspirante a actriz y un pianista de jazz se enamoran mientras intentan cumplir sus sueños profesionales.",
  "justificacion": "Se ve muy linda, con música y colores que enamoran. Su final es agridulce, pero justo eso la hace más real.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 128,
  "director": "Damien Chazelle",
  "veredicto": "Vibrante, melancólica y visualmente arrebatadora; un musical moderno con alma clásica."
 },
 {
  "id": "como-si-fuera-la-primera-vez",
  "titulo": "Como si fuera la primera vez",
  "anio": 2004,
  "generos": [
   "Romance",
   "Comedia"
  ],
  "nota": 5.4,
  "sinopsis": "Henry se enamora de Lucy, una mujer que sufre pérdida de memoria reciente y olvida cada día lo vivido el anterior, por lo que debe conquistarla de nuevo cada mañana.",
  "justificacion": "Una comedia romántica muy tierna y divertida. Enamorar a la misma persona cada día es una idea original y las escenas de Adam Sandler y Drew Barrymore son lindas.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 99,
  "director": "Peter Segal",
  "veredicto": "Dulce, simpática y con un encanto romántico que resiste muy bien el paso del tiempo."
 },
 {
  "id": "nosotros",
  "titulo": "Nosotros",
  "anio": 2019,
  "generos": [
   "Suspenso / Thriller",
   "Terror / Horror",
   "Misterio"
  ],
  "nota": 8.1,
  "sinopsis": "Durante unas vacaciones en la playa, una familia es atacada por unos dobles siniestros de sí mismos.",
  "justificacion": "Da miedo, pero también te hace pensar. Lupita Nyong'o actúa increíble y tiene un mensaje que va más allá del susto.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 116,
  "director": "Jordan Peele",
  "veredicto": "Inquietante, original y llena de simbolismo; terror que se queda dando vueltas en la cabeza."
 },
 {
  "id": "no-respires",
  "titulo": "No respires",
  "anio": 2016,
  "generos": [
   "Suspenso / Thriller",
   "Terror / Horror",
   "Crimen"
  ],
  "nota": 7.6,
  "sinopsis": "Tres jóvenes entran a robar a la casa de un veterano ciego, pero descubren que su víctima es más peligrosa de lo que pensaban.",
  "justificacion": "Te mantiene tenso todo el tiempo, casi no te deja ni respirar. Es corta y no hay tiempo para aburrirse.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 88,
  "director": "Fede Álvarez",
  "veredicto": "Un ejercicio de suspenso claustrofóbico que exprime cada rincón de su premisa."
 },
 {
  "id": "scream-vigila-quien-llama",
  "titulo": "Scream: Vigila quien llama",
  "anio": 1996,
  "generos": [
   "Suspenso / Thriller",
   "Terror / Horror",
   "Misterio",
   "Comedia"
  ],
  "nota": 7.3,
  "sinopsis": "Un asesino enmascarado comienza a atacar a un grupo de adolescentes en un pequeño pueblo, utilizando las reglas de las películas de terror contra ellos.",
  "justificacion": "Los personajes conocen las películas de terror y juegan con eso. Da miedo, pero también es divertida y tiene un misterio bien hecho.",
  "plataformas": [
   "Paramount+"
  ],
  "duracion": 111,
  "director": "Wes Craven",
  "veredicto": "Ingeniosa, afilada y fundamental para entender el terror moderno."
 },
 {
  "id": "destino-final",
  "titulo": "Destino final",
  "anio": 2000,
  "generos": [
   "Suspenso / Thriller",
   "Terror / Horror"
  ],
  "nota": 4.6,
  "sinopsis": "Tras evitar subir a un avión que luego explota, un joven y sus amigos empiezan a morir uno a uno, como si la muerte quisiera corregir su error.",
  "justificacion": "La idea de que la muerte te persigue es original, aunque a veces es exagerada. Lo mejor son las escenas de muertes, muy creativas.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 98,
  "director": "James Wong",
  "veredicto": "Un clásico de culto del suspenso adolescente cuya premisa sigue siendo tan ingeniosa como entretenida."
 },
 {
  "id": "rec",
  "titulo": "REC",
  "anio": 2007,
  "generos": [
   "Suspenso / Thriller",
   "Terror / Horror"
  ],
  "nota": 7.8,
  "sinopsis": "Una reportera y su camarógrafo acompañan a unos bomberos a una emergencia en un edificio de Barcelona y quedan encerrados junto a una infección que transforma a los vecinos.",
  "justificacion": "Es cortita pero intensa, y al estar grabada con cámara en mano parece que estás ahí. Da mucho miedo, ¡no la veas solo!",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 78,
  "director": "Jaume Balagueró y Paco Plaza",
  "veredicto": "Terror directo, asfixiante y tremendamente efectivo que redefine el formato de cámara en mano."
 },
 {
  "id": "12-horas-para-sobrevivir",
  "titulo": "12 horas para sobrevivir",
  "anio": 2014,
  "generos": [
   "Suspenso / Thriller",
   "Acción",
   "Terror / Horror",
   "Ciencia ficción"
  ],
  "nota": 5.8,
  "sinopsis": "Durante la noche anual en que todo crimen es legal, varias personas que quedan atrapadas en las calles de Los Ángeles intentan sobrevivir hasta el amanecer.",
  "justificacion": "La idea de que todo sea legal por una noche es interesante y da bastante tensión. No es tan buena como podría ser, pero te mantiene atento.",
  "plataformas": [
   "Prime Video"
  ],
  "duracion": 103,
  "director": "James DeMonaco",
  "veredicto": "Una premisa provocadora que gana pulso cuando lleva la tensión al terreno de la supervivencia."
 },
 {
  "id": "contra-el-huracan",
  "titulo": "Contra el huracán",
  "anio": 2026,
  "generos": [
   "Suspenso / Thriller",
   "Drama",
   "Aventura"
  ],
  "nota": 5.3,
  "sinopsis": "Inspirada en hechos reales, sigue a dos medios hermanos que quedan a bordo de un yate en la bahía de Acapulco cuando el huracán Otis toca tierra.",
  "justificacion": "Se nota el esfuerzo por mostrar un huracán de verdad y está basada en hechos reales. Aun así, la historia se queda corta y no convence del todo.",
  "plataformas": [
   "Netflix"
  ],
  "duracion": 96,
  "director": "Jorge Michel Grau",
  "veredicto": "Visualmente intensa en sus secuencias de desastre, aunque algo irregular en su desarrollo dramático."
 },
 {
  "id": "el-conjuro",
  "titulo": "El conjuro",
  "anio": 2013,
  "generos": [
   "Terror / Horror",
   "Suspenso / Thriller",
   "Misterio"
  ],
  "nota": 7.6,
  "sinopsis": "Los investigadores paranormales Ed y Lorraine Warren ayudan a una familia que vive en una casa embrujada en Rhode Island en 1971.",
  "justificacion": "Da miedo de verdad, y eso que casi no usa sangre. Los sustos están muy bien pensados, mejor no verla solo de noche.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 112,
  "director": "James Wan",
  "veredicto": "Terror clásico ejecutado con maestría, atmósfera impecable y sustos genuinamente memorables."
 },
 {
  "id": "it-eso",
  "titulo": "It (Eso)",
  "anio": 2017,
  "generos": [
   "Terror / Horror",
   "Drama",
   "Fantasía",
   "Misterio"
  ],
  "nota": 7.6,
  "sinopsis": "Un grupo de niños marginados de un pueblo de Maine se enfrenta a una entidad que adopta forma de payaso y secuestra a los niños de la localidad.",
  "justificacion": "La amistad del grupo de niños le da humor y corazón. Pennywise da miedo y la película mezcla bien lo tierno con lo terrorífico.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 135,
  "director": "Andy Muschietti",
  "veredicto": "Una gran adaptación que triunfa gracias al carisma de su grupo protagonista y a un villano icónico."
 },
 {
  "id": "la-noche-del-demonio",
  "titulo": "La noche del demonio",
  "anio": 2010,
  "generos": [
   "Terror / Horror",
   "Suspenso / Thriller"
  ],
  "nota": 6.9,
  "sinopsis": "Poco después de mudarse a una nueva casa, el hijo de una pareja cae en un estado de coma inexplicable mientras entidades del llamado Más Allá comienzan a acechar a la familia.",
  "justificacion": "Una película de miedo directa, con sustos que funcionan. Su primera parte, cuando casi no se ve nada, es la mejor. El final es algo exagerado, pero no te aburres.",
  "plataformas": [
   "Netflix",
   "Prime Video"
  ],
  "duracion": 103,
  "director": "James Wan",
  "veredicto": "Efectiva y atmosférica, con una primera mitad sobresaliente en la construcción del miedo."
 },
 {
  "id": "sonrie",
  "titulo": "Sonríe",
  "anio": 2022,
  "generos": [
   "Terror / Horror",
   "Suspenso / Thriller",
   "Misterio"
  ],
  "nota": 7.1,
  "sinopsis": "Tras presenciar un suceso traumático, una psiquiatra empieza a ser perseguida por una entidad que se manifiesta a través de sonrisas inquietantes.",
  "justificacion": "Las sonrisas se vuelven aterradoras y te dejan nervioso. Habla del trauma de una forma interesante y mantiene el miedo hasta el final.",
  "plataformas": [
   "Paramount+"
  ],
  "duracion": 115,
  "director": "Parker Finn",
  "veredicto": "Inquietante y opresiva, apoyada en una atmósfera psicológica que no suelta al espectador."
 },
 {
  "id": "actividad-paranormal",
  "titulo": "Actividad paranormal",
  "anio": 2007,
  "generos": [
   "Terror / Horror",
   "Misterio"
  ],
  "nota": 7.1,
  "sinopsis": "Una pareja instala cámaras en su casa para registrar los fenómenos extraños que ocurren por las noches.",
  "justificacion": "Está hecha con muy poco dinero, pero da mucho miedo porque parece real. Es lenta, aunque la espera hace que los sustos peguen más.",
  "plataformas": [
   "Paramount+"
  ],
  "duracion": 86,
  "director": "Oren Peli",
  "veredicto": "Minimalista e ingeniosa: demuestra que la sugestión asusta mucho más que cualquier efecto."
 },
 {
  "id": "poltergeist-juegos-diabolicos",
  "titulo": "Poltergeist: Juegos diabólicos",
  "anio": 1982,
  "generos": [
   "Terror / Horror",
   "Fantasía",
   "Suspenso / Thriller"
  ],
  "nota": 7.8,
  "sinopsis": "Una familia suburbana descubre que su casa está habitada por espíritus que se llevan a la hija menor a una dimensión paralela.",
  "justificacion": "El terror pasa en una casa normal, y eso lo hace más inquietante. Aunque es de 1982 y los efectos se ven viejos, todavía tiene escenas que ponen la piel de gallina.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 114,
  "director": "Tobe Hooper",
  "veredicto": "Un clásico imprescindible del terror sobrenatural con encanto ochentero y momentos inolvidables."
 },
 {
  "id": "terrifier-2-el-payaso-siniestro",
  "titulo": "Terrifier 2: El payaso siniestro",
  "anio": 2022,
  "generos": [
   "Terror / Horror",
   "Suspenso / Thriller",
   "Fantasía"
  ],
  "nota": 6.7,
  "sinopsis": "Art el Payaso regresa a Halloween para perseguir a una adolescente y a su hermano menor, con una violencia más explícita que en la primera entrega.",
  "justificacion": "Es muy violenta y asquerosa, así que no es para todos. Art el Payaso da miedo de verdad, pero es demasiado larga y fuerte para muchos.",
  "plataformas": [
   "HBO Max"
  ],
  "duracion": 138,
  "director": "Damien Leone",
  "veredicto": "Extrema, sin concesiones y pensada exclusivamente para los fanáticos del slasher más visceral."
 }
];
