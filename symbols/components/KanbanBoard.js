export const KanbanBoard = {
  flow: 'x',
  gap: 'B',
  padding: 'B',
  align: 'flex-start stretch',
  overflowX: 'auto',
  minHeight: 'calc(100vh - 100px)', // Leave room for header

  children: (el, s) => s.columns,
  childExtends: 'KanbanColumn',
  childrenAs: 'state'
}
