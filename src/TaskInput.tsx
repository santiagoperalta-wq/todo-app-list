import { useState } from 'react'

interface TaskInputProps {
	onAddTask: (text: string) => void
}

function TaskInput({ onAddTask }: TaskInputProps) {
	const [input, setInput] = useState('')

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault()
		const text = input.trim()
		if (!text) return

		onAddTask(text)
		setInput('')
	}

	return (
		<form className="task-input" onSubmit={handleSubmit}>
			<input
				type="text"
				placeholder="Escribe una tarea..."
				value={input}
				onChange={event => setInput(event.target.value)}
			/>
			<button type="submit">Agregar tarea</button>
		</form>
	)
}

export default TaskInput
