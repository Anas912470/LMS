import React from 'react'
export default function Dashboard() {
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <div className="row g-3 mt-1">
        {[1,2,3,4].map(i => (
          <div className="col-md-3" key={i}>
            <div className="card p-3">
              <div className="fw-bold">Card {i}</div>
              <div className="text-muted">Hook this to Firestore stats.</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
