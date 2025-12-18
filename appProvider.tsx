import React, { useState, useMemo, useCallback } from "react"
import { themeContext, infoContext } from "./context"
import type { AppProviderProps, ThemeType, Theme, TodoContextType } from "./types"

export default function AppProvider({ children }: AppProviderProps) {
  // Theme
  const [theme, setTheme] = useState<Theme>("dark")
  const toggleTheme = () => setTheme(t => (t === "light" ? "dark" : "light"))
  const themeValue: ThemeType = useMemo(() => ({ theme, toggleTheme }), [theme])

  // Todos
  const [todos, setTodos] = useState<{ text: string; completed: boolean }[]>([])
  const [value, setValue] = useState("")

  const onChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value), [])
  const onAdd = useCallback(() => {
    if (!value.trim()) return
    setTodos(prev => [...prev, { text: value, completed: false }])
    setValue("")
  }, [value])

  const toggleTodo = useCallback((index: number) => {
    setTodos(prev =>
      prev.map((todo, i) => (i === index ? { ...todo, completed: !todo.completed } : todo))
    )
  }, [])

  const deleteTodo = useCallback((index: number) => {
    setTodos(prev => prev.filter((_, i) => i !== index))
  }, [])

  const updateTodo = useCallback((index: number, newText: string) => {
    setTodos(prev =>
      prev.map((todo, i) => (i === index ? { ...todo, text: newText } : todo))
    )
  }, [])

  const todoValue: TodoContextType = useMemo(
    () => ({ todos, value, onChange, onAdd, toggleTodo, deleteTodo, updateTodo }),
    [todos, value, onChange, onAdd, toggleTodo, deleteTodo, updateTodo]
  )

  return (
    <themeContext.Provider value={themeValue}>
      <infoContext.Provider value={todoValue}>{children}</infoContext.Provider>
    </themeContext.Provider>
  )
}
