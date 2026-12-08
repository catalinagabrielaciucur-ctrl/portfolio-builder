# Student Portfolio Builder

Editor cu previzualizare live pentru portofoliul unui student, făcut în React. Completezi profilul, abilitățile, studiile, proiectele și linkurile, iar pagina de portofoliu se actualizează pe loc.

Proiectul 19 din lista de proiecte, anul III.

## Funcționalități

- editare profil (cu poză), experiență, proiecte, educație, abilități cu nivel și linkuri
- previzualizare live lângă editor și pagină separată de previzualizare
- layout responsive (mobil, tabletă, desktop)
- 4 culori, 3 fonturi și mod întunecat
- salvare automată în localStorage
- export și import al datelor ca fișier JSON
- validare pentru toate formularele
- reordonarea elementelor din liste
- print / salvare ca PDF din browser
- animații discrete (tranziții între pagini, apariția secțiunilor, hover pe proiecte), dezactivate la „reduce motion”
- pagină 404

## Tehnologii

- React 19 + Vite 8
- React Router 8 (`BrowserRouter`, rute imbricate, `useSearchParams`)
- Material UI 9 (temă cu `createTheme` / `ThemeProvider`)
- Context + `useReducer` pentru datele portofoliului
- hook-uri proprii: `useLocalStorage`, `usePortfolio`, `useThemeSettings`, `useDocumentTitle`

## Pornire

Ai nevoie de Node.js 22.12 sau mai nou.

```bash
npm install
npm run dev
```

Aplicația pornește la `http://localhost:5173`.

## Scripturi

| Comandă | Ce face |
| --- | --- |
| `npm run dev` | server de dezvoltare |
| `npm run build` | build de producție în `dist/` |
| `npm run preview` | servește build-ul local |
| `npm run lint` | verificare cu Oxlint |

## Structură

```
src/
├── components/
│   ├── editor/      formularele din editor
│   ├── preview/     template-ul portofoliului
│   └── ...          componente comune (Layout, EmptyState, ConfirmDialog)
├── context/         Context + reducer + provideri
├── data/            date implicite, exemplu, configurarea secțiunilor
├── hooks/           hook-uri proprii
├── pages/           paginile aplicației
├── theme/           opțiunile de temă și createTheme
└── utils/           validare, lucru cu fișiere, statistici
docs/plan.md         planul proiectului
```

## Date

Nu folosește API extern. Datele sunt salvate în `localStorage` (cheile `portfolio-builder:data` și `portfolio-builder:theme`).

Fișierul exportat arată așa:

```json
{
  "app": "student-portfolio-builder",
  "version": 1,
  "exportedAt": "2026-12-07T10:00:00.000Z",
  "theme": { "color": "indigo", "font": "roboto", "mode": "light" },
  "portfolio": { "profile": {}, "experience": [], "projects": [], "education": [], "skills": [], "links": [] }
}
```

La import se acceptă și un fișier care conține doar obiectul `portfolio`.

## Limitări

- datele există doar în browserul în care au fost introduse (până la export)
- poza de profil e limitată la 1 MB pentru că localStorage are aproximativ 5 MB
- un singur template de portofoliu
- nu există conturi sau publicare online a portofoliului
