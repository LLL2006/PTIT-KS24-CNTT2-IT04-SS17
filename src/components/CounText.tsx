import React, { useState } from 'react'

export default function CounText() {
    const [text, setText] = useState("")
    const handleChange = (e) => {
    setText(e.target.value)
    }
  return (
    <div style={{ padding: "20px" }}>
      <textarea
        placeholder="Nhập văn bản..."
        value={text}
        onChange={handleChange}
      />
      <p>Số ký tự: {text.length}</p></div>
  )
}
