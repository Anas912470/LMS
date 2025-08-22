import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const location = useLocation()
  const LinkItem = ({ to, children }) => (
    <div style={{ marginBottom: 8 }}>
      <Link to={to} style={{ fontWeight: location.pathname.startsWith(to) ? 'bold' : 'normal' }}>
        {children}
      </Link>
    </div>
  )
  return (
    <aside style={{ width: 220, background: '#f6f6f6', padding: 16, minHeight: '100vh' }}>
      <h4>LMS</h4>
      <nav>
        <LinkItem to="/">Dashboard</LinkItem>
        <LinkItem to="/students">Students</LinkItem>
        <LinkItem to="/teachers">Teachers</LinkItem>
        <LinkItem to="/subjects">Subjects</LinkItem>
        <LinkItem to="/classes">Classes</LinkItem>
        <LinkItem to="/fees">Fees</LinkItem>
        <LinkItem to="/admissions">Admissions</LinkItem>
        <LinkItem to="/exams">Exams</LinkItem>
        <LinkItem to="/school">School</LinkItem>
      </nav>
    </aside>
  )
}
