const trabalhos = [
  {
    titulo: "Sistema Web Simples",
    detalhe: "Aplicação com cadastro de usuários"
  },
  {
    titulo: "Site Institucional",
    detalhe: "Página informativa para empresa fictícia"
  },
  {
    titulo: "Layout Adaptável",
    detalhe: "Projeto com design responsivo"
  }
];

const area = document.getElementById("projetos");

trabalhos.forEach(item => {
  const bloco = document.createElement("div");
  bloco.classList.add("item");

  bloco.innerHTML = `
    <h3>${item.titulo}</h3>
    <p>${item.detalhe}</p>
  `;

  area.appendChild(bloco);
});