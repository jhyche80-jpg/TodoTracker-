import React, { useState, useContext } from "react"
import { infoContext } from "./context"

interface TodoItemProps {
  index: number
}

export default function TodoItem({ index }: TodoItemProps) {
  const { todos, toggleTodo, deleteTodo, updateTodo } = useContext(infoContext)
  const todo = todos[index]

  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const handleEdit = () => {
    if (isEditing) updateTodo(index, editValue)
    setIsEditing(prev => !prev)
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
      <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(index)} />

      {isEditing ? (
        <input value={editValue} onChange={e => setEditValue(e.target.value)} />
      ) : (
        <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
          {todo.text}
        </span>
      )}

      <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
      <button onClick={() => deleteTodo(index)}>Delete</button>
    </div>
  )
}