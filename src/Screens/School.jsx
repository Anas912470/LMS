import React from 'react'
import CrudPage from './Crudpage'

export default function School() {
  return (
    <CrudPage
      title="School Registration"
      collectionName="school"
      fields={[
        { name: 'schoolName', label: 'School Name', required: true },
        { name: 'adminEmail', label: 'Admin Email', required: true }
      ]}
    />
  )
}
