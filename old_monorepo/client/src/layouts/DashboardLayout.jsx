import { Outlet } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { Toast } from '../components/ui/Toast'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { DisclaimerModal } from '../components/ui/DisclaimerModal'
import { ToastProvider, useToast } from '../context/ToastContext'

function DashboardLayoutInner() {
  const { toast } = useToast()

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
    >
      <DisclaimerModal />
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-6 md:px-6">
        <Outlet />
      </main>
      <Toast message={toast} />
      <div className="fixed bottom-4 right-4 z-30">
        <ThemeToggle className="shadow-md" />
      </div>
    </div>
  )
}

export function DashboardLayout() {
  return (
    <ToastProvider>
      <DashboardLayoutInner />
    </ToastProvider>
  )
}
