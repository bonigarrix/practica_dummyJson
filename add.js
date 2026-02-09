const guardarProducto = () => {
  const titulo = document.getElementById("titulo").value.trim();
  const precio = parseFloat(document.getElementById("precio").value);
  const categoria = document.getElementById("categoria").value;
  const descripcion = document.getElementById("descripcion").value.trim();
  const msg = document.getElementById("mensaje-exito");

  if (!titulo || Number.isNaN(precio) || !descripcion) {
    alert("Completa los campos obligatorios");
    return;
  }

  const producto = {
    title: titulo,
    price: precio,
    category: categoria,
    description: descripcion,
    thumbnail: `https://dummyjson.com/image/400x200/008080/ffffff?text=${encodeURIComponent(titulo)}`
  };

  fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(producto)
  })
    .then(r => r.json())
    .then(data => {
      msg.style.display = "block";
      msg.textContent = `Producto agregado (simulación). ID: ${data.id}`;
      setTimeout(() => window.location.href = "index.html", 1500);
    })
    .catch(err => {
      console.error(err);
      alert("Error al guardar producto");
    });
};

window.guardarProducto = guardarProducto;
