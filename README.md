# Portfolio (React, client-only)

## Run it
```bash
npm install
cp .env.example .env   # paste your Web3Forms access key
npm run dev            # http://localhost:5173
```

## Make it yours
- `src/App.jsx` -> the `me` object (name, links, skills)
- `src/projects.js` -> your projects
- `public/cv.pdf` and `public/me.jpg` -> your CV and photo
- `.env` -> `VITE_WEB3FORMS_KEY` for the contact form (free key from web3forms.com)

## Deploy (Vercel or Netlify)
- Build command: `npm run build`, output folder: `dist`
- Add `VITE_WEB3FORMS_KEY` in the host's environment variables settings
