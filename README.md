<p align="center">
  <img src="./docs/assets/github-readme-header.svg" alt="Sukundra Pujara portfolio navigation" />
</p>

**Current live portfolio (Netlify):** [sukundra.com.np](https://sukundra.com.np/)

**GitHub Pages target:** [Sukundra1010.github.io/sukundra-portfolio](https://Sukundra1010.github.io/sukundra-portfolio/)

> Authored and maintained by [Sukundra1010](https://github.com/Sukundra1010).

The source is organized under `frontend/` and `backend/`. GitHub Pages publishes
the frontend directory, and serverless API functions remain under `api/` and
`netlify/functions/`.

A responsive static portfolio built with HTML, CSS, and JavaScript. It has no
login or database integration. The contact form prepares a message in the
visitor's email application. Nexora AI responses use its separate Node.js
backend and a provider API key configured on the server.
The supplied original profile photo is preserved at
`frontend/assets/images/profile-picture.png`; the homepage uses its square portrait crop
at `frontend/assets/images/profile-picture-crop.jpg`.
Shared visual refinements are in `frontend/css/themes/design-refresh.css`.

The homepage includes the portfolio, an animated technology-skills grid,
education, internship and certificate sections, a filterable project showcase,
a GitHub public-repository feed, a Python Learning Hub link, an offline Portfolio
Guide, and an entry point for Nexora AI. Dark mode is the default; the theme preference is saved across
pages. The mobile menu, scroll-to-top control, and CV download work without a
build step.

## Run using VS Code on Windows

1. Open this folder in VS Code.
2. Open `frontend/index.html` in a browser. You can also install the **Live Server**
   extension, right-click that file, and choose **Open with Live Server**.

The site can be viewed without a server; Live Server is recommended for a smoother
local development experience.

## Pages

- `index.html` — Profile, skills, education, projects, internship experience,
  certificates, GitHub repositories, Python Learning Hub, contact links, and CV.
- `projects.html` — Responsive project gallery with category filters, search,
  technology badges, and an accessible project-details dialog. Available demo
  and source links are shown per project.
- `project.html` — Project detail page opened from the gallery dialog; it shows
  documented capabilities, project-specific case-study notes, technologies, and
  only the available project links.
- `nexora-ai.html` — Nexora AI chat workspace; it connects to the API in
  `backend/`.
- `notes.html` — Interactive Python Notes: Basic to Advanced curriculum with 89
  lesson cards, explanations, commented examples, expected outputs, common
  mistakes, challenges, search, filters, and saved lesson progress. It also
  includes 133 searchable theory questions and answers, topic-wise beginner
  practice, a dedicated OOP practice section, and a scored quiz.
- `python-quiz.html` — A 300-minute intermediate Python assessment with 600
  questions, saved progress, question navigation, scoring, A+ to C grades for
  scores of 60% or higher, and explanations for every answer.
- `contact.html` — Contact details and a message form that opens the visitor's
  email application.
- `frontend/assets/files/Sukundra_Pujara_Resume.pdf` — Current résumé supplied
  by Sukundra. The portfolio homepage provides download and view links.

## Project structure

```text
portfolio-website/
├── frontend/
│   ├── index.html
│   ├── pages/
│   ├── css/
│   ├── js/
│   └── assets/
├── backend/                   # Nexora AI Node.js backend
├── api/                       # Vercel API routes
├── netlify/functions/         # Netlify serverless API
├── tests/
├── docs/
└── .github/workflows/
```

GitHub Pages and Netlify publish `frontend/` for the portfolio. Vercel serves
the same directory and retains the existing `/api` functions.

## Source code

The website's HTML, CSS, and application JavaScript are arranged in readable
blocks with two-space indentation. Styles are grouped by purpose under
`frontend/css/base/`, `frontend/css/layout/`, `frontend/css/components/`,
`frontend/css/themes/`, and `frontend/css/pages/`.

JavaScript is grouped under `frontend/js/app/` for shared page behavior,
`frontend/js/assistant/` for chat features, and `frontend/js/data/` for Python
lessons, guides, practice topics, and question banks. This keeps application
logic separate from the learning content.

### Keep formatting consistent

The project uses Prettier for HTML, CSS, JavaScript, JSON, YAML, and Markdown.
To set it up for development:

```powershell
npm install
npm run format:check
```

Run `npm run format` to format those files. In VS Code, install the recommended
Prettier extension and save a file to format it automatically. You can also use
**Shift+Alt+F** to format the current file.

Prettier does not add a build step. Static portfolio pages do not need Node.js;
the separate Nexora backend does.

## Browser-only features

The contact form opens a prefilled email draft in the visitor's email
application. Project data is bundled with the website and displayed from local
JavaScript files; no database or login is required.

Python lesson completion is saved in the current browser using `localStorage`.
The lesson, theory, practice, and quiz content is bundled in the website and does
not need a server. The floating Portfolio Guide is a separate browser-only helper
that answers from supplied Python learning content and verified portfolio
information; it does not call an AI model.

Nexora AI sends chat messages and any attached image to the configured provider
through the Node.js backend. The API key remains on the backend. Conversation
history is saved in the visitor's browser, while image contents are not saved to
local history. The static portfolio can still be hosted on GitHub Pages, but
GitHub Pages cannot run the Nexora backend. This repository includes Vercel
Functions for `/api/health` and `/api/chat`, which deploy with the portfolio.
Set `GEMINI_API_KEY` in the Vercel project's Environment Variables for public
chat responses. See [`docs/nexora-ai.md`](./docs/nexora-ai.md) for local
setup, API configuration, and deployment notes.

To replace the homepage portrait, replace `frontend/assets/images/profile-picture.png`
and update the matching portrait crop at `frontend/assets/images/profile-picture-crop.jpg`.
Keep the homepage crop square so it fits the circular portrait frame.

The Nexora AI logo is saved at `frontend/assets/images/nexora-ai-logo.svg` and is used by
the homepage project card.

## GitHub Pages deployment

This static site has no build or package-installation step. The workflow at
`.github/workflows/pages.yml` publishes `frontend/` to GitHub Pages
when changes are pushed to `main`. In the repository's **Settings → Pages**,
choose **GitHub Actions** as the build and deployment source. The requested
project URL is `https://Sukundra1010.github.io/sukundra-portfolio/`.

The `frontend/CNAME` file configures `sukundra.com.np` for Pages. The domain is not
active until its registrar DNS records point to GitHub Pages and GitHub
successfully provisions HTTPS. Configure these records at the domain provider:
Also set `sukundra.com.np` as the custom domain under **Settings → Pages**;
with a custom Actions workflow, the `CNAME` file alone does not configure that
repository setting. Once configured, GitHub redirects `www.sukundra.com.np` to
the apex domain.

| Type  | Name  | Value                    |
| ----- | ----- | ------------------------ |
| A     | `@`   | `185.199.108.153`        |
| A     | `@`   | `185.199.109.153`        |
| A     | `@`   | `185.199.110.153`        |
| A     | `@`   | `185.199.111.153`        |
| CNAME | `www` | `sukundra1010.github.io` |

Optional IPv6 (`AAAA`) records for `@` are `2606:50c0:8000::153`,
`2606:50c0:8001::153`, `2606:50c0:8002::153`, and `2606:50c0:8003::153`.
After DNS propagates and GitHub verifies the domain, enable **Enforce HTTPS**
under **Settings → Pages**. Keep the existing Vercel deployment until Pages
and the custom domain have both been verified.

Changes to HTML, CSS, or JavaScript can be previewed with VS Code Live Server
before pushing them.

The GitHub section reads the latest public repositories from GitHub's unauthenticated
public API. If GitHub is unavailable or its anonymous request limit is reached,
the rest of the portfolio remains usable and a message links visitors to the
GitHub profile.

The project gallery uses supplied project artwork where available. It does not
pretend that an illustration or logo is a project screenshot; add authentic
screenshots and verified repository/demo URLs when those assets and links are
available.
Project status is shown only when it is known; unconfirmed statuses are omitted.

The technical-skills section lists technologies without percentage ratings or
claimed proficiency levels. Its inline SVG icons and subtle floating animation
are self-contained; animations are disabled for visitors who prefer reduced
motion.
