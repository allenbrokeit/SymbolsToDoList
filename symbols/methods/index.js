export const updateTasks = function (newTasks) {
  const state = this.context.state
  const tasksProxy = state.tasks
  if (tasksProxy) {
    // Atomic in-place replacement:
    // 1. Truncate the proxy array to 0 to ensure all "ghost" elements are removed
    tasksProxy.length = 0
    // 2. Repopulate with the new filtered/mapped array
    tasksProxy.push(...newTasks)
    // 3. Trigger a single global re-render
    state.update()
  }
}

export const resetDraftTask = function () {
  const state = this.context.state
  state.update({
    draftTask: { title: null, summary: null, priority: 'low', dateCreated: null, columnId: 'todo' },
    editingTaskId: null
  }, { overwrite: true })
}

export const openNewTaskModal = function (columnId) {
  const state = this.context.state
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
  const state = this.context.state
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
  const state = this.context.state
  state.draftTask = { title: null, summary: null, priority: 'low', dateCreated: null, columnId: 'todo' }
  
  state.update({ 
    activeModal: null,
    editingTaskId: null
  })
}
