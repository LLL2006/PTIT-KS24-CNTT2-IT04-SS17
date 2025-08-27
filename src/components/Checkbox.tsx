import React, { useState } from 'react'

export default function Checkbox() {
    const [hobbies, setHobbies] = useState([])
    const handleChange = (e) => {
    const value = e.target.value
    const checked = e.target.checked

    if (checked) {
      setHobbies([...hobbies, value])
    } else {
      setHobbies(hobbies.filter((hobby) => hobby !== value))
    }
  }
  return (
    <div style={{ padding: "20px" }}>
      <p>Sở thích: {JSON.stringify(hobbies)}</p>

      <label>
        <input type="checkbox" value="Đi chơi" onChange={handleChange} />
        Đi chơi
      </label><br />

      <label>
        <input type="checkbox" value="Code" onChange={handleChange} />
        Code
      </label><br />

      <label>
        <input type="checkbox" value="Bơi lội" onChange={handleChange} />
        Bơi lội
      </label><br />

      <label>
        <input type="checkbox" value="Nhảy dây" onChange={handleChange} />
        Nhảy dây
      </label>
    </div>
  )
}
