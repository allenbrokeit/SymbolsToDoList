export const KanbanColumn = {
  flow: 'y',
  gap: '0',
  padding: 'A',
  round: 'A',
  width: '320px',
  minHeight: '500px',
  flexShrink: '0',

  onDragover: (e) => {
    e.preventDefault()
  },
  onDrop: (e, el, s) => {
    e.preventDefault()
    const rootState = s.root
    const draggedId = rootState.draggedTaskId
    if (!draggedId) return
    
    // Parse from root state to safely handle arrays
    const currentTasks = rootState.parse().tasks || []
    const updatedTasks = currentTasks.map(task => 
      task.id === draggedId ? { ...task, columnId: s.id } : task
    )
    
    // Use central update method to ensure proxy remains intact and clean
    el.context.methods.updateTasks.call(el, updatedTasks)
    rootState.update({ draggedTaskId: null })
  },

  Header: {
    flow: 'x',
    align: 'center space-between',
    margin: '0 0 B 0',
    padding: '0 Y',
    
    Info: {
      flow: 'x', gap: 'Z', align: 'center',
      StatusDot: {
        tag: 'span',
        width: '10px', height: '10px',
        round: '100%',
        background: (el, s) => {
          if (s.id === 'todo') return 'hsl(217.2, 91.2%, 59.8%)'
          if (s.id === 'in-progress') return 'hsl(47.9, 95.8%, 51.2%)'
          if (s.id === 'done') return 'hsl(142.1, 70.6%, 45.3%)'
          return 'muted'
        },
        boxShadow: (el, s) => {
          if (s.id === 'todo') return '0 0 8px hsla(217.2, 91.2%, 59.8%, 0.5)'
          if (s.id === 'in-progress') return '0 0 8px hsla(47.9, 95.8%, 51.2%, 0.5)'
          if (s.id === 'done') return '0 0 8px hsla(142.1, 70.6%, 45.3%, 0.5)'
          return 'none'
        }
      },
      Title: {
        tag: 'h2',
        text: (el, s) => s.title,
        margin: '0',
        fontSize: 'A',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'foreground'
      },
      Count: {
        tag: 'span',
        background: 'secondary',
        color: 'foreground',
        fontSize: 'Z',
        fontWeight: 'bold',
        padding: '2px 8px',
        round: 'C',
        text: (el, s) => s.root.tasks.filter(t => t.columnId === s.id).length
      }
    }
  },

  AddTaskBtn: {
    tag: 'button',
    flow: 'x', gap: 'Z', align: 'center center',
    margin: '0 0 B 0',
    padding: 'A',
    round: 'A',
    background: 'transparent',
    border: '1px dashed hsla(217.2, 32.6%, 17.5%, 0.6)',
    color: 'mutedForeground',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    '.isHovered': {
      borderColor: 'primary.0.5',
      background: 'primary.0.05',
      color: 'primary'
    },
    Icon: { icon: 'plus', width: 'A', height: 'A' },
    Label: { tag: 'span', text: 'Add Task', fontSize: 'A', fontWeight: 'semibold' },
    onClick: (e, el, s) => el.context.methods.openNewTaskModal.call(el, s.id)
  },

  TaskList: {
    flow: 'y',
    minHeight: '200px',
    round: 'A',
    // We must use children combined with childrenAs: 'state' to map the 
    // filtered tasks from the root state into individual TaskCard components.
    // The previous 2-card limit was a side-effect of the proxy corruption 
    // which has now been fixed with the updateTasks method.
    children: (el, s) => s.root.tasks.filter(t => t.columnId === s.id),
    childExtends: 'TaskCard',
    childrenAs: 'state',
    childProps: (el, rawChild) => ({
      key: rawChild.id
    })
  }
}
