# 🐳 Baluga — Agents Collaborating

An interactive canvas that visualises AI agents working together as a small neural network: tasks flow from input agents, through research and review, to output.

**[Live demo →](https://100xzx001.github.io/BALUGA-/)**

![Baluga canvas on desktop](docs/preview.png)

> **Demo notice:** this is a front-end prototype. Agent activity, latency, health and progress figures are simulated, and the invite form does not send anything.

## Features

- **Live network canvas:** animated signals travel between eight agents
- **Interactive nodes:** click to focus an agent's connections, drag to rearrange
- **Views:** agents, usage, workflows, clusters and logs (settings on desktop)
- **Search** agents by name or role
- **Responsive:** left-to-right layout on desktop, top-to-bottom on mobile
- **Accessible:** keyboard-operable agents, Esc closes the invite box, reduced-motion support
- **Splash screen:** tap or click to skip

## Agents

| Agent | Role |
|---|---|
| Claude | Manager |
| OpenCode | Developer |
| Cline | Tester |
| Antigravity | Research |
| Grok | Reviewer |
| Codex | Dev |
| Qoder | Manager |
| NVIDIA NIM | Light Task |

## Tech

Plain HTML and JavaScript with precompiled Tailwind CSS. The font (Inter) is self-hosted, there are no third-party requests at runtime, and there is nothing to build.

## Run locally

```bash
git clone https://github.com/100XZX001/BALUGA-.git
cd BALUGA-
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

| File | Purpose |
|---|---|
| `index.html` | Page markup |
| `app.js` | Canvas, interactions and simulated feed |
| `styles.css` | Compiled, minified styles |
| `whale.webp` | Logo |
| `inter.woff2` | Font |
| `vercel.json` | Security headers (Vercel only) |

`styles.css` is compiled output. A new Tailwind class added to the markup will have no effect unless the CSS is rebuilt or the rule is added by hand.

## Deployment

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / root
- **Vercel:** import the repository; no build settings are needed

`vercel.json` sets a Content Security Policy, `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. GitHub Pages ignores this file.

## Trademarks

Agent names and logos belong to their respective owners. This project is not affiliated with or endorsed by them.
