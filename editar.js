const getId = () => new URLSearchParams(window.location.search).get("id");

document.addEventListener("DOMContentLoaded", () => {
  const id = getId();
  const info = document.getElementById("info-edit");

  if (!id) {
    info.textContent = "No llegó el ID. Entra como: editar.html?id=1";
    return;
  }

  fetch(`https://dummyjson.com/products/${id}`)
    .then(r => r.json())
    .then(p => {
      info.textContent = `Editando: ${p.title}`;
      document.getElementById("titulo-edit").value = p.title || "";
      document.getElementById("precio-edit").value = p.price || 0;
      document.getElementById("descripcion-edit").value = p.description || "";
      document.getElementById("categoria-edit").value = p.category || "smartphone";
    })
    .catch(err => {
      console.error(err);
      info.textContent = "Error al cargar producto.";
    });
});

const actualizarProducto = () => {
  const id = getId();
  const titulo = document.getElementById("titulo-edit").value.trim();
  const precio = parseFloat(document.getElementById("precio-edit").value);
  const descripcion = document.getElementById("descripcion-edit").value.trim();
  const categoria = document.getElementById("categoria-edit").value;

  const div = document.getElementById("mensaje-exito");

  if (!id) return alert("No llegó el ID.");
  if (!titulo || Number.isNaN(precio) || !descripcion) return alert("Completa los campos.");

  fetch(`https://dummyjson.com/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: titulo, price: precio, description: descripcion, category: categoria })
  })
    .then(r => r.json())
    .then(data => {
      div.style.display = "block";
      div.innerHTML = `
        <strong>¡Actualizado !</strong><br>
        ${data.title} - $${data.price}
      `;
      setTimeout(() => window.location.href = "index.html", 1200);
    })
    .catch(err => {
      console.error(err);
      alert("Error al actualizar.");
    });
};

window.actualizarProducto = actualizarProducto;
