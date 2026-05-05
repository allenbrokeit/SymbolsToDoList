export const updateTasks = function (newTasks) {
  const state = this.state.root
  // Reassign to a new array to trigger signal reactivity
  state.tasks = [...newTasks]
}

export const resetDraftTask = function () {
  const state = this.state.root
  state.update({
    draftTask: { title: null, summary: null, priority: 'low', dateCreated: null, columnId: 'todo' },
    editingTaskId: null
  }, { overwrite: true })
}

export const openNewTaskModal = function (columnId) {
  const state = this.state.root
  const today = new Date()
  const y = today.getFullYear()
  const m = (today.getMonth() + 1).toString().padStart(2, '0')
  const d = today.getDate().toString().padStart(2, '0')
  const dateStr = `${y}-${m}-${d}`
  
  // Update draftTask with a complete new object, using null to force deepMerge to overwrite previous strings
  state.draftTask = {
    title: null,
    summary: null,
    priority: 'low',
    dateCreated: dateStr,
    columnId: columnId || 'todo'
  }
  
  state.update({
    activeModal: 'task',
    editingTaskId: 'new-' + Date.now()
  })
}

export const openEditTaskModal = function (taskProxy) {
  const state = this.state.root
  const task = taskProxy.parse ? taskProxy.parse() : taskProxy
  
  state.draftTask = {
    title: task.title || null,
    summary: task.summary || null,
    priority: task.priority || 'low',
    dateCreated: task.dateCreated || null,
    columnId: task.columnId || 'todo'
  }
  
  state.update({
    activeModal: 'task',
    editingTaskId: task.id
  })
}

export const closeTaskModal = function () {
  const state = this.state.root
  state.draftTask = { title: null, summary: null, priority: 'low', dateCreated: null, columnId: 'todo' }
  
  state.update({ 
    activeModal: null,
    editingTaskId: null
  })
}
