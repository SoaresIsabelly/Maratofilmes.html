const filmes = {
  acao: [
    {
      nome: "John Wick",
      imagem: "https://image.tmdb.org/t/p/w500/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
      trailer: "https://www.youtube.com/watch?v=2AUmvWm5ZDQ"
    },
    {
      nome: "Mad Max: Estrada da Fúria",
      imagem: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
      trailer: "https://www.youtube.com/watch?v=hEJnMQG9ev8"
    }
  ],
  comedia: [
    {
      nome: "As Branquelas",
      imagem: "https://image.tmdb.org/t/p/w500/8hP9D40gEJXvGzY3rjG6zqk6s4E.jpg",
      trailer: "https://www.youtube.com/watch?v=aeVkbNka9HM"
    },
    {
      nome: "Superbad",
      imagem: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
      trailer: "https://www.youtube.com/watch?v=MNpoTxeydiY"
    }
  ],
  drama: [
    {
      nome: "Forrest Gump",
      imagem: "https://image.tmdb.org/t/p/w500/saHP97rTPS5eLmrLQEcANmKrsFl.jpg",
      trailer: "https://www.youtube.com/watch?v=bLvqoHBptjg"
    },
    {
      nome: "A Procura da Felicidade",
      imagem: "https://image.tmdb.org/t/p/w500/6bCplVkhowCjTHXWv49UjRPn0eK.jpg",
      trailer: "https://www.youtube.com/watch?v=DMOBlEcRuw8"
    }
  ]
};


function escolherFilme() {
  const genero = document.getElementById("genero").value;
  const lista = filmes[genero];
  const escolhido = lista[Math.floor(Math.random() * lista.length)];

  document.getElementById("resultado").innerHTML = `
    <h3>${escolhido.nome}</h3>
    <img src="${escolhido.imagem}" alt="Capa de ${escolhido.nome}">
    <a href="${escolhido.trailer}" target="_blank">
      <button style="margin-top:10px;">▶️ Ver Trailer</button>
    </a>
  `;
}

















