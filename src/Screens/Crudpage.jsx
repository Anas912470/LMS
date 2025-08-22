import React, { useEffect, useState } from 'react'
import { db } from '../firebase'
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore'
import Table from '../Components/Table/Table'


export default function CrudPage({ title, collectionName, fields }) {
  const [form, setForm] = useState({})
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true)
    const snap = await getDocs(collection(db, collectionName))
    const data = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    setRows(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [collectionName])

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const submit = async (e) => {
    e.preventDefault()
    await addDoc(collection(db, collectionName), form)
    setForm({})
    load()
  }

  const remove = async (id) => {
    await deleteDoc(doc(db, collectionName, id))
    load()
  }

  return (
    <div className="container">
      <h2>{title}</h2>

      <form onSubmit={submit} className="row g-2 mb-3">
        {fields.map(f => (
          <div className="col-md-4" key={f.name}>
            <input
              className="form-control"
              name={f.name}
              placeholder={f.label}
              value={form[f.name] || ''}
              onChange={onChange}
              type={f.type || 'text'}
              required={!!f.required}
            />
          </div>
        ))}
        <div className="col-12">
          <button className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
        </div>
      </form>

      {loading && <div className="alert alert-info">Loading...</div>}

      <Table    rows={rows}
        columns={fields.map(f => ({ field: f.name, headerName: f.label }))}
        onDelete={remove}/>
    </div>
  )
}
