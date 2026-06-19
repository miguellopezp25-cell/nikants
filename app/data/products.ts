import { Product } from "../types"

export const products: Product[] = [
  {
    id: "aphaenogaster-senilis",
    name: "Aphaenogaster senilis",
    price: 2000,
    origin: "Mediterráneo Occidental",
    distribution:
      "Mediterráneo occidental (España, Portugal, sur de Francia, Marruecos, Islas Canarias, Baleares y Cerdeña)",
    size: "Reina: 8-10 mm | Obreras: 4-7 mm | Machos: 5-7 mm",
    color:
      "Negra a negro-marrón; cuerpo cubierto de finos pelos grisáceos; patas más claras",
    habitat:
      "Áreas abiertas y soleadas, bordes de bosque, campos, matorrales y zonas urbanas; anidan bajo piedras y en el suelo",
    diet: "Omnívora (Néctar y líquidos azucarados, insectos pequeños, semillas y restos de artrópodos)",
    temperature: "22-28 °C",
    humidity: "50-70%",
    diapause: "Diapausa ligera (Invierno suave a aprox. 12-15 °C)",
    behavior:
      "Diurna y muy activa; forrajea de forma individual, exploradora y oportunista; usa objetos o partículas para transportar líquidos",
    colonySize: "Pequeña a mediana (Aprox. 500-1500+ obreras en colonias maduras)",
    characteristics:
      "Obreras estilizadas con patas largas; excelente exploradora; comportamiento de uso de herramientas; alta tolerancia al calor; monogínica",
    difficulty: 2,
    image: "/ants/aphaenogaster_senilis.webp",
    gallery: [
      "/ants/aphaenogaster_senilis.webp",
      "/colonies/obrera_senilis.webp",
      "/colonies/senilis.webp",
      "/colonies/senilis2.webp",
    ],
    available: true,
    label: "Colonia",
  },
  {
    id: "camponotus-angusticollis",
    name: "Camponotus angusticollis",
    price: 2000,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa de la región Indomalaya y Sudeste Asiático (India, Nepal, Bangladés, Sri Lanka, Malasia, Indonesia y Borneo; sur de China)",
    size: "Reina: 25-28 mm | Obreras mayores: 22-25 mm | Obreras menores: 15-19 mm | Machos: 20-22 mm",
    color:
      "Cabeza y tórax rojo-marrón con gáster negro y brillante; patas y antenas castaño rojizas",
    habitat:
      "Bosques eucaliptos, matorrales, praderas y áreas abiertas; anidan en madera muerta, troncos y en el suelo",
    diet: "Omnívora (Néctar, melaza, semillas, insectos, otros invertebrados y líquidos azucarados)",
    temperature: "22-28 °C",
    humidity: "50-70%",
    diapause: "No es necesaria; puede mantenerse activa todo el año",
    behavior:
      "Pacífica y organizada; excelente capacidad de forrajeo y recolección; defienden el nido si se sienten amenazadas",
    colonySize:
      "Medianas a grandes (Puede superar los 10,000 individuos en condiciones óptimas)",
    characteristics:
      "Especie robusta y de rápido crecimiento; buena tolerancia a diferentes condiciones; apta para hormigueros de yeso, acrílico o módulos naturales",
    difficulty: 4,
    image: "/ants/camponotus_angusticolis.webp",
    gallery: [
      "/ants/camponotus_angusticolis.webp",
      "/colonies/angusticollis.webp",
      "/colonies/angusticollis1.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-camelinus",
    name: "Camponotus camelinus",
    price: 2000,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (Borneo, Sumatra y Malasia)",
    size: "Reina: 16-20 mm | Obreras mayores: 7-11 mm | Obreras menores: 4-7 mm",
    color:
      "Cuerpo negro azabache pulido y brillante; cubierto de finos pelillos erectos que le otorgan textura aterciopelada",
    habitat:
      "Selvas tropicales primarias; nidifica en suelo húmedo, bajo piedras, troncos podridos o hojarasca",
    diet: "Omnívora (Líquidos azucarados, néctar, semillas)",
    temperature: "24-28 °C",
    humidity: "50-70%",
    diapause:
      "Puede realizar diapausa si las temperaturas bajan de 15 °C durante varias semanas",
    behavior:
      "Especie tranquila y poco agresiva; hábitos crepusculares y nocturnos; forrajeo rápido y constante",
    colonySize: "Moderado (entre 2,000 y 10,000 obreras en etapa madura)",
    characteristics:
      "Cuerpo negro con pronunciada silueta arqueada ('joroba') en el mesosoma; pilosidad corta dorada que le da aspecto aterciopelado; tolera rango moderado de humedad",
    difficulty: 2,
    image: "/ants/camponotus_camelinus.webp",
    gallery: [
      "/ants/camponotus_camelinus.webp",
      "/colonies/camelionis.webp",
    ],
    available: true,
    label: "Colonia",
  },
  {
    id: "camponotus-chilensis",
    name: "Camponotus chilensis",
    price: 600,
    origin: "Endémica de Chile",
    distribution:
      "Endémica de Chile (desde la región de Coquimbo hasta Aysén, en zonas de bosque, matorral y áreas montañosas)",
    size: "Reina: 16-20 mm | Obreras: 5-11 mm | Machos: 8-10 mm",
    color:
      "Negro mate profundo en todo el cuerpo, con gáster cubierto por densa vellosidad de tono dorado",
    habitat:
      "Bosques nativos, matorrales, laderas y suelos con buena cobertura vegetal; nidifica en madera en descomposición, troncos, rocas o bajo tierra",
    diet: "Omnívora (Prefiere insectos vivos y otros artrópodos, néctar y líquidos azucarados)",
    temperature: "20-26 °C",
    humidity: "50-70%",
    diapause:
      "Diapausa ligera (Puede reducir su actividad en invierno, pero no es obligatoria)",
    behavior:
      "Activa tanto de día como de noche; defensiva, puede morder rápidamente al sentirse amenazada; buena exploradora",
    colonySize:
      "Mediana a grande (Puede superar las 5,000 obreras en colonias maduras)",
    characteristics:
      "Mandíbulas fuertes y rápidas; gran capacidad de adaptación; construye nidos complejos; territorial; colonias monóginas",
    difficulty: 2,
    image: "/ants/camponotus_chilensis.webp",
    gallery: [
      "/ants/camponotus_chilensis.webp",
      "/colonies/chilenesis.webp",
      "/colonies/chilenesos3.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-fedchenkoi",
    name: "Camponotus fedchenkoi",
    price: 500,
    origin: "Asia Central",
    distribution:
      "Zonas áridas y esteparias de Asia Central (Kazajistán, Uzbekistán, Turkmenistán, Irán y China)",
    size: "Reina: 12-14 mm | Obreras: 5-7 mm | Soldados: 8-12 mm",
    color:
      "Amarillo brillante translúcido o dorado, tornándose anaranjado o marrón claro en obreras grandes",
    habitat:
      "Zonas áridas y esteparias; nidifica en suelo, bajo hojas secas o en madera en descomposición",
    diet: "Omnívora (Prefiere líquidos azucarados, néctar, pequeños insectos y proteínas)",
    temperature: "24-28 °C",
    humidity: "30-50%",
    diapause: "Sí, obligatoria. Entre Noviembre y Marzo a 10°C - 15°C",
    behavior:
      "Especie tropical activa y pacífica; forrajeo rápido y eficiente; excelente aceptación en formicarios artificiales",
    colonySize:
      "Pequeña a mediana (Puede superar las 2,000 obreras en colonias maduras)",
    characteristics:
      "Aspecto similar a la porcelana; reina con gran capacidad de puesta; colonia con jerarquía establecida; docilidad y rápida adaptación",
    difficulty: 3,
    image: "/ants/camponotus_fedchenkoi.webp",
    gallery: [
      "/ants/camponotus_fedchenkoi.webp",
      "/colonies/fedtschenkoi.webp",
      "/colonies/fedtschenkoi1.webp",
      "/colonies/fedtschenkoi2.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-maculatus-subnudus",
    name: "Camponotus maculatus subnudus",
    price: 850,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (Myanmar, Filipinas, Indonesia, Malasia, Singapur, Tailandia y Vietnam)",
    size: "Reina: 14-16 mm | Obreras mayores: 11-14 mm | Obreras menores: 5-9 mm | Machos: 11-14 mm",
    color:
      "Cabeza, tórax y patas amarillo anaranjado a marrón claro; gáster negro brillante con manchas o bandas amarillas",
    habitat:
      "Bosques tropicales húmedos, selvas cálidas, troncos en descomposición, hojarasca y suelos húmedos",
    diet: "Omnívora (Néctar, frutas, semillas, insectos, restos y otros invertebrados pequeños)",
    temperature: "24-28 °C",
    humidity: "50-70%",
    diapause: "No es necesaria; puede mantenerse activa todo el año",
    behavior:
      "Moderadamente agresiva y territorial; defiende el nido con rapidez y puede mostrar comportamiento de acoso ante intrusos",
    colonySize:
      "Pequeñas a grandes (Usualmente de 50 a más de 5,000 individuos en condiciones óptimas)",
    characteristics:
      "Polimorfismo marcado; mandíbulas fuertes y dentadas; buenas forrajeadoras diurnas y nocturnas; toleran cierta variación de humedad",
    difficulty: 3,
    image: "/ants/camponotus_maculatus_subnudus.webp",
    gallery: ["/ants/camponotus_maculatus_subnudus.webp"],
    available: true,
  },
  {
    id: "camponotus-morosus",
    name: "Camponotus morosus",
    price: 500,
    origin: "Cono Sur de Sudamérica",
    distribution:
      "Nativa del cono sur, emblemática en Chile, Argentina y partes de Bolivia y Perú",
    size: "Reina: 17-20 mm | Obreras: 6-12 mm | Machos: 9-12 mm",
    color: "Negra uniforme con reflejos mate; cuerpo robusto y pilosidad escasa",
    habitat:
      "Zonas áridas y soleadas: matorrales, suelos pedregosos, bajo piedras y troncos; nidos en el suelo",
    diet: "Omnívora (Prefiere líquidos azucarados, néctar, pequeños insectos y proteínas)",
    temperature: "20-28 °C",
    humidity: "40-60%",
    diapause: "No requiere diapausa",
    behavior: "Diurna, muy activa y exploradora; forrajeo rápido y eficiente",
    colonySize:
      "Mediana a grande (Puede superar las 5,000 obreras en colonias maduras)",
    characteristics:
      "Tolera bien el calor y la sequedad; reina con gran capacidad de puesta; sensible a cambios bruscos de humedad y temperaturas extremas",
    difficulty: 3,
    image: "/ants/camponotus_morosus.webp",
    gallery: [
      "/ants/camponotus_morosus.webp",
      "/colonies/morosus.webp",
      "/colonies/morosus2.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-nicobarensis",
    name: "Camponotus nicobarensis",
    price: 500,
    origin: "Islas Nicobar (India)",
    distribution:
      "Endémica de las Islas Nicobar (India); habita en bosques tropicales y zonas costeras",
    size: "Reina: 15-16 mm | Obreras: 6-9 mm | Soldados: 10-13 mm",
    color:
      "Marrón rojizo a naranja brillante; gáster generalmente más oscuro",
    habitat:
      "Bosques tropicales húmedos, troncos en descomposición, hojarasca y suelos ricos en materia orgánica",
    diet: "Omnívora (Prefiere líquidos azucarados, néctar y pequeños insectos; acepta semillas y proteínas)",
    temperature: "24-28 °C",
    humidity: "50-70%",
    diapause: "No requiere diapausa",
    behavior:
      "Sumamente activa, curiosa y audaz; forrajeo veloz y organizado; estridula golpeando el gáster",
    colonySize:
      "Mediana a grande (Puede superar las 5,000 obreras en colonias maduras)",
    characteristics:
      "Poligínica aceptada; crecimiento muy rápido; buena aceptación en formicarios artificiales; fisiogastria notoria",
    difficulty: 3,
    image: "/ants/camponotus_nicobarensis.webp",
    gallery: [
      "/ants/camponotus_nicobarensis.webp",
      "/colonies/nicobarensis1.webp",
      "/colonies/nicobarensis2.webp",
      "/colonies/nicobarensis3.webp",
      "/colonies/nicobarensis4.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-rosariensis",
    name: "Camponotus rosariensis Dark Morph",
    price: 1500,
    origin: "Endémica de Argentina",
    distribution:
      "Endémica de Argentina (Provincia de Santa Fe, Gran Chaco, pastizales y montes secos)",
    size: "Reina: 16-18 mm | Obreras mayores: 13-15 mm | Obreras menores: 7-15 mm",
    color:
      "Negra azabache con densa vellosidad de color dorado brillante en el abdomen (efecto satinado)",
    habitat:
      "Pastizales, áreas abiertas, bordes de caminos y zonas urbanas; nidifica en madera seca, troncos, ramas y bajo piedras",
    diet: "Omnívora (Líquidos azucarados, néctar, semillas, insectos y otros artrópodos)",
    temperature: "25-29 °C",
    humidity: "30-50%",
    diapause:
      "Recomendada en invierno (Temperaturas entre 10-15 °C durante 6-10 semanas)",
    behavior:
      "Territorial con otras colonias; buenas forrajeadoras y exploradoras",
    colonySize:
      "Mediana a grande (Puede superar las 5,000 obreras)",
    characteristics:
      "Reina negra con alas ambarinas; obreras dimórficas; excelente adaptación a terrarios; gáster dorado satinado distintivo",
    difficulty: 3,
    image: "/ants/camponotus_rosariensis.webp",
    gallery: ["/ants/camponotus_rosariensis.webp"],
    available: true,
  },
  {
    id: "camponotus-singularis",
    name: "Camponotus singularis",
    price: 1200,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (Tailandia, Malasia, Indonesia, Borneo y Filipinas)",
    size: "Reina: 24-28 mm | Obreras mayores: 12-18 mm | Obreras menores: 6-10 mm",
    color:
      "Cabeza roja, tórax negro y gáster negro con bandas doradas y pilosidad corta",
    habitat:
      "Bosques tropicales húmedos, hojarasca, troncos en descomposición, madera muerta y bordes de caminos",
    diet: "Omnívora",
    temperature: "24-28 °C",
    humidity: "50-70%",
    diapause:
      "Puede realizar diapausa si las temperaturas bajan de 15 °C durante varias semanas",
    behavior:
      "Especie tranquila y poco agresiva; buena aceptación en hormigueros de acrílico y yeso; forrajeo rápido y constante",
    colonySize: "No especificado",
    characteristics:
      "Cabeza de color rojo intenso distintivo; bandas doradas bien definidas en el gáster; pilosidad corta y densa; necesita humedad constante y estable",
    difficulty: 5,
    image: "/ants/camponotus_singularis.webp",
    gallery: [
      "/ants/camponotus_singularis.webp",
      "/colonies/singularis.webp",
      "/colonies/singularis2.webp",
      "/colonies/singularis3.webp",
      "/colonies/singularis4.webp",
    ],
    available: false,
  },
  {
    id: "harpegnathos-venator",
    name: "Harpegnathos venator",
    price: 1750,
    origin: "Sur y Sureste Asiático",
    distribution:
      "Nativa del sur de Asia (India, Bangladés), Sureste Asiático Continental (Tailandia, Vietnam, Laos, Camboya, Myanmar, Malasia) y Asia Oriental (Sur de China, Taiwán)",
    size: "Reina: 18-20 mm | Obreras mayores: 13-16 mm | Obreras menores: 8-11 mm | Machos: 12-14 mm",
    color:
      "Generalmente negra a marrón muy oscuro, con mandíbulas rojizas; cuerpo con escultura fina y aspecto mate",
    habitat:
      "Prefiere suelos secos y compactos; construye nidos subterráneos profundos en áreas abiertas (bajo piedras, troncos o taludes)",
    diet: "Depredadora activa; requiere suministro constante de presas vivas",
    temperature: "24-28 °C",
    humidity: "50-85%",
    diapause: "No es necesaria; activa todo el año",
    behavior:
      "Muy agresiva y depredadora; caza en grupo de manera coordinada; defiende ferozmente su nido; puede formar raids para saquear otras colonias",
    colonySize:
      "Pequeña (50 a 400 individuos en total)",
    characteristics:
      "Mandíbulas en forma de hoz; visión tridimensional; capacidad de saltar; gamergates (potencialmente inmortal); requiere sustrato para pupar",
    difficulty: 4,
    image: "/ants/harpegnathos_venator.webp",
    gallery: [
      "/ants/harpegnathos_venator.webp",
      "/colonies/venator1.webp",
      "/colonies/venator2.webp",
    ],
    available: true,
    label: "Colonia mediana",
  },
  {
    id: "meranoplus-bicolor",
    name: "Meranoplus bicolor",
    price: 1500,
    origin: "Asia tropical y subtropical",
    distribution:
      "Asia tropical y subtropical (India, Pakistán, Nepal, Bangladés, Myanmar, Tailandia, Laos, Vietnam, Malasia, sur de China, Sri Lanka, Filipinas)",
    size: "Reina: 6-8 mm | Obreras: 3.7-4.5 mm",
    color:
      "Bicolor muy marcada; cabeza y mesosoma rojizos; gáster negro o muy oscuro; cuerpo cubierto de abundantes pelos",
    habitat:
      "Pastizales, bosques abiertos, suelos secos y zonas con vegetación dispersa; nidos subterráneos cerca de raíces",
    diet: "Omnívora y oportunista (Néctar, líquidos azucarados, semillas, insectos pequeños y restos de artrópodos)",
    temperature: "24-30 °C",
    humidity: "50-70%",
    diapause: "No requiere diapausa marcada",
    behavior:
      "Activas de día y noche; usan feromonas para reclutamiento; tienden a inmovilizarse ante amenazas; movimiento relativamente lento",
    colonySize:
      "Pequeña a mediana (Aprox. 500-2000+ obreras en colonias maduras)",
    characteristics:
      "Espinas propodeales desarrolladas; armadura dorsal pronunciada ('hormiga escudo'); aspecto esponjoso; colonias poco agresivas pero defensivas",
    difficulty: 3,
    image: "/ants/meranoplus_bicolor.webp",
    gallery: [
      "/ants/meranoplus_bicolor.webp",
      "/colonies/meranoplus.webp",
      "/colonies/meranoplus4.webp",
    ],
    available: true,
    label: "Colonia",
  },
  {
    id: "messor-aciculatus",
    name: "Messor aciculatus",
    price: 500,
    origin: "Asia Oriental",
    distribution:
      "Nativa de Asia Oriental (China, Japón, Corea y Mongolia); habita en zonas secas y soleadas con suelos arenosos o pedregosos",
    size: "Obreras: 3-5 mm (monomórficas)",
    color: "Negro brillante estilizado",
    habitat:
      "Zonas áridas y semiáridas con vegetación dispersa; nidos subterráneos con múltiples cámaras",
    diet: "Granívoras (Su dieta se basa principalmente en semillas secas; ocasionalmente insectos muertos o azúcares)",
    temperature: "22-28 °C",
    humidity: "40-60%",
    diapause:
      "Sí, obligatoria. Entre Noviembre y Marzo a 10°C - 15°C",
    behavior:
      "Tranquila y organizada; gran capacidad de almacenamiento de semillas; forman columnas de forrajeo ('autopistas')",
    colonySize:
      "Medianas a grandes (Desde decenas hasta varios miles de obreras)",
    characteristics:
      "Poligínica (varias reinas); forrajeo en pistas organizadas; gran resistencia; sin casta de soldados",
    difficulty: 1,
    image: "/ants/messor_aciculatus.webp",
    gallery: [
      "/ants/messor_aciculatus.webp",
      "/colonies/messor.webp",
      "/colonies/messor1.webp",
    ],
    available: true,
  },
  {
    id: "myrmicaria-arachnoides",
    name: "Myrmicaria arachnoides",
    price: 2500,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (principalmente Indonesia, Malasia y Filipinas); habita en bosques tropicales húmedos",
    size: "Reina: 12-14 mm | Obreras: 5-8 mm",
    color:
      "Marrón rojizo a marrón oscuro; exoesqueleto profundamente esculpido y rugoso",
    habitat:
      "Bosques tropicales húmedos; construyen nidos de cartón en árboles",
    diet: "Omnívora (Néctar, melaza, pequeños invertebrados)",
    temperature: "24-28 °C",
    humidity: "70-80%",
    diapause: "No es necesaria; activa todo el año",
    behavior:
      "Muy agresiva y territorial; defiende ferozmente su nido; comportamiento rápido y errático",
    colonySize:
      "Pequeñas a medianas (Usualmente de 100 a 2,000 individuos)",
    characteristics:
      "Patas largas con apariencia arácnida; gáster curvado para rociar ácido fórmico; relaciones de trofobiosis; requiere terrario vertical",
    difficulty: 5,
    image: "/ants/myrmicaria_arachnoide.webp",
    gallery: ["/ants/myrmicaria_arachnoide.webp"],
    available: true,
  },
  {
    id: "odontoponera-transversa",
    name: "Odontoponera transversa",
    price: 750,
    origin: "Asia tropical",
    distribution:
      "Nativa de Asia (Sur de India, Sri Lanka, Bangladés, Myanmar, Tailandia, Malasia, Singapur, Indonesia y Filipinas)",
    size: "Reina: 18-22 mm | Obreras: 5-14 mm | Machos: 12-16 mm",
    color:
      "Negra a negro-marrón con brillo metálico; mandíbulas y patas marrón oscuras",
    habitat:
      "Bosques tropicales húmedos, selvas primarias y secundarias; forrajea en el suelo y hojarasca",
    diet: "Depredadora (Otros insectos, artrópodos, néctar y exudados azucarados)",
    temperature: "24-28 °C",
    humidity: "70-90%",
    diapause: "No es necesaria; activa todo el año",
    behavior:
      "Muy agresiva y territorial; caza solitaria y visual; no realizan trofalaxia",
    colonySize:
      "Pequeñas (Usualmente de 100 a 300 individuos en condiciones óptimas)",
    characteristics:
      "Mandíbulas grandes y dentadas; cabeza alargada; aguijón doloroso; no trepan superficies lisas; requieren sustrato para pupar",
    difficulty: 3,
    image: "/ants/odontoponera_transversa.webp",
    gallery: [
      "/ants/odontoponera_transversa.webp",
      "/colonies/odontopera.webp",
      "/colonies/odontopera2.webp",
      "/colonies/odontopera3.webp",
    ],
    available: true,
  },
  {
    id: "pogonomyrmex-bispinosus",
    name: "Pogonomyrmex bispinosus (Spinolae)",
    price: 500,
    origin: "Sudamérica (Chile y Argentina)",
    distribution:
      "Nativa de Sudamérica (Chile, Argentina y regiones áridas de la Cordillera de los Andes)",
    size: "Reina: 6-8 mm | Obreras: 2-6 mm",
    color:
      "Rojo oscuro a rojizo caoba; escultura corporal muy marcada; espinas propodeales visibles",
    habitat:
      "Zonas áridas, matorrales xerófilos, estepas secas y terrenos arenosos",
    diet: "Granívora y omnívora (Semillas, néctar, insectos muertos y pequeños artrópodos)",
    temperature: "22-28 °C",
    humidity: "28-48%",
    diapause:
      "Ligera en poblaciones de zonas frías",
    behavior:
      "Diurna y muy activa; excelente recolectora; defiende agresivamente la entrada del nido",
    colonySize:
      "Pequeña a mediana (Generalmente entre 500 y 5,000 obreras)",
    characteristics:
      "Dos espinas propodeales prominentes; reinas ergatoides; psamóforo ('barba') para transportar arena; no trepan superficies lisas",
    difficulty: 4,
    image: "/ants/pogonomirmex_bispinosus.webp",
    gallery: ["/ants/pogonomirmex_bispinosus.webp"],
    available: true,
  },
  {
    id: "polyrhachys-dives",
    name: "Polyrhachys dives",
    price: 1500,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (China, Tailandia, Vietnam, Malasia, Indonesia)",
    size: "Reina: 12-14 mm | Obreras: 6-10 mm",
    color: "Negra brillante con reflejos metálicos",
    habitat:
      "Bosques tropicales y subtropicales; construyen nidos de seda en hojas",
    diet: "Omnívora (Líquidos azucarados, néctar, insectos pequeños)",
    temperature: "24-28 °C",
    humidity: "60-80%",
    diapause: "No es necesaria",
    behavior:
      "Activa y organizada; construyen nidos de seda con larvas; buena adaptación a cautiverio",
    colonySize:
      "Mediana a grande (Puede superar las 5,000 obreras)",
    characteristics:
      "Nidos de seda tejidos con larvas; espinas en el tórax; crecimiento rápido; colonias poligínicas",
    difficulty: 3,
    image: "/ants/dives.webp",
    gallery: [
      "/ants/dives.webp",
      "/colonies/polyrhachis_dives_worker.webp",
      "/colonies/polyrhachis_dives_trophallaxis.webp",
    ],
    available: true,
  },
  {
    id: "camponotus-substitutus",
    name: "Camponotus substitutus",
    price: 1000,
    origin: "Nacional (México)",
    distribution:
      "Nativa de México y América Central",
    size: "Reina: 14-18 mm | Obreras: 5-12 mm",
    color: "Negra a marrón oscuro",
    habitat:
      "Zonas tropicales y subtropicales; nidifica en madera muerta y troncos",
    diet: "Omnívora (Líquidos azucarados, néctar, insectos pequeños)",
    temperature: "22-28 °C",
    humidity: "50-70%",
    diapause: "Recomendada en invierno",
    behavior:
      "Activa y adaptable; buena exploradora; comportamiento típico de Camponotus",
    colonySize:
      "Mediana (Puede superar las 2,000 obreras)",
    characteristics:
      "Especie nacional robusta; buena adaptación a cautiverio; ideal para principiantes",
    difficulty: 2,
    image: "/colonies/camponotus_substitutus_queen.webp",
    gallery: [
      "/colonies/camponotus_substitutus_queen.webp",
      "/ants/placeholder.svg",
    ],
    available: true,
    label: "Nacional",
  },
  {
    id: "carebara-diversa",
    name: "Carebara diversa",
    price: 0,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (Tailandia, Malasia, Indonesia, Filipinas)",
    size: "Reina: 15-20 mm | Obreras: 2-5 mm | Soldados: 5-10 mm",
    color: "Marrón rojizo a oscuro",
    habitat:
      "Bosques tropicales; nidos subterráneos con múltiples cámaras",
    diet: "Omnívora (Líquidos azucarados, semillas, insectos pequeños)",
    temperature: "24-28 °C",
    humidity: "60-80%",
    diapause: "No es necesaria",
    behavior:
      "Poligínica; crecimiento masivo; soldados con cabezas grandes para defensa",
    colonySize:
      "Grande (Puede superar los 100,000 individuos)",
    characteristics:
      "Especie con polimorfismo extremo; supercolonias; alto consumo de proteínas",
    difficulty: 4,
    image: "/colonies/carebara_diversa_worker.webp",
    gallery: [
      "/colonies/carebara_diversa_worker.webp",
      "/ants/placeholder.svg",
    ],
    available: false,
  },
  {
    id: "carebara-castanea",
    name: "Carebara castanea",
    price: 0,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (Tailandia, Malasia, Indonesia)",
    size: "Reina: 18-22 mm | Obreras: 2-4 mm | Soldados: 6-12 mm",
    color: "Marrón castaño a oscuro",
    habitat:
      "Bosques tropicales; nidos subterráneos profundos",
    diet: "Omnívora (Líquidos azucarados, semillas, insectos pequeños)",
    temperature: "24-28 °C",
    humidity: "60-80%",
    diapause: "No es necesaria",
    behavior:
      "Poligínica; crecimiento masivo similar a C. diversa",
    colonySize:
      "Grande (Puede superar los 100,000 individuos)",
    characteristics:
      "Supercolonias; polimorfismo extremo; crecimiento explosivo",
    difficulty: 4,
    image: "/ants/placeholder.svg",
    gallery: ["/ants/placeholder.svg"],
    available: false,
  },
  {
    id: "diacamma-rugosum",
    name: "Diacamma rugosum",
    price: 0,
    origin: "Sudeste Asiático",
    distribution:
      "Nativa del sudeste asiático (India, Tailandia, Malasia, Indonesia, Filipinas)",
    size: "Obreras: 10-14 mm",
    color: "Negra a negro-marrón con brillo metálico azulado",
    habitat:
      "Bosques tropicales; nidos en el suelo bajo piedras o troncos",
    diet: "Omnívora (Insectos vivos, néctar, líquidos azucarados)",
    temperature: "24-28 °C",
    humidity: "60-80%",
    diapause: "No es necesaria",
    behavior:
      "Agresiva y activa; sin reina (gamergates); todas las obreras son fértiles potencialmente",
    colonySize:
      "Mediana (100-500 individuos)",
    characteristics:
      "Sin casta de reina; gemmae (estructura reproductiva) en obreras; aguijón funcional",
    difficulty: 5,
    image: "/ants/placeholder.svg",
    gallery: ["/ants/placeholder.svg"],
    available: false,
  },
]



