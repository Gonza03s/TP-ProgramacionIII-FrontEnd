const URL_BASE = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  ? 'http://localhost:25565' 
  : 'https://tp-programacioniii.onrender.com'; 

  // const URL_BASE = "http://localhost:25565";
const cuerpoTabla = document.getElementById("cuerpo-tabla");
const MontoHtml = document.getElementById("montoTotal");

const btnTicket = document.getElementById("btn-ticket");
const btnExcel = document.getElementById("btn-excel");
const btnVaciarCarrito = document.getElementById("btn-vaciar-carrito");

let nombreUsuario = sessionStorage.getItem("nombreUsuario");
let carrito = JSON.parse(localStorage.getItem("carrito")) || []; 

const modal = document.getElementById("modal");
const modalTitulo = document.getElementById("modal-titulo");
const modalMensaje = document.getElementById("modal-mensaje");
const btnModalConfirmar = document.getElementById("modal-confirmar");
const btnModalCancelar = document.getElementById("modal-cancelar");
let timeoutModal;
let timeoutCierre;


const cerrarModal = (alTerminar) => {
    
    clearTimeout(timeoutModal);
    clearTimeout(timeoutCierre);

    if (!modal || modal.hidden) {
        alTerminar?.();
        return;
    }

    modal.classList.add("is-closing");

    timeoutCierre = setTimeout(() => {
        modal.classList.remove("is-closing");
        modal.hidden = true;
        alTerminar?.();
    }, 180);
};

const abrirModalBase = (titulo, mensaje) => {
    clearTimeout(timeoutModal);
    clearTimeout(timeoutCierre);

    modal.classList.remove("is-closing");
    modalTitulo.textContent = titulo;
    modalMensaje.textContent = mensaje;
    modal.hidden = false;
};

const mostrarAviso = (titulo, mensaje, ms = 1300) => {
    abrirModalBase(titulo, mensaje);

    btnModalConfirmar.hidden = true;
    btnModalCancelar.hidden = true;

    timeoutModal = setTimeout(() => {
        cerrarModal();
    }, ms);
};

const confirmarModal = ( titulo, mensaje, callback, textoConfirmar = "Aceptar", textoCancelar = "Cancelar") => {

    abrirModalBase(titulo, mensaje);

    btnModalConfirmar.textContent = textoConfirmar;
    btnModalCancelar.textContent = textoCancelar;
    btnModalConfirmar.hidden = false;
    btnModalCancelar.hidden = false;

    btnModalConfirmar.onclick = () => {
        cerrarModal(() => {
            callback?.();
        });
    };

    btnModalCancelar.onclick = () => {
        cerrarModal();
    };
};



const renderizarCarrito = () => {
    
  let total = 0;
  let subtotal = 0;
  let html = "";

  if (carrito.length === 0) {
    return mostrarMensaje("No hay productos en el carrito.");
  }

  carrito.forEach((prod) => {
    subtotal = prod.cantidad * prod.price;
    total += subtotal;

    const unitarioFmt = Number(prod.price).toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const subtotalFmt = Number(subtotal).toLocaleString("es-AR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    html += `
    <article class="carrito-item-card">
        <div class="carrito-item-img">
            <img src="${prod.image}" alt="${prod.name}">
        </div>

        <div class="carrito-item-info">
            <h4>${prod.name}</h4>
            <p class="carrito-item-unit">Unitario: $${unitarioFmt}</p>
        </div>

        <div class="carrito-item-actions">
        <div class="carrito-item-controls">
            <label for="cant-${prod.id}">Cant.</label>
            <input
            id="cant-${prod.id}"
            data-id="${prod.id}"
            type="number"
            class="input-cantidad"
            value="${prod.cantidad}"
            min="1">
        </div>

        <p class="carrito-item-subtotal">$${subtotalFmt}</p>

        <button
            type="button"
            data-id="${prod.id}"
            class="table-btn-eliminar carrito-item-remove"
            aria-label="Eliminar ${prod.name}">Eliminar
        </button>
        </div>
    </article>
    `;
  });

  cuerpoTabla.innerHTML = html;

  const totalFmt = Number(total).toLocaleString("es-AR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  MontoHtml.innerHTML = `<p>$${totalFmt}</p>`;

  const btnEliminar = document.querySelectorAll(".table-btn-eliminar");
  btnEliminar.forEach((btn) =>
    btn.addEventListener("click", (e) => confirmarModal("Eliminar",`Desea eliminar el producto?`, ()=> eliminarProducto(e)))
  );

  const inputsCantidad = document.querySelectorAll(".input-cantidad");
  inputsCantidad.forEach((input) =>
    input.addEventListener("change", (e) => cambiarCantidad(e))
  );
};


const mostrarMensaje = (mensaje) => {
  cuerpoTabla.innerHTML = `<p class="mensaje-vacio">${mensaje}</p>`;
  MontoHtml.innerHTML = `<p>$0,00</p>`;
};


const cambiarCantidad=(event)=>{

    const idProd = Number(event.target.getAttribute("data-id"));
    const nuevaCantidad = Number(event.target.value);

    if(nuevaCantidad < 1 || Number.isNaN(nuevaCantidad)){
        alert("La cantidad no puede ser inferior a 1")
        renderizarCarrito();
        return;
    }

    const productoEncontrado = carrito.find(prod => prod.id === idProd);

    if(productoEncontrado){
        productoEncontrado.cantidad = nuevaCantidad;
        guardarEnStorage("carrito", carrito);
        renderizarCarrito();
    }

    //obtener cantidad actual
    //validar nuevacantidad <1 o nan
    //encontrar producto, y asignarle la nueva cantidad(al objt)
    //guardar en storage, y renderizar
}

const eliminarProducto = (event) =>{

    const idProd = Number(event.target.getAttribute("data-id"));

    console.log("antes carrito",carrito);

    carrito = carrito.filter(prod => prod.id !== idProd); // al no ser diferentes no guarda el prodx

    console.log("despues carrito",carrito);
    guardarEnStorage("carrito",carrito)
    renderizarCarrito();

    //proposito funcion
    // tomar el id, mediante filter sacar el prod, guardar en storage y actualizar vista
}


const guardarEnStorage=(nombre,valor)=>{
    localStorage.setItem(nombre, JSON.stringify(valor));
}


const registrarBotones=()=>{

    btnTicket.addEventListener("click", () => confirmarModal("Imprimir Ticket","¿Desea imprimir la factura?", imprimirTicket ) );
    btnExcel.addEventListener("click", () => confirmarModal("Exportar a Excel","¿Desea exportar la lista de productos a Excel?", exportarExcel ));
    btnVaciarCarrito.addEventListener("click", solicitarVaciarCarrito)
}

const solicitarVaciarCarrito = () => {

    if(carrito.length === 0){
        mostrarAviso("Carrito vacío", "No hay productos para eliminar",2000);
        return;
    }

    confirmarModal("Vaciar Carrito","¿Desea eliminar todos los productos del carrito?", vaciarCarrito);
}

const vaciarCarrito = () => {
    //vaciar en memoria, refrescar storage y vista
    carrito.length = 0;
    guardarEnStorage("carrito",carrito);
    renderizarCarrito();
    mostrarAviso("Carrito vaciado", "Se eliminaron todos los productos del carrito",2000);
}


const exportarExcel = () => {
  window.location.href = `${URL_BASE}/export/products`;
};

const imprimirTicket=()=>{

    const idProducts = []; //arr para registrar el producto hizo la venta/secompro

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.text("Ticket de compra: ",20,y); //titulo ticket

    y += 20;

    doc.setFontSize(14);

    carrito.forEach(prod =>{
        idProducts.push(prod.id) //para crear la venta
        doc.text(`${prod.name} - ${prod.price}`, 20, y);
        y += 10;
    })

    const precioTotal = carrito.reduce((acumulador, producto) => acumulador + (Number(producto.price) * Number(producto.cantidad || 1)),0);

    y += 10 //separar producto del total

    doc.text(`TOTAL: $${precioTotal}`, 20, y);
    const fecha = new Date();
    const nombreTicket = `${nombreUsuario}_${fecha.toISOString()}`;

    doc.save(`ticket-${nombreTicket}.pdf`);
    
    //registrar una venta
    registrarVenta(precioTotal, idProducts);
}

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


const registrarVenta = async (precioTotal, idProductos)=>{

    try {

        // tabla (sales) necesitara nombreUsuario, precioTotal y fecha
        const fecha = new Date();

        // El ISOString trae la hora de UTC, tenemos que pasarla a hora Argentina
        const fechaArgentinaISO = new Intl.DateTimeFormat("sv-SE", {
            timeZone: "America/Argentina/Buenos_Aires",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23"
        }).format(fecha);
        
        // correcion formato de fecha que acepte mysql
        const fechaFormato = fechaArgentinaISO.slice(0, 19);

        const data ={
            date: fechaFormato,
            total_price: precioTotal,
            user_name: nombreUsuario,
            products: idProductos //arr contiene ids de los prods
        }

        console.log(data);

        const response = await fetch(`${URL_BASE}/api/sales`,{
            method:"POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if(response.ok){
            const duracionAviso = 6000;
            
            console.log("datos enviados: ", result.message);

            //una vez concretada la venta es redirige al login, destruyendo la session del user
            sessionStorage.removeItem("nombreUsuario");
            localStorage.removeItem("carrito");
            
            mostrarAviso("Venta Registrada",`${result.message} Registrada exitosamente`,duracionAviso);
            
            await esperar(duracionAviso);
            window.location.href = "../index.html";

        }
        else{
            console.log("Error en la venta: ", result.message);
            mostrarAviso("Error en la venta",`${result.message}`);
        }
        
    } catch (error) {
        console.log("Error al mandarle datos al back", error);
        mostrarAviso("error en el envio de la solicitud",`error`);
    }

}


const init=()=>{
    renderizarCarrito();
    registrarBotones();
}


init();