# Assessment 1 — Phoneme Classroom Builder

A Next.js/React frontend builder for phoneme-based Wordle and Word Search classroom activities.

## IMPORTANT before submitting


2. Record the required short website-use video and embed it on the About page (instructions are in the page source).
3. Run and test the project locally.
4. Create your GitHub repository and make genuine incremental commits (do not fabricate commit history).
5. Record the separate 6–8 minute submission walkthrough showing your student ID, face, voice, repository homepage/commits and application.
6. Complete the required AI acknowledgement.

## Required create-next-app origin

The assessment says the project MUST be created from `npx create-next-app .`. In your own submission folder, use:

```bash
mkdir phoneme-classroom-builder
cd phoneme-classroom-builder
npx create-next-app .
```

Choose TypeScript, ESLint, App Router and `src/` directory. Then copy the supplied `src`, `public`, documentation and configuration content into that generated project if your marker requires evidence that the scaffold was created locally by you.

> This ZIP uses the standard create-next-app/App Router structure. The remote scaffold command could not be completed in the generation environment, so you should run the command yourself once before submission to satisfy the brief literally.

## Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Assessment mapping

- Home, About, Wordle, Word Search and Settings pages
- Responsive desktop + hamburger navigation
- Header and footer with assessment/student details
- Cookie-persistent light/dark theme and compact preference
- HCE phoneme keyboard and hover/focus hints
- Playable Wordle preview
- Generated Word Search preview using 3–5 fixed corpus words
- Generate buttons download one standalone `.html` file
- Keyboard-operable controls and visible focus styles
- Reusable components and separation of concerns

## Project structure

```text
src/
  app/                 route pages and global styles
  components/          shell, theme, Wordle and Word Search builders
  lib/                 corpus subset, hints, download helper, site details
```
