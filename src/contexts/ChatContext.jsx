import { useMemo, useState } from 'react'
import { ChatContext } from './chatContext.js'

export function ChatProvider({ children }) {
  const [threads] = useState([
    { id: 1, name: 'Academic Office', lastMessage: 'Forms are ready.' },
    { id: 2, name: 'Exam Cell', lastMessage: 'Hall tickets open Friday.' },
  ])

  const value = useMemo(() => ({ threads }), [threads])

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
