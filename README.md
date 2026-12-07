# John Kipruto — Engineering portfolio

Next.js App Router portfolio with four project case studies and browser-only interactive simulations. No database or AI key is required. The simulations are not connected to live project services.

```sh
cp .env.example .env.local
npm install
npm run dev
```

Visit http://localhost:3100. The supplied environment example links the independent local web applications on 3200, 3300, 3400 and 3500. For a public deployment, replace these links with deployed HTTPS URLs (or leave them blank), set your own contact details, and set repository URLs only when available. Do not expose local sandbox credentials or private APIs. Public environment variables are build-time inputs. Run `npm test`, `npm run typecheck`, and `npm run build` before deployment. No actual browser rendering or full dependency-backed build was verified when this package was assembled.
