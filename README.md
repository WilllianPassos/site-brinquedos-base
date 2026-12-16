# Site demonstrativo — locação de brinquedos

Base inicial autoral para um site de locação de brinquedos para festas. Não contém marca, contatos, textos comerciais ou imagens da empresa usada como referência.

## Estrutura

- `index.html`: conteúdo e estrutura semântica da página.
- `css/`: reset, tokens, componentes, animações, estilos e responsividade.
- `js/`: inicialização, scroll reveal, parallax, catálogo demonstrativo e formulário.
- `assets/backgrounds/`: imagens de referência fornecidas pelo usuário, usadas como fundos provisórios.

## Como executar localmente

Como os scripts usam módulos ES (`type="module"`), execute o site por um servidor local. Na pasta do projeto, por exemplo:

```bash
python -m http.server 8000
```

Depois abra `http://localhost:8000`.

Também pode usar a extensão Live Server do VS Code.

## Antes de publicar

1. Substitua `SEU MUNDO` pelo nome e identidade visual definitivos.
2. Troque os itens demonstrativos do catálogo pelos brinquedos reais.
3. Substitua as imagens provisórias em `assets/backgrounds/` por artes finais licenciadas ou criadas para o projeto.
4. Crie o formulário na sua conta Formcarry e substitua `COLOQUE_SEU_ENDPOINT` no `action` do formulário.
5. Configure política de privacidade, contato oficial e informações de atendimento.
6. Publique somente com HTTPS.

## Segurança e privacidade

- Não há checkout, pagamento ou coleta de dados financeiros.
- O formulário coleta apenas dados necessários para responder ao pedido de orçamento.
- Há validação HTML, limite de tamanho dos campos e campo honeypot `_gotcha`.
- Não há chaves secretas no JavaScript.
- O endpoint público do Formcarry não é um segredo; a proteção contra abuso deve ser configurada também no painel do serviço.
- Configure CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy` e `Permissions-Policy` no servidor/hospedagem. A política CSP deve permitir o endpoint Formcarry efetivamente utilizado.
- Evite inserir conteúdo do visitante via `innerHTML`; use `textContent` para conteúdo dinâmico não confiável.
- A política de privacidade e o consentimento precisam ser revisados para atender à LGPD.

## Observações técnicas

- `IntersectionObserver` aciona as animações de entrada.
- O parallax usa `requestAnimationFrame`, listener passivo e `transform`.
- `prefers-reduced-motion` reduz animações para quem configurou essa preferência no sistema.
- O catálogo é um conjunto de dados ilustrativos em `js/catalog.js`; atualize-o antes de apresentar o site como catálogo real.
- O site não contém sistema de reserva em tempo real. O formulário apenas envia uma solicitação de orçamento.

========================================================================================================================

## Estrutura

projeto/
│
├── index.html
│
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── style.css
│   ├── animations.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│
├── video/
│   └── locacao.mp4
│
└── assets/
    └── backgrounds/
        ├── parque-referencia.webp
        └── mundo-verde-referencia.webp


