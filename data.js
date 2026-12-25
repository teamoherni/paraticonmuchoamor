/* =====================================================================
   EDITA AQUÍ TUS 20 CANCIONES, POEMAS, 100 FRASES E IDIOMAS DEL LOTO
   ===================================================================== */

const CANCIONES = [
 {
    "id": 1,
    "titulo": "Harvey",
    "artista": "Her's",
    "nota": "Una canción que suena a esos momentos contigo que quisiera guardar para siempre.",
    "src": "musica/cancion1.mp3"
  },
  {
    "id": 2,
    "titulo": "Nobody New",
    "artista": "The Marías",
    "nota": "La escucho pensando en ti, en lo bonito que es tenerte y en lo mucho que quisiera tenerte más cerca. No hay naide nuevo ni habrá alguien más, por que no quiero a alguien diferente, solo te quiero a ti, pero cerquita",
    "src": "musica/cancion2.mp3"
  },
  {
    "id": 3,
    "titulo": "Amor",
    "artista": "Erick Elera",
    "nota": "No necesito grandes razones para elegirte; amarte ya es mi razón favorita.",
    "src": "musica/cancion3.mp3"
  },
  {
    "id": 4,
    "titulo": "Mi Valentín",
    "artista": "William Luna",
    "nota": "Si el amor tuviera un nombre, para mí llevaría el tuyo.",
    "src": "musica/cancion4.mp3"
  },
  {
    "id": 5,
    "titulo": "SonrisitaS",
    "artista": "Locheras De Perro",
    "nota": "Fue una de las primeras canciones que me mandaste y desde que la escuché me encantó. No paraba de cantarla y hasta ahora, cada vez que suena me acuerdo de ti. Se cinvirtio en una de esas canciones que  siempre me llevan a ti",
    "src": "musica/cancion5.mp3"
  },
  {
    "id": 6,
    "titulo": "Triciclo Perú",
    "artista": "Los Mojarras",
    "nota": "No importa cómo sea el camino, mientras pueda recorrerlo a tu lado.",
    "src": "musica/cancion6.mp3"
  },
  {
    "id": 7,
    "titulo":  "Cariñito",
    "artista": "Los Hijos del Sol",
    "nota": "Si pudiera convertir todo el cariño que siento por ti en una canción, sonaría una y otra vez, solo para recordarte lo mucho que te quiero.",
    "src": "musica/cancion7.mp3"
  },
  {
    "id": 8,
    "titulo": "Hecha Pa' Mí",
    "artista": "Grupo Frontera",
    "nota": "A veces siento que la vida te puso en mi camino porque había algo muy bonito que nos esperaba juntos.",
    "src": "musica/cancion8.mp3"
  },
  {
    "id": 9,
    "titulo": "Wait a Minute!",
    "artista": "WILLOW",
    "nota": "A veces me detengo a pensar en lo increíble que es que, entre tantas casualidades, haya terminado encontrándote.",
    "src": "musica/cancion9.mp3"
  },
  {
    "id": 10,
    "titulo": "Just The Way You Are",
    "artista": "Milky",
    "nota": "No quiero cambiar absolutamente nada de ti; me encanta cada parte de quien eres, incluso esas que tú todavía no has aprendido a amar.",
    "src": "musica/cancion10.mp3"
  },
  {
    "id": 11,
    "titulo": "Gimme All Your Love",
    "artista": "Alabama Shakes",
    "nota": "No quiero un amor a medias; quiero compartir contigo todo lo bonito que llevo dentro, sin miedo y sin reservas.",
    "src": "musica/cancion11.mp3"
  },
  {
    "id": 12,
    "titulo": "Billyeoon Goyangi",
    "artista": "ILLIT",
    "nota": "Tienes esa forma tan tuya de hacer que hasta mis días más normales se conviertan en algo especial.",
    "src": "musica/cancion12.mp3"
  },
  {
    "id": 13,
    "titulo": "Angel",
    "artista": "Massive Attack, Horace Andy",
    "nota": "Tiene allgo en su sonido que me hace pensar en ti. Me recuerda a esa tranquilidad que siento cuando estás conmigo y a lo especial que es tenerte en mi vida",
    "src": "musica/cancion13.mp3"
  },
  {
    "id": 14,
    "titulo": "I LOVE YOU HOE (w/9lives)",
    "artista": "Odetari, 9lives",
    "nota": "Puede que mi forma de quererte sea un poquito caótica, pero créeme que no hay nadie a quien ame y quiera tanto como a ti.",
    "src": "musica/cancion14.mp3"
  },
  {
    "id": 15,
    "titulo": "Amor de Siempre",
    "artista": "Cuco",
    "nota": "Si pudiera elegir a alguien para compartir todas mis vidas, en cada una volvería a encontrarte.",
    "src": "musica/cancion15.mp3"
  },
  {
    "id": 16,
    "titulo": "Lover Is a Day",
    "artista": "Cuco",
    "nota": "Ojalá los días fueran más largos cuando estoy contigo, porque nunca parece ser suficiente el tiempo a tu lado.",
    "src": "musica/cancion16.mp3"
  },
  {
    "id": 17,
    "titulo": "Lejos de Ti",
    "artista": "The Marías",
    "nota": "Aunque a veces la distancia nos separe, hay una parte de mí que siempre encuentra la manera de estar contigo.",
    "src": "musica/cancion17.mp3"
  },
  {
    "id": 18,
    "titulo": "Amor Completo",
    "artista": "Mon Laferte",
    "nota": "No sabía que podía querer tanto a alguien hasta que llegaste tú y me hiciste sentir que el amor podía ser así de bonito.",
    "src": "musica/cancion18.mp3"
  },
  {
    "id": 19,
    "titulo": "Darling, I (feat. Teezo Touchdown)",
    "artista": "Tyler, The Creator, Teezo Touchdown",
    "nota": "No quiero que seas solamente parte de mi presente; quiero que seas esa persona con la que pueda imaginar todos mis mañanas.",
    "src": "musica/cancion19.mp3"
  },
  {
    "id": 20,
    "titulo": "Virgen",
    "artista": "Adolescent's Orquesta",
    "nota": "No sé si existen las palabras suficientes para explicarte lo que provocas en mí, pero quiero pasar mi vida intentándolo.",
    "src": "musica/cancion20.mp3"
  }
];

const POEMAS = [
  {
    "id": 1,
    "titulo": "Donde estés tú, siempre será mi lugar",
    "tag": "Hallownest · Pandora",
    "cuerpo": "Si pudiera atravesar mil mundos,  \ncruzar océanos, estrellas y eternidades,  \nte buscaría incluso en los rincones más oscuros,  \nporque entre tantas casualidades,  \nmi corazón tuvo la suerte de encontrarte.\n\nNo importa cuántos kilómetros nos separen,  \nni cuántas noches tenga que pasar sin abrazarte,  \nquiero que sepas que aquí estaré,  \nque aunque mis manos no puedan alcanzarte,  \nmi amor siempre encontrará la forma de acompañarte.\n\nY es que no sabes lo que provocas en mí  \ncuando, de repente, me dices «te amo».  \nEsas dos palabras, tan pequeñas y sencillas,  \ntienen el poder de derretirme por completo,  \nde hacer que sonría como si el mundo  \npor un instante solo existiera para nosotros.\n\nMe haces sentir tantas cosas bonitas  \nque a veces no encuentro las palabras suficientes.  \nMe haces sentir querida, tranquila, feliz,  \ny hasta en los días más difíciles  \nsaber que existes hace que todo sea un poquito más bonito.\n\nQuizás nuestro amor se parezca a un viaje por Hallownest,  \natravesando caminos desconocidos,  \nsuperando sombras, enemigos y dificultades.  \nY aunque a veces el camino parezca difícil,  \nno quiero abandonar esta aventura contigo.  \nPorque no necesito un reino perfecto,  \nsi puedo construir un pequeño hogar a tu lado.\n\nY si nuestro amor fuera como el de Pandora,  \nquisiera que nuestras almas siempre pudieran reconocerse,  \ncomo dos seres unidos por algo más grande que la distancia.  \nQue nuestro propio *I see you*  \nsignifique que puedo verte incluso cuando no estás cerca,  \nque conozco tu corazón y que quiero seguir descubriéndolo,  \nuna y otra vez, durante todo el tiempo que nos quede.\n\nNo te prometo que todo será perfecto,  \npero sí que haré lo mejor que pueda por nosotros.  \nQue aprenderé, que escucharé, que cuidaré lo que tenemos,  \nque no dejaré de elegirte por las dificultades  \ny que siempre intentaré que nuestro amor  \nsea un lugar donde ambos podamos sentirnos seguros.\n\nQuiero ser ese abrazo que te espera,  \nesa voz que te recuerda cuánto vales,  \nesa persona a la que puedas acudir  \ncuando el mundo pese demasiado.\n\nY si alguna vez la distancia parece interminable,  \nrecuerda que no hay mapa, reino ni océano  \nque pueda cambiar lo que siento por ti.\n\nPorque entre todos los mundos posibles,  \nentre todas las historias que pudieron escribirse,  \nyo volvería a elegir la nuestra.\n\nY si me preguntaran dónde quiero estar,  \nno diría un lugar, ni una ciudad, ni un universo...\n\nDiría contigo.\n\nPorque te amo,  \nmás de lo que a veces consigo expresar,  \ny si hay algo que quiero seguir haciendo  \nes descubrir nuevas formas de amarte,  \nincluso en los días en que solo pueda hacerlo  \na través de una pantalla.\n\n**Tú eres mi lugar favorito,  \nincluso cuando estás lejos.** ♡"
  },
  {
    "id": 2,
    "titulo": "Mi pequeño refugio en Hallownest",
    "tag": "Hollow Knight",
    "cuerpo": "En un reino donde la luz parece haberse extinguido,  \ndonde los sueños descansan entre ruinas  \ny los caminos esconden más sombras que respuestas,  \nte encontré a ti.\n\nY si tuviera que recorrer Hallownest entero  \npara volver a encontrarte, lo haría.  \nAtravesaría Senderos Verdes,  \ncruzaría la Ciudad de Lágrimas  \ny caminaría por los rincones más oscuros del reino,  \nporque ningún camino me parecería demasiado largo  \nsi al final de él estuvieras tú.\n\nQuizás no seamos el Caballero ni Hornet,  \nni tengamos que salvar un reino de su propia infección,  \npero sé que el amor también tiene sus batallas,  \nsus momentos difíciles y sus silencios.  \nY aun así, quiero luchar por nosotros,  \nno contra ti, sino junto a ti.\n\nCuando me dices «te amo»,  \nes como encontrar un banco después de una larga travesía,  \nun pequeño descanso en medio de tanto cansancio.  \nNo sabes cuánto me derriten esas palabras,  \ncómo hacen que mi corazón,  \nque a veces parece llevar su propia máscara de caballero,  \nse llene de una ternura imposible de esconder.\n\nY aunque la distancia nos mantenga en mapas diferentes,  \nquiero que recuerdes que siempre tendrás un lugar en mí.  \nPodrás encontrarme incluso en tus días más oscuros,  \ncomo una pequeña luz en medio de Deepnest,  \ncomo un farol que no desaparece  \naunque la oscuridad intente cubrirlo todo.\n\nSi alguna vez te sientes perdido,  \nquisiera ser ese banco donde puedas descansar,  \nesa pequeña compañía durante una larga aventura,  \nla voz que te recuerde que no tienes que recorrerlo todo solo.\n\nNo te prometo un reino sin dificultades,  \nni una historia donde nunca existan las lágrimas.  \nPero sí quiero darte lo mejor de mí,  \ncuidar nuestro pequeño mundo,  \naprender de nuestros errores  \ny seguir eligiéndote incluso cuando el camino se vuelva difícil.\n\n\n\nPorque, entre todos los sueños de Hallownest,  \nentre todos sus reinos olvidados  \ny todos los caminos que podría recorrer,  \nhay uno al que siempre quiero regresar:\n\n**El que me lleva hasta ti.**\n\nTe amo, mi pequeño caballero.  \nY aunque nuestros caminos estén separados por distancia,  \nmi corazón siempre sabrá encontrar el camino de regreso a ti. ♡"
  },
  {
    "id": 3,
    "titulo": "Bajo las estrellas de Pandora",
    "tag": "Pandora",
    "cuerpo": "Dicen que en Pandora todo está conectado,  \nque cada criatura, cada árbol y cada estrella  \nforma parte de algo que nunca deja de existir.\n\nY a veces pienso que lo nuestro es un poquito así,  \ncomo si, entre tantos mundos y tantas vidas posibles,  \nalgo hubiera encontrado la manera de unirnos.\n\nSi pudiera llevarte a Pandora,  \nte mostraría las montañas flotantes,  \nlos bosques iluminados por la noche  \ny ese cielo lleno de estrellas que parece no tener final.\n\nQuisiera que, por un momento,  \nolvidáramos la distancia y solo existiéramos tú y yo.\n\nY si algún día me preguntaran qué significa *I see you*,  \ndiría que es encontrar a alguien  \ny sentir que puedes ver mucho más que sus ojos:  \nsus miedos, sus sueños, sus pequeñas locuras  \ny todo aquello que lo hace especial.\n\nQuiero seguir viéndote así,  \nincluso en los días en que no te sientas suficiente.  \nQuiero conocerte en todas tus versiones  \ny seguir enamorándome de cada una.\n\nPorque si Eywa conecta toda la vida de Pandora,  \nyo quisiera que nuestro amor fuera esa conexión  \nque, sin importar dónde estemos,  \nsiempre nos recuerde que nos tenemos.\n\n**Oel ngati kameie.**  \nTe veo, te elijo y te amo,  \nincluso a través de todos los cielos que nos separan. ♡"
  },
  {
    "id": 4,
    "titulo": "Nuestro pequeño mundo",
    "tag": "Minecraft",
    "cuerpo": "A veces imagino que estamos dentro de Minecraft,  \nrecorriendo biomas que nunca habíamos descubierto,  \nperdiéndonos en cuevas misteriosas  \ny contemplando atardeceres cuadrados  \nsin preocuparnos por lo que viene después.\n\nMe gustaría explorar contigo cada rincón,  \nreírnos cuando un Creeper arruine nuestros planes,  \ncompartir nuestros últimos alimentos  \ny quedarnos despiertos hasta que salga el sol.\n\nY si alguna noche aparecen monstruos  \ny todo parece demasiado oscuro,  \nno me importaría quedarme a tu lado  \nhasta que vuelva a amanecer.\n\nPorque he descubierto que no hacen falta  \ngrandes aventuras para ser feliz;  \na veces basta con tenerte cerca,  \nescuchar tu voz mientras jugamos  \ny saber que detrás de cada pantalla  \nhay alguien que hace mis días más bonitos.\n\nQuizás Minecraft tenga mundos infinitos,  \npero hay algo que no aparece en ningún inventario:  \nlo mucho que te amo  \ny lo feliz que me hace compartir esta aventura contigo.\n\n**Y si algún día derrotamos al Ender Dragon,  \nespero que todavía nos queden  \nmuchísimas aventuras por vivir.** ♡"
  },
  {
    "id": 5,
    "titulo": "Mi conexión favorita",
    "tag": "Blue Lock · Kurona",
    "cuerpo": "A veces pienso que el amor se parece a encontrar  \na alguien con quien todo fluye sin tener que forzarlo,  \nalguien con quien hasta los momentos más simples  \nse convierten en recuerdos bonitos.\n\nMe gusta cómo haces que mis días sean diferentes,  \ncómo consigues sacarme sonrisas sin darte cuenta  \ny cómo unas simples palabras tuyas  \npueden hacerme sentir tan querida.\n\nSi algo he aprendido de Kurona,  \nes que no siempre se necesita ser el protagonista  \npara ser alguien importante en la historia.\n\nY yo no necesito grandes escenarios ni momentos perfectos,  \nsolo quiero seguir acompañándote,  \napoyarte en tus sueños y celebrar tus pequeños logros.\n\nPorque entre tantas personas,  \nqué bonito es haber encontrado a alguien  \ncon quien mi corazón parece entenderse tan bien.\n\n**Eres mi conexión favorita,  \nmi casualidad más bonita  \ny una de las razones por las que sonrío tanto.** ♡"
  },
  {
    "id": 6,
    "titulo": "Mi pequeño universo rosa",
    "tag": "Kirby",
    "cuerpo": "Si el mundo fuera como Dream Land,  \nquisiera recorrerlo contigo,  \nsaltar entre nubes, perseguir estrellas  \ny llenar de risas cada aventura.\n\nQuizás no tenga la habilidad de Kirby  \npara absorber poderes y enfrentar cualquier peligro,  \npero tengo algo que siempre quiero darte:  \ntodo el cariño que guardo en mi corazón.\n\nMe gustaría acompañarte en cada aventura,  \nser tu apoyo en los días difíciles  \ny tu compañía en los momentos felices.\n\nY si alguna vez el mundo se vuelve complicado,  \nespero que podamos encontrar nuestra pequeña estrella  \ny recordar que no necesitamos un lugar perfecto  \npara sentirnos felices.\n\nPorque puedes tener mil estrellas de poder,  \ntodos los tesoros de Dream Land  \ny las aventuras más increíbles...\n\nPero yo solo necesito una cosa:  \nseguir compartiendo mi pequeño universo contigo.\n\n**Te amo más de lo que Kirby ama sus pasteles.** ♡"
  },
  {
    "id": 7,
    "titulo": "Para Hernan, mi amor ♡",
    "tag": "Para Hernan",
    "cuerpo": "Entre tantas personas,\nqué bonita casualidad fue encontrarte.\nNo sé cómo explicarlo,\npero desde que llegaste,\nhay pequeños momentos que se sienten más especiales.\n\nMe gusta saber que existes,\nque puedo compartir mis días contigo\ny que, incluso a la distancia,\nlogras hacerme sonreír.\n\nHernan, si pudiera pedirle algo al tiempo,\nsería que nos regalara muchos más momentos juntos,\nmuchas risas y recuerdos\nque algún día podamos mirar con una sonrisa.\n\nPorque no necesito grandes promesas,\nsolo seguir construyendo algo bonito contigo.\n\n**Y entre todas las cosas bonitas de mi vida,**\n**tú tienes un lugar muy especial.** ♡"
  },
  {
    "id": 8,
    "titulo": "Hernan, mi bonita casualidad ♡",
    "tag": "Para Hernan",
    "cuerpo": "Llegaste a mi vida sin avisar,  \ny poco a poco me enseñaste a amar.  \nCon una sonrisa logras alegrar  \nhasta los días que quisiera olvidar.\n\nTu nombre se ha vuelto mi melodía,  \nmi pensamiento al terminar el día.  \nY aunque la distancia nos quiera separar,  \nni un solo kilómetro me hará dejar de amar.\n\nQuiero ser tu calma en cada tormenta,  \nla persona que tu corazón siempre sienta.  \nCuidar lo nuestro con toda ilusión,  \ny demostrarte cuánto te quiere mi corazón.\n\nNo sé qué nos depare el destino,  \npero qué bonito es compartir contigo el camino.  \nY si tuviera mil vidas para recorrer,  \nen cada una quisiera volverte a conocer.\n\n**Hernan, qué suerte la mía,  \nque seas tú quien llena de amor mis días.** ♡"
  },
  {
    "id": 9,
    "titulo": "Todo lo que siento por ti ♡",
    "tag": "Para Hernan",
    "cuerpo": "A veces quisiera encontrar las palabras  \nque logren explicar todo lo que siento por ti,  \npero parece que ninguna es suficiente  \npara describir lo feliz que me haces sentir.\n\nTe amo en tus días buenos y en los complicados,  \nen tus sonrisas y en tus momentos callados.  \nTe amo por quien eres, por cómo me haces sentir  \ny por todas las razones que encuentro para sonreír.\n\nMe encanta saber que existes,  \nque entre tantas personas coincidimos,  \nque puedo llamarte mi amor  \ny que poco a poco construimos algo tan bonito.\n\nQuiero cuidarte, apoyarte y comprenderte,  \nestar en tus alegrías y acompañarte cuando lo necesites.  \nNo prometo ser perfecta, pero sí poner de mi parte,  \nporque lo que siento por ti merece cuidarse.\n\nY si alguna vez dudas de cuánto te amo,  \nquiero que recuerdes algo muy sencillo:  \nno importa cuántas veces te lo diga,  \nnunca serán suficientes para expresar  \nlo mucho que significas para mí.\n\n**Te amo, y si pudiera volver a conocerte,  \nvolvería a sentir esta felicidad de tenerte.** ♡"
  },
  {
    "id": 10,
    "titulo": "Mi razón bonita ♡",
    "tag": "Para Hernan",
    "cuerpo": "No sé cómo explicarte  \ntodo lo que provocas en mí,  \npero cada día encuentro  \nuna razón nueva para amarte.\n\nMe haces feliz con pequeños detalles,  \ncon tus palabras y tu forma de ser.  \nY si algo tengo claro,  \nes que nunca me cansaría de quererte.\n\n**Te amo muchísimo, más de lo que mis palabras pueden expresar.** ♡"
  }
];

const FRASES_ESTRELLAS = [
  {
    "id": 1,
    "texto": "Eres mi lugar favorito, incluso cuando estás lejos.",
    "audio": "audios/frase1.m4a"
  },
  {
    "id": 2,
    "texto": "Cuando me dices «te amo», mi corazón se derrite por completo.",
    "audio": "audios/frase2.m4a"
  },
  {
    "id": 3,
    "texto": "Gracias por ser mi pequeño refugio en medio de cualquier día difícil.",
    "audio": "audios/frase3.m4a"
  },
  {
    "id": 4,
    "texto": "Si tuviera que recorrer todo Hallownest para encontrarte, lo haría otra vez.",
    "audio": "audios/frase4.m4a"
  },
  {
    "id": 5,
    "texto": "Oel ngati kameie: te veo de verdad, en todas tus versiones.",
    "audio": "audios/frase5.m4a"
  },
  {
    "id": 6,
    "texto": "Me encanta ser tu dúo favorito, dentro y fuera del juego.",
    "audio": "audios/frase6.m4a"
  },
  {
    "id": 7,
    "texto": "Como Kurona acompañando cada jugada, siempre quiero estar a tu lado.",
    "audio": "audios/frase7.m4a"
  },
  {
    "id": 8,
    "texto": "Te amo más de lo que Kirby ama sus pasteles.",
    "audio": "audios/frase8.m4a"
  },
  {
    "id": 9,
    "texto": "Contigo hasta los atardeceres cuadrados se sienten mágicos.",
    "audio": "audios/frase9.m4a"
  },
  {
    "id": 10,
    "texto": "Si un Creeper arruina el plan, contigo igual me río.",
    "audio": "audios/frase10.m4a"
  },
  {
    "id": 11,
    "texto": "Tu risa es mi sonido favorito en todo el universo.",
    "audio": "audios/frase11.m4a"
  },
  {
    "id": 12,
    "texto": "Gracias por hacerme sentir querida y tranquila.",
    "audio": "audios/frase12.m4a"
  },
  {
    "id": 13,
    "texto": "Eres la casualidad más bonita que me pasó.",
    "audio": "audios/frase13.m4a"
  },
  {
    "id": 14,
    "texto": "En mil mundos posibles, volvería a elegir tu historia y la mía.",
    "audio": "audios/frase14.m4a"
  },
  {
    "id": 15,
    "texto": "No necesito un reino perfecto si puedo construir un hogar contigo.",
    "audio": "audios/frase15.m4a"
  },
  {
    "id": 16,
    "texto": "Tu compañía es el mejor banco para descansar después de un día largo.",
    "audio": "audios/frase16.m4a"
  },
  {
    "id": 17,
    "texto": "Me hace feliz escuchar tu voz aunque sea a través de una pantalla.",
    "audio": "audios/frase17.m4a"
  },
  {
    "id": 18,
    "texto": "Eres mi pequeño caballero y siempre te voy a cuidar.",
    "audio": "audios/frase18.m4a"
  },
  {
    "id": 19,
    "texto": "Gracias por creer en mí incluso cuando dudo.",
    "audio": "audios/frase19.m4a"
  },
  {
    "id": 20,
    "texto": "Me gusta quién soy cuando estoy contigo.",
    "audio": "audios/frase20.m4a"
  },
  {
    "id": 21,
    "texto": "Cada día encuentro una razón nueva para quererte más.",
    "audio": "audios/frase21.m4a"
  },
  {
    "id": 22,
    "texto": "Si el mundo se pone oscuro, quiero ser tu farol.",
    "audio": "audios/frase22.m4a"
  },
  {
    "id": 23,
    "texto": "A tu lado, lo simple se convierte en recuerdo bonito.",
    "audio": "audios/frase23.m4a"
  },
  {
    "id": 24,
    "texto": "Amo la ternura con la que cuidas los pequeños detalles.",
    "audio": "audios/frase24.m4a"
  },
  {
    "id": 25,
    "texto": "Nunca me cansaría de elegirte.",
    "audio": "audios/frase25.m4a"
  },
  {
    "id": 26,
    "texto": "Entre tantos mapas, mi camino siempre lleva hasta ti.",
    "audio": "audios/frase26.m4a"
  },
  {
    "id": 27,
    "texto": "Te amo en tus días luminosos y en tus días grises.",
    "audio": "audios/frase27.m4a"
  },
  {
    "id": 28,
    "texto": "Contigo no tengo que fingir nada; puedo ser yo.",
    "audio": "audios/frase28.m4a"
  },
  {
    "id": 29,
    "texto": "Me encanta imaginar todas las aventuras que nos faltan.",
    "audio": "audios/frase29.m4a"
  },
  {
    "id": 30,
    "texto": "Cuando derrotas tus miedos, me llenas de orgullo.",
    "audio": "audios/frase30.m4a"
  },
  {
    "id": 31,
    "texto": "Si me dieran una estrella por cada vez que te pienso, no cabrían aquí.",
    "audio": "audios/frase31.m4a"
  },
  {
    "id": 32,
    "texto": "Eres mi conexión favorita en este mundo.",
    "audio": "audios/frase32.m4a"
  },
  {
    "id": 33,
    "texto": "Prometo escuchar tu corazón incluso en silencio.",
    "audio": "audios/frase33.m4a"
  },
  {
    "id": 34,
    "texto": "Tu voz es mi melodía favorita.",
    "audio": "audios/frase34.m4a"
  },
  {
    "id": 35,
    "texto": "Quiero celebrar cada uno de tus logros contigo.",
    "audio": "audios/frase35.m4a"
  },
  {
    "id": 36,
    "texto": "No importa la distancia: mi amor siempre encuentra el camino.",
    "audio": "audios/frase36.m4a"
  },
  {
    "id": 37,
    "texto": "Eres el MVP de mi corazón todos los días.",
    "audio": "audios/frase37.m4a"
  },
  {
    "id": 38,
    "texto": "Cuando me sonríes, todo mejora.",
    "audio": "audios/frase38.m4a"
  },
  {
    "id": 39,
    "texto": "Gracias por tener paciencia conmigo cuando me enredo.",
    "audio": "audios/frase39.m4a"
  },
  {
    "id": 40,
    "texto": "Amo tu forma única de ver las cosas.",
    "audio": "audios/frase40.m4a"
  },
  {
    "id": 41,
    "texto": "Quiero seguir descubriendo nuevas formas de amarte.",
    "audio": "audios/frase41.m4a"
  },
  {
    "id": 42,
    "texto": "Eres mi calma en medio de la tormenta.",
    "audio": "audios/frase42.m4a"
  },
  {
    "id": 43,
    "texto": "Qué suerte la mía haber coincidido contigo.",
    "audio": "audios/frase43.m4a"
  },
  {
    "id": 44,
    "texto": "Si alguna vez dudas, vuelve a abrir esta estrella: te amo.",
    "audio": "audios/frase44.m4a"
  },
  {
    "id": 45,
    "texto": "Contigo hasta esperar se siente más ligero.",
    "audio": "audios/frase45.m4a"
  },
  {
    "id": 46,
    "texto": "Me encanta compartir canciones contigo y pensar en ti.",
    "audio": "audios/frase46.m4a"
  },
  {
    "id": 47,
    "texto": "Eres la prueba de que las cosas buenas llegan a tiempo.",
    "audio": "audios/frase47.m4a"
  },
  {
    "id": 48,
    "texto": "Quiero ser ese abrazo que siempre te espera.",
    "audio": "audios/frase48.m4a"
  },
  {
    "id": 49,
    "texto": "Tu voz tiene el poder de alegrarme la noche entera.",
    "audio": "audios/frase49.m4a"
  },
  {
    "id": 50,
    "texto": "Me haces sentir en casa sin importar la ciudad.",
    "audio": "audios/frase50.m4a"
  },
  {
    "id": 51,
    "texto": "Gracias por cada risa que me has regalado.",
    "audio": "audios/frase51.m4a"
  },
  {
    "id": 52,
    "texto": "Si pudieras verte con mis ojos, sabrías lo increíble que eres.",
    "audio": "audios/frase52.m4a"
  },
  {
    "id": 53,
    "texto": "Eres mi pensamiento bonito antes de dormir.",
    "audio": "audios/frase53.m4a"
  },
  {
    "id": 54,
    "texto": "Y también eres lo primero que quiero saludar al despertar.",
    "audio": "audios/frase54.m4a"
  },
  {
    "id": 55,
    "texto": "Me encanta que seas tú tal como eres.",
    "audio": "audios/frase55.m4a"
  },
  {
    "id": 56,
    "texto": "Ningún kilómetro puede cambiar lo que siento por ti.",
    "audio": "audios/frase56.m4a"
  },
  {
    "id": 57,
    "texto": "Contigo aprendí que el amor bonito se construye con calma.",
    "audio": "audios/frase57.m4a"
  },
  {
    "id": 58,
    "texto": "Gracias por ser equipo conmigo en las buenas y en las difíciles.",
    "audio": "audios/frase58.m4a"
  },
  {
    "id": 59,
    "texto": "Te quiero en los planes con fecha y en los que aún soñamos.",
    "audio": "audios/frase59.m4a"
  },
  {
    "id": 60,
    "texto": "Eres una estrella fugaz que decidió quedarse.",
    "audio": "audios/frase60.m4a"
  },
  {
    "id": 61,
    "texto": "Me derrito cada vez que me hablas con cariño.",
    "audio": "audios/frase61.m4a"
  },
  {
    "id": 62,
    "texto": "Amo cuando me cuentas las cosas que te apasionan.",
    "audio": "audios/frase62.m4a"
  },
  {
    "id": 63,
    "texto": "Que nunca te falte un motivo para sonreír, Herni, hernan, mi amor, mi helatido.",
    "audio": "audios/frase63.m4a"
  },
  {
    "id": 64,
    "texto": "Si alguna vez cae la noche en Deepnest, te tomo la mano.",
    "audio": "audios/frase64.m4a"
  },
  {
    "id": 65,
    "texto": "Contigo hasta perder una partida me da igual si nos reímos.",
    "audio": "audios/frase65.m4a"
  },
  {
    "id": 66,
    "texto": "Eres el tesoro más valioso que no cabe en ningún inventario.",
    "audio": "audios/frase66.m4a"
  },
  {
    "id": 67,
    "texto": "Cuando derrotemos al Ender Dragon, igual nos quedarán mil planes.",
    "audio": "audios/frase67.m4a"
  },
  {
    "id": 68,
    "texto": "Mi lugar favorito del mundo no está en el mapa: eres tú.",
    "audio": "audios/frase68.m4a"
  },
  {
    "id": 69,
    "texto": "Te amo con calma, con fuerza y con muchísima ternura.",
    "audio": "audios/frase69.m4a"
  },
  {
    "id": 70,
    "texto": "Gracias por dejarme ser parte de tu vida.",
    "audio": "audios/frase70.m4a"
  },
  {
    "id": 71,
    "texto": "Me haces sentir afortunada de tenerte.",
    "audio": "audios/frase71.m4a"
  },
  {
    "id": 72,
    "texto": "Quiero cuidar lo nuestro con todo el corazón.",
    "audio": "audios/frase72.m4a"
  },
  {
    "id": 73,
    "texto": "Eres la persona a la que siempre quiero contarle mi día.",
    "audio": "audios/frase73.m4a"
  },
  {
    "id": 74,
    "texto": "Me encantan tus ocurrencias inesperadas.",
    "audio": "audios/frase74.m4a"
  },
  {
    "id": 75,
    "texto": "Aun en silencio, contigo todo fluye bien.",
    "audio": "audios/frase75.m4a"
  },
  {
    "id": 76,
    "texto": "Gracias por recordarme cuánto valgo.",
    "audio": "audios/frase76.m4a"
  },
  {
    "id": 77,
    "texto": "Eres mi pequeña gran historia favorita.",
    "audio": "audios/frase77.m4a"
  },
  {
    "id": 78,
    "texto": "Te elijo hoy, mañana y en cada versión de nuestro futuro.",
    "audio": "audios/frase78.m4a"
  },
  {
    "id": 79,
    "texto": "Cada estrella de este frasco lleva un pedacito de mi amor.",
    "audio": "audios/frase79.m4a"
  },
  {
    "id": 80,
    "texto": "Si Dream Land existiera, querría saltar entre nubes contigo.",
    "audio": "audios/frase80.m4a"
  },
  {
    "id": 81,
    "texto": "Te mereces todo lo bonito que existe en este mundo.",
    "audio": "audios/frase81.m4a"
  },
  {
    "id": 82,
    "texto": "Prometo estar ahí para apoyarte en tus sueños.",
    "audio": "audios/frase82.m4a"
  },
  {
    "id": 83,
    "texto": "Eres mi persona favorita para cualquier plan.",
    "audio": "audios/frase83.m4a"
  },
  {
    "id": 84,
    "texto": "Me hace sonreír saber que existes en este mismo tiempo.",
    "audio": "audios/frase84.m4a"
  },
  {
    "id": 85,
    "texto": "Tu cariño es el regalo más bonito que tengo.",
    "audio": "audios/frase85.m4a"
  },
  {
    "id": 86,
    "texto": "Quiero seguir coleccionando recuerdos contigo.",
    "audio": "audios/frase86.m4a"
  },
  {
    "id": 87,
    "texto": "Gracias por ser tan tú, tan real y tan especial.",
    "audio": "audios/frase87.m4a"
  },
  {
    "id": 88,
    "texto": "Te amo incluso cuando solo podemos abrazarnos con palabras.",
    "audio": "audios/frase88.m4a"
  },
  {
    "id": 89,
    "texto": "Eres mi pequeño universo brillante.",
    "audio": "audios/frase89.m4a"
  },
  {
    "id": 90,
    "texto": "Contigo el tiempo pasa volando y se siente eterno a la vez.",
    "audio": "audios/frase90.m4a"
  },
  {
    "id": 91,
    "texto": "Siempre voy a estar orgullosa de ti.",
    "audio": "audios/frase91.m4a"
  },
  {
    "id": 92,
    "texto": "No hay estrella que brille más que lo que siento por ti.",
    "audio": "audios/frase92.m4a"
  },
  {
    "id": 93,
    "texto": "Me encanta imaginarnos juntos sin pantallas de por medio.",
    "audio": "audios/frase93.m4a"
  },
  {
    "id": 94,
    "texto": "Eres la luz verde suave en medio de mi noche.",
    "audio": "audios/frase94.m4a"
  },
  {
    "id": 95,
    "texto": "Gracias por cada «buenos días» y cada «buenas noches».",
    "audio": "audios/frase95.m4a"
  },
  {
    "id": 96,
    "texto": "Nunca olvides que tienes un lugar seguro en mí.",
    "audio": "audios/frase96.m4a"
  },
  {
    "id": 97,
    "texto": "Te quiero cuidar en tus días cansados.",
    "audio": "audios/frase97.m4a"
  },
  {
    "id": 98,
    "texto": "Hernan, eres mi razón bonita todos los días.",
    "audio": "audios/frase98.m4a"
  },
  {
    "id": 99,
    "texto": "Si llegaste hasta aquí, recuerda que te amo infinito.",
    "audio": "audios/frase99.m4a"
  },
  {
    "id": 100,
    "texto": "Esta es la estrella número 100: volvería a elegirte mil veces más. ♡",
    "audio": "audios/frase100.m4a"
  },
  {
    "id": 101,
    "texto": "No sé qué me haces, pero me tienes pensando en ti mucho más de lo que debería.",
    "audio": "audios/frase101.m4a"
  },
  {
    "id": 102,
    "texto": "Si fueras una canción, te tendría en modo repetición… y no solo para escucharte.",
    "audio": "audios/frase102.m4a"
  },
  {
    "id": 103,
    "texto": "Tengo muchas ganas de abrazarte, aunque sospecho que tus manos van a encontrar varias razones para no soltarme.",
    "audio": "audios/frase103.m4a"
  },
  {
    "id": 104,
    "texto": "Te ves peligrosamente guapo incluso cuando no te estás esforzando.",
    "audio": "audios/frase104.m4a"
  },
  {
    "id": 105,
    "texto": "Prometo portarme bien hoy… bueno, al menos mientras no me mires así.",
    "audio": "audios/frase105.m4a"
  },
  {
    "id": 106,
    "texto": "Cuando me sonríes con esa carita, se me olvida hasta en qué estaba pensando.",
    "audio": "audios/frase106.m4a"
  },
  {
    "id": 107,
    "texto": "Tengo una lista muy seria de cosas que quiero hacer contigo… y casi ninguna es para contar en público.",
    "audio": "audios/frase107.m4a"
  },
  {
    "id": 108,
    "texto": "Qué ganas de cambiarte el «te extraño» por un beso que nos deje sin palabras.",
    "audio": "audios/frase108.m4a"
  },
  {
    "id": 109,
    "texto": "No es justo que con una sola mirada me desarmes tan rápido.",
    "audio": "audios/frase109.m4a"
  },
  {
    "id": 110,
    "texto": "Dicen que el amor es paciente, pero yo cada vez te tengo más ganas de cerca.",
    "audio": "audios/frase110.m4a"
  },
  {
    "id": 111,
    "texto": "Si un día nos quedamos solos sin pantallas, no respondo de cuánto te voy a molestar a besos.",
    "audio": "audios/frase111.m4a"
  },
  {
    "id": 112,
    "texto": "Me encantas así, un grasioso por fuera y tremendo cuando agarramos confianza.",
    "audio": "audios/frase112.m4a"
  },
  {
    "id": 113,
    "texto": "Tu voz de noche tiene un efecto bastante peligroso en mí, nomás aviso.",
    "audio": "audios/frase113.m4a"
  },
  {
    "id": 114,
    "texto": "A veces me hago la tranquila, pero en realidad me muero por tenerte pegadito a mí.",
    "audio": "audios/frase114.m4a"
  },
  {
    "id": 115,
    "texto": "Entre todos mis antojos del día, tú siempre ganas el primer lugar.",
    "audio": "audios/frase115.m4a"
  },
  {
    "id": 116,
    "texto": "Si te doy un beso por cada estrella que abriste, nos vamos a quedar sin aire.",
    "audio": "audios/frase116.m4a"
  },
  {
    "id": 117,
    "texto": "Cuando por fin nos veamos en persona, el primer abrazo viene con intereses acumulados.",
    "audio": "audios/frase117.m4a"
  },
  {
    "id": 118,
    "texto": "Te quiero cuidar en tus días cansados… y consentirte muchísimo en tus noches libres.",
    "audio": "audios/frase118.m4a"
  },
  {
    "id": 119,
    "texto": "No me hago responsable de lo rápido que me enamoro cada vez que te ríes cerquita de mí.",
    "audio": "audios/frase119.m4a"
  },
  {
    "id": 120,
    "texto": "Y si llegaste a la estrella 120: prepárate, porque contigo nunca me alcanzan los besos ni los te amo. ♡",
    "audio": "audios/frase120.m4a"
  }
];

const IDIOMAS_LOTO = [
  {
    "texto": "Te amo",
    "idioma": "Español",
    "nota": "El primero, el de siempre y el que más siento."
  },
  {
    "texto": "Oel ngati kameie",
    "idioma": "Na'vi (Pandora)",
    "nota": "«Te veo» — nuestras almas reconociéndose."
  },
  {
    "texto": "Munakuyki",
    "idioma": "Quechua",
    "nota": "Un te amo cercano a nuestra tierra."
  },
  {
    "texto": "I love you",
    "idioma": "Inglés",
    "nota": "Se pronuncia: ai lov iu."
  },
  {
    "texto": "Je t'aime",
    "idioma": "Francés",
    "nota": "Se pronuncia: ye tem."
  },
  {
    "texto": "Ti amo",
    "idioma": "Italiano",
    "nota": "Se pronuncia: ti amo."
  },
  {
    "texto": "Eu te amo",
    "idioma": "Portugués",
    "nota": "Se pronuncia: eu te amu."
  },
  {
    "texto": "Ich liebe dich",
    "idioma": "Alemán",
    "nota": "Se pronuncia: ij libe dij."
  },
  {
    "texto": "愛してる",
    "idioma": "Japonés",
    "nota": "Aishiteru — amor profundo."
  },
  {
    "texto": "사랑해",
    "idioma": "Coreano",
    "nota": "Saranghae — dicho con cariño."
  },
  {
    "texto": "我爱你",
    "idioma": "Chino mandarín",
    "nota": "Wǒ ài nǐ — te amo."
  },
  {
    "texto": "Σ' αγαπώ",
    "idioma": "Griego",
    "nota": "S'agapó — te amo."
  },
  {
    "texto": "أحبك",
    "idioma": "Árabe",
    "nota": "Uhibbuka — te amo."
  },
  {
    "texto": "Я тебя люблю",
    "idioma": "Ruso",
    "nota": "Ya tebya lyublyu — te amo."
  },
  {
    "texto": "Ik hou van jou",
    "idioma": "Neerlandés",
    "nota": "Se pronuncia: ik jau fan yau."
  },
  {
    "texto": "Jag älskar dig",
    "idioma": "Sueco",
    "nota": "Se pronuncia: yag elskar dei."
  },
  {
    "texto": "Seni seviyorum",
    "idioma": "Turco",
    "nota": "Se pronuncia: seni seviyorum."
  },
  {
    "texto": "Nakupenda",
    "idioma": "Suajili",
    "nota": "Se pronuncia: nakupenda."
  }
];
