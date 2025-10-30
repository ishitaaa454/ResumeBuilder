# Resume Builder

A modern, professional resume builder built with React, TypeScript, and Tailwind CSS. Create beautiful, ATS-friendly resumes with real-time preview and PDF export functionality.

![Resume Builder](https://img.shields.io/badge/React-18.3.1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.4.19-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4.17-38B2AC)

## ✨ Features

- 📝 **Multi-section Resume Builder**: Personal info, experience, education, skills, certifications, and more
- 👀 **Real-time Preview**: See changes instantly as you type
- 🎨 **Professional Templates**: Clean, modern designs optimized for ATS systems
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 💾 **PDF Export**: Download your resume as a high-quality PDF
- 🎯 **Form Validation**: Built-in validation ensures data integrity
- 🌙 **Dark Mode Support**: Toggle between light and dark themes
- 💾 **Auto-save**: Your progress is automatically saved

## 🚀 Quick Start

### Prerequisites

- **Node.js** (v16 or higher) - [Install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)
- **npm** or **bun** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd ResumeBuilder
   ```

2. **Install dependencies**
   ```bash
   # Using npm
   npm install
   
   # Or using bun
   bun install
   ```

3. **Start the development server**
   ```bash
   # Using npm
   npm run dev
   
   # Or using bun
   bun run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to see the application

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1
- **Language**: TypeScript 5.8.3
- **Build Tool**: Vite 5.4.19
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: shadcn/ui with Radix UI primitives
- **Form Handling**: React Hook Form with Zod validation
- **PDF Generation**: html2pdf.js
- **Icons**: Lucide React
- **Routing**: React Router DOM

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── forms/          # Form components for each resume section
│   └── ui/             # shadcn/ui components
├── contexts/           # React context providers
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configurations
├── pages/              # Page components
└── types/              # TypeScript type definitions
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## 🚀 Deployment

This project can be deployed to any static hosting service:

### Vercel
```bash
npm run build
# Deploy the `dist` folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the `dist` folder to Netlify
```

### GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist` folder to GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Development Resources

- **Edit files directly in GitHub**: Navigate to files and click the pencil icon
- **GitHub Codespaces**: Click "Code" → "Codespaces" → "New codespace"
- **Local Development**: Follow the installation steps above

## 🐛 Issues & Support

If you encounter any issues or have questions, please file an issue on the [GitHub repository](../../issues).

---

Made with ❤️ using React and TypeScript
