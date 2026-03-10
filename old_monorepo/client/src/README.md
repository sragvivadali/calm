# Calm – Client source layout

Overview of the folder structure to navigate the codebase.

```
src/
├── App.jsx                 # Root: routes, ThemeProvider
├── main.jsx                # Entry point
├── index.css               # Global styles, Tailwind, theme variables

├── constants/               # Shared data and config
│   ├── data.js             # Fake data (chat, resources, groups, tabs, etc.)
│   └── theme.js            # Light/dark color palettes

├── context/                # React context (global state)
│   ├── ThemeContext.jsx    # theme, setTheme, toggleTheme
│   └── ToastContext.jsx    # toast, showToast (used in dashboard)

├── layouts/                # Page layouts (shell + outlet)
│   └── DashboardLayout.jsx # Header, main, Toast, DisclaimerModal

├── pages/                  # Route-level pages
│   ├── HomePage.jsx        # Landing (Calm + lotus + Enter)
│   ├── LoginPage.jsx       # Login / Sign up
│   ├── DashboardPage.jsx  # (Optional) tabbed dashboard wrapper
│   └── dashboard/          # App pages (under DashboardLayout)
│       ├── ChatPanel.jsx
│       ├── ResourcesList.jsx
│       ├── GroupsList.jsx
│       ├── JournalForm.jsx
│       └── AdminPanel.jsx

└── components/             # Reusable UI
    ├── layout/             # App shell / navigation
    │   ├── Header.jsx      # Logo, tab nav, theme toggle, user menu
    │   └── TabNav.jsx       # Links for Journal, Chat, Resources, Groups
    ├── ui/                  # Buttons, modals, toasts
    │   ├── ThemeToggle.jsx  # Sun/moon theme switch
    │   ├── Toast.jsx        # Snackbar message
    │   ├── UserMenu.jsx     # Profile / Settings / Sign out dropdown
    │   └── DisclaimerModal.jsx  # Crisis disclaimer (journal entry)
    └── graphics/            # Illustrations and icons
        ├── Lotus.jsx        # Lotus SVG (theme colors, optional bloom)
        └── HappyPeopleIllustration.jsx  # Bottom-of-screen people SVG
```

## Where to look

- **Routes and app shell:** `App.jsx`, `layouts/DashboardLayout.jsx`
- **Theme (light/dark):** `context/ThemeContext.jsx`, `constants/theme.js`
- **Nav bar and tabs:** `components/layout/Header.jsx`, `components/layout/TabNav.jsx`
- **Landing and auth:** `pages/HomePage.jsx`, `pages/LoginPage.jsx`
- **Dashboard content:** `pages/dashboard/*`
- **Shared UI (theme toggle, user menu, toasts):** `components/ui/*`
- **Lotus and illustrations:** `components/graphics/*`
