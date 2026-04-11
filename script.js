document.addEventListener("DOMContentLoaded", () => {

  const projetos = [
    {
      nome: "Loja Virtual",
      descricao: "Plataforma de comércio eletrônico com gerenciamento de produtos e pedidos.",
      link: "#"
    },
    {
      nome: "Projeto de Site Pessoal",
      descricao: "Página informativa para apresentação pessoal.",
      link: "#"
    },
    {
      nome: "Aplicativo de Tarefas",
      descricao: "Gerenciamento de tarefas e produtividade.",
      link: "#"
    }
  ];

  const lista = document.getElementById("lista-projetos");

  projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <h3>${projeto.nome}</h3>
      <p>${projeto.descricao}</p>
      <a href="${projeto.link}" target="_blank">Ver projeto</a>
    `;

    lista.appendChild(card);
  });

});