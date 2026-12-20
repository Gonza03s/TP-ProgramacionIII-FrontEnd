# FarmaVida Autoservicio (Frontend)

Aplicación web de autoservicio para farmacia orientada a una experiencia simple, rápida y responsive. Forma parte de un proyecto con arquitectura cliente-servidor, consumiendo una API backend para la gestión de productos y registro de ventas.

![Pantalla de ingreso de FarmaVida Autoservicio](https://github.com/user-attachments/assets/1dbeabbd-6b5f-46a9-b165-9af6e4f052e6)

## Funcionalidades principales

- **Ingreso / Inicio de sesión :** formulario de bienvenida con layout responsive para identificar al usuario antes de comprar.
- **Catálogo de productos:** listado visual de productos con diseño limpio, precios formateados y agregado rápido al carrito.
- **Carrito de compras:** vista asimétrica con tarjetas de ítems, modificación de cantidades, cálculo de subtotales y total, y modal de confirmación antes de eliminar productos.
- **Ticket PDF y exportación:** generación de comprobante en PDF con **jsPDF** y exportación de la compra a **Excel** con **ExcelJS**.
- **Registro de venta en backend:** envío asíncrono (`fetch`) de la venta con fecha local (`America/Argentina/Buenos_Aires`), detalle de productos y monto total, seguido de aviso visual, limpieza de almacenamiento local y redirección al inicio.

## Tecnologías utilizadas

- **HTML5 & CSS3:** layout con Flexbox y CSS Grid, diseño responsive y paleta de marca en tonos verdes.
- **JavaScript (ES6+):** manipulación del DOM, `async/await`, `fetch`, `localStorage` / `sessionStorage` y modales reutilizables.
- **Librerías:** `jsPDF` (generación de tickets en PDF) y `ExcelJS` (exportación a Excel).

## Estructura del proyecto

```text
tpi-front/
├── assets/
│   ├── fonts/
│   └── img/
├── css/
│   └── styless.css
├── js/
│   ├── carrito.js
│   ├── index.js
│   └── productos.js
├── pages/
│   ├── carrito.html
│   └── productos.html
├── favicon.ico
└── index.html
```
