import type { Task } from './types'

interface TaskListProps {
	tasks: Task[]
	onToggleTask: (id: number) => void
	onRemoveTask: (id: number) => void
	isEmpty: boolean
}

function TaskList({ tasks, onToggleTask, onRemoveTask, isEmpty }: TaskListProps) {
	if (isEmpty) {
		return <p className="empty-message">Todavía no hay tareas.</p>
	}

	if (tasks.length === 0) {
		return <p className="empty-message">No hay tareas en este filtro.</p>
	}

	return (
		<ul className="task-list">
			{tasks.map(task => (
				<li key={task.id} className="task-row">
					<label className={task.done ? 'task-text done' : 'task-text'}>
						<input
							type="checkbox"
							checked={task.done}
							onChange={() => onToggleTask(task.id)}
						/>
						{task.text}
					</label>
					<button
						type="button"
						onClick={() => onRemoveTask(task.id)}
						aria-label={`Eliminar ${task.text}`}
					>
						Eliminar
					</button>
				</li>
			))}
		</ul>
	)
}

export default TaskList
