window.PUNTOS = {
  titulo: 'Detrás de cada número, una persona · Aprendizaje COTO 2026',
  archivo: 'aprendizaje-coto-2026',
  marca: 'Área de Aprendizaje · COTO',
  fuente: 'Área de Aprendizaje, gestión 2026 (a confirmar)',
  duracion: 15,   // minutos: el reloj de ensayo de las notas
  musica: 'audio/musica.mp3',   // la del Informe e-learning 2026: suena con el botón de música del menú (o la tecla S)
  foto: 'img/equipo.jpg',
  ilustraciones: { colaborador: 'img/banco/colaborador-saluda.webp' },
  sala: {
    id: 'aprendizaje-2026',
    // el proyecto de Firebase «Aprendizaje 2026» (02/12). Estos datos no son secretos: la seguridad la ponen las
    // reglas de reglas-firebase.json. databaseURL: la de la base en us-central1 (si la consola muestra otra, va esa).
    firebase: {
      apiKey: 'AIzaSyAAxXgVuRHroEfQmFvNVX-srCiPe1A5n0c',
      authDomain: 'aprendizaje-2026.firebaseapp.com',
      databaseURL: 'https://aprendizaje-2026-default-rtdb.firebaseio.com',
      projectId: 'aprendizaje-2026',
      storageBucket: 'aprendizaje-2026.firebasestorage.app',
      messagingSenderId: '858579113272',
      appId: '1:858579113272:web:21ec3e4720549645499dcd'
    },
    publico: 'https://damianlencina.github.io/aprendizaje-2026/#publico'   // GitHub Pages del repo damianlencina/aprendizaje-2026
  },
  trama: '988888777889888887777766777777888887888888888999989999988888888899999998777788888888777677778888888888899999999999999999988888889999999888877767777787777788888888888899999999999999999999988888999999988888888645888877888888888888999999999999999999999999999899999998898888874588887788888888898899999999999999999999999999999999999989988888778888878888888899989999888899999999999999999999999999998998888887887347888888899998999978889999999999999999999999999999888888888689422388888889999899986767899999999999999999999999999988888888878944628888999999989997655667999999999999999999999999998888889888875445888973589989999876566699999999999999999999999999888888556510355788882545999844999844459999999999999999999999999988888413000033267687366598933249831247989999996699999999999999998888714630001215757844337972673842214733499993334999999999999999888862455100001575695166131356456661446714996588579999999999888987785145510000246454016750024534576134776179646576976788998888898764201440024433333002556410322226305345626963656787678898888988863121132113674322000147532012620210433551255336579767888899888884122112112136633301122432204520341110033221124556665898896432443212222221212665740620022111530043011100121211236634446894110146311333322211157642130023001111111000251112211124533333355113577887313322221113634521001101112411111168311222321223333333113689999983121111111235995110111114353027638641111332233333322213677898887621121100015667600001104972204875661113322232333322132467899999874002100025566540000001677311256764017994123223322112356777888777511000026246564000000247550035655413568611222222221156565457644551111101203643101101036676101356233654341212222222016754345853345222221011033100120102555401014423355643022222222112676556787556732211001124201111000046730100111145556300222222224267898878889983122100024400111000001443012100112555322111222226656788666876677311100004440000000000346401110011123224323212226647777557554555620100003553000000000037820000003333324533566337734767645665444651000000545200000000002860000001445532343468667742775776446553474000000144510000000000383000010165653122465642433467367776666674100000003541000000100037100001027654122376653223456735568877785000000000144000000001003300000103755323248765433454674655688887100000000004410000000110520000002675532234787762244467466445555100000000002532000000002141000000577543112378888624557756654434300001100000035300000000135100000477720221147888784234766566544432100010000000220000000000100000289776123334678778943566755554433320001000000012000000000000000289956963234467887898466666544444444300000000003720011000000035788730157654458887778756667974444554641000000000363022200000047779864310457777767656656556887676556665100000000023103321100002426999998111477788853335543388778798567410012100000100233320001110699999921102356762234555448777679642650001211100000023333000112479999992111101353122344444778757487565111022221000001332210001677999999101111101110011233367864345685544202222200000122110011599789999853011111111211311116784111497456630122222000012111002328888897598611112221112122111',

  paradas: [
    { nombre: 'Apertura', escena: 'noche', tag: 'Área de Aprendizaje · COTO · 2026', forma: { tipo: 'nube' },
      titulo: 'Detrás de cada número, __una persona.__',
      bajada: 'Un año del Área de Aprendizaje contado así: cada punto es una persona que aprendió con nosotros.',
      pasos: [{ forma: { tipo: 'heroe' }, auto: 2600 }],
      detalles: [{ en: 1, t: 'Como él: **un colaborador de COTO.**' }],
      nota: 'Arrancamos con la idea: cada punto es una persona. Un punto se acerca solo y es un colaborador.' },

    { nombre: 'Sumate', escena: 'azul', tipo: 'sumate', tag: 'En vivo', forma: { tipo: 'publico' }, sinZona: false,
      titulo: 'Sumate desde __tu celular.__',
      bajada: 'Vas a ver lo mismo que esta pantalla y vas a poder jugar. Cada persona que entra es un punto más.',
      nota: 'Dar 30 segundos para que escaneen (apertura y Sumate: 1 minuto y medio en total). Los puntos de la derecha son las personas conectadas.' },

    { nombre: 'Llegar', escena: 'noche', tipo: 'acto', acto: '1', tag: 'Parte 1 de 3 · Llegar', forma: { tipo: 'fondo' },
      titulo: 'El primer día __cuenta.__', bajada: 'Cómo recibimos a quienes entran a COTO y los preparamos para su puesto.', nota: 'Parte 1: llegar (unos 3 minutos; el reloj debería ir por 4:30 al terminar). Inducciones, Cajas y Auxiliares.' },

    { nombre: 'Inducciones', escena: 'papel', numero: '3.340', tag: 'La puerta de entrada', programa: 'Inducción de línea',
      frase: '**inducciones** ((este año: así empieza cada persona en COTO.))', ley: '1 punto = 1 inducción',
      forma: { tipo: 'espiral', n: 3340, entrada: 'centro' },
      pasos: [{ forma: { tipo: 'espiral', n: 3340, aparte: { n: 70, c: 'azul', etq: 'virtuales · interior' } } }],
      detalles: [{ en: 1, n: '70', t: 'Implementamos la **inducción virtual** para los ingresos del interior.' }],
      nota: '3.340 inducciones de línea. Clic: la inducción virtual del interior, 70 (aparte, no se suma).' },

    { nombre: 'Cajas', escena: 'claro', numero: '1.039', tag: 'Para el puesto', programa: 'Curso de Cajas',
      frase: '**personas** ((lo hicieron, presencial y virtual.))', ley: '1 punto = 1 persona',
      forma: { tipo: 'bloque', n: 1039, entrada: 'ola', estilo: 'd' },
      pasos: [
        { forma: { tipo: 'espiral', n: 1039, segmentos: [{ n: 666, c: 'medio' }, { n: 25, c: 'claro' }, { n: 236, c: 'azul' }, { n: 112, c: 'gris' }] } }
      ],
      detalles: [
        { en: 1, n: '927', t: '**Presencial:** [[medio]]666 ingresos, [[claro]]25 pase de sector y [[azul]]236 interiores.' },
        { en: 1, n: '112', t: '**Virtual,** para el interior.', c: 'gris' },
        { en: 1, t: '**Y además acompañamos:** refuerzo del primer mes (194), refuerzo post firma (26), visitas a sucursales de mejora continua (202) y Zona E (102).' }
      ],
      nota: '1.039 en el curso de Cajas. Clic: presencial, virtual y las otras acciones (no se suman al total).' },

    { nombre: 'Auxiliares', escena: 'azul', layout: 'invertida', numero: '303', tag: 'En las sucursales', programa: 'Programa de Auxiliares',
      frase: '**auxiliares** ((pasaron por el programa.))',
      forma: { tipo: 'sucursales', n: 303, sitios: 33, etqSitios: '**33 sucursales** completadas', entrada: 'ola' },
      detalles: [{ n: '33', t: 'sucursales completadas, **incluyendo NQN y MDZ.**' }],
      nota: '303 auxiliares, 33 sucursales completadas, incluso Neuquén y Mendoza.' },

    { nombre: 'Crecer', escena: 'azul', tipo: 'acto', acto: '2', tag: 'Parte 2 de 3 · Crecer', forma: { tipo: 'fondo' },
      titulo: 'Formar __a quienes lideran.__', bajada: 'Programas para cada escalón, nuevas regiones y oficios que se aprenden en COTO.', nota: 'Parte 2: crecer (unos 4 minutos con el juego; el reloj debería ir por 8:30 al terminar). Liderazgo, NOA, Academia, Frigoríficos, Oficios y el primer juego.' },

    { nombre: 'Liderazgo Sucursal', escena: 'papel', numero: '386', tag: 'Para cada escalón', programa: 'Programas de Liderazgo Sucursal',
      frase: '**colaboradores** ((participaron de los programas.))', ley: '1 punto = 1 colaborador',
      forma: { tipo: 'columnas', grupos: [{ n: 165, etq: 'Postulantes|a Jefes' }, { n: 35, etq: 'Jefes|Nivel 2' }, { n: 58, etq: 'Jefes|Nivel 1' }, { n: 94, etq: 'Jefes|Nivel 1D', marca: 'NUEVO' }, { n: 34, etq: 'Postulantes|a Gerentes' }] },
      pasos: [
        { forma: { tipo: 'columnas', marcar: true, marca: 3, grupos: [{ n: 165, etq: 'Postulantes|a Jefes' }, { n: 35, etq: 'Jefes|Nivel 2' }, { n: 58, etq: 'Jefes|Nivel 1' }, { n: 94, etq: 'Jefes|Nivel 1D', marca: 'NUEVO' }, { n: 34, etq: 'Postulantes|a Gerentes' }] } }
      ],
      detalles: [{ en: 1, n: '94', t: '**Jefes Nivel 1D:** ¡un programa nuevo!' }],
      nota: '386 en total, un programa por nivel. Clic: Jefes Nivel 1D, el programa nuevo.' },

    { nombre: 'Formación Comercial NOA', escena: 'claro', layout: 'invertida', tag: 'Nuevo programa',
      titulo: 'Formación Comercial __NOA__',
      bajada: 'Un programa nuevo para el Noroeste: **vendedores de electro** y **jefes de NOA**.',
      forma: { tipo: 'personas', grupos: [{ n: 47, etq: 'Vendedores|de electro' }, { n: 77, etq: 'Jefes|de NOA' }] },
      nota: 'El Nuevo Programa de Formación Comercial NOA: 47 vendedores de electro y 77 jefes de NOA.' },

    { nombre: 'Academia Líderes Central', escena: 'noche', layout: 'centro', numero: '99', tag: 'Casa Central',
      frase: '**líderes de Central** ((en la ==Academia de Liderazgo==.))',
      forma: { tipo: 'bloque', n: 99, estilo: 'p', entrada: 'ola' },
      nota: 'La Academia de Liderazgo para Líderes de Central: 99.' },

    { nombre: 'Frigoríficos', escena: 'azul', tag: 'Otras unidades de negocio',
      titulo: 'Liderazgo en __Frigoríficos__',
      forma: { tipo: 'personas', grupos: [{ n: 60, etq: 'FAMABA|marzo' }, { n: 50, etq: 'Rosario|octubre' }] },
      detalles: [{ n: '60', t: 'líderes en la primera edición, **FAMABA**, en marzo.' }, { n: '50', t: 'líderes en la segunda edición, **Rosario**, en octubre.' }],
      nota: 'Coordinamos el Programa de Liderazgo en Frigoríficos: FAMABA en marzo (60) y Rosario en octubre (50).' },

    { nombre: 'Oficios', escena: 'papel', layout: 'invertida', tag: 'Escuelas de oficios',
      titulo: 'Oficios que __se aprenden en COTO__',
      forma: { tipo: 'personas', grupos: [{ n: 25, etq: 'Verdulería', marca: 'NUEVA', siempre: true }, { n: 46, etq: 'Carnicería' }] },
      detalles: [
        { n: '25', t: 'egresados activos en el **lanzamiento de la Escuela de verdulería**: 3 ediciones.', marca: 'NUEVA' },
        { n: '46', t: 'egresados en la **continuación de la Escuela de carnicería**: 3 ediciones (123 colaboradores activos).' }
      ],
      nota: 'Lanzamos la escuela de verdulería (3 ediciones, 25 egresados activos) y continuamos la de carnicería (3 ediciones, 46 egresados; 123 colaboradores activos).' },

    { nombre: 'El juego', escena: 'claro', tipo: 'juego', tag: 'Juego · ¿Qué hay detrás?',
      titulo: '¿Qué hay detrás __de los puntos?__',
      intro: 'Detrás de los puntos hay algo del año. Los puntos se van a ir cayendo: **adiviná qué programa es antes de verlo entero.**',
      rondas: [
        { segundos: 20, imagen: 'img/banco/escena-elearning.svg', pista: 'Se aprende desde la computadora o el celular, cada uno a su ritmo.', opciones: ['Escuela de carnicería', 'Cursos e-learning', 'Inducción de línea', 'Zona E'], correcta: 1, dato: '**12 cursos nuevos y 5 actualizados.**' },
        { segundos: 20, imagen: 'img/banco/escena-liderazgo.svg', pista: 'Para quienes guían a otros en la sucursal.', opciones: ['Escuela de verdulería', 'Programas de Liderazgo Sucursal', 'Inducción virtual', 'Edu Point'], correcta: 1, dato: '**386 colaboradores** en los programas de Liderazgo Sucursal.' },
        { segundos: 20, imagen: 'img/banco/escena-cajas.svg', pista: 'Productos, códigos y cobro: el último paso de cada compra.', opciones: ['Formación Comercial NOA', 'Manuales de estilo', 'Capacitación en Cajas', 'Política de Formación'], correcta: 2, dato: '**1.039 personas** en el Curso de Cajas.' }
      ],
      nota: 'Tres rondas. Cada una: clic y los puntos empiezan a caerse (12 s). Clic: se revela. Al final, quiénes acertaron primero.' },

    { nombre: 'Crear', escena: 'noche', tipo: 'acto', acto: '3', tag: 'Parte 3 de 3 · Crear', forma: { tipo: 'fondo' },
      titulo: 'Lo que __creamos__ para que se aprenda mejor.', bajada: 'Empezando por el marco: desarrollamos la **Política de Formación**. Y después, e-learning: los cursos, nuestro propio sistema para hacerlos, los manuales, los Edu Point y las plataformas.', nota: 'Parte 3: crear (unos 5 minutos con el juego final; cierre a los 14 o 15 minutos). Desarrollamos la Política de Formación (el marco). Después, e-learning: 17 cursos, cómo se ven, nuestro sistema, los 3 manuales, los Edu Point, Aprendizaje COTO y Moodle, lo demás y el juego final.' },

    { nombre: 'Cursos', escena: 'papel', numero: '17', tag: 'E-learning', fuente: 'Informe e-learning 2026, equipo e-learning',
      frase: '**cursos e-learning** ((este año, para sucursales y Central.))',
      forma: { tipo: 'fondo' },
      linea: [
        { m: 'Febrero y marzo', items: ['Cumples de Zona', 'Toma de inventario en Electro', 'Armados de frutas y verduras'] },
        { m: 'Abril a junio', items: [{ t: 'Conociendo al cliente', marca: 'actualizado' }, 'Relevamiento de clases (NOA)', 'Cobradores de Coto Digital'] },
        { m: 'Julio y agosto', items: ['Introducción al STS', 'Inducción en Riesgos Laborales', { t: 'Limpieza con ECONOR', marca: 'actualizado' }] },
        { m: 'Septiembre', items: ['Seguridad alimentaria', 'Uso de sucursales 3 (NOA)'] },
        { m: 'Octubre', items: ['PLU set a Compras (NOA)', { t: 'Prevención cardiovascular', marca: 'actualizado' }, { t: 'Seguridad de la información', marca: 'actualizado' }] },
        { m: 'Noviembre', items: ['Prevención LA/FT/FP 2026', { t: 'Surtido sin ventas', marca: 'actualizado' }, 'Hábitos saludables'] },
        { m: 'Diciembre · en desarrollo', items: ['Sistema de liquidación (NOA)', 'Impresión de obleas', 'Código de ética', 'Limpieza con THAMES', 'Elaboración de facturas', 'Elaboración de empanadas', 'Mantenimiento de ULMA'], en: 1, aparte: true }
      ],
      pasos: [{}],
      detalles: [{ n: '12', t: 'nuevos y **5 actualizados.**' }, { en: 1, n: '7', t: '**más** antes de fin de año.' }],
      nota: '17 cursos e-learning para sucursales y Central: los 12 nuevos y los 5 actualizados, por nombre. Clic: los 7 que llegan en diciembre.' },

    { nombre: 'Así se ven los cursos', escena: 'claro', layout: 'sangre', tag: 'E-learning',
      titulo: 'Cursos que __se juegan__',
      bajada: 'Pantallas reales de nuestros cursos: prácticas, mini juegos, repasos y animaciones.',
      muro: ['lamina', 'minijuego-diapo', 'practica', 'repaso', 'juego', 'etapas', 'anim', 'cierre', 'compromisos', 'contador', 'estados', 'gate-popups', 'prediccion', 'swap', 'torta', 'zonas-popup', 'video-fondo'].map((f) => 'img/cursos/' + f + '.jpg'),
      pasos: [{}],
      detalles: [
        { t: 'Gamificación de serie: **logros, puntos y medallas** en cada curso.' },
        { en: 1, t: '**4 juegos interactivos y 1 simulador** (la impresión de obleas), y portadas animadas.' }
      ],
      nota: 'Así se ven: pantallas reales. Clic: los juegos y el simulador.' },

    { nombre: 'Nuestro sistema', escena: 'noche', tag: 'Un sistema propio', ancha: true, fuente: 'Informe e-learning 2026, equipo e-learning',
      titulo: 'Creamos __nuestro propio sistema__ para hacer cursos',
      bajada: 'Una base que ya trae todo lo que se repite en cada curso. Así, cada curso solo suma lo propio de su sector.',
      forma: { tipo: 'fondo', ancha: true },
      mosaico: [
        { n: '1', t: '**Más rápido:** menos tiempo para armar, corregir y publicar.' },
        { n: '2', t: '**Más juegos:** interacciones y simuladores que antes no se podían hacer.' },
        { n: '3', t: '**Todos iguales:** el mismo diseño y la misma navegación, en la PC y en el iPad.' }
      ],
      cierre: 'Hecho con IA, ==revisado siempre por el equipo.==',
      nota: 'Dejamos la herramienta de afuera (Storyline) y armamos nuestra propia base: lo que se hace una vez sirve para todos los cursos. Tres ganancias: más rápido, más juegos, todos iguales.' },

    { nombre: 'Manuales', escena: 'papel', tag: 'Tres manuales, un mismo marco', ancha: true, fuente: 'Informe e-learning 2026, equipo e-learning',
      titulo: '__3 manuales__ para que todos los cursos hablen igual',
      forma: { tipo: 'fondo', ancha: true },
      mosaico: [
        { n: '1', t: '**Diseño:** cómo se ven los cursos.' },
        { n: '2', t: '**Contenido:** cómo se escriben.' },
        { n: '3', t: '**Audiovisual:** cómo se animan los videos.' }
      ],
      cierre: 'Las reglas que sigue nuestro sistema, ==en un solo lugar y con buscador.==',
      nota: 'Diseño (Vane, 22/10), Contenido (Flor, 06/11) y Audiovisual (Eve, en su etapa final). Diseño y contenido, unificados con buscador.' },

    { nombre: 'Edu Point', escena: 'claro', numero: '16', tag: 'Edu Point', fuente: 'Informe e-learning 2026, equipo e-learning',
      frase: '**sectores con su Edu Point** ((y 264 contenidos propios: videos, presentaciones y manuales.))',
      forma: { tipo: 'fondo' },
      sectores: [
        { icono: 'img/areas/carniceria.webp', nombre: 'Carnicería', n: 52, color: '#F02818' },
        { icono: 'img/areas/cajas.webp', nombre: 'Cajas', n: 48, color: '#F0285A' },
        { icono: 'img/areas/zona.webp', nombre: 'Zona', n: 38, color: '#1A1A1A' },
        { icono: 'img/areas/coto-digital.webp', nombre: 'Coto Digital', n: 26, color: '#2891E6' },
        { icono: 'img/areas/no-alimentos.webp', nombre: 'No Alimentos', n: 20, color: '#0032C8' },
        { icono: 'img/areas/seguridad.webp', nombre: 'Seguridad', n: 19, color: '#555555' },
        { icono: 'img/areas/salon.webp', nombre: 'Salón', n: 13, color: '#F0C000' },
        { icono: 'img/areas/control-de-calidad.webp', nombre: 'Control de Calidad', n: 12, color: '#1EAADC' },
        { icono: 'img/areas/pescaderia.webp', nombre: 'Pescadería', n: 7, color: '#E84848' },
        { icono: 'img/areas/seguridad-higiene.webp', nombre: 'PRLyS', n: 6, color: '#F0A030' },
        { icono: 'img/areas/frutas-y-verduras.webp', nombre: 'Frutas y Verduras', n: 6, color: '#50B450' },
        { icono: 'img/areas/administracion.webp', nombre: 'Administración', n: 6, color: '#5A1ED2' },
        { icono: 'img/areas/panaderia.webp', nombre: 'Panadería', n: 4, color: '#FF8200' },
        { icono: 'img/areas/quesos-y-fiambres.webp', nombre: 'Quesos y Fiambres', n: 4, color: '#FF9B14' },
        { icono: 'img/areas/mantenimiento.webp', nombre: 'Mantenimiento', n: 3, color: '#00C88C' },
        { icono: 'img/areas/rotiseria.webp', nombre: 'Rotisería', n: null, color: '#FF6428' }
      ],
      detalles: [{ t: 'Cada sector, **con su color y su ícono:** el número es cuántos contenidos tiene.' }],
      nota: '16 Edu Point con 264 contenidos. Cada baldosa es un sector con su color y su ícono del manual; el número, cuántos contenidos tiene.' },

    { nombre: 'Plataforma', escena: 'azul', tag: 'Dos saltos de plataforma',
      titulo: '__Aprendizaje COTO__ nueva y __Moodle__ mejorado',
      forma: { tipo: 'fondo' },
      capturas: [
        { src: 'img/real/portal-aprendizaje.jpg', url: 'Aprendizaje COTO', alt: 'La página de inicio de Aprendizaje COTO: Mi formación, Reportes e-learning y Guías de uso de SuccessFactors' },
        { src: 'img/real/moodle.jpg', url: 'Coto Formación · Moodle', alt: 'Mis cursos en Coto Formación, la plataforma Moodle', en: 1 }
      ],
      pasos: [{}],
      detalles: [
        { t: '**Aprendizaje COTO:** la página nueva del Área, un solo lugar para todos.' },
        { en: 1, t: '**Moodle mejorado:** los cursos, más ordenados y estables.' }
      ],
      nota: 'La página nueva de Aprendizaje COTO, real. Clic: Moodle mejorado, real.' },

    { nombre: 'Y además', escena: 'papel', tag: 'Y además', ancha: true, fuente: 'Informe e-learning 2026, equipo e-learning',
      titulo: 'Y además, __diseñamos__',
      forma: { tipo: 'fondo', ancha: true },
      mosaico: [
        { n: '15', t: '**videos** animados' },
        { n: '12', t: '**infografías**' },
        { n: '15', t: '**guías** de Success Factors' },
        { t: '**Sistemas visuales,** plantillas y materiales' },
        { t: '**Catálogo** de cursos e-learning' },
        { t: '**Rutas de aprendizaje** y cursos por puesto' }
      ],
      cierre: 'Y con IA (**Claude + Magnifique**): versiones web de los manuales y el catálogo, y las PPT de cada sector rediseñadas más rápido.',
      nota: 'Lo demás que diseñamos, en una sola pantalla, y la IA en el día a día. Pasar rápido.' },

    { nombre: 'Un día en la sucursal', escena: 'claro', tipo: 'escenario', tag: 'Juego en vivo',
      titulo: 'Un día en __la sucursal__',
      instrucciones: 'Cada uno juega en su celular. Cinco personas de la sucursal (distintas en cada intento) necesitan algo: **tocá el programa del Área que las ayuda** y su sector se enciende.',
      tituloJuego: 'Encendé la sucursal', segundosPorPregunta: 20, porPartida: 5,   // 20 s por situación; 5 de las 10, al azar en cada intento (una por sector)
      color: '#006EA0',
      consigna: 'Tocá el programa del Área que ayuda a cada persona',
      personajes: {   // [mujer, hombre] por sector: el cuerpo del banco vestido por tools/armar-personaje.mjs (a aprobar por Vane)
        entrada: ['img/banco/ingresante-f.svg', 'img/banco/ingresante-m.svg'],
        cajas: ['img/banco/cajera.svg', 'img/banco/cajero.svg'],
        carniceria: ['img/banco/carnicera.svg', 'img/banco/carnicero.svg'],
        verduleria: ['img/banco/verdulera.svg', 'img/banco/verdulero.svg'],
        salon: ['img/banco/repositora.svg', 'img/banco/jefe.svg']
      },
      espejar: false,   // de frente, con el logo de COTO: no se dan vuelta
      gondola: 'img/banco/gondola.webp', gondolaFrio: 'img/banco/gondola-frio.svg',
      corazones: { lleno: 'img/banco/corazon-lleno.webp', vacio: 'img/banco/corazon-vacio.webp' },
      situaciones: [
        { sector: 'entrada', quien: 'f', texto: 'Hoy es mi primer día en COTO.', opciones: ['Inducción de línea', 'Academia de Liderazgo', 'Escuela de verdulería'], correcta: 0, dato: 'Este año hubo **3.340 inducciones de línea**.' },
        { sector: 'entrada', quien: 'm', texto: 'Entré en una sucursal del interior.', opciones: ['Escuela de carnicería', 'Inducción virtual', 'Guías de Success Factors'], correcta: 1, dato: 'La **inducción virtual** para los ingresos del interior: 70.' },
        { sector: 'cajas', quien: 'f', texto: 'Me toca atender la caja por primera vez.', opciones: ['Curso de Cajas', 'Programa de Liderazgo', 'Manuales de estilo'], correcta: 0, dato: '**1.039 personas** hicieron el Curso de Cajas.' },
        { sector: 'cajas', quien: 'm', texto: 'Hace un mes que estoy en la caja y quiero reforzar lo aprendido.', opciones: ['Inducción virtual', 'Refuerzo del primer mes', 'Escuela de verdulería'], correcta: 1, dato: 'El **refuerzo del primer mes** en Cajas: 194.' },
        { sector: 'carniceria', quien: 'm', texto: 'Quiero aprender el oficio de carnicero.', opciones: ['Escuela de verdulería', 'Escuela de carnicería', 'Curso de Cajas'], correcta: 1, dato: 'La Escuela de carnicería: **46 egresados**.' },
        { sector: 'carniceria', quien: 'f', texto: 'Quiero postularme para ser jefa.', opciones: ['Programas de Liderazgo Sucursal', 'Curso de Cajas', 'Inducción de línea'], correcta: 0, dato: '**165 postulantes a jefes** en los programas de Liderazgo.' },
        { sector: 'verduleria', quien: 'f', texto: 'Me gustaría especializarme en verdulería.', opciones: ['Escuela de verdulería', 'Inducción de línea', 'Academia de Liderazgo'], correcta: 0, dato: 'Lanzamos la **Escuela de verdulería**: 25 egresados activos.' },
        { sector: 'verduleria', quien: 'm', texto: 'Quiero repasar un tema desde la sucursal, a mi ritmo.', opciones: ['Refuerzo post firma', 'Edu Point en Aprendizaje COTO', 'Escuela de carnicería'], correcta: 1, dato: '**16 Edu Point** con 264 contenidos, en Aprendizaje COTO.' },
        { sector: 'salon', quien: 'm', texto: 'Soy jefe y quiero dar el próximo paso.', opciones: ['Curso de Cajas', 'Programas de Liderazgo Sucursal', 'Inducción virtual'], correcta: 1, dato: '**34 postulantes a gerentes** en los programas de Liderazgo.' },
        { sector: 'salon', quien: 'f', texto: 'Busco los cursos que corresponden a mi puesto.', opciones: ['Rutas de aprendizaje', 'Escuela de verdulería', 'Refuerzo post firma'], correcta: 0, dato: 'Las **rutas de aprendizaje y cursos por puesto**, desarrolladas este año.' }
      ],
      nota: 'Paso 1: abre el juego en los celulares (5 situaciones al azar, 20 segundos cada una). Paso 2: el ranking. Sin sala en vivo, el botón «Probar el juego acá» lo juega en esta pantalla.' },

    { nombre: '2026 en un vistazo', escena: 'noche', parte: false, tag: 'Así fue 2026', ancha: true,
      titulo: 'Un año de __personas que aprendieron.__',
      forma: { tipo: 'nube', ancha: true },
      columnas: [{ titulo: 'Llegar', c: 'azul' }, { titulo: 'Crecer', c: 'medio' }, { titulo: 'Crear', c: 'claro', texto: '#1E2D46' }],
      mosaico: [
        { n: '3.340', t: 'inducciones de línea' }, { n: '386', t: 'en **Liderazgo Sucursal**' }, { n: '17', t: '**cursos e-learning,** 12 nuevos' },
        { n: '1.039', t: 'personas en el **Curso de Cajas**' }, { n: '99', t: 'líderes de Central en la **Academia**' }, { n: '16', t: '**Edu Point** con 264 contenidos' },
        { n: '303', t: 'auxiliares, en **33 sucursales**' }, { n: '25', t: 'egresados de la **Escuela de verdulería**' }, { n: '1', t: '**Política de Formación**, el marco de todo' }
      ],
      nota: 'El repaso del año, sin sumar: lo más fuerte de cada parte, en sus tres columnas (Llegar, Crecer, Crear). Después, el equipo.' },

    { nombre: 'El equipo', escena: 'papel', parte: false, tag: 'Aprendizaje COTO · 2026',
      titulo: 'Detrás de cada número, una persona. __Y detrás de todo, un equipo.__',
      bajada: 'El Área de Aprendizaje de COTO.',
      forma: { tipo: 'trama' },
      pasos: [{ forma: { tipo: 'trama', apagar: true } }],
      nota: 'Los puntos arman la foto del equipo. Clic: la foto real.' },

    { nombre: 'Gracias', escena: 'azul', parte: false, tag: 'Aprendizaje COTO · 2026', forma: { tipo: 'heroe' },
      titulo: 'Gracias. __Sigamos aprendiendo juntos.__',
      bajada: 'Detrás de cada número, una persona: como él, y como cada uno de los que están hoy acá. **¿Preguntas?**',
      cierre: 'Área de Aprendizaje · COTO',
      descarga: { en: 0, archivo: 'descargas/aprendizaje-coto-2026.pdf', texto: 'Llevate la presentación en PDF.' },
      nota: 'El cierre: los puntos son las personas que se sumaron hoy. Gracias y preguntas; el QR baja el PDF.' }
  ]
};
