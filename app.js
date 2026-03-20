const API = "http://localhost:3000"; // ajuste se necessário

// ================= USER =================

async function buscarUsuarios() {
  const res = await fetch(`${API}/user`);
  const users = await res.json();

  const lista = document.getElementById("listaUsuarios");
  lista.innerHTML = "";

  users.forEach(user => {
    const li = document.createElement("li");
    li.innerText = `${user.id} - ${user.nome} (${user.email})`;
    lista.appendChild(li);
  });
}

async function criarUsuario() {
  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  await fetch(`${API}/user`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, email, password})
  });

  alert("Usuário criado!");
  buscarUsuarios();
}

// ================= REVIEWS =================

async function buscarReviews() {
  const res = await fetch(`${API}/review`);
  const reviews = await res.json();

  const lista = document.getElementById("listaReviews");
  lista.innerHTML = "";

  reviews.forEach(r => {
    const li = document.createElement("li");
    li.innerText = `Nota: ${r.rating} - ${r.comment} (User: ${r.user_id}, Movie: ${r.movie_id})`;
    lista.appendChild(li);
  });
}

async function criarReview() {
  const rating = document.getElementById("rating").value;
  const comment = document.getElementById("comment").value;
  const user_id = document.getElementById("user_id").value;
  const movie_id = document.getElementById("movie_id").value;

  await fetch(`${API}/review`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      rating: Number(rating),
      comment,
      user_id: Number(user_id),
      movie_id: Number(movie_id)
    })
  });

  alert("Review criada!");
  buscarReviews();
}