const urlApi = "https://dummyjson.com/products";
let productosActuales = [];

const getEl = (id) => document.getElementById(id);

const dummyImg = (size, text) => {
  const safeText = encodeURIComponent(text || "Producto");
  return `https://dummyjson.com/image/${size}x${size}/ffffff/000000?text=${safeText}`;
};

const getProductImg = (producto) => {
  const real =
    producto?.thumbnail ||
    (Array.isArray(producto?.images) ? producto.images[0] : "");
  return real && real.trim() !== "" ? real : dummyImg(300, producto?.title || "Producto");
};

const cargarCategorias = () => {
  const select = getEl("select-category");
  if (!select) return;

  fetch("https://dummyjson.com/products/category-list")
    .then((r) => r.json())
    .then((categorias) => {
      categorias.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        select.appendChild(opt);
      });
    })
    .catch(console.error);
};

const cargarProductos = (url = urlApi) => {
  const info = getEl("info");
  if (info) info.textContent = "Cargando productos...";

  fetch(url)
    .then((r) => r.json())
    .then((data) => {
      productosActuales = data.products || [];
      pintarProductos(productosActuales);
    })
    .catch((err) => {
      console.error(err);
      if (info) info.textContent = "Error al cargar productos.";
    });
};

const eliminarProducto = (id) => {
  if (!confirm(`¿Seguro que deseas eliminar el producto #${id}?`)) return;

  fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" })
    .then((r) => r.json())
    .then(() => {
      alert("Producto eliminado (simulación DummyJSON)");
      productosActuales = productosActuales.filter((p) => p.id !== id);
      pintarProductos(productosActuales);
    })
    .catch(console.error);
};

const pintarProductos = (productos) => {
  const contenedor = getEl("contenedor-productos");
  const info = getEl("info");
  if (!contenedor) return;

  contenedor.innerHTML = "";
  if (info) info.textContent = `Mostrando ${productos.length} producto(s).`;

  productos.forEach((producto) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "practice-card";

    tarjeta.innerHTML = `
      <div class="img-box">
        <img src="${getProductImg(producto)}" alt="${producto.title}">
      </div>

      <div class="card-details">
        <h3 class="practice-title">${producto.title}</h3>
        <p class="card-description">Marca: <strong>${producto.brand || "Sin marca"}</strong></p>

        <div class="rating-line">
          Rating: <span class="rating-value">${Number(producto.rating).toFixed(2)}</span>
          <span class="rating-star">★</span>
        </div>

        <div class="card-row">
          <span class="badge">${producto.category}</span>
          <p class="card-price">$${producto.price}</p>
        </div>

        <div class="acciones-card">
          <button class="btn-mini btn-edit" type="button">Editar</button>
          <button class="btn-mini btn-del" type="button">Eliminar</button>
        </div>
      </div>
    `;

    // ir al detalle al hacer click en la tarjeta
    tarjeta.addEventListener("click", () => {
      window.location.href = `producto.html?id=${producto.id}`;
    });

    // editar (evita que se vaya al detalle)
    tarjeta.querySelector(".btn-edit").addEventListener("click", (e) => {
      e.stopPropagation();
      window.location.href = `editar.html?id=${producto.id}`;
    });

    // eliminar (evita que se vaya al detalle)
    tarjeta.querySelector(".btn-del").addEventListener("click", (e) => {
      e.stopPropagation();
      eliminarProducto(producto.id);
    });

    contenedor.appendChild(tarjeta);
  });
};

const buscarProductos = () => {
  const input = getEl("inputBuscar");
  const q = (input?.value || "").trim();
  const info = getEl("info");

  if (!q) return cargarProductos(urlApi);
  if (info) info.textContent = `Buscando "${q}"...`;

  fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`)
    .then((r) => r.json())
    .then((data) => {
      productosActuales = data.products || [];
      pintarProductos(productosActuales);
    })
    .catch(console.error);
};

const ordenarYFiltrar = () => {
  const orden = getEl("select-orden")?.value || "default";
  const categoria = getEl("select-category")?.value || "";
  const q = (getEl("inputBuscar")?.value || "").trim();

  let base = "";

  if (q) base = `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}&`;
  else if (categoria) base = `https://dummyjson.com/products/category/${encodeURIComponent(categoria)}?`;
  else base = `https://dummyjson.com/products?`;

  switch (orden) {
    case "price-desc": base += "sortBy=price&order=desc"; break;
    case "price-asc": base += "sortBy=price&order=asc"; break;
    case "title-asc": base += "sortBy=title&order=asc"; break;
    case "title-desc": base += "sortBy=title&order=desc"; break;
    default: base = base.replace(/[&?]$/, ""); break;
  }

  cargarProductos(base);
};

const filtraCategoria = () => ordenarYFiltrar();

document.addEventListener("DOMContentLoaded", () => {
  cargarCategorias();
  cargarProductos(urlApi);

  const btnBuscar = getEl("btnBuscar");
  const inputBuscar = getEl("inputBuscar");

  if (btnBuscar) btnBuscar.addEventListener("click", buscarProductos);
  if (inputBuscar) {
    inputBuscar.addEventListener("keydown", (e) => {
      if (e.key === "Enter") buscarProductos();
    });
  }
});

window.ordenarYFiltrar = ordenarYFiltrar;
window.filtraCategoria = filtraCategoria;
