import React, { useRef } from 'react'
import CrudPage from './Crudpage'

export default function Fees() {
  const ref = useRef()

  return (
    <div className="container">
      <CrudPage
        title="Fees"
        collectionName="fees"
        fields={[
          { name: 'structureName', label: 'Fee Structure', required: true },
          { name: 'amount', label: 'Amount', required: true, type: 'number' }
        ]}
      />
      <hr />
      <div className="mb-2">
        <button className="btn btn-outline-secondary" onClick={()=>window.print()}>Print Voucher</button>
      </div>
      <div ref={ref} className="p-3 border">
        <h5>Fee Voucher</h5>
        <div>Use the Fees list above to manage structures. Customize this voucher as needed.</div>
      </div>
    </div>
  )
}
