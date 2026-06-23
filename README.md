# 💻 Portfólio Pessoal — Guilherme Amorim

Portfólio pessoal desenvolvido para apresentar minhas informações, projetos e formas de contato de maneira moderna, responsiva e interativa.

O projeto foi construído durante o desafio de JavaScript da **PotiCode**, utilizando JavaScript puro, Tailwind CSS e Vite.

## 🎬 Demonstração

[▶️ Assistir à demonstração do projeto](./assets/demo/demo.mp4)

## 🚀 Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Tailwind CSS 4
- Vite
- SVG para os ícones
- Git e GitHub

## ✨ Funcionalidades

- Layout responsivo para computadores, tablets e celulares
- Alternância entre tema claro e escuro
- Menu lateral com animação
- Fechamento do menu pelo botão, fundo da página, links ou tecla `Esc`
- Navegação suave entre as seções
- Renderização dinâmica dos projetos com JavaScript
- Links para acessar os projetos publicados
- Área de contato com links para e-mail e telefone
- Elementos com atributos de acessibilidade
- Animações e efeitos visuais de interação

## 📂 Seções do site

### Sobre mim

Apresenta uma foto de perfil, nome e formação acadêmica.

### Projetos

Os projetos são cadastrados no arquivo `js/projectsData.js` e renderizados dinamicamente na página.

Projetos atualmente apresentados:

- Site Pessoal
- Gerador e Validador de CPF

### Contato

Disponibiliza formas de contato por e-mail e telefone.

## 🌐 Como acessar

O código-fonte está disponível neste repositório:

[github.com/guiamorim1003z/portfolio-pessoal-guilherme-amorim](https://github.com/guiamorim1003z/portfolio-pessoal-guilherme-amorim)

Para visualizar o projeto, execute-o localmente seguindo as instruções abaixo.

## ▶️ Executando o projeto localmente

### Pré-requisitos

Antes de começar, tenha instalado:

- [Node.js](https://nodejs.org/)
- npm
- Git

### Instalação

Clone o repositório:

```bash
git clone https://github.com/guiamorim1003z/portfolio-pessoal-guilherme-amorim.git
```

Entre na pasta do projeto:

```bash
cd portfolio-pessoal-guilherme-amorim
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Depois, abra o endereço apresentado no terminal. Normalmente:

```text
http://localhost:5173
```

## 📦 Scripts disponíveis

```bash
npm run dev
```

Inicia o servidor de desenvolvimento.

```bash
npm run build
```

Gera a versão otimizada do projeto para produção.

```bash
npm run preview
```

Executa uma prévia local da versão de produção.

## 📁 Estrutura do projeto

```text
├── assets/
│   ├── demo/
│   │   └── demo.mp4
│   └── foto perfil recortada.jpeg
├── css/
│   └── style.css
├── js/
│   ├── darkMode.js
│   ├── projects.js
│   ├── projectsData.js
│   └── sidebar.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 🧠 Organização do JavaScript

- `darkMode.js`: controla a alternância entre os temas claro e escuro.
- `sidebar.js`: controla a abertura e o fechamento do menu lateral.
- `projectsData.js`: armazena os dados dos projetos.
- `projects.js`: cria e adiciona os cards de projetos à página.

## 👨‍💻 Autor

Desenvolvido por **Guilherme Amorim**.

Estudante de Engenharia de Computação na UFRN.

- [GitHub](https://github.com/guiamorim1003z)
- [E-mail](mailto:guiamorim1003@gmail.com)

---

⭐ Caso tenha gostado do projeto, deixe uma estrela no repositório!
