# AI Companion App

A React-based web application for interacting with AI companions, built with TypeScript, Vite, TailwindCSS, and Supabase authentication.

## Features

- Email-based authentication with Supabase
- Real-time streaming chat with AI companions
- Modern, responsive UI with TailwindCSS
- Type-safe development with TypeScript

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A Supabase account and project
- Access to the go-openrouter-server

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy the environment variables template:
   ```bash
   cp .env.example .env
   ```

4. Update the `.env` file with your credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_API_URL=http://localhost:8080
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
ai-companion-app/
├── public/
│   └── (static assets)
├── src/
│   ├── components/
│   │   ├── UI/
│   │   │   ├── Button.tsx
│   │   │   └── Input.tsx
│   │   ├── CompanionList.tsx
│   │   ├── Conversation.tsx
│   │   └── Message.tsx
│   ├── services/
│   │   ├── openrouter.ts
│   │   └── supabase.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env
```

## Development

### Key Technologies

- **React**: UI library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Build tool and development server
- **TailwindCSS**: Utility-first CSS framework
- **Supabase**: Authentication and backend services
- **Axios**: HTTP client for API requests

### Code Style

- Use TypeScript for all new files
- Follow the existing component structure
- Use functional components with hooks
- Implement proper type definitions
- Use TailwindCSS for styling

### Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build
- `npm run lint`: Run ESLint
- `npm run type-check`: Run TypeScript compiler

## Contributing

1. Create a feature branch
2. Make your changes
3. Submit a pull request

## License

MIT
