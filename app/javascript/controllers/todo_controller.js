import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["list", "input"]

  connect() {
    this.loadTodos()
  }

  loadTodos() {
    const todos = JSON.parse(localStorage.getItem('todos') || '[]')
    this.listTarget.innerHTML = ''
    
    todos.forEach(todo => {
      this.addTodoToList(todo)
    })
  }

  addTodo(event) {
    event.preventDefault()
    const todoText = this.inputTarget.value.trim()
    
    if (todoText === '') return
    
    const todo = {
      id: Date.now(),
      text: todoText,
      completed: false
    }
    
    this.addTodoToList(todo)
    this.saveTodos()
    this.inputTarget.value = ''
  }

  addTodoToList(todo) {
    const li = document.createElement('li')
    li.className = 'list-group-item d-flex justify-content-between align-items-center'
    li.dataset.id = todo.id
    
    li.innerHTML = `
      <div class="d-flex align-items-center">
        <input type="checkbox" class="form-check-input me-2" 
               data-action="change->todo#toggleComplete" 
               ${todo.completed ? 'checked' : ''}>
        <span class="${todo.completed ? 'text-decoration-line-through' : ''}">${todo.text}</span>
      </div>
      <button class="btn btn-danger btn-sm" data-action="todo#deleteTodo">
        Deletar
      </button>
    `
    
    this.listTarget.appendChild(li)
  }

  toggleComplete(event) {
    const li = event.target.closest('li')
    const todoId = parseInt(li.dataset.id)
    const span = li.querySelector('span')
    
    const todos = JSON.parse(localStorage.getItem('todos') || '[]')
    const todo = todos.find(t => t.id === todoId)
    
    if (todo) {
      todo.completed = event.target.checked
      span.classList.toggle('text-decoration-line-through')
      localStorage.setItem('todos', JSON.stringify(todos))
    }
  }

  deleteTodo(event) {
    const li = event.target.closest('li')
    const todoId = parseInt(li.dataset.id)
    
    const todos = JSON.parse(localStorage.getItem('todos') || '[]')
    const updatedTodos = todos.filter(todo => todo.id !== todoId)
    
    localStorage.setItem('todos', JSON.stringify(updatedTodos))
    li.remove()
  }

  saveTodos() {
    const todos = Array.from(this.listTarget.children).map(li => {
      return {
        id: parseInt(li.dataset.id),
        text: li.querySelector('span').textContent,
        completed: li.querySelector('input[type="checkbox"]').checked
      }
    })
    
    localStorage.setItem('todos', JSON.stringify(todos))
  }
}
