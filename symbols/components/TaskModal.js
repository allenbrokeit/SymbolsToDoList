export const TaskModal = {
  // Force complete tear-down and rebuild when modal opens or task changes
  key: (el, s) => s.root.editingTaskId + '-' + s.root.activeModal,
  
  position: 'fixed',
  top: '0', left: '0', right: '0', bottom: '0',
  align: 'center center',
  zIndex: '100',
  padding: 'A',
  display: (el, s) => s.root.activeModal === 'task' ? 'flex' : 'none',

  Backdrop: {
    position: 'absolute',
    top: '0', left: '0', right: '0', bottom: '0',
    background: 'rgba(2, 8, 23, 0.8)',
    backdropFilter: 'blur(8px)',
    onClick: (e, el, s) => el.context.methods.closeTaskModal.call(el)
  },

  Content: {
    // Dynamic key forces full DOM recreation when task context changes
    key: (el, s) => s.root.editingTaskId,
    
    position: 'relative',
    background: 'hsla(222.2, 84%, 4.9%, 0.6)',
    backdropFilter: 'blur(12px)',
    border: '1px solid hsla(0, 0%, 100%, 0.1)',
    round: 'D',
    flow: 'y',
    padding: 'B',
    width: '448px',
    maxWidth: '100%',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',

    Header: {
      flow: 'x', align: 'center space-between',
      margin: '0 0 C 0',
      Title: {
        tag: 'h2', margin: '0', fontSize: 'C', fontWeight: 'bold', color: 'primary',
        text: (el, s) => s.root.editingTaskId?.startsWith('new-') ? 'Create New Task' : 'Edit Task'
      },
      CloseBtn: {
        tag: 'button', type: 'button', padding: 'Y', round: 'C', background: 'transparent', border: 'none', cursor: 'pointer',
        color: 'mutedForeground', ':hover': { background: 'white.0.1', color: 'foreground' },
        Icon: { icon: 'close', width: 'B', height: 'B' },
        onClick: (e, el, s) => el.context.methods.closeTaskModal.call(el)
      }
    },

    Form: {
      tag: 'form',
      key: (el, s) => s.root.editingTaskId,
      flow: 'y', gap: 'B',
      autocomplete: 'off',
      onSubmit: (e, el, s) => {
        e.preventDefault()
        const rootState = s.root
        const parsedState = rootState.parse()
        const draft = parsedState.draftTask || {}
        const currentEditId = parsedState.editingTaskId || ''
        const isEdit = !currentEditId.startsWith('new-')
        
        const taskData = {
          id: isEdit ? currentEditId : Date.now().toString(),
          title: draft.title || '',
          summary: draft.summary || '',
          priority: draft.priority || 'low',
          dateCreated: draft.dateCreated || '',
          columnId: draft.columnId || 'todo'
        }

        let newTasks
        if (isEdit) {
          newTasks = parsedState.tasks.map(t => t.id === taskData.id ? taskData : t)
        } else {
          newTasks = [...parsedState.tasks, taskData]
        }
        
        e.target.reset()
        
        // Use central update method to ensure proxy remains intact and clean
        el.context.methods.updateTasks.call(el, newTasks)
        
        // Completely reset draftTask using direct assignment with null to force deepMerge to overwrite
        rootState.draftTask = { title: null, summary: null, priority: 'low', dateCreated: null, columnId: 'todo' }
        
        rootState.update({ 
          activeModal: null, 
          editingTaskId: null
        })
      },
      
      TitleField: {
        flow: 'y', gap: 'Y',
        Label: { tag: 'label', text: 'Title', fontSize: 'Z', fontWeight: 'bold', textTransform: 'uppercase', color: 'mutedForeground' },
        Input: {
          tag: 'input', required: true, padding: 'Z A',
          id: (el, s) => `title-${s.root.editingTaskId}`,
          background: 'hsla(217.2, 32.6%, 17.5%, 0.5)', border: '1px solid hsla(217.2, 32.6%, 17.5%, 0.5)', round: 'A', color: 'foreground',
          placeholder: 'What needs to be done?', 
          value: (el, s) => s.root.draftTask?.title || '',
          onInput: (e, el, s) => {
            s.root.draftTask.title = e.target.value
          }
        }
      },

      SummaryField: {
        flow: 'y', gap: 'Y',
        Label: { tag: 'label', text: 'Description', fontSize: 'Z', fontWeight: 'bold', textTransform: 'uppercase', color: 'mutedForeground' },
        Input: {
          tag: 'textarea', padding: 'Z A',
          id: (el, s) => `summary-${s.root.editingTaskId}`,
          background: 'hsla(217.2, 32.6%, 17.5%, 0.5)', border: '1px solid hsla(217.2, 32.6%, 17.5%, 0.5)', round: 'A', color: 'foreground',
          minHeight: '100px', placeholder: 'Add more details...', 
          value: (el, s) => s.root.draftTask?.summary || '',
          onInput: (e, el, s) => {
            s.root.draftTask.summary = e.target.value
          }
        }
      },

      Grid: {
        flow: 'x', gap: 'A',
        DateField: {
          flex: '1', flow: 'y', gap: 'Y',
          Label: { tag: 'label', text: 'Due Date', fontSize: 'Z', fontWeight: 'bold', textTransform: 'uppercase', color: 'mutedForeground' },
          Button: {
            tag: 'button', type: 'button', flow: 'x', align: 'center', gap: 'Z', padding: 'Z A',
            background: 'hsla(217.2, 32.6%, 17.5%, 0.5)', border: '1px solid hsla(217.2, 32.6%, 17.5%, 0.5)', round: 'A', color: 'foreground', cursor: 'pointer',
            Icon: { icon: 'calendar', color: 'primary', width: 'Z', height: 'Z' },
            Value: { 
              tag: 'span', fontSize: 'Z', 
              color: 'foreground',
              key: (el, s) => 'date-' + s.root.draftTask?.dateCreated,
              text: (el, s) => s.root.draftTask?.dateCreated || 'Select date'
            },
            onClick: (e, el, s) => {
              e.preventDefault()
              e.stopPropagation()
              s.root.update({ activeModal: 'calendar' })
            }
          }
        },
        PriorityField: {
          flex: '1', flow: 'y', gap: 'Y',
          Label: { tag: 'label', text: 'Priority', fontSize: 'Z', fontWeight: 'bold', textTransform: 'uppercase', color: 'mutedForeground' },
          SelectWrapper: {
            position: 'relative',
            Select: {
              tag: 'select', name: 'priority', width: '100%', padding: 'Z A',
              id: (el, s) => `priority-${s.root.editingTaskId}`,
              background: 'hsla(217.2, 32.6%, 17.5%, 0.5)', border: '1px solid hsla(217.2, 32.6%, 17.5%, 0.5)', round: 'A', color: 'foreground', fontSize: 'Z', appearance: 'none', cursor: 'pointer',
              value: (el, s) => s.root.draftTask?.priority || 'low',
              onChange: (e, el, s) => {
                s.root.draftTask.priority = e.target.value
                s.root.update()
              },
              OptionLow: { tag: 'option', value: 'low', text: 'Low' },
              OptionMedium: { tag: 'option', value: 'medium', text: 'Medium' },
              OptionHigh: { tag: 'option', value: 'high', text: 'High' },
              OptionCritical: { tag: 'option', value: 'critical', text: 'Critical' }
            },
            IconWrapper: {
              position: 'absolute',
              right: 'A', top: '50%', 
              style: { transform: 'translateY(-50%)' },
              pointerEvents: 'none',
              Icon: { extends: 'Icon', icon: 'chevronDown', width: 'Y', height: 'Y', color: 'mutedForeground' }
            }
          }
        }
      },

      Actions: {
        flow: 'x', gap: 'A', padding: 'A 0 0 0',
        CancelBtn: {
          flex: '1', tag: 'button', type: 'button', text: 'Cancel', padding: 'A', round: 'A', background: 'transparent', border: '1px solid border', color: 'foreground', fontWeight: '600', cursor: 'pointer',
          onClick: (e, el, s) => {
            e.preventDefault()
            el.context.methods.closeTaskModal.call(el)
          }
        },
        SaveBtn: {
          flex: '1', tag: 'button', type: 'submit', theme: 'buttonPrimary', text: (el, s) => s.root.editingTaskId?.startsWith('new-') ? 'Create Task' : 'Update Task', padding: 'A', round: 'A', border: 'none', fontWeight: 'bold', cursor: 'pointer'
        }
      }
    }
  }
}
