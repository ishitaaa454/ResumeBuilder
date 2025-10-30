# Requirements

## System Requirements

- **Node.js**: v16.0.0 or higher (recommended: v18.x or v20.x)
- **npm**: v7.0.0 or higher (comes with Node.js)
- **Git**: Latest version for version control

### Alternative Package Managers
- **bun**: v1.0.0 or higher (optional, faster alternative to npm)
- **yarn**: v1.22.0 or higher (optional alternative to npm)
- **pnpm**: v7.0.0 or higher (optional alternative to npm)

## Browser Support

- **Chrome**: v90+
- **Firefox**: v88+
- **Safari**: v14+
- **Edge**: v90+

## Development Dependencies

### Core Framework & Build Tools
- **React**: ^18.3.1 - UI library
- **TypeScript**: ^5.8.3 - Type-safe JavaScript
- **Vite**: ^5.4.19 - Build tool and development server

### UI & Styling
- **Tailwind CSS**: ^3.4.17 - Utility-first CSS framework
- **shadcn/ui**: Latest - Modern UI component library
- **Radix UI**: Various versions - Headless UI primitives
- **Lucide React**: ^0.462.0 - Icon library

### Form Handling & Validation
- **React Hook Form**: ^7.61.1 - Performant forms library
- **Zod**: ^3.25.76 - TypeScript-first schema validation
- **@hookform/resolvers**: ^3.10.0 - Resolvers for React Hook Form

### State Management & Routing
- **React Router DOM**: ^6.30.1 - Client-side routing
- **@tanstack/react-query**: ^5.83.0 - Data fetching and caching

### PDF & Export
- **html2pdf.js**: ^0.12.1 - HTML to PDF conversion

### Development Tools
- **ESLint**: ^9.32.0 - Linting tool
- **PostCSS**: ^8.5.6 - CSS post-processor
- **Autoprefixer**: ^10.4.21 - CSS vendor prefixes

## Installation Commands

### Using npm (Default)
```bash
npm install
npm run dev
```

### Using bun (Faster)
```bash
bun install
bun run dev
```

### Using yarn
```bash
yarn install
yarn dev
```

### Using pnpm
```bash
pnpm install
pnpm dev
```

## Build Requirements

### Development Build
```bash
npm run build:dev
```

### Production Build
```bash
npm run build
```

## Environment Setup

1. **Clone the repository**
2. **Install Node.js** (if not already installed)
3. **Install dependencies** using your preferred package manager
4. **Start development server**

## Optional Tools

- **VS Code**: Recommended IDE with TypeScript support
- **Node Version Manager (nvm)**: For managing Node.js versions
- **Git**: For version control

## Troubleshooting

### Common Issues

1. **Node.js version conflicts**: Use nvm to switch to compatible version
2. **Package installation errors**: Clear cache and reinstall
   ```bash
   npm cache clean --force
   rm -rf node_modules
   npm install
   ```
3. **Port conflicts**: Change port in vite.config.ts or use different port
4. **TypeScript errors**: Ensure all dependencies are properly installed

### Performance Optimization

- Use **bun** instead of npm for faster installation
- Enable **pnpm** for disk space efficiency
- Use **yarn** PnP for faster module resolution

## Deployment Requirements

### Static Hosting (Recommended)
- **Vercel**: Zero-config deployment
- **Netlify**: Continuous deployment from Git
- **GitHub Pages**: Free hosting for public repos

### Build Output
- Static files in `dist/` directory
- No server-side requirements
- CDN-friendly assets

## Security Considerations

- All dependencies are regularly updated
- No sensitive data stored in client-side code
- PDF generation happens client-side
- No external API dependencies for core functionality
