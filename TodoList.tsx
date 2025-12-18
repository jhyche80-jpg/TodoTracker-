import React, { useContext } from "react"
import { infoContext } from "./context"
import TodoItem from "./TodoItem"

export default function TodoList() {
  const { todos } = useContext(infoContext)

  return (
    <div>
      {todos.map((_, index) => (
        <TodoItem key={index} index={index} />
      ))}
    </div>
  )
}