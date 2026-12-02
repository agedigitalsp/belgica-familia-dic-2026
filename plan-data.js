// PLANNING PENDIENTE: este archivo se genera a partir de los votos (ver README.txt).
// Mientras "generated" sea false, plan.html y el botón de index.html muestran «Aún no generado».
//
// Estructura esperada cuando se genere:
// window.PLAN_DATA = {
//   generated: true,
//   updated: "2026-12-03T12:00:00+01:00",      // fecha de generación (ISO)
//   votes: 7,                                   // nº de personas que votaron
//   days: [
//     { key: "jue", title: "Jueves 3 · Bruselas", from: "17:30", blocks: [
//       { time: "17:30", title: "…", place: "…", desc: "Texto corto", map: "https://www.google.com/maps/…", link: "https://…", confirm: false }
//     ]},
//     { key: "vie", title: "Viernes 4 · Brujas", blocks: [] },
//     { key: "sab", title: "Sábado 5 · Gante o Bruselas", blocks: [] },
//     { key: "dom", title: "Domingo 6 · Desayuno ligero", blocks: [] }
//   ]
// };
// "confirm": true marca el bloque como «por confirmar». Sin nombres de personas.
window.PLAN_DATA = { generated: false, days: [] };
