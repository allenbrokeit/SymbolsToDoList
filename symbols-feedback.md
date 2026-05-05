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
- **State Reliability:** Standardized on `el.context.state.update()`. Using `el.context.state` is the most reliable way to access the global state observer in DOMQL v3.
- **Nested State Overwrites:** For nested objects, direct assignment (e.g. `state.draftTask.title = val`) is far safer than spreading objects into `state.update()`, as it bypasses edge cases in the framework's deepMerge engine without breaking the proxy.
- **Atomic Array Mutation:** To replace or truncate an array proxy without corruption, use the "Flush and Push" pattern: `state.tasks.length = 0; state.tasks.push(...newTasks); state.update()`. This is the only 100% stable way to avoid index merging bugs in v3.
- **List Rendering Performance:** When rendering arrays of components (e.g., `children: (el, s) => s.items`), ALWAYS provide a unique `key: (el, s) => s.id` at the root of the child component. Without this, DOMQL attempts to diff elements purely by array index, resulting in massive, deeply nested UI recalculations during drag-and-drop or array unshifting.

## Wrong vs. Right Solutions

| Feature | ❌ Wrong Solution | ✅ Right Solution |
| :--- | :--- | :--- |
| **State Management** | Using `el.getRootState()` (may be undefined). | Using `el.context.state` for consistent global state access. |
| **Updating Object Arrays** | `state.update({ tasks: newTasks })` (Corrupts data by merging elements by index) OR `state.tasks = newTasks` (Breaks proxy). | Atomic In-Place Mutation: `state.tasks.length = 0; state.tasks.push(...newTasks); state.update()` |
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
- **Array Index Corruption & Ghosting:** Using `state.update({ array: newArray })` on an array of objects triggers the DOMQL deepMerge engine to recursively merge the *new* array elements on top of the *old* array elements by their index. Importantly, if the new array is shorter, the engine DOES NOT truncate the proxy, leaving "ghost" elements at the end (duplicates of previous data).
  - **Workaround:** Use the "Atomic In-Place Mutation" pattern: `state.tasks.length = 0; state.tasks.push(...newTasks); state.update()`.
- **Array Proxy Disconnection:** Attempting to bypass the `deepMerge` engine by assigning a raw array directly to the state property (`state.tasks = newArray`) effectively strips the proxy wrapper off the property. Subsequent calls to proxy-specific methods like `state.tasks.parse()` will throw a `TypeError: ...parse is not a function`, and the DOM will fail to re-render.
  - **Workaround:** Mutate the existing proxy in-place or safely parse the proxy from the root: `state.parse().tasks`.
- **Sluggish List Rendering / Two-Step Updates:** An older workaround for array proxy corruption involved calling `state.update({ tasks: [] })` followed by `state.update({ tasks: newTasks })`. This effectively destroyed every DOM node in the list and rebuilt them from scratch, causing massive memory overhead and UI sluggishness during drag-and-drop.
  - **Workaround:** Use the Atomic Mutation pattern combined with `key: (el, s) => s.id` on the root of the array items to ensure the virtual DOM diffs efficiently without unmounting nodes.
- **deepMerge Ignoring Empty Strings:** The framework's `deepMerge` utility intentionally skips empty strings (`''`). Attempting to reset a form state via `state.update({ field: '' })` will fail, leaving the previous data intact.
  - **Workaround:** Use `null` instead of `''` when clearing object states to force the engine to overwrite the value.
