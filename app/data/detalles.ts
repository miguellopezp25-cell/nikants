export interface DetailSection {
  title: string
  content: string
}

export interface DetailContent {
  summary: string
  sections: DetailSection[]
}

const detailsMap: Record<string, DetailContent> = {
  "camponotus-camelinus": {
    summary:
      "Especie exótica del sudeste asiático (Borneo, Sumatra y Malasia) que habita en selvas tropicales primarias. Recibe su nombre por la pronunciada silueta arqueada ('joroba') de su mesosoma.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Cuerpo de color negro azabache pulido y brillante. Está cubierto de finos pelillos erectos que le otorgan una textura aterciopelada bajo la lupa. Tamaño de Colonia: Moderado (entre 2,000 y 10,000 obreras en etapa madura).",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación y Estructura: Monogínica y claustral. La reina saca adelante la primera prole sin alimentarse, aunque un aporte de azúcar reduce el estrés en cautiverio. Ritmo de Crecimiento: Lento a moderado. El ciclo de huevo a obrera tarda de 6 a 8 semanas. La colonia puede demorar de 1 a 2 años en alcanzar unos pocos cientos de miembros. Temperamento: Hábitos crepusculares y nocturnos. Son asustadizas y tímidas al principio; ante el peligro golpean el nido con el gáster para alertar. No poseen aguijón, se defienden con sus mandíbulas y ácido fórmico.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Intermedio / Avanzado (sensibles al estrés en fundación). Temperatura: 24°C – 28°C en el nido. Se recomienda usar una manta térmica en un solo extremo para crear un gradiente térmico. Humedad: 50% – 70% (moderada-alta) con una zona húmeda bien definida sin saturación. Sin diapausa (hibernación).",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Omnívoras con fuerte preferencia por líquidos dulces densos. En la naturaleza buscan concentraciones de sacarosa altas (12% a 16%). Proteínas: Micro-grillos, moscas de la fruta (Drosophila), ninfas de cucaracha o tenebrios blandos (recién mudados).",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Fase Inicial (<15 obreras): Tubo de ensayo estándar en total oscuridad y libre de vibraciones (las reinas se estresan y pueden comerse sus huevos). Fase de Crecimiento (>20 obreras): Nidos de Ytong (concreto celular), escayola, yeso dental de alta resistencia o terrarios bioactivos. Al ser arbóreas, toleran nidos verticales de madera tratada. Caja de Forrajeo: Espaciosa con un sistema antifugas estricto en los bordes superiores.",
      },
    ],
  },
  "camponotus-chilensis": {
    summary:
      "Una de las especies más imponentes de Sudamérica, originaria de Chile y zonas de Argentina. Destaca por su gran tamaño y comportamiento activo.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Coloración: Negro mate profundo en todo el cuerpo, con un gáster cubierto por una densa vellosidad de tono dorado o amarillento que brilla intensamente bajo la luz.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación y Estructura: Monogínica y de forma claustral estricta (la reina no se alimenta hasta el nacimiento de las primeras nurses). Ritmo de Crecimiento: Lento, especialmente durante el primer año. El ciclo de huevo a hormiga toma entre 2 y 3 meses.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 22°C - 26°C. Toleran noches frescas; temperaturas mayores a 28°C les provocan estrés severo. Humedad: Baja a Media (30% - 70%). Prefieren nidos tirando a secos. Requieren un bebedero libre constante en la zona de forrajeo. Hibernación (Diapausa): Sí, obligatoria. Al ser del hemisferio sur, su ciclo está invertido (Mayo a Agosto). Necesitan un periodo a unos 12°C - 15°C para mantener la fertilidad de la reina.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Madera, acrílico con cámaras de madera o yeso dental bien curado. Se debe evitar el exceso de humedad directa en las cámaras para prevenir hongos a los que son muy sensibles.",
      },
    ],
  },
  "camponotus-fedchenkoi": {
    summary:
      "Espectacular especie nativa de las zonas áridas y esteparias de Asia Central (Kazajistán, Uzbekistán, Turkmenistán, Irán y China), muy codiciada por su aspecto similar a la porcelana.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Presentan un marcado polimorfismo con una coloración amarillo brillante, translúcido o dorado, tornándose anaranjado o marrón claro en zonas corporales de las obreras grandes. Reina: 12 - 14 mm | Obreras (Minors): 5 - 7 mm | Soldados (Majors): 8 - 12 mm.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación y Estructura: Monogínica y claustral. Ritmo de Crecimiento: Medio a lento (6 a 8 semanas de huevo a adulto). Requieren paciencia durante el primer año. Temperamento: Tranquilas y asustadizas en colonias pequeñas. Los soldados majors se vuelven muy agresivos y muerden con fuerza al madurar la colonia.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 24°C a 28°C durante el día en la zona cálida. Especie termófila (les encanta el calor). Humedad: 30% - 50% ambiental en el hormiguero (ambientes secos). Es obligatorio proveer una fuente de agua potable limpia en el forrajeo. Hibernación (Diapausa): Sí, obligatoria. Entre Noviembre y Marzo se debe bajar la temperatura a 10°C - 15°C para el descanso de la postura de la reina.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Fuerte preferencia por soluciones azucaradas. Proteínas: Insectos pequeños (moscas de la fruta, microgrillos, trozos de tenebrios o cucarachas).",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Acrílico con sistemas de humedad precisos, madera, corcho o Ytong. Evitar nidos de gel o con retención excesiva de humedad líquida. Consejo Pro: Mantener en el tubo de ensayo original con una pequeña zona de forrajeo acoplada hasta alcanzar las 15 o 20 obreras antes de mudar.",
      },
    ],
  },
  "camponotus-maculatus-subnudus": {
    summary:
      "Subespecie exótica del sudeste asiático (Tailandia, Vietnam, Malasia e Indonesia) adaptada a selvas tropicales húmedas. Destaca por su alta actividad y su vellosidad corporal notablemente reducida (subnudus).",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Presentan un polimorfismo muy marcado y vistoso: Reina: 14 - 16 mm. Cabeza marrón/negra, tórax amarillento y gáster oscuro con bandas amarillas. Altamente longevas (15 a 20 años). Obreras (Minors / Media): 5 - 9 mm. Estilizadas y de coloración clara. Soldados (Majors): 11 - 14 mm. Cabezas macizas, mandíbulas fuertes y coloración contrastante.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación: Claustral en tubo de ensayo a oscuras. Ritmo de Crecimiento: Medio-alto (similar a C. nicobarensis si las condiciones son óptimas). Son sumamente voraces. Temperamento: Tímidas al inicio (<20 obreras), pero decididas, territoriales y muy activas en el forrajeo (especialmente tarde/noche) al crecer en número.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura del Nido: 24°C - 28°C (Óptima: 25°C - 26°C). Temperatura de la arena/forrajeo: 18°C - 30°C. Humedad del Nido: 50% - 70% con zonas húmedas bien definidas y buena ventilación. Hibernación (Diapausa): No la necesitan. Mantienen actividad todo el año, aunque pueden ralentizar la postura de forma natural en meses fríos.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Líquidos dulces o jarabe de glucosa comercial. Tienden a generar una marcada fisiogastria (gáster inflado y transparente). Proteínas: Moscas de la fruta, microgrillos, tenebrios y cucarachas (Blaptica dubia). Respuesta de caza rápida y organizada a partir de las 25 obreras.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Hormigueros 3D con sistemas de humedad o nidos de yeso dental. Mudar del tubo cuando alcancen entre 15 y 25 obreras. Prevención de Fugas: Al ser rápidas, es indispensable aplicar de forma uniforme una barrera de aceite mineral en los bordes del forrajeo.",
      },
    ],
  },
  "camponotus-morosus": {
    summary:
      "Una de las especies más representativas de Chile (desde Antofagasta hasta Magallanes) y zonas de Argentina. Destaca por su robustez e imponente color negro lustroso.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Apariencia: Color negro brillante, cabeza grande y triangular con mandíbulas fuertes. Posee pequeños pelos erectos al final del gáster. Polimorfismo: Marcado. Obreras minors desde los 6 mm hasta grandes majors con cabezas enormes encargadas de la defensa. Reinas robustas y sustancialmente más grandes.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Hábitos: Generalistas y oportunistas. Activas tanto de día como de noche. En la naturaleza anidan bajo piedras o en madera de árboles muertos. El Factor Paciencia: Desarrollo inicial extremadamente lento. El proceso de huevo a obrera puede tomar varios meses. Muy sensibles al estrés en fase de reina sola; se aconseja dejarlas a oscuras y revisarlas cada 10 o 15 días como máximo.",
      },
      {
        title: "Requerimientos Clave",
        content:
          "Fundación: Claustral estricta (la reina no come hasta las primeras nurses). Humedad: Baja-Media (~40% - 60%). No toleran exceso de humedad en cámaras; requieren agua libre externa. Temperatura: 20°C - 28°C. Requieren un gradiente térmico en el nido para organizar la prole. Alimentación: Omnívora. Líquidos dulces (agua/miel/azúcar) e insectos pequeños previamente congelados. Tipo de Nido: Acrílico, 3D, Madera o Ytong con cámaras espaciosas para el giro de obreras grandes.",
      },
    ],
  },
  "camponotus-rosariensis": {
    summary:
      "Variante de color negra azabache muy codiciada, nativa del Cono Sur (Gran Chaco, pastizales y montes secos de Argentina y Paraguay). En la naturaleza aprovecha secreciones de pulgones y cochinillas.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Rasgo Distintivo: El 'Gáster Dorado'. Posee una densa vellosidad de pelos acostados de color dorado brillante o platino en el abdomen que genera un efecto satinado bajo la luz. Tamaño de Reina: Masivo y robusto, alrededor de los 16 a 18 mm. Obreras (Polimorfismo): Marcado, desde minors de 7-9 mm hasta majors de 13-15 mm con mandíbulas muy desarrolladas.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación: Claustral sutil. Se puede iniciar en tubo de ensayo cuidando que el algodón no quede excesivamente empapado, en oscuridad y sin vibraciones. Desarrollo: Inicialmente pausado, pero se vuelve muy dinámico si se mantiene una temperatura cálida constante.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Humedad: Baja a Moderada (30% - 50% en el nido). Punto crítico: El exceso de humedad condensada o nidos saturados estresan a la reina y matan las larvas. Requieren fuente de agua independiente en el forrajeo. Temperatura: 25°C a 29°C en el nido (es el motor del desarrollo del brood).",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Líquidos dulces o soluciones de fructosa de forma activa. Proteínas: Insectos precortados y controlados (cucarachas, grillos, moscas de la fruta). Demandan un flujo constante para obtener capullos de tamaño media y major.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Ytong o yeso dental de alta resistencia, controlando estrictamente que los sistemas de evaporación no saturen el ambiente de las cámaras.",
      },
    ],
  },
  "camponotus-singularis": {
    summary:
      "Considerada una de las joyas mirmecológicas del sudeste asiático, es una hormiga carpintera gigante de comportamiento elegante y gran tamaño.",
    sections: [
      {
        title: "Comportamiento y Características",
        content:
          "Defensa Peculiar: Ante una amenaza sutil utiliza la tanatosis (hacerse la muerta). Si la colonia es grande o se ve acorralada, propina una mordedura dolorosa con sus potentes mandíbulas. Actividad: Principalmente nocturnas y crepusculares. Actividad exterior constante y elegante; se adaptan bien a la luz ambiental no directa. Crecimiento: Desarrollo inicial bastante lento de huevo a obrera. Requiere mucha paciencia durante el primer año.",
      },
      {
        title: "Parámetros de Cuidados",
        content:
          "Dificultad: Medio-Alto (4/5). No apta para principiantes. Temperatura del Nido: Entre 25°C y 28°C (Óptima: 26°C - 27°C). Enfriamientos prolongados detienen por completo la postura. Humedad del Nido: Alta pero controlada (60% a 75%). Es ideal ofrecer un nido con gradiente mediante sistemas de setas de evaporación o depósitos. Humedad del Forrajeo: 50% al 70%.",
      },
      {
        title: "Alimentación y Hormiguero",
        content:
          "Dieta: Grandes cantidades. Líquidos dulces como base de carbohidrato e insectos (moscas de la fruta, grillos, Blaptica, Red runner, tenebrios) cada 2 o 3 días para las larvas. Nidos: Tubos de ensayo iniciales amplios. Al crecer, se recomiendan materiales porosos con buena ventilación: Ytong, yeso o acrílicos avanzados con sistemas por capilaridad externa. Requieren galerías amplias para permitir el giro de la reina y los majors.",
      },
    ],
  },
  "harpegnathos-venator": {
    summary:
      "Especie fascinante del sudeste asiático (India, China, Malasia). Destaca por su comportamiento de caza puramente visual, capacidad de dar saltos y su compleja estructura social.",
    sections: [
      {
        title: "Características Biológicas Únicas",
        content:
          "Visión Excepcional: Enormes ojos compuestos con visión tridimensional desarrollada. Dependen de la vista y miran directamente al cuidador si se acerca al nido. Mandíbulas de Pinza: Largas, aserradas y curvadas hacia arriba. Funcionan como un resorte mecánico para atrapar presas y propulsarse en saltos de varios centímetros. Gamergates: Si la reina muere, las obreras realizan combates rituales para determinar una gamergate (obrera fértil que copula con machos alados). Esto puede volver a la colonia potencialmente inmortal.",
      },
      {
        title: "Parámetros Ambientales y Cuidados",
        content:
          "Dificultad: Avanzada (no perdona errores de humedad o alimentación). Sensibles a vibraciones. Temperatura: 24°C - 28°C (con gradiente térmico mediante un punto de calor extremo). Humedad: Muy alta (50% - 85%). El sustrato jamás debe secarse. Tamaño de Colonia: Pequeña (50 a 400 individuos en total).",
      },
      {
        title: "Alimentación y Caza",
        content:
          "Dieta: 100% insectos vivos. No aceptan líquidos azucarados ni comida muerta; cazan por movimiento. Comportamiento: Al detectar la presa, menean el gáster verticalmente, calculan la distancia, saltan/corren, la sujetan con las mandíbulas y la paralizan rápidamente con el aguijón. Se recomiendan microcucarachas o grillos pequeños recién mudados para evitar lesiones a las hormigas.",
      },
      {
        title: "Requisitos del Hormiguero",
        content:
          "Tipo de Nido: Hormigueros bioactivos o bloques esculpidos de yeso de alta resistencia o arcilla. No prosperan en acrílico puro. Importancia del Sustrato: Las larvas necesitan obligatoriamente sustrato suelto (arena, fibra de coco o tierra) para poder hilar sus capullos (pupas). En superficies lisas la larva no hila y muere. Requieren caja de forrajeo amplia para patrullar.",
      },
    ],
  },
  "meranoplus-bicolor": {
    summary:
      "Especie exótica pequeña originaria del sur y sureste de Asia (India, Tailandia, Vietnam). Destaca por su morfología acorazada y sus movimientos pausados y pacíficos.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Dimensiones: Obreras de 3.7 a 4.5 mm; reinas de 6 a 8 mm. Aspecto: Cuerpo bicolor. Gáster negro brillante o marrón oscuro; cabeza y mesosoma que varían del naranja rojizo al marrón claro. El 'Escudo': Tórax modificado con proyecciones espinosas protectoras. Todo su cuerpo posee una densa capa de pelos largos y erectos ('aspecto esponjoso').",
      },
      {
        title: "Comportamiento y Forrajeo",
        content:
          "Tanatosis Extrema: Movimiento extremadamente lento. Si se sienten amenazadas, se encogen, pegan las patas al cuerpo bajo el escudo y se quedan completamente inmóviles simulando ser detritos. Forrajeo: Proceso sumamente pacífico. No son excavadoras agresivas en materiales duros, pero caminan con facilidad sobre superficies verticales lisas, requiriendo tapa con barrera antifugas (aceite mineral).",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 22°C – 28°C (se benefician de un gradiente térmico; el calor en el forrajeo activa su movimiento). Humedad: 50% - 70% dentro del nido (el cual debe retenerla muy bien), pero la zona de forrajeo debe mantenerse completamente seca.",
      },
      {
        title: "Alimentación y Hormiguero",
        content:
          "Alimentación: Omnívoras y generalistas. Adoran las soluciones azucaradas. Las proteínas deben ofrecerse siempre muertas o inhabilitadas (microblapticas, drosophilas, pequeños grillos), ya que su lentitud les impide cazar presas ágiles. Recolectan de forma secundaria semillas pequeñas como reserva. Tipo de Nido: Yeso de alta resistencia, acrílico con setas o bloques de concreto celular (Ytong) para mantener la humedad ambiental de forma óptima.",
      },
    ],
  },
  "messor-aciculatus": {
    summary:
      "Especie granívora nativa de Asia Oriental (China, Japón, Corea y Mongolia). A diferencia de las cosechadoras occidentales, destaca por su particular estructura social poligínica y sus organizados métodos de forrajeo.",
    sections: [
      {
        title: "Morfología y Tamaño",
        content:
          "Obreras: 3 a 5 mm. Son mayoritariamente monomórficas (tamaño similar) y presentan un color negro brillante estilizado, careciendo de la casta de soldados con cabezas masivas (majors).",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Estructura Social (Poliginia): Es su mayor atractivo. Frecuentemente es poligínica; varias reinas pueden fundar juntas y cohabitar a largo plazo, lo que genera un crecimiento explosivo de la colonia. Forrajeo en Pistas: Son famosas por formar densas y sumamente organizadas columnas de forrajeo ('autopistas') para transportar semillas de forma masiva, en lugar de buscar alimento individualmente.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 22°C – 28°C. El nido debe contar con un gradiente térmico. El desarrollo del brood alcanza su velocidad óptima si disponen de una zona cálida a 26°C - 27°C. Humedad: 40% – 60% dentro del nido. Requieren un gradiente higrométrico estricto: cámaras completamente secas para el 'granero' y una zona húmeda para la cría. Diapausa (Invernada): Sí, obligatoria. Al provenir de zonas templadas, requieren un periodo de descanso invernal entre Noviembre y Marzo a una temperatura de 10°C – 15°C para garantizar la salud y longevidad de las reinas.",
      },
      {
        title: "Dieta y Nutrición",
        content:
          "Base (Semillas): Mezcla variada de semillas pequeñas (chía, sésamo/ajonjolí, linaza, mijo, alpiste o semillas de césped). Al no tener obreras de mandíbulas gigantes, les cuesta romper granos grandes; si se les ofrecen semillas de gran tamaño, es indispensable machacarlas previamente. Proteínas: Moscas de la fruta, microgrillos o pequeñas cucarachas. Es indispensable para la producción constante de huevos de la reina y el correcto crecimiento de las larvas. Agua: Un tubo de ensayo con agua o un bebedero siempre disponible en la zona de forrajeo, independiente de la humedad interna del hormiguero.",
      },
      {
        title: "Preferencias del Hormiguero",
        content:
          "Material: Yeso tipo alfa o Ytong (hormigón celular). Son materiales ideales para delimitar de forma precisa la zona húmeda de la prole y la zona seca para almacenar el grano. Espacio Controlado: No se debe mudar una colonia joven a un nido grande antes de tiempo. Si les sobran cámaras, almacenarán semillas en áreas húmedas (propiciando hongos dañinos) o usarán las habitaciones vacías como basurero.",
      },
    ],
  },
  "myrmicaria-arachnoides": {
    summary:
      "Especie estrictamente arbórea nativa del sudeste asiático (Indonesia, Malasia y Filipinas). Su nombre se debe a su sorprendente parecido físico y anatómico con un arácnido.",
    sections: [
      {
        title: "Anatomía y Características Físicas",
        content:
          "El Perfil de 'Araña': Poseen patas y antenas excepcionalmente largas y delgadas. Tienen la costumbre de flexionar el gáster (abdomen) hacia abajo y hacia adelante, arqueándolo por debajo del peciolo. Esto altera su centro de gravedad y acentúa su mimetismo con una araña. Exoesqueleto: Cuerpo fuertemente rugoso y con marcadas estrías que le otorgan una textura mate y robusta. Tamaño: Obreras de 5 a 8 mm. Aunque son de porte mediano, la longitud de sus patas las hace lucir notablemente más grandes.",
      },
      {
        title: "Dieta y Simbiosis",
        content:
          "Relación Mutualista: Dependen en gran medida de un lazo con hemípteros (pulgones y cochinillas). Custodian agresivamente a estos insectos en el follaje para protegerlos de depredadores a cambio de recolectar su melaza dulce. Alimentación en Cautiverio: Poseen un metabolismo alto debido a su constante actividad. Requieren un suministro continuo de carbohidratos (agua-miel, jarabes azucarados) y proteínas de fácil digestión (moscas de la fruta o ninfas pequeñas de cucaracha).",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 24°C – 28°C. Al ser arbóreas, el calor en la naturaleza proviene desde arriba. Se recomienda colocar una manta térmica pegada en un lateral exterior de la parte superior del terrario o usar una lámpara cerámica de muy pocos vatios desde arriba, creando un gradiente de 26°C - 28°C en la zona alta y unos 23°C en la base. Humedad: 70% – 80% (gradiente ambiental alto). El sustrato del fondo del terrario debe mantenerse húmedo, y se debe pulverizar agua destilada sobre las hojas una o dos veces al día (simulando lluvia tropical) para que beban de las gotas y recolecten agua para moldear su nido.",
      },
      {
        title: "Diseño del Hormiguero",
        content:
          "Los hormigueros comerciales rígidos de acrílico o yeso pesado no son adecuados para esta especie. Requieren un Terrario Vertical (Tipo Exótico / Bioactivo). Estructura: Terrario de cristal vertical (tamaño mínimo inicial de 30x30x45 cm) con ventilación superior de malla para evitar el aire estancado, controlando que no se disipe la humedad. Decoración y Soporte: Plantas de hojas anchas y resistentes (naturales como Pothos o Philodendron son ideales; artificiales de seda o plástico de alta calidad son una alternativa útil), complementadas con ramas y lianas verticales. Nidos de 'Cartón' (Nidificación): En la naturaleza fabrican nidos aéreos colgantes en el envés de hojas grandes masticando fibras vegetales, restos orgánicos y tierra unidos con sus secreciones salivales (textura papirácea). Para facilitar el inicio de la colonia en cautiverio, se puede colgar una pequeña caja de corteza de corcho natural o un coco perforado en la parte alta. Ellas lo usarán como base y lo expandirán con su propio cartón.",
      },
    ],
  },
  "odontoponera-transversa": {
    summary:
      "Hormiga ponerina robusta nativa del sudeste asiático. Muy cotizada por criadores experimentados debido a sus hábitos de caza puramente visuales e individuales.",
    sections: [
      {
        title: "Descripción General",
        content:
          "Apariencia: Color negro mate o marrón muy oscuro. Su cabeza y tórax están cubiertos de profundas estrías paralelas que le confieren un aspecto blindado. Patas de tonos más claros o rojizos, y un aguijón completamente funcional y visible. Tamaño: 18 a 22 mm. Obreras y reinas son muy similares en tamaño (desarrollo semiclaustral); las reinas se distinguen principalmente por las cicatrices alares en su tórax. Tamaño de Colonia: Pequeño (100 a 300 obreras en etapa madura). Crecen despacio y ocupan poco espacio.",
      },
      {
        title: "Comportamiento y Caza",
        content:
          "Visión Desarrollada: Son forrajeras diurnas y audaces. Confían plenamente en sus ojos y son capaces de seguir activamente al cuidador con la mirada. Caza Solitaria: No forman senderos masivos de feromonas; buscan y capturan a sus presas de manera individual. Rasgo Ponerino: Carecen de buche social (estómago social), por lo que no realizan trofalaxia. Transportan el alimento líquido en forma de gotas entre sus mandíbulas o llevan a las presas directamente al nido.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 24°C – 28°C en el nido, manteniendo un ligero gradiente térmico. Humedad: Alta (70% – 90%). Es vital para el correcto desarrollo de las larvas; el nido jamás debe secarse.",
      },
      {
        title: "Dieta y Alimentación",
        content:
          "Al no poder almacenar alimento en un buche, requieren un suministro fresco y constante. Proteínas (La Base): Cazadoras natas. Consumen microcucarachas, grillos pequeños, moscas de la fruta y tenebrios. Si la colonia es pequeña, se deben ofrecer las presas muertas o pre-dañadas para evitar que el insecto hiera a las hormigas. Azúcares: Consumen líquidos dulces, pero estos deben ofrecerse impregnados en un algodón o en gotas muy pequeñas sobre una superficie rugosa.",
      },
      {
        title: "Diseño del Hormiguero",
        content:
          "Material de Tracción: No pueden trepar por superficies lisas como el vidrio o el plástico acrílico (carecen de almohadillas adhesivas o arolios). Los hormigueros de yeso, piedra auténtica, Ytong o los montajes bioactivos son perfectos. El acrílico puro está totalmente desaconsejado. Sustrato Obligatorio: Es fundamental añadir una capa de fibra de coco, arena o turba en la zona de forrajeo o en una cámara del nido. Las larvas de las ponerinas necesitan obligatoriamente sustrato o residuos como punto de anclaje para poder tejer su capullo de seda y pupar. Sin sustrato, la larva no pupa y muere. ADVERTENCIA DE SEGURIDAD: Su aguijón es extremadamente eficaz. Si llega a picar a un humano, produce un dolor agudo y punzante muy similar al de una avispa. Se exige el uso estricto de pinzas largas para cualquier tarea de mantenimiento.",
      },
    ],
  },
  "pogonomyrmex-bispinosus": {
    summary:
      "Hormiga recolectora de granos nativa de las regiones áridas de Sudamérica (principalmente en Chile y partes de Argentina). Posee adaptaciones biológicas únicas para subsistir en climas desérticos y templados del sur.",
    sections: [
      {
        title: "Biología y Características Distintivas",
        content:
          "Las 'Dos Espinas': Tanto obreras como reinas poseen dos espinas propodeales muy prominentes en la parte posterior del tórax, rasgo clave para diferenciarlas de otras especies cercanas. Reinas Ergatoides e Intercastas: Su estrategia reproductiva destaca por la producción de reinas ergatoides (reinas sin alas que morfológicamente parecen obreras grandes pero poseen órganos reproductivos desarrollados) e intercastas. Dependen menos de los vuelos nupciales masivos y más de la gemación local o apareamientos especializados. La 'Barba' (Psamóforo): Poseen una canasta de pelos curvados debajo de la cabeza. Esta estructura es una herramienta fundamental que usan para transportar granos finos de arena durante la excavación profunda y para sostener semillas pequeñas.",
      },
      {
        title: "Dieta y Comportamiento de Forrajeo",
        content:
          "Base Granívora: Recolectoras de semillas de pastos silvestres y flora local del desierto por excelencia. Almacenan estas semillas en cámaras subterráneas profundas (graneros), donde las trituran y humedecen para formar el 'pan de hormiga' con el que alimentan a la prole. Proteína Oportunista: Forrajean activamente en busca de artrópodos muertos, insectos y materia orgánica para potenciar la producción de huevos de la reina y el desarrollo larvario.",
      },
      {
        title: "Parámetros Ambientales y Cuidados",
        content:
          "Temperatura: Prosperan bajo un gradiente térmico localizado. El desarrollo de la prole alcanza su punto óptimo manteniendo una zona del hormiguero cálida (entre 28°C y 32°C), permitiendo a las obreras trasladar las larvas para regular su temperatura. Humedad (Gradiente Estricto): Requieren una sección del nido muy húmeda para el desarrollo de huevos y larvas, pero necesitan obligatoriamente cámaras completamente secas disponibles cerca para el granero; de lo contrario, las semillas germinarán y aparecerán hongos destructivos.",
      },
      {
        title: "Preferencias del Hormiguero",
        content:
          "Dependencia del Sustrato: Al igual que otras especies de su género, no pueden trepar eficazmente sobre superficies lisas (vidrio o acrílico). Un sustrato de arena-arcilla, o nidos hechos de yeso/escayola de alta densidad son esenciales para otorgarles la tracción necesaria para desplazarse y construir el hormiguero adecuadamente.",
      },
    ],
  },
  "aphaenogaster-senilis": {
    summary:
      "Especie nativa de la región mediterránea occidental (España, Portugal, sur de Francia y norte de África). Es una hormiga sumamente activa, famosa en la mirmecología por su particular estrategia de reproducción y su agilidad para transportar alimento.",
    sections: [
      {
        title: "Morfología y Tamaño",
        content:
          "Obreras: 5 a 7 mm. Son completamente monomórficas (todas tienen un tamaño similar). Aspecto: Color negro mate o grisáceo muy oscuro. Su cuerpo está cubierto de una fina vellosidad blanquecina que, bajo la luz directa, les da un aspecto ligeramente 'plateado' o cenizo. Tienen patas y antenas largas y estilizadas.",
      },
      {
        title: "Comportamiento y Biología Única",
        content:
          "Fisión o Gemación: A diferencia de otras especies, las reinas de Aphaenogaster senilis no realizan vuelos nupciales tradicionales para fundar solas. La reproducción de colonias se da por 'fisión': una parte de las obreras de una colonia madura acompaña a una nueva reina a pie para fundar un nido cercano. Capacidad de Reemplazo (Orfandad): Si la reina muere, las obreras tienen la capacidad de criar larvas jóvenes de forma especial para transformarlas en nuevas reinas funcionales dentro del propio nido. Uso de Herramientas: Son capaces de utilizar trozos de hojas, tierra o detritos para absorber líquidos azucarados del exterior y transportarlos de vuelta al nido, supliendo así la falta de un buche social eficiente.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Temperatura: 20°C – 26°C. Toleran muy bien el clima templado. No requieren calor extremo; temperaturas por encima de los 28°C de forma constante pueden estresarlas. Humedad: 50% – 70%. Necesitan un nivel de humedad moderado y constante en el nido, pero agradecen que la caja de forrajeo esté seca y bien ventilada. Diapausa (Invernada): Sí, recomendada. Entre Noviembre y Febrero se benefician de un descanso invernal a unos 12°C – 15°C para regular el ciclo de postura de la reina.",
      },
      {
        title: "Dieta y Alimentación",
        content:
          "Proteínas (Base principal): Son cazadoras y carroñeras muy eficientes. Aceptan moscas de la fruta, grillos, microcucarachas y mosquitos. Tienen un reclutamiento rápido: si una obrera encuentra un insecto, vendrán muchas en pocos minutos para despedazarlo y moverlo entero. Carbohidratos: Prefieren líquidos dulces (agua-miel o jarabes), pero debido a su anatomía, es vital ofrecerlos en algodones húmedos o comederos con tracción para evitar que se ahoguen.",
      },
      {
        title: "Preferencias del Hormiguero",
        content:
          "Tipo de Nido: Los hormigueros de yeso, Ytong (hormigón celular) o los modelos 3D con zonas de humedad por capilaridad funcionan de forma excelente. Al ser hormigas activas y nerviosas, requieren una caja de forrajeo amplia para explorar.",
      },
    ],
  },
  "camponotus-angusticollis": {
    summary:
      "Una de las especies de hormigas carpinteras más grandes y majestuosas del mundo, nativa del subcontinente indio y partes del sudeste asiático. Es una especie de crecimiento lento pero de un porte visual impresionante.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Presentan un polimorfismo extremo. Su cuerpo es estilizado, con patas notablemente largas y un cuello ('pronoto') alargado que les da un aspecto elegante: Reina: 18 – 21 mm. Masiva, de color marrón oscuro o negro con tonos rojizos en las patas. Obreras (Minors): 8 – 12 mm. Muy delgadas, rápidas y de color marrón amarillento. Soldados (Majors): 15 – 18 mm. Cabezas gigantescas y acorazadas, mandíbulas capaces de ejercer gran presión y coloración más oscura que las minors.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Ritmo de Crecimiento: Extremadamente lento. El desarrollo de huevo a obrera puede tardar de 2 a 3 meses dependiendo de la temperatura. Durante el primer año, la reina sola o con sus primeras nurses requiere paciencia absoluta y cero vibraciones. Temperamento: Hábitos mayoritariamente nocturnos y crepusculares. Las colonias jóvenes son muy tímidas y asustadizas, pero los soldados majors de colonias maduras defienden el territorio con agresividad.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Avanzada (debido a la lentitud de su fundación y susceptibilidad al estrés). Temperatura: 26°C – 30°C en la zona cálida del nido. Al ser una especie tropical de climas cálidos, necesitan temperaturas altas para activar el desarrollo de las larvas. Humedad: 50% – 60% dentro del nido. Toleran gradientes secos si disponen de un bebedero de agua limpia permanente en la caja de forrajeo. No requieren diapausa estricta.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Alta demanda de azúcares líquidos (agua con azúcar de caña, miel diluida o jarabes mirmecológicos). Las obreras expanden su gáster notablemente (fisiogastria). Proteínas: Insectos blandos y cortados para facilitar el consumo de las larvas (grillos, ninfas de cucaracha, tenebrios recién mudados).",
      },
      {
        title: "Preferencias del Hormiguero",
        content:
          "Tipo de Nido: Madera tratada, corcho natural, Ytong o acrílicos con cámaras de gran altura. Es fundamental que las galerías del hormiguero sean anchas y profundas; de lo contrario, la reina y los soldados majors no podrán girarse ni moverse con naturalidad.",
      },
    ],
  },
  "camponotus-nicobarensis": {
    summary:
      "Especie exótica originaria del sudeste asiático (India, China, Tailandia, Vietnam). Es una de las hormigas carpinteras más populares en la mirmecología debido a su alta actividad, vistosa coloración y gran velocidad de desarrollo.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Presentan un polimorfismo marcado con tres castas bien definidas, características por tonalidades que van desde el marrón rojizo hasta el naranja brillante, con el gáster generalmente más oscuro: Reina: 15 – 16 mm. Robusta, de color rojizo oscuro con bandas oscuras en el gáster. Obreras (Minors): 6 – 9 mm. Estilizadas, rápidas y de coloración más clara/anaranjada. Soldados (Majors): 10 – 13 mm. Cabezas masivas y mandíbulas fuertes diseñadas para triturar comida y defender el nido.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Estructura Social (Poliginia): Es una especie poligínica aceptada. Varias reinas pueden cohabitar en el mismo nido de forma pacífica, lo que resulta en una producción masiva de huevos. Ritmo de Crecimiento: Muy rápido. A diferencia de la mayoría de las Camponotus, esta especie no sufre el 'parón' del primer año. Si se mantiene el calor, el ciclo de huevo a obrera toma solo de 4 a 6 semanas, alcanzando cientos de obreras en pocos meses. Temperamento: Sumamente activas, curiosas y audaces. No son tímidas; forrajean constantemente tanto de día como de noche. Si se estresan, golpean su gáster contra las paredes del nido creando un sonido de repiqueteo audible (estridulación).",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Fácil / Principiante en exóticas (muy resistente a errores lógicos de humedad). Temperatura: 24°C – 28°C en el nido (Óptima: 26°C – 27°C). Al ser tropicales, el calor constante es el motor que acelera su crecimiento explosivo. Humedad: 50% – 70% dentro del nido. Toleran ambientes ligeramente más secos si cuentan con un bebedero externo permanente. Hibernación (Diapausa): No la necesitan. Mantienen su actividad y postura durante todo el año si los parámetros climáticos se estabilizan.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Tienen una voracidad insaciable por los líquidos dulces: agua con azúcar, miel diluida, jarabes comerciales o fructosa. Generan fisiogastrias muy notorias rápidamente. Proteínas: Demandan una gran cantidad de insectos para alimentar a su prole constante. Aceptan con entusiasmo moscas de la fruta, grillos, tenebrios y cucarachas (Blaptica dubia o Red Runner). Las colonias maduras cazan presas vivas pequeñas sin dificultad.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Se adaptan a casi cualquier material: hormigueros de acrílico con sistemas de humedad por seta, nidos 3D, Ytong o yeso de alta densidad. Al ser de crecimiento rápido, se recomienda mudarlas a nidos modulares que permitan expandir el espacio conforme la población explote. Prevención de Fugas: Al volverse una colonia masiva, el forrajeo se vuelve caótico y desbordante. Es estrictamente obligatorio aplicar una capa homogénea de antifugas (como aceite mineral o PTFE) en los bordes superiores de la caja de forrajeo.",
      },
    ],
  },
  "polyrhachys-dives": {
    summary:
      "Especie tejedora nativa del sudeste asiático (China, Tailandia, Vietnam, Malasia, Indonesia). Destaca por construir nidos de seda utilizando sus propias larvas como 'lanzaderas', creando estructuras esféricas en ramas y follaje.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Coloración negra brillante con reflejos metálicos y un denso vello dorado en el abdomen que le da un aspecto plateado bajo la luz. Reina: 12-14 mm | Obreras: 6-10 mm. Especie polimórfica con espinas pronotales y propodeales características. No poseen casta de soldados diferenciada.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Estructura Social: Poligínica (varias reinas por colonia). Fundación: Semifclaustral. La reina necesita alimentación durante la fundación. Ritmo de Crecimiento: Rápido. El ciclo de huevo a obrera toma de 4 a 6 semanas bajo condiciones óptimas. Colonias maduras pueden alcanzar varios miles de obreras con múltiples reinas. Temperamento: Muy activas y curiosas. No son agresivas con el cuidador pero defienden el nido rociando ácido fórmico. Su comportamiento tejedor es fascinante de observar.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Intermedia. Temperatura: 24-30°C (Óptima: 26-28°C). El calor constante es esencial para el desarrollo del brood. Humedad: 60-80% en el nido (alta), 50-70% en el forrajeo. Requieren pulverización regular para mantener la flexibilidad de los nidos de seda. Diapausa: No necesaria. Activas todo el año.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Alta demanda de líquidos dulces. Agua con azúcar, miel diluida o jarabes comerciales. Proteínas: Insectos pequeños (moscas de la fruta, microgrillos, tenebrios). Colonias grandes aceptan presas vivas. Requieren alimentación frecuente debido a su alto metabolismo.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Prefieren nidos de corcho, acrílico con estructura para tejer o terrarios verticales con ramas. En fase inicial: tubo de ensayo con fibra de cáñamo en el fondo. Para colonias más grandes: nidos tipo 'nest ball' o marcos donde puedan tejer. Forrajeo amplio con barrera antifugas obligatoria.",
      },
    ],
  },
  "camponotus-substitutus": {
    summary:
      "Especie de hormiga carpintera nativa de México y América Central, extendida hasta Sudamérica (Colombia, Argentina). Es una especie robusta y adaptable, ideal para quienes buscan una Camponotus nacional de mantenimiento sencillo.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Coloración negra a marrón oscuro uniforme, con cuerpo robusto y mandíbulas desarrolladas. Polimorfismo marcado con obreras menores y mayores. Reina: 14-18 mm | Obreras Minors: 5-8 mm | Obreras Majors: 9-12 mm. Cuerpo con pilosidad erecta fina y dispersa.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Fundación: Claustral. La reina no necesita alimentación durante la fundación. Ritmo de Crecimiento: Moderado para una Camponotus. El ciclo de huevo a obrera toma de 6 a 8 semanas. Temperamento: Activa y adaptable. Buena exploradora, forrajea tanto de día como de noche. No especialmente agresiva, pero defiende el nido si se siente amenazada.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Fácil (ideal para iniciados en Camponotus). Temperatura: 22-28°C (Óptima: 24-26°C). Humedad: 50-70% en el nido. Toleran rangos moderados. Diapausa: Recomendada en invierno a 10-15°C durante 6-8 semanas para regular el ciclo reproductivo.",
      },
      {
        title: "Alimentación",
        content:
          "Carbohidratos: Líquidos azucarados (agua con azúcar, miel diluida). Proteínas: Insectos pequeños (grillos, cucarachas, tenebrios). Aceptan tanto presas vivas como muertas. Las colonias en crecimiento requieren proteína 2-3 veces por semana.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Yeso, Ytong, acrílico o madera. Se adaptan bien a casi cualquier material. Las galerías deben ser lo suficientemente anchas para permitir el paso de las obreras mayores. Caja de forrajeo con sustrato de arena o tierra para estimular el comportamiento natural de excavación.",
      },
    ],
  },
  "carebara-diversa": {
    summary:
      "Conocida como 'hormiga merodeadora asiática' o 'marauder ant', nativa del sudeste asiático (Tailandia, Malasia, Indonesia, Filipinas). Famosa por su polimorfismo extremo y sus masivas columnas de saqueo que barren el suelo del bosque tropical.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "POLIMORFISMO MÁS EXTREMO DEL REINO ANIMAL: las obreras menores (minors) miden apenas 2-3 mm, mientras que los soldados (súper-majors) alcanzan 15-20 mm, pesando hasta 500 veces más que una minor. Coloración marrón rojizo claro en minors, tornándose marrón castaño oscuro en majors. Reina: 18-20 mm, de color marrón oscuro robusto.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Estructura Social: Poligínica aceptada. Fundación: Claustral. Ritmo de Crecimiento: Extremadamente rápido una vez establecida. Las colonias pueden superar los 100,000 individuos. Comportamiento de Saqueo: Forman densas columnas ('trunk trails') que recorren el suelo del forrajeo en busca de presas. Las minors 'hacen autostop' sobre la cabeza de los soldados durante los saqueos. Altamente organizadas y agresivas con otras colonias.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Avanzada / Experto. No apta para principiantes. Temperatura: 26-30°C constante. Temperaturas bajo 23°C detienen la postura; bajo 20°C pueden ser letales. Humedad: 70-90% en el nido (extremadamente alta), 60-80% en el forrajeo. El sustrato del nido debe mantenerse húmedo pero con buena ventilación para evitar hongos y ácaros. Diapausa: No necesaria.",
      },
      {
        title: "Alimentación",
        content:
          "METABOLISMO ALTÍSIMO. Requieren alimentación diaria o cada 2 días. Carbohidratos: Líquidos azucarados siempre disponibles. Proteínas: Grandes cantidades de insectos (grillos, cucarachas, tenebrios). Prefieren presas muertas o pre-dañadas para evitar lesiones a las minors. Higiene: Retirar restos de comida cada 2-3 días para prevenir ácaros y moho.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Nidos bioactivos con sustrato profundo (10-15 cm de tierra/arena), Ytong o yeso con sistemas de humedad por capilaridad. NO recomiendan acrílico puro. El espacio debe ser proporcional al tamaño de la colonia: colonias maduras requieren configuraciones de tamaño 'habitación', no de escritorio. Forrajeo amplio con múltiples estaciones de alimentación. Barrera antifugas obligatoria (PTFE o aceite mineral).",
      },
    ],
  },
  "carebara-castanea": {
    summary:
      "Especie subterránea nativa del sudeste asiático (China, India, Tailandia, Vietnam, Singapur). Destaca por el impresionante contraste de tamaño entre su enorme reina (hasta 24 mm) y sus diminutas obreras (2-5 mm), de coloración ámbar-rojiza.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "CONTRASTE EXTREMO: Reina masiva de 18-24 mm de color castaño rojizo intenso, frente a obreras diminutas de 2-5 mm de color amarillo-anaranjado. A diferencia de Carebara diversa, NO poseen casta de soldados (monomórficas). Colonias de hasta 500,000 individuos.",
      },
      {
        title: "Comportamiento y Desarrollo",
        content:
          "Estilo de Vida: Estrictamente subterráneo y tímido. No forman columnas de saqueo como C. diversa; son oportunistas y dependen de áfidos de raíces e insectos muertos en la superficie. Fundación: Claustral en sustrato húmedo. La reina pone más de 200 huevos en su primera puesta. Ritmo de Crecimiento: Muy rápido una vez que aparecen las primeras obreras (4-7 semanas). Temperamento: Muy tímidas y hurañas; evitan la luz. Prefieren permanecer bajo tierra.",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Intermedia-Avanzada (la fundación requiere paciencia). Temperatura: 24-28°C en el nido (Óptima: 26-27°C). Humedad: 70-90% en el nido, 50-70% en el forrajeo. El sustrato debe mantenerse húmedo pero no saturado. Diapausa: No necesaria.",
      },
      {
        title: "Alimentación",
        content:
          "Dieta Especializada: En la naturaleza se alimentan principalmente de termitas. En cautiverio: insectos pequeños y blandos (ninfas de cucaracha, microgrillos, moscas de la fruta). Carbohidratos: Jarabe de azúcar, miel diluida. Aceptan gelatina de insectos y pollo cocido sin sal.",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Hormigueros de tierra/sustrato (bioactivos) son ideales. Ytong o yeso con sustrato de fibra de coco y arcilla (2-3 cm de profundidad). NO recomiendan tubos de ensayo simples; el nido debe contener sustrato húmedo para que excaven. Forrajeo con tapa opaca para reducir el estrés lumínico.",
      },
    ],
  },
  "diacamma-rugosum": {
    summary:
      "Especie únicA del sudeste asiático (India, Tailandia, Malasia, Indonesia, Filipinas) conocida como 'hormiga bala asiática'. NO POSEE REINA: la colonia es liderada por una gamergate (obrera fértil dominante). Su estructura social sin reina la convierte en una de las especies más fascinantes del mundo de la mirmecología.",
    sections: [
      {
        title: "Morfología y Tamaños",
        content:
          "Cuerpo negro mate a negro-marrón con brillo metálico azulado o plateado bajo la luz. Cutícula fuertemente estriada y rugosa. Gamergate y obreras: 10-14 mm (mismo tamaño). No existe casta de reina. Machos: 6 mm, de color naranja a rojizo. Aguijón completamente funcional y doloroso (similar a picadura de avispa).",
      },
      {
        title: "Comportamiento y Desarrollo Social ÚNICO",
        content:
          "Sistema de Gamergates: Todas las obreras nacen con gemmae (apéndices torácicos) que las capacitan para reproducirse. La gamergate dominante amputa las gemmae de las obreras jóvenes, volviéndolas estériles. Si la gamergate muere, una obrera con gemmae intactas toma su lugar. Caza: Depredadoras visuales y solitarias. Usan 'tandem running' para reclutar compañeras hacia presas grandes. Paralizan a sus presas con el aguijón. No forman senderos de feromonas. Tamaño de Colonia: Pequeña (100-300 individuos).",
      },
      {
        title: "Parámetros Ambientales",
        content:
          "Dificultad: Intermedia. Temperatura: 24-28°C con gradiente térmico. Humedad: 60-80% en el nido, 50-60% en el forrajeo. Necesitan un gradiente de humedad: zona húmeda para la cría y zona más seca para almacenamiento. Diapausa: No necesaria. Importante: Proveer sustrato (fibra de coco, arena) en el nido para que las larvas puedan pupar.",
      },
      {
        title: "Alimentación",
        content:
          "ALTOS REQUERIMIENTOS DE PROTEÍNA. Al no poseer buche social, requieren alimento fresco constante. Proteínas: Insectos vivos (grillos pequeños, moscas de la fruta, cucarachas). Las presas deben ofrecerse vivas o recién muertas. Carbohidratos: Líquidos azucarados en algodón o comederos con tracción (evitar superficies lisas donde puedan ahogarse).",
      },
      {
        title: "Hormigueros Recomendados",
        content:
          "Tipo de Nido: Yeso, Ytong, arcilla o nidos bioactivos. NO trepan superficies lisas (vidrio, acrílico puro), por lo que necesitan materiales con tracción. Sustrato obligatorio de fibra de coco o arena para la pupación de las larvas. Forrajeo amplio ya que son muy activas. PRECAUCIÓN: Su aguijón es doloroso. Usar pinzas largas para mantenimiento. Barrera antifugas recomendada como protección adicional.",
      },
    ],
  },
}

export function getDetailContent(id: string): DetailContent | null {
  return detailsMap[id] ?? null
}
