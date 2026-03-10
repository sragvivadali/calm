# MCP Companion – Client

React + Tailwind CSS frontend for the Mental Health Chatbot web app.

## Tech Stack

- **React 18**
- **Vite** – build tool and dev server
- **Tailwind CSS** – styling

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Output is written to `dist/`.

### Preview production build

```bash
npm run preview
```

## Project Structure

```
client/
├── index.html          # Entry HTML
├── package.json
├── vite.config.js      # Vite config
├── tailwind.config.js  # Tailwind config
├── postcss.config.js
└── src/
    ├── main.jsx        # React entry point
    ├── index.css       # Tailwind imports
    └── App.jsx         # Main UI component (single-file scaffold)
```

## Features

- **Chatbot** – Conversation UI with placeholder messages, input, and simulated replies
- **Resources** – Curated resource cards with tags and verified badges
- **Groups** – Support groups with join/leave and chat preview
- **Daily Journal** – Prompts and form to save entries with history
- **Admin** – Therapist and resource management (placeholder)
- **Theme toggle** – Light (sunrise/orange) and Night (teal/pink) palettes

## Color Palettes

**Light theme**
- Background: `#FFF7F1`
- Primary: `#FFBB98`
- Accent: `#FBE0C3`
- Ink: `#344648`

**Night theme**
- Background: `#071A18`
- Surface: `#0F2F2A`
- Primary: `#0E6B67`
- Accent: `#8D5167`
- Pink: `#E07A99`

## Splitting Into Components

The current `App.jsx` is a single-file scaffold. For a real project, consider extracting:

- `Header.jsx` – Header, theme toggle, palette swatches
- `TabNav.jsx` – Tab navigation
- `ChatPanel.jsx` – Chatbot UI
- `ResourcesList.jsx` – Resource cards
- `GroupsList.jsx` – Groups and chat preview
- `JournalForm.jsx` – Journal prompts and history
- `AdminPanel.jsx` – Admin tables
