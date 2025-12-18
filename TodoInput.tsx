import React, { useContext } from "react"
import { infoContext, themeContext } from "./context"

export default function TodoInput() {
  const { value, onChange, onAdd } = useContext(infoContext)
  const { theme } = useContext(themeContext)

  const style = {
    background: theme === "dark" ? "#333" : "#eee",
    color: theme === "dark" ? "#fff" : "#000",
    padding: "8px",
    borderRadius: "4px",
    marginBottom: "8px",
  }

  return (
    <div style={style}>
      <input type="text" value={value} onChange={onChange} placeholder="Enter todo" />
      <button onClick={onAdd}>Add</button>
    </div>
  )
}
