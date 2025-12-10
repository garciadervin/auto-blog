# Auto-Generated Blog - Frontend

React frontend for the auto-generated blog application.

## Features

- **Minimalist UI** with neutral color palette
- **Responsive design** for mobile and desktop
- **Article list view** with clean card-based layout
- **Article detail view** with full content
- **Smooth transitions** and subtle animations
- **Professional appearance** with modern typography

## Tech Stack

- React 18
- Vite
- React Router DOM
- Axios
- CSS3 with custom properties

## Environment Variables

Create a `.env` file based on `.env.example`:

```env
VITE_API_URL=http://localhost:3000
```

## Local Development

### Prerequisites
- Node.js 20+

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file with your API URL

3. Start the development server:
```bash
npm run dev
```

The app will start on `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Docker

Build and run with Docker:

```bash
docker build -t auto-generated-blog-frontend .
docker run -p 80:80 auto-generated-blog-frontend
```

## Project Structure

```
src/
├── api/
│   └── client.js          # API client with axios
├── pages/
│   ├── ArticleList.jsx    # Article list page
│   └── ArticleDetail.jsx  # Article detail page
├── App.jsx                # Main app component
├── main.jsx               # React entry point
└── index.css              # Global styles
```

## Design Features

- **Minimalist Design**: Clean, neutral color palette (grays, whites, blacks)
- **Compact Layout**: Optimized header and footer spacing
- **System Fonts**: Native font stack for fast loading
- **Subtle Shadows**: Minimal depth with light shadows
- **Smooth Transitions**: Polished micro-interactions
- **Professional Typography**: Clean, readable text hierarchy
- **Responsive**: Mobile-first design that works on all devices
- **Accessibility**: Proper focus states and semantic HTML

## Color Palette

- Background: #fafafa, #ffffff, #f5f5f5
- Text: #1a1a1a, #4a4a4a, #9e9e9e
- Accents: #2c2c2c, #5a5a5a
- Borders: #e8e8e8, #d0d0d0
