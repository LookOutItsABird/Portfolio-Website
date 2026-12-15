# Portfolio-Website

Built with Next.js, React, TypeScript and Tailwind CSS. It's exported as a static site and
published to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Running it on your computer
- `npm install` (first time only)
- `npm run dev`, then open http://localhost:3000

## Editing the content
- Name, bio, photo and LinkedIn/email/GitHub links: `src/content/profile.ts`
- Sections, projects and project write-ups: `src/content/sections.ts`
- Pictures go in `public/images/` and are written as `"/images/your-file.jpg"`
- Resumes: replace `public/resumes/hardware.pdf`, `software.pdf` or `combined.pdf` (keep the names)
- Layout and styling (Tailwind classes): `src/components/` and `src/app/`
## Adding the Repository onto your Computer
- In terminal, navigate to whichever folder you want to add repository to
- git clone https://github.com/LookoutItsABird/eecs106a-final-project.git

## Creating a Branch
- git branch name-of-branch (creates branch)
- git push -u origin name-of-branch (publishes the branch to GitHub)

## Working with Different Branches
- git fetch (view changes made so far by teammates for a branch, WITHOUT it changing your own work)
- git branch (lists local branches, current branch indicated by *)
- git branch -a (lists local AND remote branches)
- git switch name-of-branch (switches to existing branch)
- git restore --source name-of-other-branch -- name-of-file (adds file from another branch onto yours)
- git restore --source name-of-other-branch -- grandparent-folder/parent-folder/folder (adds folder from another branch onto yours)

## Editing in a Specific Branch
- git pull
- git add .
- git commit -m "describe changes here"
- git push

## Section	Link
Hardware	https://lookoutitsabird.github.io/Portfolio-Website/hq,Mz9Pd_I!Q6!p1N5T2zICsF/
Software	https://lookoutitsabird.github.io/Portfolio-Website/MLLjt43dAbCFqjg1DlLwD@+t5/
Combined	https://lookoutitsabird.github.io/Portfolio-Website/zcHJDZywm0sVhJCOjJ$TnyscA/

