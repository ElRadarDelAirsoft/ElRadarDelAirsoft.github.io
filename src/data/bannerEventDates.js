// Fecha del evento de cada cartel del banner (ver src/data/bannerImages.js),
// para ordenar el carrusel del más próximo al más lejano. Se actualiza a mano
// cada vez que se sube o cambia un cartel; los que no tengan fecha registrada
// quedan al final.
//
// Separado de bannerImages.js para que scripts/prerender.mjs (Node plano,
// sin Vite) pueda importar las fechas sin tocar import.meta.glob, que solo
// existe dentro del build de Vite.
export const eventDates = {
  'aHR0cHM6Ly9hcHAuYXJlbmFhaXJzb2Z0cGVydS5jb20': '2026-12-20', // Ope Rescue Santa, Arena Airsoft, Callao (9am-1pm)
  '+51 943 446 795': '2026-12-20', // Navideña CQB Lab, Punta Hermosa (9am)
  '+51 995 292 571': '2026-12-20', // Combat Zone Airsoft navideño, Akito Airsoft, La Estrella (9am)
  '+51 994 016 209': '2026-12-20', // La Cuenca Maldita Airsoft Battle, BB Manda y Rambo Perú, Chaclacayo (9am)
  '+51 913 259 530': '2027-03-20', // La Secta, Battle Park Perú, Pampas (20 y 21 mar 2027)
}
