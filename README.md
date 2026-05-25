# 🌍 GeoNL — Página de Apresentação do TCC

> **Geração Automatizada de Relatórios e Análises Geoespaciais a partir de Linguagem Natural**

Landing page desenvolvida como atividade avaliativa para a disciplina, utilizando **HTML**, **Bootstrap 5** e **TypeScript**. A página apresenta o projeto de TCC e demonstra na prática os conceitos de grid, navbar, cards, containers (Bootstrap) e tipagem, funções e manipulação de dados (TypeScript).

---

## 🎯 Sobre o projeto de TCC

O TCC investiga como Modelos de Linguagem (LLMs) podem ser combinados com Sistemas de Informação Geográfica (SIG) para permitir que usuários — mesmo sem conhecimento técnico — gerem mapas, gráficos e relatórios geoespaciais apenas descrevendo o que precisam em **português corrente**.

Exemplo de consulta:
> *"Mostre o desmatamento em Altamira nos últimos 5 anos"*

A plataforma interpreta a pergunta, consulta fontes oficiais (INPE, IBGE, MapBiomas), gera o mapa e devolve um **relatório completo em PDF**.

---

## 📂 Estrutura do projeto

```
tcc-landing-page/
├── index.html              # Página principal
├── styles.css              # Estilos personalizados
├── tsconfig.json           # Configuração do TypeScript
├── package.json            # Dependências e scripts
├── assets/
│   └── hero-illustration.svg
├── src/
│   └── main.ts             # Código-fonte TypeScript
└── dist/
    └── main.js             # JavaScript compilado
```

---

## ▶️ Como rodar localmente

### 1. Apenas visualizar a página

Basta abrir o arquivo `index.html` no navegador (ou usar a extensão **Live Server** no VS Code).
O JavaScript já vem compilado em `dist/main.js`, então **não é obrigatório instalar nada**.

### 2. Recompilar o TypeScript (caso modifique `src/main.ts`)

```bash
# Instalar dependências (apenas TypeScript)
npm install

# Compilar uma vez
npm run build

# Ou compilar em modo watch (recompila ao salvar)
npm run watch
```

---

## 🧩 Como os requisitos da atividade foram atendidos

### 🔹 Layout com Bootstrap

| Requisito | Onde está no código |
|-----------|---------------------|
| **Navbar com 3+ seções** | `<nav id="mainNavbar">` — possui 4 seções: Sobre, Funcionalidades, Tecnologias, Calculadora |
| **Seção de apresentação** | `<header id="home">` — contém título, subtítulo, descrição e ilustração SVG |
| **Seção de cards (grid)** | `<section id="funcionalidades">` — 6 cards usando `row` + `col-md-6 col-lg-4` |
| **Cards de funcionalidades** | Consultas em PT, Mapas Interativos, Relatórios PDF, Integração com APIs, Dashboard, Pipeline Validado |
| **Cards de tecnologias** | `<section id="tecnologias">` — Python/FastAPI, PostGIS/Leaflet, LLMs/LangChain, Bootstrap/TS |
| **Cards de benefícios** | `<section id="beneficios">` — Democratização, Agilidade, Aplicação Amazônica |
| **Footer 100% largura** | `<footer class="footer w-100">` — com nome, curso, turma e modalidade |

### 🔸 Funcionalidades em TypeScript

Para demonstrar bem os conceitos de tipagem e funções, foram implementadas **várias** funcionalidades no `src/main.ts`:

1. **Data atual formatada em português** (`exibirDataAtual`)
2. **Contador regressivo até a entrega do TCC** (`calcularDiasRestantes` + `exibirContagemRegressiva`)
3. **Botão de alternância tema claro/escuro** com persistência em `localStorage` (`aplicarTema`, `inicializarTema`)
4. **Filtro de cards por categoria** (IA, Geo, Frontend, Backend, Dados) (`filtrarCards`, `inicializarFiltros`)
5. **Calculadora de esforço** que estima horas, dias úteis e data de conclusão (`calcularEsforco`)
6. **Ano atual no footer** (`atualizarAnoFooter`)

#### Conceitos de TypeScript demonstrados

- **`type` union** → `CategoriaCard = "todos" | "ia" | "geo" | ...`
- **`interface`** → `EstimativaEsforco { horasTotais; diasUteis; ... }`
- **`enum`** → `Tema { Claro = "light", Escuro = "dark" }`
- **Generics** → `function $<T extends HTMLElement>(seletor: string): T`
- **Tipagem de parâmetros e retorno** em todas as funções
- **Strict null checks** habilitado no `tsconfig.json`
- **Tratamento de erro tipado** com `instanceof Error`

---

## 🎨 Decisões de design

- **Paleta**: azul (linguagem/tecnologia) + verde-teal (geoespacial/natureza) — coerente com o tema.
- **Hero animado**: ilustração SVG com efeito flutuante sutil (CSS `@keyframes float`).
- **Glassmorphism** discreto na navbar (`backdrop-filter: blur`).
- **Modo escuro** completo usando o atributo nativo `data-bs-theme` do Bootstrap 5.3.
- **Responsividade total** via grid e breakpoints do Bootstrap (testado em mobile, tablet e desktop).

---

## 👤 Autor

- **Nome:** Luiz Felipe Morais Martenexen
- **Curso:** Pós-Graduação em Desenvolvimento Web e Mobile
- **Turma:** 2026 — RPBGPPOS (EAD)
- **Modalidade:** Ensino a Distância

---

## 📜 Licença

Projeto de uso acadêmico, livre para fins educacionais.
