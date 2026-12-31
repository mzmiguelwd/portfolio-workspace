---
name: Naticake
order: 1
visual: naticake
summary: 'Una app de gestión de pedidos para un negocio real de galletas en Cali: caja, pantalla de cocina en vivo y métricas de ventas.'
role: 'Product owner y desarrollador principal en un equipo de seis. Levanté los requisitos con la dueña y escribí la mayor parte del código.'
details:
  status: 'La versión 1.0.0 está en línea. La dueña la está probando poco a poco, empezando por los pedidos y las métricas de ventas.'
  technologies: [React, TypeScript, Express, Prisma, PostgreSQL]
  code: https://github.com/mzmiguelwd/naticake-workspace
---

## El problema

La dueña recibía los pedidos por WhatsApp. Al final de cada día contaba las ventas a mano y las pasaba a Excel para saber cuánto había vendido, y de qué.

Le tomaba tiempo todos los días, y comparar un día con otro era difícil.

## Tres decisiones técnicas

### La cocina ve los pedidos en vivo

La cocina necesitaba ver cada pedido nuevo sin recargar la página. Consideré preguntarle al servidor cada pocos segundos, que desperdicia peticiones, y WebSockets, que permite que los dos lados envíen mensajes.

**Elegí Server-Sent Events.** La información solo viaja del servidor a la pantalla, así que no hacía falta un canal en dos direcciones. Cuando la cocina empieza un pedido, esa es una petición normal.

**Lo que costó.** Si se cae la conexión, la pantalla se pierde los avisos nuevos. Al reconectarse carga la lista completa, porque la base de datos es la única fuente de la verdad. Además, las conexiones viven en la memoria de un solo servidor: con más servidores necesitaría un canal compartido.

### Los datos de prueba viven dentro de producción

Necesitaba mostrar y probar la app real sin alterar las ventas de la clienta. Lo habitual es tener un segundo entorno con su propia base de datos, pero el presupuesto no lo permitía.

**Elegí marcar los datos de prueba.** Todo lo que crea una cuenta de desarrollador se guarda como prueba. Lo decide el servidor según el rol de la cuenta, nunca el navegador, y cada consulta filtra por esa marca. Además, la base de datos rechaza un pedido que no coincida con su cliente.

**Lo que costó.** Cada consulta nueva debe recordar el filtro, o los pedidos de prueba se mezclarían con las ventas reales. Los dos tipos también comparten el mismo contador, así que mis pruebas dejan saltos en los números de pedido de la clienta. Con más presupuesto, usaría un entorno aparte.
