import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import Login from './components/auth/Login'
import Register from './components/auth/Register'
import AdminDashboard from './components/dashboard/AdminDashboard'
import ClientDashboard from './components/dashboard/ClientDashboard'
import { SimpleNavigation } from './components/SimpleNavigation'
import { SimpleHero } from './components/SimpleHero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { SimpleExperience } from './components/SimpleExperience'
import { Achievements } from './components/Achievements'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { SimpleThemeToggle } from './components/SimpleThemeToggle'
import { AnimatedCursor } from './components/AnimatedCursor'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
          <Toaster position="top-right" />
          <AnimatedCursor />
          <SimpleThemeToggle />
          
          <Routes>
            {/* Portfolio Routes */}
            <Route path="/" element={
              <>
                <SimpleNavigation />
                <main>
                  <section id="home">
                    <SimpleHero />
                  </section>
                  <About />
                  <Skills />
                  <Projects />
                  <SimpleExperience />
                  <Achievements />
                  <Contact />
                </main>
                <Footer />
              </>
            } />
            
            {/* Authentication Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Admin Dashboard Route */}
            <Route path="/admin" element={
              <ProtectedRoute requiredRole="admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            {/* Client Dashboard Route */}
            <Route path="/dashboard" element={
              <ProtectedRoute requiredRole="client">
                <ClientDashboard />
              </ProtectedRoute>
            } />
            
            {/* Redirect unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
