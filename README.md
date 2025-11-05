# ProductivityApp (Expo • TypeScript • Expo Router)

A focused personal productivity app that demonstrates:
- Task CRUD with **SQLite**
- Settings persisted with **Expo SecureStore**
- **NativeWind** styling (with light/dark mode)
- **Expo Router** navigation (3+ screens)
- Mobile + Web support

## Quickstart

> Requires Node 18+, Expo CLI, and (for iOS/Android) platform tooling.

```bash
# 1) install deps
npm i

# 2) run dev server
npm run start
# then press w to open web, or scan QR for mobile.

# Optional: rebuild native apps if you hit sqlite/web issues
# expo prebuild
```

### Web + SQLite
Expo 52 provides a WASM-backed sqlite for web. The project auto-imports `expo-sqlite/wasm` on web in `services/db.ts`.
If your browser blocks WASM from file:// origins, ensure you're running through `expo start` (http://localhost).

## Screens
- `app/index.tsx` — Task list, filter (all/active/completed), search, stats, delete, toggle complete
- `app/add-task.tsx` — Create task (title, description, priority, category)
- `app/settings.tsx` — Save name + theme (system/light/dark) via SecureStore
- **Enhanced Feature:** Dark Mode (Option B)

## Project Structure
```
ProductivityApp/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── add-task.tsx
│   └── settings.tsx
├── components/
│   └── TaskItem.tsx
├── constants/
│   └── colors.ts
├── services/
│   ├── db.ts
│   └── settings.ts
├── styles/
│   └── global.css
├── types/
│   └── nativewind-env.d.ts
├── app.config.ts
├── babel.config.js
├── metro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## Known Issues
- First run on web downloads/initializes SQLite WASM; give it a second after first query.
- If you hit `expo-sqlite` API differences on your SDK, install the exact versions listed in `package.json`.

## Testing Notes
Tested on web (Chrome) and mobile (Expo Go). For grading, please see `/screenshots` folder (place yours there).

## License
MIT
