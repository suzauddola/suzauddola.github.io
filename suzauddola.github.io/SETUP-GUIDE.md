# Setup guide — publish at https://suzauddola.github.io

## 1. Fix the repository name (most important)
GitHub only serves a personal site from a repo named exactly `<username>.github.io`.
Your repo is `suzauddola.io`, which will NOT work.

1. Open https://github.com/suzauddola/suzauddola.io → **Settings**
2. Under **Repository name** type `suzauddola.github.io` → **Rename**
3. Make sure the repo is **Public**

## 2. Upload the website files
1. Unzip `suzauddola.github.io.zip` on your computer
2. In the repo, click **Add file → Upload files**
3. Drag in EVERYTHING inside the unzipped folder (index.html, 404.html, assets/, robots.txt, sitemap.xml, README.md, .nojekyll …)
   - Tip: `.nojekyll` is a hidden file. If your file browser hides it, that's okay — the site still works without it.
4. Click **Commit changes**

(Using git instead? `git clone https://github.com/suzauddola/suzauddola.github.io` → copy files in → `git add . && git commit -m "Launch site" && git push`.)

## 3. Turn on GitHub Pages
1. Repo → **Settings → Pages**
2. **Source:** Deploy from a branch · **Branch:** `main` · folder `/ (root)` → **Save**
3. Wait 1–2 minutes, then open https://suzauddola.github.io

## 4. Add your CV PDF (optional)
Upload your CV as `assets/Curriculum_Vitae.pdf`. The **Download CV** button appears automatically once the file exists.

## 5. GitHub profile README (shows on github.com/suzauddola)
1. Create a NEW public repo named exactly `suzauddola` (same as your username), tick **Add a README**
2. Replace its README.md with the contents of `profile-readme/README.md` → Commit
3. Repo → ⚙ next to **About** → Website: `https://suzauddola.github.io`

## 6. Get found on Google & connect your profiles
- Google Search Console (https://search.google.com/search-console) → add `https://suzauddola.github.io` → verify with the "HTML tag" option (paste the meta tag into `<head>` of index.html) → submit `sitemap.xml`
- Add the new URL to: Google Scholar profile (Homepage field), ORCID (Websites), LinkedIn (Contact info → Website), ResearchGate, and your UIU faculty page
- On your Google Site, add a banner/link: "My website has moved to suzauddola.github.io"

## 7. Keeping it up to date
Edit only `assets/js/data.js` (on github.com: open file → ✏️ → Commit). See README.md for what each section controls.
Every few months update citations/h-index in `stats` from Google Scholar.

## 8. Optional: your own domain (e.g. suzauddola.com)
Buy the domain → Settings → Pages → Custom domain → follow GitHub's DNS instructions → tick **Enforce HTTPS**.
