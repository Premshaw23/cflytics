![CFlytics banner](./public/og-cflytics.png)

# CFlytics

[![CI](https://github.com/premshaw23/cflytics/actions/workflows/ci.yml/badge.svg)](https://github.com/premshaw23/cflytics/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.0-2D3748?logo=prisma)](https://www.prisma.io/)

CFlytics is a Codeforces analytics and practice platform. It helps competitive programmers track their progress, identify topics to improve, explore problems, and compare their performance with other users.

**Live:** [cflytics.in](https://www.cflytics.in)

## Features

### Analytics and contest tracking
- View rating history, rating projections, submission statistics, and practice streaks.
- Identify weaker topics and difficulty ranges.
- Track upcoming contests and review past contest performance.

### Problem explorer
- Browse and filter Codeforces problems by rating, tags, and solved status.
- Find problems recommended for your current rating.
- Bookmark problems for later practice.

### Online compiler
- Write code in C++, Python, Java, JavaScript, Go, and Rust using Monaco Editor.
- Run Codeforces sample cases or custom test cases through Judge0.
- Save code locally, format it, and share solutions.

### Profile comparison
- Compare ratings, activity, and solved problems for two Codeforces profiles.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router), React |
| Language | [TypeScript](https://www.typescriptlang.org/) |
| Database | [PostgreSQL](https://www.postgresql.org/), [Prisma](https://www.prisma.io/) |
| Caching | [Redis](https://redis.io/) |
| UI | [Tailwind CSS 4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Framer Motion](https://www.framer.com/motion/) |
| State Management | [React Query](https://tanstack.com/query/latest), [Zustand](https://docs.pmnd.rs/zustand/) |
| Code Editor and Execution | [Monaco Editor](https://microsoft.github.io/monaco-editor/), [Judge0](https://judge0.com/) |

## Getting Started

### Prerequisites

- Node.js 24 (24.15 or newer, to run the test suite)
- PostgreSQL database
- Redis (optional, for caching)
- Judge0 instance (for code execution)

### 1. Clone and install

```bash
git clone https://github.com/premshaw23/cflytics.git
cd cflytics
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_postgresql_url"
REDIS_URL="redis://localhost:6379"
CF_API_KEY="your_codeforces_api_key"
CF_API_SECRET="your_codeforces_api_secret"
CFLYTICS_SESSION_PASSWORD="your_random_session_secret_at_least_32_characters"
JUDGE0_API_URL="http://127.0.0.1:2358"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Use your own database URL and Codeforces API credentials. Set a unique random session password, and omit `REDIS_URL` if you are not running Redis. Configure `JUDGE0_API_URL` to point to your Judge0 instance.

### 3. Initialize the database

```bash
npx prisma generate
npx prisma db push
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run checks

```bash
npm run lint
npm test
npm run build
```

## Documentation

- [Scraper architecture](./docs/SCRAPER_SOLUTION.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)
- [Verification protocols](./docs/VERIFICATION.md)
- [Project roadmap](./docs/cflytics-weekwise-plan.md)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution guidelines. Report bugs or suggest improvements through [GitHub Issues](https://github.com/premshaw23/cflytics/issues).

## License

Licensed under the [MIT License](./LICENSE).

## Contact

Prem Shaw | [GitHub](https://github.com/Premshaw23) | [Email](mailto:shawprem217@gmail.com)
