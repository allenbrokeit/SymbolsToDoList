# Project Overview

This is a web application project building a Kanban board and Todo List interface using the **Symbols (DOMQL)** design-system framework. The project is structured around the `symbols/` directory, which isolates the application's components, pages, and design system configuration.

## Main Technologies

- **Framework:** [Symbols (DOMQL)](https://symbols.app) - A declarative object-based UI framework.
- **Language:** JavaScript
- **Bundler:** Parcel
- **CLI:** `@symbo.ls/cli` (`smbls`)

## Architecture

The application is modularized within the `symbols/` directory:

- `symbols/components/`: Reusable DOMQL UI elements (e.g., `KanbanBoard`, `TaskCard`, `TaskModal`).
- `symbols/pages/`: Application views and page layouts (e.g., `main.js`).
- `symbols/designSystem/`: Design tokens for styling, encompassing typography, colors, spacing, and shapes.
- `symbols/functions/`: Reusable utilities and business logic (e.g., `getCalendarDays.js`).
- `symbols.json`: Symbols platform and build configuration.

## Building and Running

The project includes standard npm scripts for development and deployment (via the `smbls` CLI):

- **Start Development Server:**
  ```bash
  npm start
  ```
  *(Runs `npx smbls start`)*

- **Build for Production:**
  ```bash
  npm run build
  ```
  *(Runs `npx smbls build --no-brender`)*

- **Deploy:**
  ```bash
  npm run deploy
  ```
  *(Runs `npx smbls deploy` interactively)*

## Development Conventions

1. **DOMQL Syntax:** Components are constructed using JavaScript object literals. Properties like `extends`, `flow`, `padding`, `gap`, and `align` map to styling and inheritance rules within the framework, avoiding standard JSX or raw HTML tagging.
2. **Styling:** CSS properties are declared directly as object keys within the components, leveraging the design system tokens defined in `symbols/designSystem/`.
3. **File Naming:** Components generally use PascalCase (e.g., `KanbanColumn.js`), while pages and utility files use camelCase (e.g., `main.js`).
4. **State Management:** Children of components are typically tied to state structures via keys like `children: (el, s) => s.data` and `childrenAs: 'state'`.
5. **AI Integration:** This project includes `symbols-mcp` tools, enabling AI agents to read DOMQL syntax rules, audit component compliance, generate standard components, and interact with the Symbols platform directly.
