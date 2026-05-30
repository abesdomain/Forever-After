# 4ever After

A platform for preserving and sharing memories forever.

## Local Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

Generate a static export:
```bash
npm run build
```

The output will be in the `out/` directory, ready for deployment to Cloudflare Pages.

## Cloudflare Pages Deployment

### Configuration

In the Cloudflare Pages dashboard, configure your project with:

- **Build command:** `npm run build`
- **Output directory:** `out`
- **Node.js version:** 18

### Environment Variables

Add the following environment variable in the Cloudflare Pages dashboard:

- `LOOPS_API_KEY`: Your Loops.so API key for email provider integration

### API Routes

The `/api/waitlist` endpoint is a placeholder. For production:
- Use a Cloudflare Worker to handle email signups
- Or call Loops.so directly from the client (recommended for static exports)

## Project Structure

```
├── app/              # Next.js app router
│   ├── api/         # API routes
│   ├── layout.tsx   # Root layout
│   ├── page.tsx     # Home page
│   └── globals.css  # Global styles
├── components/      # React components
├── lib/            # Utility functions
├── public/         # Static files
└── package.json
```

## License

All rights reserved © 2026 4ever After
