import React from 'react'
import CrudPage from './Crudpage'

export default function Admissions() {
  return (
    <CrudPage
      title="Admissions"
      collectionName="admissions"
      fields={[
        { name: 'studentName', label: 'Student Name', required: true },
        { name: 'appliedClass', label: 'Applied Class', required: true },
        { name: 'status', label: 'Status' }
      ]}
    />
  )
}
