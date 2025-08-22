import React from 'react'
import CrudPage from './Crudpage'

export default function Subjects() {
  return (
    <CrudPage
      title="Subjects"
      collectionName="subjects"
      fields={[
        { name: 'code', label: 'Code', required: true },
        { name: 'title', label: 'Title', required: true }
      ]}
    />
  )
}
