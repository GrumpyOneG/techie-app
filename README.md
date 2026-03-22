# Techie — Micro-Learning for Technology

Techie is a cross-platform mobile and web app that teaches people how everyday technology works through short, digestible articles.

## Features

- **Micro-learning articles** (~1500 characters) covering IoT, AI, mobile networks, coding, and more
- **Dual language** — Czech and English from day one
- **Personalized feed** — pick topics you care about, get tailored content
- **Hashtag keywords** — unfamiliar terms are tagged for easy lookup
- **Source links** — every article links to Wikipedia or other reliable sources
- **Related topics** — explore connections between technologies
- **Courses** — structured learning paths for deeper understanding
- **Random discovery** — one-tap access to a random topic

## Tech Stack

- **Framework:** React Native + Expo (iOS, Android, Web)
- **Language:** TypeScript
- **Navigation:** Expo Router (file-based)
- **State:** Zustand + React Query
- **i18n:** i18next
- **Backend:** Supabase (planned)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npx expo start

# Run on specific platforms
npx expo start --web
npx expo start --ios
npx expo start --android
```

## Project Structure

```
techie/
├── app/                  # Expo Router screens
│   ├── (tabs)/           # Tab navigator (feed, explore, courses, settings)
│   ├── topic/[id].tsx    # Article detail view
│   ├── onboarding.tsx    # First-start topic picker
│   └── _layout.tsx       # Root layout
├── components/           # Reusable UI components
├── lib/                  # Utilities (store, i18n, data)
├── locales/              # CZ/EN translations
├── constants/            # Theme & design tokens
└── assets/               # Images, fonts
```

## Contributing

1. Create a feature branch: `git checkout -b feat/my-feature`
2. Commit with conventional commits: `git commit -m "feat: add search screen"`
3. Push and open a pull request

## License

MIT
