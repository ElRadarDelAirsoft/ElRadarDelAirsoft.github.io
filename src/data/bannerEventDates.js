// Fecha del evento de cada cartel del banner (ver src/data/bannerImages.js),
// para ordenar el carrusel del más próximo al más lejano. Se actualiza a mano
// cada vez que se sube o cambia un cartel; los que no tengan fecha registrada
// quedan al final.
//
// Separado de bannerImages.js para que scripts/prerender.mjs (Node plano,
// sin Vite) pueda importar las fechas sin tocar import.meta.glob, que solo
// existe dentro del build de Vite.
export const eventDates = {
  'aHR0cHM6Ly9hcHAuYXJlbmFhaXJzb2Z0cGVydS5jb20': '2026-12-13', // Partida Arena Airsoft, Callao (9am-1pm)
  '+51 943 446 795': '2026-12-13', // CQB Punta Hermosa, CQB Lab (sin hora en el cartel)
  '+51 994 016 209': '2026-12-20', // La Cuenca Maldita Airsoft Battle, BB Manda y Rambo Perú, Chaclacayo (9am)
}
