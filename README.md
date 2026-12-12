# shopreply

An English-language Next.js MVP for online stores. The landing page includes an interactive support demo and a waitlist.

## Run locally

Requires Node.js 20.9 or later.

```powershell
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. Use `npm.cmd run build` for a production build.

The demo matches shipping, returns, and tracking questions against keywords. You can edit the example answers during a session. Answers reset on reload. No model API key is required.

The waitlist endpoint stores one JSON record per normalized email in `.data/waitlist/`. Use a shared database before deploying to infrastructure with an ephemeral filesystem or multiple app instances. Accounts, billing, and email delivery are future SaaS features.
