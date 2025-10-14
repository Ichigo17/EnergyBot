import { useState } from 'react'
import ChatWidget from '../ChatWidget'

export default function ChatWidgetExample() {
  const [isOpen, setIsOpen] = useState(true)
  
  return <ChatWidget isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />
}
