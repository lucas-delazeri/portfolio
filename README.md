# 3D Portfolio

Portfólio pessoal interativo desenvolvido com React e Three.js. A interface apresenta uma ilha 3D, um avião animado e uma experiência navegável por meio de páginas em React Router.
<img width="1850" height="988" alt="image" src="https://github.com/user-attachments/assets/27b6ea96-f60e-440f-9e4c-948e50b69c8e" />

## Funcionalidades

- Cena 3D na página inicial com ilha, céu e avião.
- Rotação da ilha por arrastar com o mouse ou toque.
- Conteúdo contextual exibido conforme a posição da ilha.
- Navegação animada entre as páginas.
- Página "Sobre" com apresentação pessoal e foto de perfil.
- Página "Projetos" com cards responsivos e links para GitHub.
- Música de fundo com controle de reprodução e volume.
- Layout adaptado para dispositivos móveis e desktop.

## Tecnologias

- React 19
- Vite
- React Router DOM
- React Three Fiber
- Drei
- React Spring
- Tailwind CSS
- JavaScript
- GLB/GLTF para os modelos 3D

## Estrutura do projeto

```text
3d_portfolio/
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── song.mp3
├── src/
│   ├── assets/
│   │   ├── 3d/        # Modelos e cenas GLB
│   │   ├── icons/     # Ícones da interface
│   │   ├── images/    # Imagens estáticas
│   │   └── models/    # Componentes dos modelos 3D
│   ├── components/    # Componentes reutilizáveis
│   ├── pages/         # Páginas da aplicação
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Pré-requisitos

- Node.js 18 ou superior
- npm

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/lucas-delazeri/portfolio.git
```

2. Entre na pasta do projeto:

```bash
cd portfolio
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Abra o endereço exibido pelo Vite no navegador.

## Comandos disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a versão de produção em `dist/` |
| `npm run preview` | Visualiza localmente o build de produção |
| `npm run lint` | Executa o ESLint |

## Projetos apresentados

- **CampusHub** - aplicativo Android para eventos universitários.
- **CookIn** - aplicação para criação e compartilhamento de receitas.
- **URL Shortener** - serviço web para encurtar URLs.
