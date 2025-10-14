import { useState } from 'react'
import ApplicationSelector from '../ApplicationSelector'

export default function ApplicationSelectorExample() {
  const [selected, setSelected] = useState('marine')
  
  return (
    <div className="p-6">
      <ApplicationSelector selected={selected} onSelect={setSelected} />
    </div>
  )
}
