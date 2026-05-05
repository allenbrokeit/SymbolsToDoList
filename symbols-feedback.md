# Symbols / DOMQL v3 Feedback & Learnings

## Conventions & Best Practices
- **State Patterns:** State drives the UI (`s.update()`). Drag and Drop uses `s.root.draggedTaskId` to communicate between components across the tree.
- **Event Handlers:** Use `onClick: (e, el, s) => ...`.
- **Atoms / Shorthand Props:** Use design system tokens for spacing, typography, colors. No raw px.
- **Dynamic Children:** Use `children: (el, s) => s.items` and `childExtends`.
- **v3 Syntax:** No `extends: 'Flex'` without `flow` properties. PascalCase for child components. Modals are conditionally rendered using `show: (el, s) => condition` to keep them in the DOM or `if:` to remove them.
- **Icons:** SVGs must be registered in `designSystem/icons.js` as strings, and utilized via the `Icon` component (`Icon: { icon: 'iconName' }`).
- **Theme/Color tokens:** Always use named tokens from `color.js` (e.g., `'primary'`, `'surface'`) instead of hex values directly in components. Applying `theme: 'themeName'` to components allows them to inherit complex styles from the design system.
- **Calendar Navigation:** Implemented a recursive-style date logic in `functions/getCalendarDays.js` to avoid external dependencies like `date-fns`. State `currentMonthDate` tracks the navigation.
- **State Reliability:** In `smbls >= 3.14.1` (v4 signals), `el.context.state` points to the raw unproxied object and lacks `.update()`. Always use `s.root` or `this.state.root` to access the global reactive signal store inside event handlers.
- **Nested State Overwrites:** For nested objects, direct assignment (e.g. `state.draftTask = { title: null }`) is the safest way to replace objects without breaking the proxy structure or leaving stale keys.
- **Array Reactivity:** Signal stores treat arrays as leaf values. In-place mutations (`state.tasks.length = 0; state.tasks.push(...)`) modify the array but **do not** trigger the signal's setter, freezing the UI. You must reassign a brand new array to trigger the update: `state.tasks = [...newTasks]`.
- **List Reconciliation (Keys):** When rendering arrays via `childrenAs: 'state'`, the `key: (el, s) => s.id` defined inside the child component is **ignored** by the reconciler, causing index-based mapping bugs (ghosting/duplication during drag and drop). You MUST provide the key from the parent via `childProps: (el, rawChild) => ({ key: rawChild.id })`.

## Wrong vs. Right Solutions

| Feature | ❌ Wrong Solution | ✅ Right Solution |
| :--- | :--- | :--- |
| **State Management** | Using `el.context.state` (which is now the raw object without `.update()`). | Using `s.root` or `this.state.root` to access the reactive signal store. |
| **Updating Object Arrays** | Mutating the array in-place (`state.tasks.length = 0; state.tasks.push(...)`) - fails to trigger signal setter. | Array Reassignment: `state.tasks = [...newTasks]` (triggers proxy set handler). |
| **Updating Nested States** | Calling `.update()` or `.set()` on a nested proxy (e.g. `state.draftTask.set()`). | Direct proxy assignment: `state.draftTask = { ... }` (Nested proxies lack class methods). |
| **Clearing State Strings** | Setting string properties to `''` (Ignored by `deepMerge`). | Setting string properties to `null` to force overwrite. |
| **Form Input Performance** | Calling `s.root.update()` inside `onInput` for text fields (Triggers massive global re-renders on every keystroke, freezing the UI). | Directly mutating the proxy: `s.root.draftTask.text = e.target.value` without manually forcing an update. |
| **Input Value Sync** | Manually setting `el.node.value` in `onUpdate` (Causes memory leaks and input thrashing loops). | Binding `value:` directly to state and let the framework handle the sync. |
| **Modal Visibility/Reactivity** | Using `if: condition` to toggle modals with complex nested state dependencies (Can cache stale DOM nodes). | Using `display: condition ? 'flex' : 'none'` to keep the component mounted and receiving background state updates. |

## Conflicting Instructions in MCP
- None discovered yet.

## Bug Reports & Workarounds
- **smbls build error (brender):** Encountered `Could not resolve createDomql.js` during pre-rendering with `brender`. 
  - **Workaround:** Added `--no-brender` flag in `package.json` AND explicitly set `"brender": false` in `symbols.json`.
- **Silent Proxy Method Crashes:** Standard nested child objects inside the State (like `state.draftTask`) are basic Proxies, not instances of the `State` class. Attempting to call `state.draftTask.set(...)` or `state.draftTask.update(...)` throws a silent `TypeError: ... is not a function`, which crashes the event handler without logging to the console, freezing the UI.
  - **Workaround:** Always use root `state.update()` or direct assignment (`state.draftTask = ...`).
- **Array Proxy Disconnection (Pre-v3.14.1):** In older DOMQL versions, array replacement stripped the proxy wrapper. In the new signal system (v3.14.1+), assigning a new array is actually required: `state.tasks = [...newTasks]`.
- **List Rendering Ghosting / Duplicate Items:** When using `childrenAs: 'state'` to map an array across multiple containers (like columns in a Kanban board), DOMQL defaults to index-based reconciliation. Defining `key: (el, s) => s.id` inside the child definition is useless because DOMQL evaluates the key before instantiating the element.
  - **Workaround:** Hoist the key definition to the parent component using `childProps: (el, rawChild) => ({ key: rawChild.id })`. This explicitly forces DOMQL to track nodes by ID, completely eliminating ghosting and duplicate DOM elements during array swaps.
- **deepMerge Ignoring Empty Strings:** The framework's `deepMerge` utility intentionally skips empty strings (`''`). Attempting to reset a form state via `state.update({ field: '' })` will fail, leaving the previous data intact.
  - **Workaround:** Use `null` instead of `''` when clearing object states to force the engine to overwrite the value.
