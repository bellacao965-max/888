DEWA Inspirasi — Plus (Static site with optional AI proxy)


Files:
- index.html, style.css, script.js, config.js  => static site (deploy as Render Static Site)
- server/ (optional) => Express proxy to OpenAI (deploy as Render Web Service) if you want real AI

Static Deploy (Render):
1. Push all files to GitHub repo.
2. On Render: New -> Static Site.
3. Connect repo, set publish directory to root (.) and leave build command empty.
4. Deploy.

Optional: Real AI via proxy on Render:
1. Deploy as Web Service with Start Command: npm install && npm start
2. Set env var OPENAI_KEY in Render.
3. Update config.js PROXY_URL to https://your-service.onrender.com/api/ai

Security: do NOT put OPENAI_KEY in client-side code.
