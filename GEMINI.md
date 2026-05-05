# Gemini Project Notes

This file contains notes for AI agents working on this project to help them avoid common pitfalls and understand specific architectural choices.

## DOMQL v3 State Reactivity & Drag-and-Drop
In this project, the Kanban board uses DOMQL's array mapping for tasks and columns. A common confusion point in DOMQL v3 is that when items are moved between arrays (like tasks moving between columns), the reactive binding can sometimes break if not handled correctly.

- **Issue**: Dragging a task from "To Do" to "In Progress" involves removing it from one state array/filter and adding it to another. 
- **Guidance**: Always use the provided state proxies and ensure that components are correctly listening to state changes. Avoid direct DOM manipulation; rely entirely on DOMQL's declarative state mapping.

## Symbols CLI Integration
This project is deeply integrated with the `@symbo.ls/cli`. 
- **Standard Command**: `npm start` runs `npx smbls start`. 
- **Syncing**: Changes to the `symbols/` directory are often synced with the Symbols platform. Be aware that `symbols.json` contains the project key and owner information necessary for these operations.

## Design System Tokens
The UI is built using Symbols Design System tokens. When adding new styles, prefer using tokens (e.g., `padding: 'B'`, `background: 'surface'`) rather than raw CSS values to maintain consistency and ensure theme support works correctly.
