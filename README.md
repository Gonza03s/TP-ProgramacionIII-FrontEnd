# FarmaVida Autoservicio (Frontend)

Aplicación web de autoservicio para farmacia orientada a una experiencia simple, rápida y responsive. Forma parte de un proyecto con arquitectura cliente-servidor, consumiendo una API backend del [repositorio principal del proyecto](https://github.com/Gonza03s/TP-ProgramacionIII) para la gestión de productos y registro de ventas.

> El backend está alojado en el plan gratuito de Render (y/o debe encontrarse encendido y disponible): si estuvo inactivo o recién se inicia, la primera petición o carga de datos puede tardar entre 30 y 60 segundos.

<p align="center">
   <img width="830" alt="Pantalla de ingreso de FarmaVida Autoservicio" src="https://github.com/user-attachments/assets/a6da6397-bdcd-4e97-b7da-7fc180e0e2a5" />
</p>


## Funcionalidades principales

- **Ingreso / Inicio de sesión :** formulario de bienvenida con layout responsive para identificar al usuario antes de comprar.
- **Catálogo de productos:** listado visual de productos con diseño limpio, precios formateados y agregado rápido al carrito.
- **Carrito de compras:** vista asimétrica con tarjetas de ítems, modificación de cantidades, cálculo de subtotales y total, y modal de confirmación antes de eliminar productos.
- **Ticket PDF y exportación:** generación de comprobante en PDF con **jsPDF** y exportación de la compra a **Excel** con **ExcelJS**.
- **Registro de venta en backend:** envío asíncrono (`fetch`) de la venta con fecha local (`America/Argentina/Buenos_Aires`), detalle de productos y monto total, seguido de aviso visual, limpieza de almacenamiento local y redirección al inicio.

## Tecnologías utilizadas

<p align="center"><img src="https://img.shields.io/badge/HTML5-11131A?style=for-the-badge&logo=html5&logoColor=E34F26" alt="HTML5">&nbsp;&nbsp;<img src="https://img.shields.io/badge/CSS3-11131A?style=for-the-badge&logo=css3&logoColor=1572B6" alt="CSS3">&nbsp;&nbsp;<img src="https://img.shields.io/badge/JavaScript-11131A?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript">&nbsp;&nbsp;<img src="https://img.shields.io/badge/jsPDF-11131A?style=for-the-badge" alt="jsPDF">&nbsp;&nbsp;<img src="https://img.shields.io/badge/ExcelJS-11131A?style=for-the-badge" alt="ExcelJS"></p>

- **HTML5 & CSS3:** layout con Flexbox y CSS Grid, diseño responsive y paleta de marca en tonos verdes.
- **JavaScript (ES6+):** manipulación del DOM, `async/await`, `fetch`, `localStorage` / `sessionStorage` y modales reutilizables.
- **Librerías:** `jsPDF` (generación de tickets en PDF) y `ExcelJS` (exportación a Excel).

## Despliegue

<p align="center"><a href="https://vercel.com" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Vercel-11131A?style=for-the-badge&logo=vercel&logoColor=ffffff" alt="Vercel"></a></p>

- **Frontend:** [Vercel](https://vercel.com)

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
