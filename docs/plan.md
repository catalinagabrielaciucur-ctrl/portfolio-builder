# Plan - Student Portfolio Builder

## Ideea

Aplicație React în care un student își completează portofoliul (profil, abilități, educație, proiecte, linkuri) și vede imediat cum arată pagina finală. Datele rămân în browser și pot fi exportate / importate ca JSON.

Un singur template de portofoliu, cu câteva opțiuni de temă (culoare, font, mod întunecat). Nu e un generator complet de site-uri.

## Rute

| Rută | Pagină | Ce face |
| --- | --- | --- |
| `/` | HomePage | prezentare, progresul portofoliului, buton pentru date exemplu |
| `/editor` | EditorPage | formularele pe tab-uri + previzualizare live (pe ecrane mari) |
| `/preview` | PreviewPage | portofoliul afișat pe toată pagina, buton de print |
| `/settings` | SettingsPage | culoare, font, mod întunecat, export/import JSON, golire date |
| `*` | NotFoundPage | pagină 404 |

Tab-ul activ din editor e ținut în URL (`/editor?tab=projects`) cu `useSearchParams`.

## Date

```js
portfolio = {
  profile: { fullName, headline, email, phone, location, about, avatar },
  experience: [{ id, role, company, startYear, endYear, description }],
  skills: [{ id, name, level }],
  education: [{ id, school, degree, startYear, endYear, description }],
  projects: [{ id, title, description, technologies, url }],
  links: [{ id, label, url }],
}

themeSettings = { color, font, mode }
```

- `portfolio` - `useReducer` în `PortfolioProvider`, salvat în localStorage la fiecare schimbare.
- `themeSettings` - hook-ul `useLocalStorage` în `ThemeSettingsProvider`, care construiește tema MUI.
- Fișierul exportat conține `{ app, version, exportedAt, theme, portfolio }`.
- La import (și la citirea din localStorage) datele trec prin `normalizePortfolio`, care verifică structura și ignoră câmpurile necunoscute.

## Componente

- `Layout` - AppBar, meniu Drawer pe mobil, `Outlet`, `Suspense` pentru paginile încărcate cu `lazy`
- `ProfileForm`, `SkillsForm` - formulare controlate cu validare
- `SectionEditor` + `ItemDialog` - componente reutilizabile pentru educație, proiecte și linkuri (configurate din `sectionConfig.js`)
- `PortfolioView` + `PreviewSection` - template-ul portofoliului, folosit și în editor (`compact`) și în pagina de previzualizare
- `EmptyState`, `ConfirmDialog`, `PageHeader`, `PageLoader` - componente mici refolosite

## Validare

- nume: obligatoriu, minim 2 caractere, doar litere / spații / cratime
- email: obligatoriu, format valid
- telefon: opțional, cifre, spații, `+ - ( )`
- ani: 4 cifre, anul de absolvire nu poate fi înaintea celui de început
- linkuri: trebuie să înceapă cu `http://` sau `https://`
- abilități: fără duplicate
- poza de profil: doar imagini, maxim 1 MB (localStorage are spațiu limitat)
- import: doar `.json`, maxim 2 MB, JSON valid cu structura corectă

## Stări

- loading: `Suspense` la schimbarea paginii, spinner la citirea fișierului importat
- empty: mesaje când o secțiune nu are elemente, pagina de previzualizare goală
- error: erori la câmpuri, la poza de profil și la import

## Pași

1. Proiect Vite + React, instalare React Router și Material UI
2. Context + reducer + salvare în localStorage
3. Rutele și Layout-ul
4. Formularul de profil și abilitățile
5. Secțiunile cu liste (educație, proiecte, linkuri)
6. Template-ul de previzualizare
7. Pagina de temă, export / import
8. Verificare pe mobil (390px), tabletă (768px), desktop (1280px)
9. README, lint, build

## Modificări față de plan

- Am adăugat butoane de mutare sus / jos pentru elementele din liste, ca ordinea să poată fi schimbată.
- Am adăugat butonul „Printează / PDF” pe pagina de previzualizare.
- Snackbar-ul se închidea imediat după click; ignor acum motivul `clickaway`.
- Am adăugat secțiunea **Experiență** (post, firmă, ani, descriere), pentru că un portofoliu fără experiență profesională e incomplet.
- Template-ul a fost refăcut pe două coloane: abilitățile și linkurile în stânga, restul în dreapta. Pe mobil se pun una sub alta.
- Animații: tranziție la schimbarea paginii, secțiunile din portofoliu apar pe rând, barele de abilități se umplu, cardurile de proiect se ridică la hover. Sunt dezactivate dacă sistemul are „reduce motion”.
- Datele de exemplu sunt acum cele din portofoliul meu.
