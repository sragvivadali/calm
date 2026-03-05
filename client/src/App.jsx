/**
 * Calm – Mental Health Companion
 * Root app: URL-based routing with React Router. Auth via Supabase.
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './context/AuthContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { DashboardLayout } from './layouts/DashboardLayout'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { ChatPanel } from './pages/dashboard/ChatPanel'
import { ResourcesList } from './pages/dashboard/ResourcesList'
import { GroupsList } from './pages/dashboard/GroupsList'
import { JournalForm } from './pages/dashboard/JournalForm'

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/journal" element={<JournalForm />} />
              <Route path="/chat" element={<ChatPanel />} />
              <Route path="/resources" element={<ResourcesList />} />
              <Route path="/groups" element={<GroupsList />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}
