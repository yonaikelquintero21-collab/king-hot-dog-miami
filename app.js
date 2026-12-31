/* ==========================================================================
   King Hot Dog Miami — Interactive Logic, Scroll Reveals & ES/EN Localization
   ========================================================================== */

const WA_BASE = 'https://wa.me/16452342162?text=';

const MENU_ITEMS = [
  {
    id: '#001',
    category: 'combos',
    badgeEs: 'PROMO DIARIA',
    badgeEn: 'DAILY PROMO',
    titleEs: 'COMBO 2 PERRITOS + REFRESCO',
    titleEn: '2 HOT DOGS + SODA COMBO',
    descEs: 'Dos perritos venezolanos con todo y un refresco de lata. Solo en nuestras 5 vans de Miami.',
    descEn: 'Two Venezuelan hot dogs with all the toppings and a canned soda. Only at our 5 Miami vans.',
    price: '$10',
    appPrice: '$12',
    img: './img/perros-3.webp'
  },
  {
    id: '#002',
    category: 'perros',
    titleEs: 'PERRO ESPECIAL',
    titleEn: 'SPECIAL HOT DOG',
    descEs: 'Pan, salchicha, repollo, papitas finas, carne, pollo, jamón, queso y salsas.',
    descEn: 'Bun, frankfurter, cabbage, shoestring potatoes, steak, chicken, ham, cheese & sauces.',
    price: '$14',
    appPrice: '$16.80',
    img: './img/perro-especial.webp'
  },
  {
    id: '#003',
    category: 'hamburguesas',
    titleEs: 'HAMBURGUESA',
    titleEn: 'CLASSIC BURGER',
    descEs: 'Carne Angus de 8 oz, tomate, lechuga, cebolla, repollo, papitas finas, queso, jamón y salsas.',
    descEn: '8 oz Angus beef, tomato, lettuce, onion, cabbage, shoestring potatoes, cheese, ham & sauces.',
    price: '$14',
    appPrice: '$16.80',
    img: './img/burger.webp'
  },
  {
    id: '#004',
    category: 'hamburguesas',
    badgeEs: 'PARA LOS VALIENTES',
    badgeEn: 'FOR THE BRAVE',
    titleEs: 'HAMBURGUESA ESPECIAL',
    titleEn: 'SPECIAL BURGER',
    descEs: 'Tomate, lechuga, cebolla, repollo, papitas finas, carne Angus 8 oz, milanesa de pollo, chuleta ahumada, huevo, jamón, queso y salsas.',
    descEn: 'Tomato, lettuce, onion, cabbage, shoestring potatoes, 8 oz Angus, breaded chicken, smoked chop, egg, ham, cheese & sauces.',
    price: '$19',
    appPrice: '$22.80',
    img: './img/burger-especial.webp'
  },
  {
    id: '#005',
    category: 'pepitos',
    badgeEs: '30 CM',
    badgeEn: '30 CM',
    titleEs: 'PEPITO',
    titleEn: 'VENEZUELAN PEPITO',
    descEs: 'Pan de 30 cm, tomate, lechuga, cebolla, repollo, papitas finas, lomito de res, pollo y chuleta a la plancha, jamón, queso amarillo, pecorino y salsas.',
    descEn: '30 cm roll, tomato, lettuce, onion, cabbage, shoestring potatoes, grilled steak, chicken & chop, ham, yellow cheese, pecorino & sauces.',
    price: '$19',
    appPrice: '$22.80',
    img: './img/pepito.webp'
  },
  {
    id: '#006',
    category: 'cachapas',
    titleEs: 'CACHAPA DE PURO MAÍZ',
    titleEn: 'PURE CORN CACHAPA',
    descEs: 'Masa de maíz tierno 100% natural hecha al momento con abundante queso de mano y mantequilla.',
    descEn: '100% fresh sweet corn pancake griddled to order, overflowing with soft queso de mano and butter.',
    price: '$15',
    appPrice: '$18',
    img: './img/cachapa-queso.webp'
  },
  {
    id: '#007',
    category: 'picar',
    titleEs: 'TEQUEÑOS (6)',
    titleEn: 'TEQUEÑOS (6 PCS)',
    descEs: 'Seis deditos de queso blanco envueltos en masa crujiente, doraditos y servidos con salsa tártara o guasacaca.',
    descEn: 'Six crispy Venezuelan cheese sticks fried golden and served with house tartar or guasacaca dipping sauce.',
    price: '$10',
    appPrice: '$12',
    img: './img/tequenos.webp'
  },
  {
    id: '#008',
    category: 'picar',
    titleEs: 'SALCHIPAPAS',
    titleEn: 'SALCHIPAPAS',
    descEs: 'Papas fritas, salchichas, mayonesa, ketchup y mostaza.',
    descEn: 'Crispy fries, sliced sausages, mayo, ketchup & mustard.',
    price: '$14',
    appPrice: '$16.80',
    img: './img/salchipapas.webp?v=2'
  },
  {
    id: '#009',
    category: 'picar',
    badgeEs: 'CON PICAÑA',
    badgeEn: 'WITH PICANHA',
    titleEs: 'PARRILLA KING',
    titleEn: 'PARRILLA KING',
    descEs: 'Picaña a la plancha, pollo a la plancha, chorizo, ensalada (lechuga y tomate) y papitas fritas.',
    descEn: 'Grilled picanha steak, grilled chicken, chorizo, fresh salad (lettuce & tomato) & French fries.',
    price: '$22',
    appPrice: '$26.40',
    img: './img/parrilla.webp?v=4'
  }
];

const ZONES = [
  { name: 'Cutler Bay', time: '10 min', dist: '2 mi', x: 154.5, y: 378.6, anchor: 'start', lx: 160.5, ly: 382.1, route: 'M139.1 362.2 Q143.8 373.2 154.5 378.6' },
  { name: 'Palmetto Bay', time: '15 min', dist: '4 mi', x: 178.2, y: 336.6, anchor: 'start', lx: 184.2, ly: 340.1, route: 'M139.1 362.2 Q163.3 356.4 178.2 336.6' },
  { name: 'Pinecrest', time: '23 min', dist: '8 mi', x: 192.7, y: 294.7, anchor: 'start', lx: 198.7, ly: 302.2, route: 'M139.1 362.2 Q178.0 338.1 192.7 294.7' },
  { name: 'Kendall', time: '24 min', dist: '9 mi', x: 184.5, y: 283.7, anchor: 'end', lx: 178.5, ly: 284.2, route: 'M139.1 362.2 Q175.9 331.1 184.5 283.7' },
  { name: 'West Kendall', time: '23 min', dist: '8 mi', x: 90.9, y: 293.8, anchor: 'end', lx: 84.9, ly: 297.3, route: 'M139.1 362.2 Q127.3 319.3 90.9 293.8' },
  { name: 'Homestead', time: '36 min', dist: '14 mi', x: 39.1, y: 476.2, anchor: 'start', lx: 45.1, ly: 477.7, route: 'M139.1 362.2 Q68.6 401.2 39.1 476.2' },
  { name: 'Florida City', time: '39 min', dist: '16 mi', x: 37.3, y: 494.5, anchor: 'start', lx: 43.3, ly: 501, route: 'M139.1 362.2 Q64.4 410.0 37.3 494.5' },
  { name: 'South Miami', time: '31 min', dist: '12 mi', x: 206.4, y: 258.2, anchor: 'start', lx: 212.4, ly: 261.7, route: 'M139.1 362.2 Q191.5 322.3 206.4 258.2' },
  { name: 'Coral Gables', time: '32 min', dist: '15 mi', x: 229.1, y: 245.4, anchor: 'start', lx: 235.1, ly: 248.9, route: 'M139.1 362.2 Q204 316 229.1 245.4' },
  { name: 'Westchester', time: '30 min', dist: '14 mi', x: 175.5, y: 214.4, anchor: 'start', lx: 181.5, ly: 217.9, route: 'M139.1 362.2 Q178 292 175.5 214.4' },
  { name: 'Little Havana', time: '38 min', dist: '17 mi', x: 273.6, y: 204.4, anchor: 'end', lx: 267.6, ly: 204.9, route: 'M139.1 362.2 Q226 298 273.6 204.4' },
  { name: 'Brickell', time: '40 min', dist: '18 mi', x: 298.2, y: 209.8, anchor: 'start', lx: 304.2, ly: 220.3, route: 'M139.1 362.2 Q240 302 298.2 209.8' },
  { name: 'Doral', time: '49 min', dist: '20 mi', x: 150, y: 156, anchor: 'start', lx: 156, ly: 159.5, route: 'M139.1 362.2 Q168 260 150 156' },
  { name: 'Hialeah', time: '45 min', dist: '22 mi', x: 220, y: 121.3, anchor: 'start', lx: 226, ly: 124.8, route: 'M139.1 362.2 Q205 250 220 121.3' },
  { name: 'Wynwood', time: '42 min', dist: '20 mi', x: 291.8, y: 172.4, anchor: 'end', lx: 285.8, ly: 175.9, route: 'M139.1 362.2 Q240 282 291.8 172.4' },
  { name: 'Miami Beach', time: '48 min', dist: '24 mi', x: 352.7, y: 182.5, anchor: 'end', lx: 346.7, ly: 186, route: 'M139.1 362.2 Q265 292 352.7 182.5' }
];

const I18N = {
  es: {
    brandSub: 'LOS #1 DE MIAMI 🇻🇪',
    navPerro: 'El perro',
    navMenu: 'Menú',
    navLlegamos: 'Llegamos',
    navFiestas: 'Fiestas',
    navOrder: 'Pedir',
    mobZoneBtn: '¿Llegamos?',
    badgeMiami: 'DE MIAMI',
    heroEyebrow: 'LOS #1 EN PERROS CALIENTES DE MIAMI',
    heroTitle: 'PERROS QUE SABEN A VENEZUELA',
    heroSub: 'Los creadores de la van del perrero te llevan el auténtico perro callejero venezolano a tu casa, tu negocio o tu oficina. Donde estés, llegamos.',
    heroCtaWa: 'Pide por WhatsApp',
    heroCtaZone: '¿Llegamos a tu casa?',
    heroTelemundo: '📺 VISTO EN TELEMUNDO',
    comboEyebrow: 'LA PROMO DE TODOS LOS DÍAS',
    comboTitle: '2 PERRITOS + REFRESCO',
    comboDesc: 'Dos perritos venezolanos con todo (repollo, papitas al hilo, salsas y su quesito llanero) y un refresco de lata. Todos los días que abrimos, sin cupón y sin letra pequeña.',
    comboVansOnly: '🚐 Promo válida únicamente en nuestras 5 vans de Miami',
    comboHours: 'Martes a domingo · 6 PM a 12 AM · lunes cerrado · Hoy desde las 6 PM',
    comboCta: 'Quiero mi combo de $10',
    comboApps: 'En apps de delivery: $12',
    sealDays: 'TODOS LOS DÍAS',
    storyEyebrow: 'LOS #1 DE MIAMI',
    storyTitle: 'LOS CREADORES DE LA VAN DEL PERRERO',
    storyIntro: 'Antes de King Hot Dog, si querías un perro venezolano tenías que ir a buscarlo. Gerardo es el creador de la van del perrero en Miami, llevándolo a tu casa, a tu oficina o a donde estuvieras. Hoy esa idea tiene nombre: la van del perrero. Y la crearon ellos.',
    tl1Title: 'SALE LA PRIMERA VAN DEL PERRERO',
    tl1Desc: 'Perros venezolanos hechos al momento, en la puerta de tu casa',
    tl2Title: 'LLEGA LA SEGUNDA VAN',
    tl2Desc: 'La gente las paraba en la calle',
    tl3Date: 'AGO 2025',
    tl3Title: 'ABRE EL FOOD TRUCK',
    tl3Desc: 'Primera sede fija en Cutler Bay',
    tl4Title: '5 VANS RODANDO POR MIAMI',
    tl4Desc: 'De Doral a Homestead',
    tl5Title: 'TELEMUNDO Y NUEVA SEDE',
    tl5Desc: 'En Casa con Telemundo y la gran reapertura en Quail Roost Dr',
    tl6Date: 'HOY',
    tl6Title: '+20 VANS POR VARIOS ESTADOS',
    tl6Desc: 'La idea que crearon ya rueda fuera de Miami',
    stat1: 'perros callejeros de Miami',
    stat2: 'vans en Miami',
    stat3: 'vans en varios estados',
    stat4: '50 reseñas en Google',
    anatEyebrow: 'Anatomía de un perro de la calle',
    anatTitle: 'Así se arma un perro venezolano',
    anatDesc: 'En Venezuela el perro no se come con dos ingredientes. Se arma en capas, como en los carritos de la calle, hasta que no cabe una papita más. Este es uno de los nuestros, recién hecho en el truck.',
    anat1: 'Queso llanero',
    anat1Sub: 'rallado, la lluvia blanca de arriba',
    anat2: 'Salsas de la casa',
    anat2Sub: 'rosada, ajo y las de la casa',
    anat3: 'Ensalada',
    anat3Sub: 'fresca: repollo, zanahoria y cilantro',
    anat4: 'Papitas al hilo',
    anat4Sub: 'el crujiente',
    anat5: 'Pan',
    anat5Sub: 'en baño de maría',
    anat6: 'Salchicha',
    anat6Sub: 'escondida abajo de todo',
    menuEyebrow: 'EL MENÚ DEL TRUCK',
    menuTitle: 'CERO PRECIOS LOCOS',
    menuSub: 'Pide directo por WhatsApp y pagas el precio del truck. En las apps de delivery el mismo plato cuesta hasta 20% más.',
    menuPreferApp: '¿Prefieres app?',
    catAll: 'Todo',
    catCombos: 'Combos',
    catPerros: 'Perros',
    catBurgers: 'Hamburguesas',
    catPepitos: 'Pepitos',
    catCachapas: 'Cachapas',
    catPicar: 'Para picar',
    drinksBanner: 'Bebidas · $2–3 · Coca-Cola, Fanta Naranja, Sprite, Frescolita y Maltín Polar · Chicha venezolana 16 oz ($10)',
    tueEyebrow: 'Todos los martes',
    tueTitle: '¿Vas a pelar esa ganga?',
    tueItem1: '2 hamburguesas de carne o pollo',
    tueItem2: '+ 2 refrescos de lata',
    tueItem3: '+ una orden de papitas',
    tueStatus: '¡Hoy es martes! Ya está activo desde las 6 PM.',
    tueCta: 'Apártame el combo',
    founderBadge: 'Gerardo · el perrero',
    founderEyebrow: 'EL REY DETRÁS DE LA VAN',
    founderTitle: 'HECHO POR VENEZOLANOS, COMO EN LA CALLE',
    founderStory: 'Gerardo Garay es de Yaracuy, Venezuela, y trajo a Miami el perro de los carritos de su tierra. Como no todo el mundo puede venir al truck, creó la van del perrero: si ves la van en la calle, párala, y si estás en tu casa, en tu oficina o en tu carro, te llega.',
    founderQuote: '“Trabajamos con producto de excelente calidad: nuestras salsas orgánicas, nuestras ensaladas frescas, tus papitas al hilo, un quesito llanero espectacular.”',
    founderCite: 'Gerardo Garay · dueño de King Hot Dog Miami',
    reviewsTitle1: '50 RESEÑAS EN GOOGLE.',
    reviewsTitle2: '5.0 ESTRELLAS EN MIAMI.',
    reviewsSub: 'Opiniones reales verificadas en Google Maps.',
    reviewsCta: 'Ver las 50 reseñas en Google Maps ★',
    teleEyebrow: 'Visto en Telemundo',
    teleTitle: 'Hasta en Telemundo comieron perros del King',
    teleDesc: 'La van del perrero llegó al set de En Casa con Telemundo y le armó perros a todo el equipo del programa.',
    teleQuote: '“Espectacular. Estamos felices en Telemundo que vinieron, que nos trajeron comidita para todo el equipo.”',
    teleCite: 'Carlitos · en el set de En Casa con Telemundo',
    teleBtn: 'Míralo con sonido',
    zonesEyebrow: 'LLEGAMOS A TI · CASA, NEGOCIO, OFICINA, DONDE ESTÉS',
    zonesTitle: '¿LLEGAMOS A TU CASA?',
    zonesSub: 'No tienes que buscarnos. Dinos dónde estás y la van del perrero sale para allá, con delivery free. Y si la ves en la calle, párala. Toca tu zona:',
    mapCaption: 'Mapa de Miami-Dade · Salimos desde Cutler Bay hacia todo el condado',
    fiestasEyebrow: 'CATERING · LA VAN VA A TU EVENTO',
    fiestasTitle: "PA' LA FIESTA, EL KING",
    fiestasDesc: 'Cumpleaños, oficina, quince, playa o torneo: la van del perrero llega a tu evento y arma los perros ahí mismo, calienticos. ¿Es adentro? Montamos estaciones de perros y hamburguesas, cotufas, algodón dulce e inflables. Todos los paquetes incluyen bebidas y delivery free.',
    qOccasionLabel: '¿QUÉ CELEBRAS?',
    occ1: 'Cumpleaños',
    occ2: 'Oficina',
    occ3: 'Quinceañera',
    occ4: 'Boda',
    occ5: 'Escuela',
    occ6: 'Otro',
    qGuestsLabel: 'INVITADOS',
    qDateLabel: 'FECHA',
    qZoneLabel: 'ZONA',
    qSubmit: 'Pedir precio por WhatsApp',
    qHelper: 'Se abre WhatsApp con tu mensaje listo. Tú lo envías.',
    sedeEyebrow: 'SEDE PRINCIPAL · FOOD TRUCK',
    sedeTitle: 'VISITA NUESTRO FOOD TRUCK',
    sedeDesc: 'También puedes llegar directo a nuestra sede fija en Cutler Bay para comerte tu perro recién hecho al momento.',
    sedeAddrLabel: '📍 Dirección',
    sedeHoursLabel: '🕒 Horario Food Truck',
    sedeHoursVal: 'Martes a domingo · 6:00 PM a 12:00 AM',
    sedeVansLabel: '🚐 Unidades móviles (vans del perrero)',
    sedeVansVal: '24/7 en toda la ciudad de Miami',
    sedeMapCta: 'Cómo llegar en Google Maps',
    sedeWaCta: 'Pedir al Food Truck',
    sedeBadge: 'Cutler Bay · Escanea el QR',
    footTitle1: '¡NOS VEMOS EN LA CALLE!',
    footTitle2: 'BASE · SEDE PRINCIPAL (FOOD TRUCK)',
    footBaseHours: '🕒 Food Truck: Martes a domingo · 6:00 PM a 12:00 AM',
    footMobileHours: '🚐 Unidades móviles (vans del perrero): 24/7 en toda la ciudad de Miami',
    footTitle3: 'SÍGUENOS',
    footFollowers: '7.5K seguidores',
    footTitle4: 'TAMBIÉN EN APPS',
    footCopy: '© 2026 King Hot Dog Miami · Muérdelo sin remordimiento 🇻🇪'
  },
  en: {
    brandSub: "MIAMI'S #1 🇻🇪",
    navPerro: 'The Dog',
    navMenu: 'Menu',
    navLlegamos: 'Delivery',
    navFiestas: 'Parties',
    navOrder: 'Order',
    mobZoneBtn: 'Delivery?',
    badgeMiami: "MIAMI'S",
    heroEyebrow: "MIAMI'S #1 VENEZUELAN HOT DOGS",
    heroTitle: 'HOT DOGS THAT TASTE LIKE VENEZUELA',
    heroSub: 'The creators of "la van del perrero" bring authentic Venezuelan street hot dogs straight to your home, business, or office. Wherever you are, we roll up.',
    heroCtaWa: 'Order on WhatsApp',
    heroCtaZone: 'Do we deliver to you?',
    heroTelemundo: '📺 AS SEEN ON TELEMUNDO',
    comboEyebrow: 'EVERYDAY SPECIAL',
    comboTitle: '2 HOT DOGS + SODA',
    comboDesc: 'Two loaded Venezuelan hot dogs (cabbage, shoestring potatoes, house sauces & queso llanero) plus a canned soda. Every day we are open, no coupon needed.',
    comboVansOnly: '🚐 Promo valid exclusively at our 5 Miami vans',
    comboHours: 'Tuesday to Sunday · 6 PM to 12 AM · closed Monday · Open today at 6 PM',
    comboCta: 'I want my $10 combo',
    comboApps: 'On delivery apps: $12',
    sealDays: 'EVERY DAY',
    storyEyebrow: "MIAMI'S #1",
    storyTitle: 'THE CREATORS OF LA VAN DEL PERRERO',
    storyIntro: 'Before King Hot Dog, if you craved a Venezuelan street dog you had to go hunt one down. Gerardo is the creator of la van del perrero in Miami, bringing it straight to your door, office, or wherever you are. Today that idea has a name: la van del perrero.',
    tl1Title: 'THE FIRST VAN ROLLS OUT',
    tl1Desc: 'Fresh Venezuelan hot dogs made on the spot right outside your door',
    tl2Title: 'THE SECOND VAN ARRIVES',
    tl2Desc: 'People were flagging them down in the street',
    tl3Date: 'AUG 2025',
    tl3Title: 'FOOD TRUCK OPENS',
    tl3Desc: 'First permanent spot in Cutler Bay',
    tl4Title: '5 VANS ROLLING ACROSS MIAMI',
    tl4Desc: 'From Doral to Homestead',
    tl5Title: 'TELEMUNDO & NEW HQ',
    tl5Desc: 'Featured on En Casa con Telemundo & grand reopening on Quail Roost Dr',
    tl6Date: 'TODAY',
    tl6Title: '20+ VANS ACROSS MULTIPLE STATES',
    tl6Desc: 'The idea they started is now rolling far beyond Miami',
    stat1: "Miami's #1 street dogs",
    stat2: 'vans in Miami',
    stat3: 'vans across states',
    stat4: '50 Google reviews',
    anatEyebrow: 'ANATOMY OF A STREET DOG',
    anatTitle: 'HOW A VENEZUELAN HOT DOG IS BUILT',
    anatDesc: 'In Venezuela a hot dog is never just two toppings. It is layered street-cart style until not a single shoestring potato can fit. This is one of ours, fresh off the truck.',
    anat1: 'Queso llanero',
    anat1Sub: 'grated, the white snowfall on top',
    anat2: 'House sauces',
    anat2Sub: 'pink, garlic & house specials',
    anat3: 'Cabbage slaw',
    anat3Sub: 'fresh: cabbage, carrot & cilantro',
    anat4: 'Shoestring potatoes',
    anat4Sub: 'the crunch',
    anat5: 'Steamed bun',
    anat5Sub: 'steamed bain-marie style',
    anat6: 'Frankfurter',
    anat6Sub: 'hidden underneath it all',
    menuEyebrow: 'THE TRUCK MENU',
    menuTitle: 'ZERO CRAZY MARKUPS',
    menuSub: 'Order direct via WhatsApp and pay the truck price. On delivery apps the exact same item costs up to 20% more.',
    menuPreferApp: 'Prefer an app?',
    catAll: 'All',
    catCombos: 'Combos',
    catPerros: 'Hot Dogs',
    catBurgers: 'Burgers',
    catPepitos: 'Pepitos',
    catCachapas: 'Cachapas',
    catPicar: 'Sides',
    drinksBanner: 'Drinks · $2–3 · Coca-Cola, Fanta Orange, Sprite, Frescolita & Maltín Polar · Venezuelan Chicha 16 oz ($10)',
    tueEyebrow: 'Every Tuesday',
    tueTitle: 'Don’t miss this deal',
    tueItem1: '2 beef or chicken burgers',
    tueItem2: '+ 2 canned sodas',
    tueItem3: '+ an order of fries',
    tueStatus: 'Today is Tuesday! Live starting at 6 PM.',
    tueCta: 'Hold my combo',
    founderBadge: 'Gerardo · the perrero',
    founderEyebrow: 'THE KING BEHIND THE VAN',
    founderTitle: 'MADE BY VENEZUELANS, STREET STYLE',
    founderStory: 'Gerardo Garay is from Yaracuy, Venezuela, and brought his homeland’s street hot dog to Miami. Since not everyone can come to the truck, he created la van del perrero: if you spot the van on the street, flag it down, and if you’re at home, office, or car, it rolls right to you.',
    founderQuote: '“We work with top quality ingredients: our organic sauces, fresh salads, shoestring potatoes, and an amazing queso llanero.”',
    founderCite: 'Gerardo Garay · owner of King Hot Dog Miami',
    reviewsTitle1: '50 GOOGLE REVIEWS.',
    reviewsTitle2: '5.0 STARS IN MIAMI.',
    reviewsSub: 'Verified real reviews on Google Maps.',
    reviewsCta: 'See all 50 reviews on Google Maps ★',
    teleEyebrow: 'As seen on Telemundo',
    teleTitle: 'Even Telemundo ate the King’s hot dogs',
    teleDesc: 'La van del perrero rolled onto the En Casa con Telemundo set and served hot dogs to the whole crew.',
    teleQuote: '“Spectacular. We are so happy at Telemundo that you came and brought food for the whole team.”',
    teleCite: 'Carlitos · on the En Casa con Telemundo set',
    teleBtn: 'Watch with sound',
    zonesEyebrow: 'WE COME TO YOU · HOME, BUSINESS, OFFICE, ANYWHERE',
    zonesTitle: 'DO WE DELIVER TO YOU?',
    zonesSub: 'No need to hunt us down. Tell us where you are and la van del perrero rolls out with free delivery. Tap your area:',
    mapCaption: 'Miami-Dade Map · Rolling out from Cutler Bay across the county',
    fiestasEyebrow: 'CATERING · THE VAN ROLLS TO YOUR EVENT',
    fiestasTitle: 'FOR THE PARTY, CALL THE KING',
    fiestasDesc: 'Birthdays, office parties, quinceañeras, beach days or tournaments: our van pulls up and builds hot dogs fresh on the spot. Indoor venue? We bring hot dog & burger stations, popcorn, cotton candy, and bounce houses. All packages include drinks & free delivery.',
    qOccasionLabel: 'WHAT ARE YOU CELEBRATING?',
    occ1: 'Birthday',
    occ2: 'Office',
    occ3: 'Quinceañera',
    occ4: 'Wedding',
    occ5: 'School',
    occ6: 'Other',
    qGuestsLabel: 'GUESTS',
    qDateLabel: 'DATE',
    qZoneLabel: 'AREA',
    qSubmit: 'Get a quote on WhatsApp',
    qHelper: 'Opens WhatsApp with your message ready to send.',
    sedeEyebrow: 'MAIN LOCATION · FOOD TRUCK',
    sedeTitle: 'VISIT OUR FOOD TRUCK',
    sedeDesc: 'You can also pull up straight to our fixed Cutler Bay spot for hot dogs made fresh on the spot.',
    sedeAddrLabel: '📍 Address',
    sedeHoursLabel: '🕒 Food Truck Hours',
    sedeHoursVal: 'Tuesday to Sunday · 6:00 PM to 12:00 AM',
    sedeVansLabel: '🚐 Mobile units (vans del perrero)',
    sedeVansVal: '24/7 all across Miami',
    sedeMapCta: 'Get directions on Google Maps',
    sedeWaCta: 'Order from Food Truck',
    sedeBadge: 'Cutler Bay · Scan the QR',
    footTitle1: 'SEE YOU ON THE STREET!',
    footTitle2: 'HOME BASE · MAIN FOOD TRUCK',
    footBaseHours: '🕒 Food Truck: Tuesday to Sunday · 6:00 PM to 12:00 AM',
    footMobileHours: '🚐 Mobile units (vans del perrero): 24/7 all across Miami',
    footTitle3: 'FOLLOW US',
    footFollowers: '7.5K followers',
    footTitle4: 'ALSO ON APPS',
    footCopy: '© 2026 King Hot Dog Miami · Bite it without regrets 🇻🇪'
  }
};

let currentLang = 'es';
let currentCategory = 'all';
let selectedZone = ZONES[0];
let selectedOccasion = 'Cumpleaños';

/* DOM Elements */
const menuGrid = document.getElementById('menuGrid');
const menuTabs = document.getElementById('menuTabs');
const zonePills = document.getElementById('zonePills');
const zoneSearch = document.getElementById('zoneSearch');
const zoneResultTitle = document.getElementById('zoneResultTitle');
const zoneResultMeta = document.getElementById('zoneResultMeta');
const zoneWaBtn = document.getElementById('zoneWaBtn');
const zoneWaText = document.getElementById('zoneWaText');
const mapCityPins = document.getElementById('mapCityPins');
const mapMiniVan = document.getElementById('mapMiniVan');
const mapRouteLine = document.getElementById('mapRouteLine');
let mapAnimFrame = null;
const guestsSlider = document.getElementById('guestsSlider');
const guestsCount = document.getElementById('guestsCount');
const guestsCalc = document.getElementById('guestsCalc');
const hotdogCrowd = document.getElementById('hotdogCrowd');
const eventDate = document.getElementById('eventDate');
const eventZone = document.getElementById('eventZone');
const cateringWaBtn = document.getElementById('cateringWaBtn');

/* Scroll Reveal Observer (low threshold so tall sections trigger smoothly on small phones) */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('[data-reveal], #railStage').forEach((el) => revealObserver.observe(el));

/* Mobile Menu */
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
mobileMenuBtn?.addEventListener('click', () => {
  mobileDrawer.classList.toggle('is-open');
});
mobileDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mobileDrawer.classList.remove('is-open'));
});

/* Highlight Today's Day Pill */
function highlightToday() {
  const today = new Date().getDay();
  document.querySelectorAll('.day-pill').forEach((pill) => {
    pill.classList.toggle('is-today', Number(pill.dataset.day) === today);
  });
}

/* Render Kitchen Ticket Menu */
function renderMenu() {
  const items = currentCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((item) => item.category === currentCategory);

  menuGrid.innerHTML = items.map((item, idx) => {
    const title = currentLang === 'es' ? item.titleEs : item.titleEn;
    const desc = currentLang === 'es' ? item.descEs : item.descEn;
    const badge = currentLang === 'es' ? item.badgeEs : item.badgeEn;
    const truckLabel = currentLang === 'es' ? 'En el truck' : 'At the truck';
    const appsLabel = currentLang === 'es' ? 'En apps' : 'On apps';
    const orderLabel = currentLang === 'es' ? 'Pedir por WhatsApp' : 'Order on WhatsApp';
    const waText = encodeURIComponent(
      currentLang === 'es'
        ? `¡Hola King Hot Dog! Quiero pedir: ${title} 🌭`
        : `Hi King Hot Dog! I'd like to order: ${title} 🌭`
    );

    return `
      <article class="ticket" style="--ticket-delay:${idx * 80}ms">
        <div class="clip" aria-hidden="true"></div>
        <div class="ticket-paper">
          <div class="menu-card-top">
            <span>KING HOT DOG</span>
            <span>${item.id}</span>
          </div>
          <div class="menu-img-wrap">
            <img src="${item.img}" alt="${title}" class="menu-card-img" loading="lazy" />
            ${badge ? `<span class="menu-badge">${badge}</span>` : ''}
          </div>
          <div class="menu-card-body">
            <h3>${title}</h3>
            <p>${desc}</p>
            <div class="menu-price-row">
              <div class="price-truck">
                <span>${truckLabel}</span>
                <strong>${item.price}</strong>
              </div>
              <div class="price-apps">
                <div>${appsLabel}</div>
                <s>${item.appPrice}</s>
              </div>
            </div>
            <a href="${WA_BASE}${waText}" target="_blank" rel="noopener noreferrer" class="btn btn--red menu-order-btn">
              <svg viewBox="0 0 24 24" style="width: 16px; height: 16px; flex-shrink: 0;" aria-hidden="true" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" />
              </svg>
              <span>${orderLabel}</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }).join('');

  menuGrid.querySelectorAll('.ticket').forEach((ticket) => {
    ticket.addEventListener('mouseenter', () => {
      ticket.classList.remove('is-swinging');
      void ticket.offsetWidth;
      ticket.classList.add('is-swinging');
    });
  });
}

menuTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('.menu-tab');
  if (!btn) return;
  currentCategory = btn.dataset.cat;
  menuTabs.querySelectorAll('.menu-tab').forEach((t) => t.classList.remove('is-active'));
  btn.classList.add('is-active');
  renderMenu();
});

document.getElementById('menuPrev')?.addEventListener('click', () => {
  menuGrid.scrollBy({ left: -310, behavior: 'smooth' });
});
document.getElementById('menuNext')?.addEventListener('click', () => {
  menuGrid.scrollBy({ left: 310, behavior: 'smooth' });
});

/* Render Zones & Interactive Map Pins */
function renderMapPins(arrived = false) {
  if (!mapCityPins) return;
  mapCityPins.innerHTML = ZONES.map((z) => {
    const active = z.name === selectedZone.name;
    return `
      <g class="map-pin" data-zone="${z.name}" style="cursor:pointer;">
        ${active && arrived ? `<circle class="pin-pulse" cx="${z.x}" cy="${z.y}" r="6" fill="#f8c51f" />` : ''}
        <circle cx="${z.x}" cy="${z.y}" r="${active ? 5 : 3.5}" fill="${active ? '#f2b11c' : '#fff6e3'}" fill-opacity="${active ? '1' : '.7'}" />
        <text x="${z.lx}" y="${z.ly}" text-anchor="${z.anchor}" font-size="9.5" font-weight="700" fill="${active ? '#f8c51f' : '#fff6e3'}" fill-opacity="${active ? '1' : '0.5'}">${z.name}</text>
      </g>
    `;
  }).join('');
}

mapCityPins?.addEventListener('click', (e) => {
  const pin = e.target.closest('.map-pin');
  if (!pin) return;
  const found = ZONES.find((z) => z.name === pin.dataset.zone);
  if (found) {
    selectedZone = found;
    renderZones(zoneSearch.value);
    updateZoneDisplay();
  }
});

function renderZones(filter = '') {
  const q = filter.trim().toLowerCase();
  const filtered = ZONES.filter((z) => z.name.toLowerCase().includes(q));
  zonePills.innerHTML = filtered.map((z) => `
    <button type="button" class="zone-pill ${z.name === selectedZone.name ? 'is-selected' : ''}" data-zone="${z.name}">
      ${z.name}
    </button>
  `).join('');
}

function updateZoneDisplay(animate = true) {
  const isEs = currentLang === 'es';
  zoneResultTitle.textContent = isEs ? '¡SÍ LLEGAMOS!' : 'YES, WE DELIVER!';
  zoneResultMeta.textContent = isEs
    ? `${selectedZone.name} · ~${selectedZone.time} desde Cutler Bay (${selectedZone.dist})`
    : `${selectedZone.name} · ~${selectedZone.time} from Cutler Bay (${selectedZone.dist})`;
  if (zoneWaText) {
    zoneWaText.textContent = isEs ? `Pedir a ${selectedZone.name}` : `Order to ${selectedZone.name}`;
  }
  const msg = encodeURIComponent(
    isEs
      ? `¡Hola King Hot Dog! Estoy en ${selectedZone.name} y quiero pedir 🌭`
      : `Hi King Hot Dog! I'm in ${selectedZone.name} and want to order 🌭`
  );
  zoneWaBtn.href = `${WA_BASE}${msg}`;

  const resultBox = document.getElementById('zoneResultBox');
  if (resultBox && animate) {
    resultBox.classList.remove('is-updating');
    void resultBox.offsetWidth;
    resultBox.classList.add('is-updating');
  }

  renderMapPins(!animate);

  if (!mapRouteLine || !mapMiniVan) return;
  mapRouteLine.setAttribute('d', selectedZone.route);
  const totalLen = mapRouteLine.getTotalLength();

  if (mapAnimFrame) cancelAnimationFrame(mapAnimFrame);

  if (!animate || !totalLen) {
    mapRouteLine.style.strokeDasharray = 'none';
    mapRouteLine.style.strokeDashoffset = '0';
    mapMiniVan.setAttribute('transform', `translate(${selectedZone.x} ${selectedZone.y})`);
    return;
  }

  mapRouteLine.style.strokeDasharray = `${totalLen}`;
  mapRouteLine.style.strokeDashoffset = `${totalLen}`;

  const duration = 2800;
  const start = performance.now();
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const dist = totalLen * eased;
    mapRouteLine.style.strokeDashoffset = `${totalLen - dist}`;
    const pt = mapRouteLine.getPointAtLength(dist);
    mapMiniVan.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    if (t < 1) {
      mapAnimFrame = requestAnimationFrame(step);
    } else {
      renderMapPins(true);
    }
  }
  mapAnimFrame = requestAnimationFrame(step);
}

zonePills?.addEventListener('click', (e) => {
  const btn = e.target.closest('.zone-pill');
  if (!btn) return;
  const found = ZONES.find((z) => z.name === btn.dataset.zone);
  if (found) {
    selectedZone = found;
    renderZones(zoneSearch.value);
    updateZoneDisplay();
  }
});

zoneSearch?.addEventListener('input', (e) => {
  renderZones(e.target.value);
});

/* Telemundo Video */
const telemundoVideo = document.getElementById('telemundoVideo');
const playTelemundoBtn = document.getElementById('playTelemundoBtn');
playTelemundoBtn?.addEventListener('click', () => {
  telemundoVideo.muted = false;
  telemundoVideo.controls = true;
  telemundoVideo.play();
  playTelemundoBtn.style.display = 'none';
});

/* Catering Quote Builder (#fiestas) */
let displayedDogs = 80;
let dogsAnimFrame = null;

function animateDogsCount(targetDogs) {
  const startDogs = displayedDogs;
  const startTime = performance.now();
  const duration = 450;
  if (dogsAnimFrame) cancelAnimationFrame(dogsAnimFrame);

  function tick(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 2);
    displayedDogs = Math.round(startDogs + (targetDogs - startDogs) * eased);
    guestsCalc.innerHTML = currentLang === 'es'
      ? `Calcula unos <strong>${displayedDogs}</strong> perros (2 por invitado, siempre hay quien repite).`
      : `Estimate about <strong>${displayedDogs}</strong> hot dogs (2 per guest, someone always goes for seconds).`;
    if (t < 1) {
      dogsAnimFrame = requestAnimationFrame(tick);
    }
  }
  dogsAnimFrame = requestAnimationFrame(tick);
}

function syncHotdogCrowd(targetCount) {
  if (!hotdogCrowd) return;
  const activeDogs = Array.from(hotdogCrowd.querySelectorAll('span:not(.is-leaving)'));
  const current = activeDogs.length;

  if (targetCount > current) {
    for (let i = current; i < targetCount; i++) {
      const span = document.createElement('span');
      span.textContent = '🌭';
      hotdogCrowd.appendChild(span);
    }
  } else if (targetCount < current) {
    for (let i = current - 1; i >= targetCount; i--) {
      const el = activeDogs[i];
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 220);
    }
  }
}

function updateCateringQuote() {
  const guests = Number(guestsSlider.value);
  const dogs = guests * 2;
  guestsCount.textContent = guests;
  animateDogsCount(dogs);

  const crowdCount = Math.min(24, Math.max(4, Math.round(guests / 6)));
  syncHotdogCrowd(crowdCount);

  const dateVal = eventDate.value || (currentLang === 'es' ? 'por definir' : 'TBD');
  const zoneVal = eventZone.value.trim() || (currentLang === 'es' ? 'por definir' : 'TBD');

  const msg = currentLang === 'es'
    ? `Hola King Hot Dog, quiero cotizar catering para ${selectedOccasion}. Invitados: ${guests} (aprox. ${dogs} perros). Fecha: ${dateVal}. Zona: ${zoneVal}.`
    : `Hi King Hot Dog, I'd like a catering quote for ${selectedOccasion}. Guests: ${guests} (approx. ${dogs} hot dogs). Date: ${dateVal}. Area: ${zoneVal}.`;

  cateringWaBtn.href = `${WA_BASE}${encodeURIComponent(msg)}`;
}

document.getElementById('occasionGrid')?.addEventListener('click', (e) => {
  const btn = e.target.closest('.occasion-btn');
  if (!btn) return;
  selectedOccasion = btn.dataset.occasion;
  document.querySelectorAll('.occasion-btn').forEach((b) => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  updateCateringQuote();
});

if (eventDate) {
  eventDate.min = new Date().toISOString().split('T')[0];
}
guestsSlider?.addEventListener('input', updateCateringQuote);
eventDate?.addEventListener('input', updateCateringQuote);
eventZone?.addEventListener('input', updateCateringQuote);

/* Language Switcher */
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
  });

  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  zoneSearch.placeholder = lang === 'es' ? 'Escribe tu zona…' : 'Type your area…';
  eventZone.placeholder = lang === 'es' ? 'Ej: Doral, Kendall...' : 'e.g., Doral, Kendall...';

  renderMenu();
  updateZoneDisplay();
  updateCateringQuote();
  updateTuesdayCountdown();
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* Generate falling cheese shreds for #perro */
function initCheeseShreds() {
  const layer = document.getElementById('shredLayer');
  if (!layer) return;
  const shreds = Array.from({ length: 24 }, (_, i) => {
    const left = 34 + ((i * 13) % 34);
    const width = 7 + (i % 9);
    const rot = (i * 37) % 180;
    const land = 26 + (i % 14);
    const delay = (0.15 + (i % 8) * 0.1).toFixed(2);
    return `<span class="cheese-shred" style="left:${left}%;width:${width}px;transform:rotate(${rot}deg);--shred-land:${land}%;--shred-delay:${delay}s;"></span>`;
  });
  layer.innerHTML = shreds.join('');
}

/* Dynamic Tuesday Countdown Status */
function updateTuesdayCountdown() {
  const el = document.getElementById('tuesdayStatus');
  if (!el) return;
  const day = new Date().getDay();
  const diff = (2 - day + 7) % 7;
  if (currentLang === 'es') {
    el.textContent = diff === 0
      ? '¡Hoy es martes! Ya está activo desde las 6 PM.'
      : diff === 1
        ? 'Es mañana. Ve armando el plan.'
        : `Faltan ${diff} días. Ve armando el plan.`;
  } else {
    el.textContent = diff === 0
      ? "It's Tuesday! The deal is on from 6 PM."
      : diff === 1
        ? "It's tomorrow. Start making plans."
        : `${diff} days to go. Start making plans.`;
  }
}

/* Start cleanly at top on load / reload without visible scroll-up jump */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }
});

/* Runtime Integrity & Security Hardening (PC & Mobile) */
function hardenRuntime() {
  if (typeof Object.freeze === 'function') {
    MENU_ITEMS.forEach((item) => Object.freeze(item));
    Object.freeze(MENU_ITEMS);
    ZONES.forEach((z) => Object.freeze(z));
    Object.freeze(ZONES);
    Object.freeze(I18N.es);
    Object.freeze(I18N.en);
    Object.freeze(I18N);
  }
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    rel.add('noreferrer');
    link.setAttribute('rel', Array.from(rel).join(' '));
  });
  document.querySelectorAll('img').forEach((img) => {
    img.setAttribute('draggable', 'false');
  });
}

/* Initial Boot */
hardenRuntime();
initCheeseShreds();
highlightToday();
updateTuesdayCountdown();
renderMenu();
renderZones();
updateZoneDisplay();
updateCateringQuote();
