/* ============================================================
   PRECIOS DE LA PLATAFORMA — editar solo este archivo
   y, si cambia el texto visible de respaldo, las páginas
   index.html y planes.html (el HTML ya muestra estos valores
   por si el navegador no carga JavaScript).

   Básico
     amount: precio mensual en dólares de EE. UU.
     firstMonthFree: true si los agentes nuevos tienen el
     primer mes gratis.

   Pro
     amount: null  → se muestra «Contáctanos» / «Contact us»
              79    → se muestra $79/mes (ejemplo; no está
                      decidido; no ponga un número hasta que
                      Andrés lo confirme)
   ============================================================ */

window.TVL_PRICING = {
  currency: "USD",
  statementDescriptor: "TRUEVALUE LIFE APP",
  basic: {
    amount: 35,
    period: "month",
    firstMonthFree: true
  },
  pro: {
    amount: null,
    contactHref: "contacto.html"
  }
};
