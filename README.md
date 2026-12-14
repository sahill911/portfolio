# Sahil Mujawar | Developer Portfolio

A single-page developer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Lucide React, and self-hosted Inter. The site runs without a database, external service, or API key.

## 1. Run locally

Use Node.js 22 or later and open the portfolio folder in your terminal.

```bash
cd ~/sahil-portfolio
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Keep the terminal running while you edit. Next.js refreshes the preview when you save.

## 2. Edit content

Start in [src/data/portfolio.ts](src/data/portfolio.ts). Edit the values in the exported `portfolio` object, then save and check the preview.

| To update | Edit |
| --- | --- |
| Name, role, and bio | `name`, `role`, and `about` |
| GitHub, LinkedIn, and résumé | `links.github`, `links.linkedin`, and `links.resume`. Use a public URL for the optional résumé link. |
| Contact details | `links.email`, `links.phone`, and `contact.address`. Use an email address and an international phone number. The page creates the email and phone links. |
| Project entries | Add entries to `projects` as they’re ready. Each entry can include a screenshot, GitHub and demo links, and a case study. Use `null` for those fields when unavailable. Set `isConcept` to `false` for completed work. |
| Project screenshots | Add an image to `public/projects/` and set `image.src` to its URL path, such as `"/projects/taskboard.webp"`. Update the alt text and use a 2:1 crop, ideally 960 × 480 pixels or larger. |
| Experience and education | `experience` and `education`. Each entry includes a title, organization, dates, and highlights. |
| Skills and languages | `skills`. Edit the items in each group. |
| Certifications, publication, and activities | `credentials`. Update the entries and their supporting links. |
| Search and social metadata | `description` and optionally `siteUrl`. On Vercel, the production project URL is used when `siteUrl` is empty and system environment variables are available. Set your own HTTPS URL when you use a custom domain. |

When `projects` is empty, the Projects section displays `projectsIntro`. It switches to project cards when you add your first entry.

## 3. Follow the code in VS Code

- `src/app/layout.tsx` defines the shared document, font, and metadata.
- `src/app/page.tsx` imports the content and lays out the portfolio sections.
- `src/components/` contains the sidebar, navigation, cards, technology tags, and link rendering. The navigation and spotlight run in the browser. Case studies use native HTML disclosure controls.
- `src/app/globals.css` sets the theme, responsive layout, focus styling, and reduced-motion rules. Tailwind utilities handle local spacing and alignment.
- `src/app/opengraph-image.tsx` renders a social preview using the same name and role as the page.

## 4. Check before publishing

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Stop the development server before running `npm start` on the same port. Check the home page, links, and project previews at [http://localhost:3000](http://localhost:3000).

## 5. Push to GitHub

Create an empty repository on GitHub. In the portfolio folder, run the following commands with your GitHub account and repository name in place of `YOUR-USERNAME` and `sahil-portfolio`. If the folder is already a repository, use its current remote and skip creating a second one.

```bash
git init -b main
git add .
git commit -m "Build developer portfolio"
git remote add origin https://github.com/YOUR-USERNAME/sahil-portfolio.git
git push -u origin main
```

## 6. Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import your GitHub repository.
2. Select the **Next.js** framework preset if Vercel asks. Leave the root directory at the repository root and use the default install and build settings.
3. Choose **Deploy**. Open the generated URL and verify the homepage and project links.
4. Future pushes to the production branch trigger production deployments. To use a custom domain, connect it in Vercel and set `portfolio.siteUrl` to its HTTPS URL.

[Vercel's GitHub deployment guide](https://vercel.com/docs/git/vercel-for-github)
