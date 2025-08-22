import React from 'react'
import CrudPage from './Crudpage'

export default function Students() {
  return (
    <CrudPage
      title="Students"
      collectionName="students"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'rollNo', label: 'Roll #', required: true },
        { name: 'className', label: 'Class', required: true },
        { name: 'contact', label: 'Contact' }
      ]}
    />
  )
}
