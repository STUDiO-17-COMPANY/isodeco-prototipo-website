# ISODECO Website

Landing page para a ISODECO — revestimentos e pavimentos. Stack: **Vite + React 18 + Tailwind CSS v3**.

## Desenvolvimento

```bash
npm install
npm run dev
```

Abre em http://localhost:5173.

## Build

```bash
npm run build
npm run preview
```

O output fica em `dist/`.

## Deploy no Vercel

1. Faz push para o GitHub.
2. No Vercel, escolhe **"Import Project"** e seleciona o repositório.
3. O Vercel deteta Vite automaticamente — não é preciso configurar nada:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Clica em Deploy.

## Estrutura

```
src/
├── App.jsx                       # composição de todas as secções
├── main.jsx                      # entrypoint
├── index.css                     # Tailwind + estilos globais
├── hooks/
│   └── useScrollReveal.js        # IntersectionObserver hook
└── components/
    ├── ui/                       # Button, FadeIn (reutilizáveis)
    └── sections/                 # uma secção por ficheiro
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── Categories.jsx
        ├── ShopByRoom.jsx
        ├── BeforeAfterSlider.jsx
        ├── B2BPlatform.jsx
        ├── ProductPreviewArea.jsx
        ├── AIFeature.jsx
        ├── TrustSection.jsx
        ├── InspirationGallery.jsx
        ├── CTASection.jsx
        └── Footer.jsx
```
