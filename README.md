# Symbols Kanban (sym-todo-listv5)

A dynamic, high-performance Kanban board application built with [Symbols](https://symbols.app) and [DOMQL](https://domql.com). This project demonstrates a reactive UI for task management with drag-and-drop capabilities, detailed task editing, and a built-in calendar view.

## Architecture & Problem Solved
Traditional Todo apps often lack visual organization and fluid interactivity. **Symbols Kanban** solves this by providing a structured, multi-column board that allows users to visualize their workflow from "To Do" to "Done". Built on the Symbols framework, it leverages a unified design system and signal-based reactivity to ensure a smooth, lag-free user experience even as the task list grows.

## Features & Use Cases
- **Dynamic Kanban Board**: Organize tasks into customizable columns (To Do, In Progress, Done).
- **Drag-and-Drop Interactivity**: Seamlessly move tasks between columns to update their status.
- **Detailed Task Management**:
  - Create tasks with titles, summaries, and priority levels.
  - Edit existing tasks via a dedicated modal interface.
  - Set priority levels (Low, Medium, High) for better focus.
- **Calendar Integration**: Visualize deadlines and task dates through an integrated Calendar Modal.
- **Reactive State Management**: Real-time UI updates powered by DOMQL's state-to-element mapping.
- **Premium Design**: Clean, modern aesthetics using the Symbols design system tokens.

### Real-World Scenarios
- **Personal Productivity**: Managing daily tasks and long-term goals.
- **Agile Development**: Small teams tracking features and bug fixes in a sprint.
- **Event Planning**: Organizing steps for complex projects with deadlines.

## Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js**: v16.0.0 or higher
- **npm**: v8.0.0 or higher (or Yarn/pnpm)
- **Symbols CLI**: `@symbo.ls/cli` installed globally or available via `npx`
  ```bash
  npm install -g @symbo.ls/cli
  ```

## Installation
Follow these steps to set up the project locally:

1. **Clone the Repository**:
   ```bash
   git clone git@github.com:allenbrokeit/SymbolsToDoList.git
   ```

2. **Navigate to Project Directory**:
   ```bash
   cd sym-todo-listv5
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Environment Configuration**:
   This project uses Symbols for cloud synchronization. Ensure you are logged in to the Symbols platform:
   ```bash
   npx smbls login
   ```
   *Note: If you are using Supabase for persistence, ensure your keys are configured in the appropriate environment file.*

## Running the Application
To boot up the application in development mode:

```bash
npm start
```
This command triggers `npx smbls start`, which starts the local development server (typically using Parcel as the bundler). Open your browser and navigate to the URL provided in the terminal (usually `http://localhost:1234`).

### Building for Production
To generate a production-ready bundle:
```bash
npm run build
```

## Testing
Currently, the project focuses on manual verification through the development server. To test the application:
1. Run `npm start`.
2. Verify task creation and editing via the **TaskModal**.
3. Verify drag-and-drop functionality between columns.
4. Open the **CalendarModal** to ensure date-based tasks are rendered correctly.

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
