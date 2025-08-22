import React from 'react'
import CrudPage from './Crudpage'

export default function Teachers() {
  return (
    <CrudPage
      title="Teachers"
      collectionName="teachers"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'subject', label: 'Subject', required: true },
        { name: 'contact', label: 'Contact' }
      ]}
    />
  )
}
