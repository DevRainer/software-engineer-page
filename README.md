# 🚀 Portfolio · Fullstack Developer

Landing page profissional construída com **React + Vite**, CSS moderno e animações de scroll.

---

## ✅ Pré-requisitos

- Node.js **v18+** → https://nodejs.org
- npm (incluído com Node.js)

---

## 🏁 Como rodar

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o servidor de desenvolvimento
npm run dev
# Abre automaticamente em http://localhost:3000

# 3. Build de produção
npm run build

# 4. Pré-visualizar o build
npm run preview
```

---

## 📁 Estrutura de pastas

```
portfolio/
├── index.html              # HTML entry point
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx            # Ponto de entrada React
    ├── App.jsx             # Todos os componentes da página
    └── styles/
        └── global.css      # Design system completo (variáveis, reset, componentes)
```

---

## ✏️ Como personalizar

### 1. Seus dados pessoais
Abra `src/App.jsx` e edite as constantes no topo do arquivo:

```js
// Projetos
const PROJECTS = [
  {
    title: "Nome do Projeto",
    description: "Descrição...",
    tech: ["React", "Node.js"],
    link: "https://github.com/seu-usuario/projeto",
    emoji: "🔐",
    color: "linear-gradient(135deg, #ede9f7, #c8b5f0)",
  },
  // ...
];

// Contato
const CONTACT = [
  { label: "seu@email.com", href: "mailto:seu@email.com", icon: <...> },
  { label: "LinkedIn",      href: "https://linkedin.com/in/seu-perfil", icon: <...> },
  { label: "GitHub",        href: "https://github.com/seu-usuario",     icon: <...> },
];
```

### 2. Seu nome e título
No componente `Hero`, altere diretamente:
```jsx
<h1 className="hero__name">Seu Nome Aqui</h1>
<p className="hero__title">Software Engineer · <span>Fullstack Developer</span></p>
```

### 3. Formação acadêmica
Edite o array `EDUCATION` com sua graduação, pós-graduações e cursos.

### 4. Cores e tema
Todas as cores ficam em `src/styles/global.css`, dentro de `:root {}`:
```css
:root {
  --accent: #6c3fc5;       /* Roxo — cor principal */
  --accent-hover: #5a30a8; /* Tom mais escuro para hover */
  --ink: #0a0a0f;          /* Texto escuro */
  /* ... */
}
```

### 5. Foto de perfil (opcional)
Para adicionar uma foto no Hero, importe-a e coloque no componente:
```jsx
import profilePhoto from "./assets/foto.jpg";

// Dentro de Hero__content:
<img src={profilePhoto} alt="Alex Ferreira" className="hero__photo" />
```

---

## 🎨 Tecnologias usadas

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18 | UI em componentes funcionais |
| Vite | 5 | Bundler rápido com HMR |
| CSS Custom Properties | — | Design system com variáveis |
| IntersectionObserver | — | Animações de scroll nativas |
| Google Fonts | — | Syne (display) + DM Sans (body) |

---

## 🧩 Componentes

| Componente | Descrição |
|------------|-----------|
| `Navbar` | Menu sticky responsivo com hambúrguer mobile |
| `Hero` | Seção principal com nome, badge "disponível", CTA e estatísticas |
| `About` | Bio + cards de formação acadêmica |
| `Skills` | Grid de grupos de tecnologias com tags interativas |
| `Projects` | Cards de projetos com thumb, descrição, tech stack e link |
| `Contact` | Links para email, LinkedIn e GitHub |
| `Footer` | Rodapé simples e profissional |
| `FadeIn` | Wrapper de animação reutilizável (scroll-triggered) |

---

## 📦 Deploy

### Vercel (recomendado)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Faça upload da pasta /dist no painel do Netlify
```

### GitHub Pages
```bash
npm install --save-dev gh-pages

# package.json → scripts:
"deploy": "gh-pages -d dist"

npm run build && npm run deploy
```

---

## 📄 Licença

MIT — use e customize à vontade!
