# Personal Portfolio Website

A responsive portfolio starter built with **Next.js 14**, **React**, **JavaScript**, **CSS**, and **Lucide React**.

## Features
- Home, About, Skills, Projects, Education, Achievements and Contact sections
- Responsive desktop, tablet and mobile layout
- Dark/light theme toggle
- Mobile navigation menu
- Contact form validation and `mailto:` handoff
- Reusable section heading component
- Smooth scrolling and interactive project cards

## Requirements
- Node.js 18.17 or later
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `personal-portfolio` folder in VS Code.
3. Open the terminal in VS Code.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Customize your portfolio
Open `app/page.js` and edit:
- `profile`: name, role, location, email, social links and introduction
- `skills`: your actual technical skills
- `projects`: project names, descriptions, technologies and URLs
- Education and achievement text in the page sections

Replace all placeholder links and details before publishing. The sample project entries are editable examples; make sure they accurately represent your work.

## Build for production

```bash
npm run build
npm start
```

## GitHub and Vercel deployment
1. Create a GitHub repository.
2. In the project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPOSITORY_URL
   git push -u origin main
   ```

3. Sign in to Vercel and import the GitHub repository.
4. Keep the default Next.js build settings and deploy.
5. Vercel will provide a public website URL.

## Contact form note
The contact form validates required fields and opens the visitor's default email application using `mailto:`. It does not store or send messages through a backend service. A backend or form service is needed for direct form submissions.
