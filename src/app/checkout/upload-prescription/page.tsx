import UploadPrescription from '@/components/shared/upload-prescription/UploadPrescription'
import React from 'react'

const page = () => {
  return (
    <div>
        <UploadPrescription href="/checkout" orderType="order"/>
    </div>
  )
}

export default page