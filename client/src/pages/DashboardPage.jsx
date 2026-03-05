import { useState, useCallback } from 'react'
import { Header } from '../components/layout/Header'
import { TabNav } from '../components/layout/TabNav'
import { Toast } from '../components/ui/Toast'
import { ChatPanel } from './dashboard/ChatPanel'
import { ResourcesList } from './dashboard/ResourcesList'
import { GroupsList } from './dashboard/GroupsList'
import { JournalForm } from './dashboard/JournalForm'
import { AdminPanel } from './dashboard/AdminPanel'

export function DashboardPage() {
  const [activeTab, setActiveTab] = useState('chatbot')
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2500)
  }, [])

  const renderTabContent = () => {
    switch (activeTab) {
      case 'chatbot':
        return <ChatPanel />
      case 'resources':
        return <ResourcesList />
      case 'groups':
        return <GroupsList />
      case 'journal':
        return <JournalForm onSave={showToast} />
      case 'admin':
        return <AdminPanel onToast={showToast} />
      default:
        return <ChatPanel />
    }
  }

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
    >
      <Header />
      <TabNav activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="mx-auto max-w-4xl px-4 py-6 md:px-6">
        {renderTabContent()}
      </main>
      <Toast message={toast} />
    </div>
  )
}
