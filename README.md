## Jules Learning Project - 003

Welcome to the Zenith Publisher codebase. This application is developed as an end-to-end demo showcase for Jules.
In this iteration, we have a feature-rich content platform with a simulated backend API serving articles about community, innovation, and environment.
Unlike the monolithic approach in some previous demos, this project demonstrates a more distributed and modular structure with dedicated pages, components, and data fetching layers.

## High-Level Architecture
This application is structured as a modern React web application with a lightweight mock server:
- **Vite**: Provides high-performance module bundling and an instant local development server.
- **React 19**: Serves as the core structural foundation for the UI.
- **React Router v7**: Governs application view routing and data loading via loaders.
- **Tailwind CSS v4**: Governs our design tokens, Material-inspired theming, and custom utility styles.
- **TypeScript**: Guarantees type safety across article schemas and component props.
- **Node.js**: Runs a custom HTTP server that simulates a backend API and serves static files.

## System Architecture
The following Mermaid diagram details the operational data flow and component structure across the Zenith Publisher framework:

```mermaid
graph TD
    A["server.ts (API & Static Server)"] <--> B["src/data/api.ts (Fetch Client)"]
    B --> C["src/pages/Home.tsx (Catalog View)"]
    B --> D["src/pages/Article.tsx (Detail View)"]
    C --> E["src/components/ArticleCard.tsx"]
    D --> F["src/components/Layout.tsx"]
    F --> G["src/components/Header.tsx"]
    F --> H["src/components/Footer.tsx"]
```

## Modular Architecture with React Router Data Loading
While browsing the project, you will notice a high-quality, robust structural baseline:
- **Extracted API Layer**: Data fetching logic lives inside `src/data/api.ts` to separate concerns and streamline communication with the backend.
- **React Router Data Loading**: Modernized with `createBrowserRouter` and `loader` functions, pre-fetching data before rendering the components.
- **Mock Server with Latency**: The backend lives in `server.ts`, serving hardcoded articles with artificial latency to demonstrate loading states.

## File Breakdown
Below is a clean breakdown of all files in this repository and their purpose:

- `server.ts`: The absolute starting entry point for the server. Handles API routes and static file serving.
- `src/App.tsx`: The routing center of the web application. Handles routing and data loading through React Router.
- `src/main.tsx`: The entry point for the React frontend.
- `src/data/api.ts`: Houses data declarations like `Article` and contains the fetch logic to communicate with the server.
- `src/index.css`: Encapsulates theme configurations and custom utilities.

### Pages Folder (`src/pages/`)
- `src/pages/Home.tsx`: The main view featuring a hero article and a grid of other stories.
- `src/pages/Article.tsx`: The detail view for a single article, showing content and related stories.
- `src/pages/ComingSoon.tsx`: A fallback view for incomplete features.

### Components Folder (`src/components/`)
- `src/components/ArticleCard.tsx`: Renders a card summarizing an article.
- `src/components/Header.tsx`: The top navigation bar.
- `src/components/Footer.tsx`: The bottom section with metadata and copyright.
- `src/components/Layout.tsx`: The wrapper component that provides consistent layout structure.
- `src/components/Newsletter.tsx`: A section for newsletter subscription.

### Prerequisites
- Node.js (v18 or higher recommended)

### Run Locally
1. Install application dependencies:
```bash
npm install
```

2. Kickstart the local development server:
```bash
npx tsx server.ts
```
*(Note: Running `server.ts` ensures both the frontend and the mock API are available. If you run `npm run dev`, the API endpoints may not be served.)*

3. Access the application locally at: [http://localhost:3000](http://localhost:3000)
