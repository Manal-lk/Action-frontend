# Enterprise React Vite Boilerplate

A modern, production-ready React boilerplate built with **TypeScript**, **Vite 7**, **Redux Toolkit**, **Chakra-UI**,
and **Azure AD authentication**.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build


## ✨ Features

- ⚡ **Vite 7.2.2** - Lightning-fast build tool with HMR
- 🎨 **Chakra-UI v3** - Comprehensive component library
- 🔐 **Azure AD Auth** - Enterprise authentication with MSAL
- 📦 **Redux Toolkit** - Modern state management with RTK Query
- 🎭 **Dual Theming** - Light/Dark mode with MUI + Styled Components
- 🎯 **TypeScript** - Full type safety with strict mode
- 🚀 **Code Generation** - CLI tools for scaffolding components
- 🏗️ **Feature-Sliced** - Scalable architecture pattern

## 📖 Documentation

**[Read the full documentation →](./DOCUMENTATION.md)**

The comprehensive documentation includes:

- What's new in Vite 7
- Complete library versions and tech stack
- Detailed project structure explanation
- Development workflow and best practices
- Authentication & authorization guide
- State management patterns
- Theming & styling guide
- API integration examples
- Code generation tools
- Troubleshooting guide

## 🛠️ Tech Stack

| Category      | Libraries                                           |
|---------------|-----------------------------------------------------|
| **Core**      | React 18.2, TypeScript 5.3, Vite 7.2                |
| **UI**        | Chakra-UI 3.29.0, Styled Components 6.1, Emotion 11 |
| **State**     | Redux Toolkit 2.2, React Query 5.22                 |
| **Auth**      | Azure MSAL 3.10, MSAL React 2.0                     |
| **Forms**     | React Hook Form 7.50, Yup 1.3                       |
| **Routing**   | React Router 6.22                                   |
| **Dev Tools** | ESLint 8, Generate React CLI 9.1     |

## 📁 Project Structure

```
src/
├── components/    # Reusable UI components
├── containers/    # Smart components with business logic
├── pages/         # Route-level pages
├── services/      # API, Redux store, and slices
├── theme/         # Theming configuration
├── routes/        # Routing setup
├── providers/     # Context providers (Auth, etc.)
├── utils/         # Utility functions and hooks
└── types/         # TypeScript definitions
```

## 🎯 Available Scripts

```bash
npm run dev              # Start dev server (port 3000)
npm run build            # Build for production
npm run preview          # Preview production build
npm run lint             # Run ESLint
npm run type-check       # TypeScript type checking
npm run gen-component    # Generate new component
npm run gen-container    # Generate new container
npm run gen-page         # Generate new page
```

## 🔧 Environment Setup

Create a `.env` file:

```env
VITE_FRONTEND_PORT=3000
VITE_BACKEND_BASE_URL=/api
VITE_BACKEND_TARGET=http://localhost:8012
VITE_AZURE_CLIENT_ID=your-client-id
VITE_AZURE_TENANT_ID=your-tenant-id
```

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it,
see [this documentation](https://react.dev/learn/react-compiler/installation).

## 📚 Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [Chakra-UI Documentation](https://chakra-ui.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## 📄 License

This project is provided as a boilerplate template.

---

**Built with ❤️ using React + TypeScript + Vite 7**
