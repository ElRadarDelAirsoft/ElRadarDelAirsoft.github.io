// Datos estructurados de cada cartel del banner (clave = nombre de archivo
// compilado en src/assets/banner/, igual que bannerEventDates.js). Los usa
// scripts/prerender.mjs para generar la página indexable /eventos/ (con
// markup schema.org/Event) y Banner.jsx para el texto alternativo del cartel.
//
// Campos: nombre (evento), organizador, lugar (cancha o sitio), ciudad,
// hora ("HH:MM" en 24 h; "" si el cartel no la indica). La fecha vive en
// bannerEventDates.js. Si un cartel no tiene entrada acá, sigue saliendo en
// el banner pero no aparece en /eventos/.
export const eventInfo = {
  'aHR0cHM6Ly9hcHAuYXJlbmFhaXJzb2Z0cGVydS5jb20': { nombre: 'Ope Rescue Santa', organizador: 'Arena Airsoft', lugar: 'Arena Airsoft', ciudad: 'Callao', hora: '09:00' },
  '+51 943 446 795': { nombre: 'Navideña CQB Lab', organizador: 'CQB Lab', lugar: 'CQB Lab, Punta Hermosa', ciudad: 'Lima', hora: '09:00' },
  '+51 995 292 571': { nombre: 'Combat Zone Airsoft Navideño', organizador: 'Akito Airsoft', lugar: 'La Estrella', ciudad: 'Lima', hora: '09:00' },
  '+51 913 259 530': { nombre: 'La Secta (20 y 21 de marzo)', organizador: 'Battle Park Perú', lugar: 'Pampas (la ciudad fantasma)', ciudad: '', hora: '' },
  '+51 994 016 209': { nombre: 'La Cuenca Maldita Airsoft Battle', organizador: 'BB Manda y Rambo Perú', lugar: 'Chaclacayo', ciudad: 'Lima', hora: '09:00' },
}
