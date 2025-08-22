import React from 'react'
import CrudPage from './Crudpage'

export default function Classes() {
  return (
    <CrudPage
      title="Classes"
      collectionName="classes"
      fields={[
        { name: 'name', label: 'Class', required: true },
        { name: 'section', label: 'Section', required: true }
      ]}
    />
  )
}
