import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '@/contexts/AuthContext'
import { Layout } from '@/components/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { Login } from '@/pages/Login'
import { Patients } from '@/pages/Patients'
import { PatientRegistration } from '@/pages/PatientRegistration'
import { Doctors } from '@/pages/Doctors'
import { Medicines } from '@/pages/Medicines'
import { Transactions } from '@/pages/Transactions'
import { Reports } from '@/pages/Reports'
import { Settings } from '@/pages/Settings'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={
              <Layout>
                <Dashboard />
              </Layout>
            } />
            <Route path="/patients" element={
              <Layout>
                <Patients />
              </Layout>
            } />
            <Route path="/patients/new" element={
              <Layout>
                <PatientRegistration />
              </Layout>
            } />
            <Route path="/doctors" element={
              <Layout>
                <Doctors />
              </Layout>
            } />
            <Route path="/medicines" element={
              <Layout>
                <Medicines />
              </Layout>
            } />
            <Route path="/transactions" element={
              <Layout>
                <Transactions />
              </Layout>
            } />
            <Route path="/reports" element={
              <Layout>
                <Reports />
              </Layout>
            } />
            <Route path="/settings" element={
              <Layout>
                <Settings />
              </Layout>
            } />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App