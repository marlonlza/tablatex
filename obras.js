/* Información de las obras y los clientes. Para agregar una obra, copie un bloque y cambie los datos.
   Las fotos van en la carpeta assets, en formato .jpg. */
const TODO_EL_EDIFICIO = "Aplicación de acabados cementicios en interiores, instalación de tablayeso y aplicación de textura interna de todo el edificio.";

const OBRAS = [
  { nombre: "Boulevard 5", lugar: "Zona 5", vigente: true, cliente: "Cicogua, S.A.", contacto: "Arq. Marielos España", alcance: TODO_EL_EDIFICIO, fotos: ["boulevard", "boulevard-obra", "boulevard-estructura", "boulevard-fachada"] },
  { nombre: "Endora", lugar: "Zona 11", vigente: true, cliente: "Parqueos Verticales, S.A.", contacto: "Ing. Juan Antonio Escobedo", alcance: TODO_EL_EDIFICIO, fotos: ["endora", "endora-interior", "endora-torre"] },
  { nombre: "Piaffe", lugar: "Zona 24", vigente: true, cliente: "Cañadas de El Pulté, S.A.", contacto: "Ing. Adolfo Mijangos", alcance: TODO_EL_EDIFICIO, fotos: ["piaffe", "piaffe-obra", "piaffe-frente", "piaffe-esquina"] },
  { nombre: "Dosento", lugar: "Zona 10", vigente: true, cliente: "Depto. Utopía", contacto: "Ing. Bayron Cajero", alcance: TODO_EL_EDIFICIO, fotos: ["dosento-1", "dosento-2", "dosento-3", "dosento-4"] },
  { nombre: "Bosques de Jalapa", lugar: "", vigente: true, cliente: "Inverprop, S.A.", contacto: "Ing. Mishel Fuentes", alcance: "Acabados cementicios en áreas interiores, instalación de sistemas de tablayeso, textura en los muros interiores y pintura en las viviendas.", fotos: ["jalapa-1", "jalapa-2", "jalapa-3"] },
  { nombre: "Reserva 5", lugar: "", area: "11,200 m²", cliente: "Spectrum", contacto: "Ing. Sergio Aroche", alcance: "Instalación de tablayeso en interiores y aplicación de pintura.", fotos: ["reserva", "reserva-cielo", "reserva-muro", "reserva-equipo"] },
  { nombre: "Bona 10", lugar: "", area: "14,130 m²", cliente: "Viviendas Verticales", contacto: "Ing. Juan Escobedo", alcance: "Instalación de tablayeso en tabiques y cielos, en 15 niveles.", otras: "Torre 11, Villa Moreto y Torre 14", fotos: ["bona", "bona-interior"] },
  { nombre: "Mirage de las Charcas", lugar: "Zona 11", area: "8,800 m²", cliente: "C.C. Group", contacto: "Ing. Roberto Arango", alcance: "Suministro e instalación de tablayeso en las torres 1 y 2, en todo el edificio y 8 niveles.", otras: "Cayalá Distrito Moda, 14 edificios, Molinos Modernos, Atanasio, Garcés de la Villa (zona 10), La Antana (zona 14) y Azores", fotos: ["mirage-1", "mirage-2", "mirage-3"] },
  { nombre: "N-Américas", lugar: "", area: "5,500 m²", cliente: "Torre Trece, S.A.", contacto: "Ing. Juan Carlos Pineda", alcance: "Suministro e instalación de tablayeso en todo el edificio y en todo el exterior.", fotos: ["americas-1", "americas-2", "americas-3"] },
  { nombre: "Natu", lugar: "", area: "4,300 m²", cliente: "STI", contacto: "Ing. Julio Olbiols", alcance: "Instalación de tablayeso, y suministro y aplicación de textura en interiores.", fotos: ["natu-1", "natu-2"] },
  { nombre: "AVIA", lugar: "Zona 10", area: "9,100 m²", cliente: "Grupo Cuadra", contacto: "Ing. Mario Soza", alcance: "Instalación de tablayeso en 3 torres de 20 niveles cada una, incluidos los comercios.", fotos: ["avia-1", "avia-2"] },
  { nombre: "Cenizario La Villa y Azores", lugar: "", area: "1,500 m²", cliente: "Rise, S.A.", contacto: "Ing. Salmai Sánchez", alcance: "Instalación de tablayeso en el cenizario.", fotos: ["villa-1", "villa-2"] },
  { nombre: "Bodegas Villa Nueva", lugar: "Villa Nueva", cliente: "Qualicons, S.A.", contacto: "Ing. Francisco Estrada", alcance: "Suministro e instalación de tablayeso en 20 bodegas.", otras: "Edificio Insigne y Edificio Live, ambos en zona 15", fotos: ["bodegas-1", "bodegas-2"] },
  { nombre: "Senseti 10", lugar: "", cliente: "Fondes, S.A.", contacto: "Ing. Mario Jon", alcance: "Acabados cementicios en exteriores e interiores, e instalación de tablayeso en todo el edificio de 8 niveles.", fotos: ["senseti-1", "senseti-2"] }
];

/* empresa, proyecto, trabajo, contacto */
const CLIENTES = [
  ["Cañadas de El Pulté, S.A.", "Piaffe", "Tablayeso, acabados y textura", "Ing. Adolfo Mijangos"],
  ["C.C. Group", "Mirage de las Charcas", "Tablayeso", "Ing. Roberto Arango"],
  ["Cicogua, S.A.", "Boulevard 5", "Tablayeso, acabados y textura", "Arq. Marielos España"],
  ["Depto. Utopía", "Dosento", "Tablayeso, acabados y textura", "Ing. Bayron Cajero"],
  ["FC Constructora", "URL", "Textura", "Ing. Milton Bal"],
  ["Feltre, S.A.", "Bosques de Pinula", "", ""],
  ["Fondes, S.A.", "Senseti 10", "Tablayeso y acabados", "Ing. Mario Jon"],
  ["Grupo Cuadra", "AVIA", "Textura y tablayeso", "Ing. Mario Soza"],
  ["Grupo Macro", "Atom 4", "Textura", "Arq. Javier Antuche"],
  ["Inverprop, S.A.", "Bosques de Jalapa", "Tablayeso, textura y pintura", "Ing. Mishel Fuentes"],
  ["Ladmark", "Shift Cayalá", "Textura", "Ing. Federico Shell"],
  ["Parqueos Verticales, S.A.", "Endora", "Tablayeso, acabados y textura", "Ing. Juan Antonio Escobedo"],
  ["Qualicons, S.A.", "Avita y Bodegas Villa Nueva", "Textura y tablayeso", "Ing. Francisco Estrada"],
  ["Rise, S.A.", "Cenizario La Villa y Azores", "Tablayeso", "Ing. Salmai Sánchez"],
  ["Spectrum", "Reserva 5", "Tablayeso y pintura", "Ing. Sergio Aroche"],
  ["STI", "Natu", "Tablayeso y textura", "Ing. Julio Olbiols"],
  ["Torre Trece, S.A.", "N-Américas", "Tablayeso", "Ing. Juan Carlos Pineda"],
  ["Viviendas Verticales", "Bona 10", "Tablayeso", "Ing. Juan Escobedo"]
];
