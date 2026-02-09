
// UTILIDAD: ?id=
const getParam = (name) => new URLSearchParams(window.location.search).get(name);

// Imagen real si existe, si no placeholder
const getProductImg = (p) => {
  const real = p?.thumbnail || (Array.isArray(p?.images) ? p.images[0] : "");
  return real && real.trim() !== ""
    ? real
    : `https://dummyjson.com/image/900x500/ffffff/000000?text=${encodeURIComponent(p?.title || "Producto")}`;
};

// Convertir likes a 1..5 estrellas
const likesToStars = (likes) => {
  const n = Number(likes);
  if (!Number.isFinite(n)) return 3;
  return Math.min(5, Math.max(1, Math.round(n / 2)));
};

const renderReview = (c) => {
  const nombre = c?.user?.fullName || c?.user?.username || "Usuario";
  const estrellas = likesToStars(c?.likes);
  const cuerpo = c?.body || "";
  const fecha = new Date().toLocaleDateString();

  return `
    <div class="review">
      <div class="review-top">
        <div class="review-name">${nombre}</div>
        <div class="review-rating">
          <span>${estrellas}</span>
          <span class="review-star">★</span>
        </div>
      </div>
      <div class="review-body">"${cuerpo}"</div>
      <div class="review-date">${fecha}</div>
    </div>
  `;
};

const cargarDetalleProducto = () => {
  const id = getParam("id");

  const contDetalle = document.getElementById("detalle-producto");
  const contComentarios = document.getElementById("contenedor-comentarios");

  if (!contDetalle || !contComentarios) return;

  if (!id) {
    contDetalle.innerHTML = <p class="info">No llegó el ID. Entra como: Productos.html?id=1</p>;
    contComentarios.innerHTML = "";
    return;
  }


  // 1) CARGAR PRODUCTO

  fetch(`https://dummyjson.com/products/${id}`)
    .then((res) => res.json())
    .then((p) => {
      const imgUrl = getProductImg(p);
      const marca = p.brand ? p.brand : "Sin marca";
      const ratingTxt = Number.isFinite(Number(p.rating)) ? Number(p.rating).toFixed(2) : "—";

      // EXACTO: layout como tu imagen (izq imagen, der info)
      contDetalle.innerHTML = `
        <div class="detail-grid">
          <div class="detail-img">
            <img src="${imgUrl}" alt="${p.title}">
          </div>

          <div>
            <h2 class="detail-title">${p.title}</h2>
            <p class="detail-text">${p.description}</p>

            <div class="detail-stats">
              <div class="stat">
                <span>Precio</span>
                <strong>$${p.price}</strong>
              </div>

              <div class="stat">
                <span>Categoría</span>
                <strong>${p.category}</strong>
              </div>

              <div class="stat">
                <span>Marca</span>
                <strong>${marca}</strong>
              </div>

              <div class="stat">
                <span>Rating</span>
                <strong>${ratingTxt} <span class="rating-star">★</span></strong>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .catch((err) => {
      console.error("Error producto:", err);
      contDetalle.innerHTML = <p class="info">Error al cargar el producto.</p>;
    });

  // 2) CARGAR COMENTARIOS
  
  contComentarios.innerHTML = <p class="info">Cargando comentarios...</p>;

  fetch("https://dummyjson.com/comments")
    .then((res) => res.json())
    .then((data) => {
      const comments = Array.isArray(data?.comments) ? data.comments : [];

      if (!comments.length) {
        contComentarios.innerHTML = <p class="info">Sin comentarios.</p>;
        return;
      }

      const per = 3;
      const pid = Number(id);
      const start = Number.isFinite(pid) ? ((pid - 1) * per) % comments.length : 0;

      const lista = [];
      for (let i = 0; i < Math.min(per, comments.length); i++) {
        lista.push(comments[(start + i) % comments.length]);
      }

      contComentarios.innerHTML = lista.map(renderReview).join("");
    })
    .catch((err) => {
      console.error("Error comentarios:", err);
      contComentarios.innerHTML = <p class="info">Error al cargar comentarios.</p>;
    });
};

document.addEventListener("DOMContentLoaded", cargarDetalleProducto);
document.addEventListener("DOMContentLoaded", cargarDetalle);