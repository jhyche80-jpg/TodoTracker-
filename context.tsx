import { createContext } from "react"
import type { ThemeType, TodoContextType } from "./types"

export const themeContext = createContext<ThemeType>({
  theme: "dark",
  toggleTheme: () => {},
})

export const infoContext = createContext<TodoContextType>({
  todos: [],
  value: "",
  onChange: () => {},
  onAdd: () => {},
  toggleTodo: () => {},
  deleteTodo: () => {},
  updateTodo: () => {},
})
