export const CalendarModal = {
  position: 'fixed',
  top: '0', left: '0', right: '0', bottom: '0',
  align: 'center center',
  zIndex: '120',
  padding: 'A',
  if: (el, s) => s.root.activeModal === 'calendar',

  Backdrop: {
    position: 'absolute',
    top: '0', left: '0', right: '0', bottom: '0',
    background: 'rgba(2, 8, 23, 0.4)',
    backdropFilter: 'blur(4px)',
    onClick: (e, el, s) => el.context.methods.closeTaskModal.call(el)
  },

  Content: {
    position: 'relative',
    background: 'hsla(222.2, 84%, 4.9%, 0.95)',
    backdropFilter: 'blur(16px)',
    border: '1px solid hsla(0, 0%, 100%, 0.1)',
    round: 'C',
    flow: 'y',
    padding: 'A',
    width: '340px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',

    Header: {
      flow: 'x', align: 'center space-between',
      padding: '0 0 B 0',
      borderBottom: '1px solid hsla(0, 0%, 100%, 0.1)',
      margin: '0 0 Y 0',

      Title: {
        tag: 'span',
        fontSize: 'Z',
        fontWeight: 'semibold',
        color: 'foreground',
        text: (el, s) => `${el.call('getMonthName', s.root.currentMonthDate)} ${el.call('getYear', s.root.currentMonthDate)}`
      },

      Nav: {
        flow: 'x', gap: 'X',
        Prev: {
          tag: 'button',
          padding: 'X',
          round: 'Y',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'mutedForeground',
          '.isHovered': { background: 'white.0.1', color: 'foreground' },
          Icon: { icon: 'chevronLeft', width: 'Z', height: 'Z' },
          onClick: (e, el, s) => {
            const state = el.context.state
            const date = new Date(state.currentMonthDate)
            date.setMonth(date.getMonth() - 1)
            state.update({ currentMonthDate: date.toISOString() })
          }
        },
        Next: {
          tag: 'button',
          padding: 'X',
          round: 'Y',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'mutedForeground',
          '.isHovered': { background: 'white.0.1', color: 'foreground' },
          Icon: { icon: 'chevronRight', width: 'Z', height: 'Z' },
          onClick: (e, el, s) => {
            const state = el.context.state
            const date = new Date(state.currentMonthDate)
            date.setMonth(date.getMonth() + 1)
            state.update({ currentMonthDate: date.toISOString() })
          }
        }
      }
    },

    DaysGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      padding: 'Y 0',
      children: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      childExtends: {
        tag: 'div', textAlign: 'center', fontSize: 'X', fontWeight: 'bold', color: 'mutedForeground', textTransform: 'uppercase'
      }
    },

    Grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(7, 1fr)',
      gap: 'X',
      background: 'hsla(0, 0%, 100%, 0.03)',
      padding: 'X',
      round: 'Z',
      children: (el, s) => el.call('getCalendarDays', s.root.currentMonthDate),
      childExtends: {
        tag: 'button',
        aspectRatio: '1/1',
        fontSize: 'Z',
        round: 'Z',
        border: 'none',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        text: (el, s) => s.day,
        background: (el, s) => {
          if (s.root.draftTask?.dateCreated === s.dateStr) return 'primary'
          return 'transparent'
        },
        color: (el, s) => {
          if (s.root.draftTask?.dateCreated === s.dateStr) return 'white'
          if (!s.isCurrentMonth) return 'hsla(0, 0%, 100%, 0.2)'
          return 'foreground'
        },
        '.isHovered': {
          background: (el, s) => s.root.draftTask?.dateCreated === s.dateStr ? 'primary' : 'white.0.1'
        },
        onClick: (e, el, s) => {
          const state = el.context.state
          state.draftTask.dateCreated = s.dateStr
          state.activeModal = 'task'
          state.update()
        }
      },
      childrenAs: 'state'
    },

    Footer: {
      padding: 'A 0 0 0',
      CancelBtn: {
        tag: 'button',
        width: '100%',
        text: 'Cancel',
        padding: 'Z',
        round: 'Z',
        background: 'transparent',
        border: '1px solid hsla(0, 0%, 100%, 0.1)',
        color: 'foreground',
        cursor: 'pointer',
        '.isHovered': { background: 'white.0.05' },
        onClick: (e, el, s) => el.context.state.update({ activeModal: 'task' })
      }
    }
  }
}
