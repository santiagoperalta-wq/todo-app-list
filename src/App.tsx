import { useEffect, useState } from 'react'
import type { Task } from './types'
import TaskInput from './TaskInput'
import TaskList from './TaskList'

type Filter = 'all' | 'pending' | 'completed'

function App() {
	const [tasks, setTasks] = useState<Task[]>(() => {
		const savedTasks = localStorage.getItem('todo-tasks')
		if (!savedTasks) return []

		try {
			return JSON.parse(savedTasks) as Task[]
		} catch (error) {
			if (error instanceof SyntaxError) return []
			throw error
		}
	})
	const [filter, setFilter] = useState<Filter>('all')

	useEffect(() => {
		localStorage.setItem('todo-tasks', JSON.stringify(tasks))
	}, [tasks])

	function addTask(text: string) {
		const newTask: Task = {
			id: Date.now(),
			text,
			done: false,
		}
		setTasks(currentTasks => [newTask, ...currentTasks])
	}

	function toggleTask(id: number) {
		setTasks(currentTasks =>
			currentTasks.map(task =>
				task.id === id ? { ...task, done: !task.done } : task
			)
		)
	}

	function removeTask(id: number) {
		setTasks(currentTasks => currentTasks.filter(task => task.id !== id))
	}

	const visibleTasks = tasks.filter(task => {
		if (filter === 'pending') return !task.done
		if (filter === 'completed') return task.done
		return true
	})
	const pendingCount = tasks.filter(task => !task.done).length

	return (
		<main className="todo-app">
			<h1>Lista de tareas</h1>
			<p className="pending-count">Tareas pendientes: {pendingCount}</p>

			<TaskInput onAddTask={addTask} />

			<div className="filters" aria-label="Filtrar tareas">
				<button
					type="button"
					className={filter === 'all' ? 'selected' : ''}
					onClick={() => setFilter('all')}
				>
					Todas
				</button>
				<button
					type="button"
					className={filter === 'pending' ? 'selected' : ''}
					onClick={() => setFilter('pending')}
				>
					Pendientes
				</button>
				<button
					type="button"
					className={filter === 'completed' ? 'selected' : ''}
					onClick={() => setFilter('completed')}
				>
					Completadas
				</button>
			</div>

			<TaskList
				tasks={visibleTasks}
				onToggleTask={toggleTask}
				onRemoveTask={removeTask}
				isEmpty={tasks.length === 0}
			/>
		</main>
	)
}

export default App
