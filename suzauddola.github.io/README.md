# suzauddola.github.io

Personal academic website of **Md Suzauddola** — live at **https://suzauddola.github.io**

Plain HTML/CSS/JS (no build step, no framework), hosted free on GitHub Pages.

## How to update the site

Almost everything lives in **one file: `assets/js/data.js`**.

| To change… | Edit in `data.js` |
|---|---|
| Bio, title, affiliation, email | `profile` |
| Citation / h-index counters | `stats` |
| Add a news item | add a line at the top of `news` |
| Add a paper | add an object to `publications` (`type`: journal / conference / preprint / review; add `url` for a DOI link; `firstAuthor: true` if you are first author) |
| New job / degree | add to `experience` (`kind`: work / teach / edu) |
| Awards, skills, languages | `awards`, `skills`, `languages` |

You can edit directly on github.com: open the file → ✏️ pencil icon → edit → **Commit changes**. The site updates in about a minute.

Other files:
- `assets/img/profile.png` — your photo (replace with the same file name)
- `assets/Curriculum_Vitae.pdf` — upload your CV here and the **Download CV** button appears automatically
- `profile-readme/README.md` — copy of the GitHub profile README (lives in the separate `suzauddola/suzauddola` repo)
