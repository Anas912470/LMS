import React from 'react'

export default function Table({ rows, columns, onDelete }) {
  return (
    <table className="table table-striped">
      <thead>
        <tr>
          {columns.map((c) => <th key={c.field}>{c.headerName}</th>)}
          {onDelete && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.id}>
            {columns.map((c) => <td key={c.field}>{r[c.field]}</td>)}
            {onDelete && <td><button className="btn btn-sm btn-danger" onClick={()=>onDelete(r.id)}>Delete</button></td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
