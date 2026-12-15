# Next.js Starter Kit

A simple, clean, and practical starting point for building modern web applications with **Next.js, JavaScript, and Tailwind CSS**.

This repository demonstrates how a Next.js project can be structured and organized, following common real-world development practices without unnecessary dependencies or complexity.

## Tech Stack

- [Next.js](https://nextjs.org/) — React framework
- [React](https://react.dev/) — UI library
- [Tailwind CSS](https://tailwindcss.com/) — Styling
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) — Programming language
- [ESLint](https://eslint.org/) — Code linting

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/abubakrhoseini/nextjs-starter-kit.git
cd nextjs-starter-kit
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

Update the values when necessary.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Project Structure

```text
src/
├── app/                 # Pages, layouts, API routes and routing
├── components/          # Shared UI and layout components
├── features/            # Application-specific functionality
├── hooks/               # Reusable React hooks
└── lib/                 # Shared utilities and infrastructure
```

## Development Guidelines

A few recommended practices when building your application:

- Use Server Components by default.
- Use Client Components when you need interactivity or browser APIs.
- Keep shared components inside `components/`.
- Organize application-specific functionality inside `features/`.
- Keep database connections and server-only code out of Client Components.
- Validate user input on the server.
- Keep secrets in `.env.local`, never commit them.
- Avoid unnecessary dependencies and abstractions.

## Learn More

Useful resources:

- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js Learn](https://nextjs.org/learn)
- [React Documentation](https://react.dev/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

This project is open-source and available under the [MIT License](LICENSE).