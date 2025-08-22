import React from 'react'
export default function PageHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <h3 style={{ margin: 0 }}>{title}</h3>
      {subtitle && <div style={{ color: '#666' }}>{subtitle}</div>}
    </div>
  )
}
