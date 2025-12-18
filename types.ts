import type{ ReactNode, ChangeEvent } from "react"

export type Theme = "light" | "dark"

export interface ThemeType {
  theme: Theme
  toggleTheme: () => void
}

export interface Todo {
  text: string
  completed: boolean
}

export interface TodoContextType {
  todos: Todo[]
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement>) => void
  onAdd: () => void
  toggleTodo: (index: number) => void
  deleteTodo: (index: number) => void
  updateTodo: (index: number, newText: string) => void
}

export interface AppProviderProps {
  children: ReactNode
}