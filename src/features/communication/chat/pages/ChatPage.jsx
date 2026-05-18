import { useContext } from 'react'
import { Card } from '../../../../components/common/Card.jsx'
import { PageHeader } from '../../../../components/common/PageHeader.jsx'
import { ChatContext } from '../../../../contexts/chatContext.js'

export function ChatPage() {
  const { threads } = useContext(ChatContext)

  return (
    <>
      <PageHeader description="Campus conversations and support threads." title="Chat" />
      <div className="grid gap-4 md:grid-cols-[280px_1fr]">
        <Card>
          <h2 className="font-semibold text-slate-950">Threads</h2>
          <div className="mt-4 space-y-3">
            {threads.map((thread) => (
              <button className="w-full rounded-md bg-slate-50 p-3 text-left text-sm hover:bg-slate-100" key={thread.id} type="button">
                <span className="block font-semibold text-slate-900">{thread.name}</span>
                <span className="text-slate-600">{thread.lastMessage}</span>
              </button>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-slate-950">Conversation</h2>
          <p className="mt-2 text-sm text-slate-600">Select a thread to continue the conversation once realtime messaging is integrated.</p>
        </Card>
      </div>
    </>
  )
}
