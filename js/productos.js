
let productosGlobal = [];
const contenedorProductos = document.getElementById("contenedor-productos");
// const URL_BASE = "http://localhost:25565/api/products";

const URL_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:25565/api/products' 
  : 'https://tp-programacioniii.onrender.com/api/products'; 

const carrito = JSON.parse( localStorage.getItem("carrito")) || [];
const btnCarrito = document.querySelector(".nav-action-btn");
const inputBusqueda = document.getElementById("input-busqueda");
const selectPrecio = document.getElementById("ordenarPrecio");
const bienvenidaUser = document.getElementById("bienvenida");
const saludoContainer = document.getElementById("saludo-usuario");
const nombreUsuarioContent = document.getElementById("nombre-usuario-sesion");
const nombreUsuarioStorage = (sessionStorage.getItem("nombreUsuario") || "").trim();

const toastContainer = document.getElementById("toast-container");
let timeoutToast;
let timeoutCierreToast;

const ocultarToastSuave = () => {
  clearTimeout(timeoutToast);
  clearTimeout(timeoutCierreToast);

  const toastActual = toastContainer?.querySelector(".toast-aviso");
  if (!toastActual) return;

  toastActual.classList.add("is-closing");

  timeoutCierreToast = setTimeout(() => {
    toastContainer.innerHTML = "";
  }, 200);
};

const mostrarToast = (titulo, mensaje, ms = 1600) => {
  if (!toastContainer) return;

  clearTimeout(timeoutToast);
  clearTimeout(timeoutCierreToast);

  toastContainer.innerHTML = `
    <div class="toast-aviso" role="status">
      <span class="toast-titulo">${titulo}</span>
      <span class="toast-mensaje">${mensaje}</span>
    </div>
  `;

  timeoutToast = setTimeout(() => {
    ocultarToastSuave();
  }, ms);
};

// mediante localStorage comunicacion de productos y carrito


const validarSesion=()=>{
    let nombreUsuario = sessionStorage.getItem("nombreUsuario");

    if(!nombreUsuario){
        window.location.href = "../index.html";
    }
}

const obtenerProductos = async () => {

    try {

        const response = await fetch(`${URL_BASE}/active`);

        if(!response.ok){
            console.log("Error al obtener datos del back");
            return;
        }

        let data = await response.json();
        productosGlobal = data.payload;

        renderizarProductos(productosGlobal);

    } catch (error) {
        console.log("Error al obtener datos");
    }
    
}

const renderizarProductos = (arrProductos) => {

  if (!arrProductos || arrProductos.length === 0) {
    contenedorProductos.innerHTML = `
      <div class="mensaje-vacio">
        No se encontraron productos con ese criterio.
      </div>
    `;
    return
  }

  let html = "";

  arrProductos.forEach((prod) => {
    const precioFormateado = Number(prod.price).toLocaleString("es-AR");

    html += `
      <article class="card-producto">
        <div class="img-product-container">
          <img class="img-product" src="${prod.image}" alt="${prod.name}">
        </div>

        <div class="card-body">
          <div class="card-text">
            <h4>${prod.name}</h4>
            <p class="card-price">$${precioFormateado}</p>
          </div>

          <div class="btn-container">
            <button type="button" data-id="${prod.id}" class="btn-agregar">
              Agregar al carrito
            </button>
          </div>
        </div>
      </article>
    `;
  });

  contenedorProductos.innerHTML = html;

  const btnAgregar = document.querySelectorAll(".btn-agregar");
  btnAgregar.forEach((btn) =>
    btn.addEventListener("click", (e) => agregarProducto(e))
  );
};

const agregarProducto = (event)=>{

    const idProd = Number(event.target.getAttribute("data-id")); 

    const productoEncontrado = productosGlobal.find(prod => prod.id === idProd);
    const existeProductoEnCarrito = carrito.find(prod => prod.id === idProd );
    
    if(!existeProductoEnCarrito){
        productoEncontrado.cantidad = 1;
        carrito.push(productoEncontrado);
    }
    else{
        existeProductoEnCarrito.cantidad += 1;
    }

    btnCarrito.innerHTML = `Carrito (${carrito.length})`;
    mostrarToast("Producto Agregado",`${productoEncontrado.name} agregado exitosamente`);
    guardarEnStorage("carrito",carrito);
}

const guardarEnStorage=(nombre,valor)=>{
    localStorage.setItem(nombre, JSON.stringify(valor));
}


const capturarEventos = () => {
  inputBusqueda.addEventListener("input", () => renderizarProductos(obtenerProductosVisibles()) );
  selectPrecio.addEventListener("change", () => renderizarProductos(obtenerProductosVisibles()) );
};


const buscarProductoPorNombre = (texto) => {
  
  const textoNormalizado = (texto || "").toLowerCase().trim();

  if(!textoNormalizado){
    return productosGlobal
  }
  
  return productosGlobal.filter(prod => (prod.name || "").toLowerCase().trim().includes(textoNormalizado));
};

const ordenarPorPrecio=(listaProductos,criterio)=>{

  let copiaProductos = [...listaProductos];

  if (criterio === "menor") {
    copiaProductos.sort((a,b) => a.price - b.price);
  }
  else{
    copiaProductos.sort((a,b) => b.price - a.price);
  }

  return copiaProductos;
}

const obtenerProductosVisibles = () =>{
  const productosFiltrados = buscarProductoPorNombre(inputBusqueda.value);

  return ordenarPorPrecio(productosFiltrados, selectPrecio.value);
}

const mostrarSaludoUsuario = () => {

  if (!saludoContainer || !nombreUsuarioContent) return;

  if (!nombreUsuarioStorage) {
    saludoContainer.hidden = true;
    return;
  }

  nombreUsuarioContent.textContent = nombreUsuarioStorage;
  saludoContainer.hidden = false;
};


const init = () =>{

  validarSesion();
  obtenerProductos();
  capturarEventos();
  mostrarSaludoUsuario();

}

init()