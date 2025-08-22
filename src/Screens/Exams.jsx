import React from 'react'
import CrudPage from './Crudpage'

export default function Exams() {
  return (
    <div className="container">
      <CrudPage
        title="Exam Schedule"
        collectionName="examSchedule"
        fields={[
          { name: 'subject', label: 'Subject', required: true },
          { name: 'date', label: 'Date', required: true, type: 'date' },
          { name: 'time', label: 'Time', required: true, type: 'time' }
        ]}
      />
      <hr />
      <CrudPage
        title="Exam Results"
        collectionName="examResults"
        fields={[
          { name: 'rollNo', label: 'Roll #', required: true },
          { name: 'subject', label: 'Subject', required: true },
          { name: 'marks', label: 'Marks', required: true, type: 'number' }
        ]}
      />
    </div>
  )
}
