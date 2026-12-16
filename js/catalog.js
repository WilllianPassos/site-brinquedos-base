/* Catálogo demonstrativo. Troque títulos, descrições e ícones pelos brinquedos reais. */
const toys = [
  { name: "Cama elástica", category: "Diversão e movimento", description: "Uma atração clássica para animar a comemoração.", icon: "🤸", colors: ["#ffe17a", "#ff9b42"] },
  { name: "Tobogã inflável", category: "Aventura", description: "Mais emoção e brincadeira para o evento.", icon: "🛝", colors: ["#8ee2e9", "#368fc0"] },
  { name: "Piscina de bolinhas", category: "Pequenos exploradores", description: "Um espaço colorido para brincar e imaginar.", icon: "🔵", colors: ["#ffc1d8", "#a58be8"] },
  { name: "Castelo inflável", category: "Pular e brincar", description: "Um cantinho especial para gastar energia.", icon: "🏰", colors: ["#ffc96c", "#ee7b59"] },
  { name: "Jogos recreativos", category: "Desafios divertidos", description: "Atividades para compartilhar e competir de forma saudável.", icon: "🎯", colors: ["#a8e3a0", "#4caa75"] },
  { name: "Estrutura para festa", category: "Complementos", description: "Consulte opções adicionais para compor seu evento.", icon: "🎪", colors: ["#ffe29a", "#e9a7c2"] }
];

export function renderCatalog(target) {
  if (!target) return;
  const fragment = document.createDocumentFragment();

  toys.forEach((toy) => {
    const article = document.createElement("article");
    article.className = "toy-card reveal";
    article.innerHTML = `
      <div class="toy-card__art" style="--toy-a:${toy.colors[0]};--toy-b:${toy.colors[1]}" aria-hidden="true">${toy.icon}</div>
      <div class="toy-card__body">
        <p class="eyebrow eyebrow--dark">${toy.category}</p>
        <h3>${toy.name}</h3>
        <p>${toy.description}</p>
        <a class="toy-card__link" href="#contato" data-toy="${toy.name}">Consultar este item →</a>
      </div>`;
    fragment.append(article);
  });

  target.replaceChildren(fragment);
}
