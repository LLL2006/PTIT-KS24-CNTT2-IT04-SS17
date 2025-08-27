import React, { useState } from 'react'

export default function Select() {
    const [city, setCity] = useState("")
    const handleChange = (e) => {
    setCity(e.target.value)
    }
  return (
    <div>
      {city && <p>Thành phố: {city}</p>}<br />
      <select value={city} onChange={handleChange}>
        <option value="">-- Chọn thành phố --</option>
        <option value="Hà Nội">Hà Nội</option>
        <option value="Hà Nam">Hà Nam</option>
        <option value="Ninh Bình">Ninh Bình</option>
        <option value="Thanh Hóa">Thanh Hóa</option>
        <option value="Nghệ An">Nghệ An</option>
      </select>
    </div>
  )
}
