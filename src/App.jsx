import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './auth'
import Login from './Screens/Login'
import Signup from './Screens/Signup'
import Dashboard from './Screens/Dashboard'
import Students from './Screens/Students'
import Teachers from './Screens/Teacher'
import Subjects from './Screens/Subject'
import Classes from './Screens/Classes'
import Fees from './Screens/Fees'
import Admissions from './Screens/Addmission'
import Exams from './Screens/Exams'
import School from './Screens/School'
import Appbar from './Components/Navbar/Appbar'
import Sidebar from './Components/Slidebar/Slidebar'

// ProtectedRoute component jiska kaam sirf login check karna hai
function ProtectedRoute({ children }) {
  const { user } = useAuth()
  if (!user) {
    // Agar user logged in nahi hai, to login page par redirect karein
    return <Navigate to="/login" replace />
  }
  // Agar user logged in hai, to children (protected pages) dikhayein
  return children
}

const Shell = ({ children }) => (
  <div style={{ display: 'flex' }}>
    <Appbar/>
    <Sidebar/>
    <main style={{ flex: 1, padding: 16, marginTop: 56 }}>
      {children}
    </main>
  </div>
)

export default function App() {
  return (
    <Routes>
      {/* Yeh routes bina kisi protection ke dikhenge. */}
      {/* Agar user logged in nahi hai, to woh pehle inhi pages par aaega */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Yeh routes ProtectedRoute ke andar hain. */}
      {/* Yani, agar user login nahi karega, to woh in pages tak nahi pahunch paega */}
      <Route path="/" element={<ProtectedRoute><Shell><Dashboard /></Shell></ProtectedRoute>} />
      <Route path="/students" element={<ProtectedRoute><Shell><Students /></Shell></ProtectedRoute>} />
      <Route path="/teachers" element={<ProtectedRoute><Shell><Teachers /></Shell></ProtectedRoute>} />
      <Route path="/subjects" element={<ProtectedRoute><Shell><Subjects /></Shell></ProtectedRoute>} />
      <Route path="/classes" element={<ProtectedRoute><Shell><Classes /></Shell></ProtectedRoute>} />
      <Route path="/fees" element={<ProtectedRoute><Shell><Fees /></Shell></ProtectedRoute>} />
      <Route path="/admissions" element={<ProtectedRoute><Shell><Admissions /></Shell></ProtectedRoute>} />
      <Route path="/exams" element={<ProtectedRoute><Shell><Exams /></Shell></ProtectedRoute>} />
      <Route path="/school" element={<ProtectedRoute><Shell><School /></Shell></ProtectedRoute>} />
    
    </Routes>
  )
}