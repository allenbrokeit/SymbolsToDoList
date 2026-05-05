export const TaskCard = {
  key: (el, s) => s.id, // Critical for list performance: prevents DOMQL from destroying and rebuilding elements on every array mutation
  
  display: 'flex',
  flexDirection: 'column',
  padding: 'A',
  round: 'C',
  cursor: 'grab',
  position: 'relative',
  transition: 'all 0.2s ease',
  margin: '0 0 Z 0',
  
  background: 'card',
  border: '1.5px solid cardBorder',
  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',

  ':hover': {
    borderColor: 'primary',
    boxShadow: '0 0 20px -2px hsla(217.2, 91.2%, 59.8%, 0.4), 0 10px 15px -3px rgba(0, 0, 0, 0.4)',
    transform: 'translateY(-2px)'
  },
  
  opacity: (el, s) => s.columnId === 'done' ? '0.6' : '1',
  filter: (el, s) => s.columnId === 'done' ? 'grayscale(0.5)' : 'none',

  draggable: 'true',
  onDragstart: (e, el, s) => {
    el.context.state.update({ draggedTaskId: s.id })
    setTimeout(() => {
      el.node.style.opacity = '0.5'
    }, 0)
  },
  onDragend: (e, el, s) => {
    el.node.style.opacity = '1'
    el.context.state.update({ draggedTaskId: null })
  },
  
  onClick: (e, el, s) => el.context.methods.openEditTaskModal.call(el, s),

  Header: {
    flow: 'x',
    align: 'center space-between',
    margin: '0 0 Z 0',
    Priority: {
      flow: 'x', gap: 'Y', align: 'center',
      padding: 'X Y',
      round: 'C',
      fontSize: 'Y',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      background: (el, s) => {
        const p = s.priority
        if (p === 'critical' || p === 'high') return 'critical.0.1'
        if (p === 'medium') return 'medium.0.1'
        return 'low.0.1'
      },
      color: (el, s) => {
        const p = s.priority
        if (p === 'critical' || p === 'high') return 'critical'
        if (p === 'medium') return 'medium'
        return 'low'
      },
      Icon: { icon: 'flag', width: 'Z', height: 'Z' },
      Text: { text: (el, s) => s.priority }
    },
    Actions: {
      flow: 'x', gap: 'Y', align: 'center',
      Edit: {
        tag: 'button',
        type: 'button',
        padding: 'Y',
        round: 'Y',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: 'mutedForeground',
        '.isHovered': { color: 'primary', background: 'primary.0.1' },
        Icon: { icon: 'edit', width: 'Z', height: 'Z' },
        onClick: (e, el, s) => {
          e.stopPropagation()
          el.context.methods.openEditTaskModal.call(el, s)
        }
      },
      Delete: {
        tag: 'button',
        type: 'button',
        padding: 'Y',
        round: 'Y',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        color: 'mutedForeground',
        '.isHovered': { color: 'critical', background: 'critical.0.1' },
        Icon: { icon: 'trash', width: 'Z', height: 'Z' },
        onClick: (e, el, s) => {
          e.stopPropagation()
          const state = el.context.state
          const currentTasks = state.parse().tasks || []
          const newTasks = currentTasks.filter(t => t.id !== s.id)
          // Centralized atomic replacement fixes the ghosting and refresh bugs
          el.context.methods.updateTasks.call(el, newTasks)
        }
      }
    }
  },

  Body: {
    flow: 'y',
    margin: '0 0 A 0',
    Title: {
      tag: 'h3',
      text: (el, s) => s.title,
      margin: '0 0 X 0',
      fontSize: 'A',
      fontWeight: '600',
      color: (el, s) => s.columnId === 'done' ? 'mutedForeground' : 'foreground',
      textDecoration: (el, s) => s.columnId === 'done' ? 'line-through' : 'none',
      '.isParentHovered': { 
        color: (el, s) => s.columnId === 'done' ? 'mutedForeground' : 'primary' 
      }
    },
    Summary: {
      tag: 'p',
      text: (el, s) => s.summary,
      margin: '0',
      fontSize: 'Z',
      color: 'mutedForeground',
      lineHeight: '1.5'
    }
  },

  Footer: {
    flow: 'x',
    align: 'center space-between',
    padding: 'Z 0 0 0',
    borderTop: '1px solid hsla(217.2, 32.6%, 17.5%, 0.3)',
    Date: {
      flow: 'x', gap: 'Y', align: 'center',
      fontSize: 'Y',
      color: 'mutedForeground',
      Icon: { icon: 'calendar', width: 'Z', height: 'Z' },
      Text: { text: (el, s) => s.dateCreated }
    },
    Done: {
      show: (el, s) => s.columnId === 'done',
      flow: 'x', gap: 'Y', align: 'center',
      fontSize: 'Y',
      fontWeight: 'bold',
      color: 'primary',
      Icon: { icon: 'checkCircle', width: 'A', height: 'A' },
      Text: { text: 'DONE' }
    }
  }
}
