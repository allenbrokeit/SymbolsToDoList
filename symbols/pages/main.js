export const main = {
  extends: 'Page',
  flow: 'y',
  background: 'surface',
  minHeight: '100vh',

  Header: {
    flow: 'x',
    align: 'center space-between',
    padding: 'B',
    background: 'surface',
    borderBottom: '1px solid hsla(217.2, 32.6%, 17.5%, 1)',
    
    Title: { tag: 'h1', text: 'Symbols Kanban', margin: '0', color: 'text', fontSize: 'B' }
  },

  Board: { extends: 'KanbanBoard' },
  TaskModal: { extends: 'TaskModal' },
  CalendarModal: { extends: 'CalendarModal' }
}
