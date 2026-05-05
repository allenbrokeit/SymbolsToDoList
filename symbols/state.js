export default {
  columns: [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'done', title: 'Done' }
  ],
  tasks: [
    { id: '1', title: 'Welcome to Symbols Kanban', summary: 'Drag and drop me to another column!', priority: 'medium', dateCreated: '2026-03-17', columnId: 'todo' }
  ],
  activeModal: null, // 'task' | 'calendar' | null
  editingTaskId: null,
  draftTask: { title: '', summary: '', priority: 'low', dateCreated: '', columnId: 'todo' },
  draggedTaskId: null,
  currentMonthDate: new Date().toISOString()
}
